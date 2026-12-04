/**
 * Composes the music and synthesizes the sound effects, then encodes them for the game.
 *
 *   node scripts/make-audio.ts
 *
 * Everything is original chiptune written as note data below: a pulse lead, a softer pulse
 * harmony, a triangle bass and noise drums, like an 8-bit console. Writes public/audio/<name>.ogg
 * and .mp3 (for browsers without Ogg). Needs ffmpeg.
 *
 * Note format: "E5/2" = E in octave 5 for 2 steps; "-/4" = rest for 4 steps. A step is a 16th
 * note. Drums: k = kick, s = snare, h = hi-hat, . = nothing, one character per step.
 */
import { execFileSync } from 'node:child_process';
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const OUT = join(ROOT, 'public/audio');
const TMP = join(ROOT, 'node_modules/.cache/audio');
const RATE = 22050;

/* ---------------- Synthesis ---------------- */

type Wave = 'pulse12' | 'pulse25' | 'pulse50' | 'triangle' | 'sine' | 'noise' | 'saw';

let noiseSeed = 1;
function noise(): number {
  noiseSeed = (noiseSeed * 1103515245 + 12345) & 0x7fffffff;
  return noiseSeed / 0x3fffffff - 1;
}

function osc(wave: Wave, phase: number): number {
  const p = phase - Math.floor(phase);
  switch (wave) {
    case 'pulse12':
      return p < 0.125 ? 1 : -1;
    case 'pulse25':
      return p < 0.25 ? 1 : -1;
    case 'pulse50':
      return p < 0.5 ? 1 : -1;
    case 'triangle':
      return 1 - 4 * Math.abs(p - 0.5);
    case 'saw':
      return 2 * p - 1;
    case 'sine':
      return Math.sin(p * Math.PI * 2);
    case 'noise':
      return noise();
  }
}

interface Voice {
  wave: Wave;
  /** Start and end frequency (Hz): a slide between them over the note. */
  f0: number;
  f1?: number;
  dur: number;
  vol: number;
  attack?: number;
  /** Fraction of the note that holds before fading out. */
  hold?: number;
  vibrato?: number;
  delay?: number;
}

/** Mixes voices into a buffer starting at `at` seconds. */
function render(buf: Float32Array, at: number, v: Voice): void {
  const start = Math.floor((at + (v.delay ?? 0)) * RATE);
  const n = Math.floor(v.dur * RATE);
  const attack = Math.max(1, Math.floor((v.attack ?? 0.004) * RATE));
  const hold = v.hold ?? 0.6;
  let phase = 0;
  let held = 0;
  for (let i = 0; i < n && start + i < buf.length; i++) {
    const t = i / n;
    const f =
      v.f0 *
      Math.pow((v.f1 ?? v.f0) / v.f0, t) *
      (1 + (v.vibrato ?? 0) * Math.sin((i / RATE) * 2 * Math.PI * 6));
    phase += f / RATE;
    let s: number;
    if (v.wave === 'noise') {
      // Re-sample the noise at the voice frequency so pitch changes its colour.
      if (Math.floor(phase) !== held) {
        held = Math.floor(phase);
        noise();
      }
      s = noiseSeed / 0x3fffffff - 1;
    } else s = osc(v.wave, phase);
    const env = i < attack ? i / attack : t < hold ? 1 : Math.max(0, 1 - (t - hold) / (1 - hold));
    buf[start + i] = (buf[start + i] ?? 0) + s * env * v.vol;
  }
}

const NOTE: Record<string, number> = {
  C: 0,
  'C#': 1,
  D: 2,
  'D#': 3,
  E: 4,
  F: 5,
  'F#': 6,
  G: 7,
  'G#': 8,
  A: 9,
  'A#': 10,
  B: 11,
};
function freq(note: string): number {
  const m = /^([A-G]#?)(\d)$/.exec(note);
  if (!m) throw new Error(`Bad note ${note}`);
  const semis = (NOTE[m[1] as string] as number) + (Number(m[2]) + 1) * 12;
  return 440 * Math.pow(2, (semis - 69) / 12);
}

/* ---------------- Music ---------------- */

interface Song {
  bpm: number;
  lead: string;
  /** Chord roots per bar (bass and arpeggio are built from them). */
  chords: string[];
  drums: string;
  /** Minor or major arpeggio per bar ('m' or 'M'). */
  quality: string;
  leadWave?: Wave;
}

function parseLine(line: string): [string, number][] {
  return line
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((tok) => {
      const [n, l] = tok.split('/');
      return [n as string, Number(l)];
    });
}

function renderSong(song: Song): Float32Array {
  const step = 60 / song.bpm / 4;
  const bars = song.chords.length;
  const buf = new Float32Array(Math.ceil(bars * 16 * step * RATE));

  // Lead.
  let at = 0;
  for (const [n, len] of parseLine(song.lead)) {
    if (n !== '-')
      render(buf, at, {
        wave: song.leadWave ?? 'pulse25',
        f0: freq(n),
        dur: len * step * 0.95,
        vol: 0.16,
        hold: 0.7,
        vibrato: len >= 4 ? 0.006 : 0,
      });
    at += len * step;
  }

  // Bass (eighths: root, root, octave, root) and a quiet arpeggio harmony.
  song.chords.forEach((root, bar) => {
    const base = bar * 16 * step;
    const r = freq(`${root}2`);
    for (let i = 0; i < 8; i++) {
      const f = i % 4 === 2 ? r * 2 : r;
      render(buf, base + i * 2 * step, {
        wave: 'triangle',
        f0: f,
        dur: 2 * step * 0.9,
        vol: 0.22,
        hold: 0.8,
      });
    }
    const minor = song.quality[bar] === 'm';
    const chord = [0, minor ? 3 : 4, 7, 12].map((s) => freq(`${root}4`) * Math.pow(2, s / 12));
    for (let i = 0; i < 16; i++) {
      render(buf, base + i * step, {
        wave: 'pulse12',
        f0: chord[i % 4] as number,
        dur: step * 0.8,
        vol: 0.045,
        hold: 0.3,
      });
    }
  });

  // Drums, repeating the pattern across the song.
  for (let i = 0; i < bars * 16; i++) {
    const c = song.drums[i % song.drums.length];
    const t = i * step;
    if (c === 'k')
      render(buf, t, { wave: 'sine', f0: 150, f1: 40, dur: 0.14, vol: 0.5, hold: 0.2 });
    if (c === 's') {
      render(buf, t, { wave: 'noise', f0: 6000, dur: 0.12, vol: 0.18, hold: 0.1 });
      render(buf, t, { wave: 'triangle', f0: 220, f1: 140, dur: 0.06, vol: 0.15, hold: 0.2 });
    }
    if (c === 'h') render(buf, t, { wave: 'noise', f0: 12000, dur: 0.035, vol: 0.06, hold: 0.1 });
  }
  return buf;
}

const SONGS: Record<string, Song> = {
  // Title: steady, heroic, C major.
  music_title: {
    bpm: 112,
    chords: ['C', 'G', 'A', 'F', 'C', 'G', 'F', 'G'],
    quality: 'MMmMMMMM',
    lead: `E5/4 G5/4 C6/6 B5/2  A5/4 G5/4 E5/4 D5/4  C5/4 E5/4 A5/6 G5/2  F5/4 E5/2 D5/2 C5/8
           E5/4 G5/4 C6/4 E6/4  D6/4 C6/4 A5/8  F5/4 A5/4 G5/4 E5/4  D5/4 G4/4 C5/8`,
    drums: 'k...h...s...h...k.k.h...s...h.h.',
    leadWave: 'pulse50',
  },
  // Character select: upbeat, E minor.
  music_select: {
    bpm: 128,
    chords: ['E', 'C', 'D', 'B', 'E', 'C', 'D', 'B'],
    quality: 'mMMMmMMM',
    lead: `E5/2 -/2 E5/2 G5/2 B5/4 A5/2 G5/2  E5/2 -/2 E5/2 G5/2 C6/4 B5/2 A5/2
           D5/2 -/2 D5/2 F#5/2 A5/4 G5/2 F#5/2  D#5/4 F#5/4 B5/8
           G5/2 -/2 G5/2 B5/2 E6/4 D6/2 B5/2  C6/2 -/2 B5/2 A5/2 G5/4 E5/4
           F#5/2 -/2 A5/2 D6/2 C6/4 B5/2 A5/2  B5/8 D#5/4 F#5/4`,
    drums: 'k.h.s.h.k.h.s.hh',
  },
  // Heavens Arena battle theme: driving, A minor.
  music_heavens_arena: {
    bpm: 150,
    chords: ['A', 'C', 'F', 'E', 'A', 'F', 'G', 'E'],
    quality: 'mMMMmMMM',
    lead: `A4/2 C5/2 E5/2 A5/4 G5/2 E5/2 D5/2  C5/4 D5/2 E5/2 -/2 E5/2 G5/2 E5/2
           F5/2 E5/2 D5/2 C5/2 D5/4 B4/4  C5/2 B4/2 A4/4 -/4 E4/2 G#4/2
           A4/2 A5/2 G5/2 A5/2 E5/4 C5/4  D5/2 E5/2 F5/4 E5/2 D5/2 C5/4
           B4/2 C5/2 D5/4 G5/4 F5/2 E5/2  E5/8 -/4 E5/2 G#5/2`,
    drums: 'k.h.s.h.k.k.s.h.',
  },
  // Trick Tower: tense, D minor.
  music_trick_tower: {
    bpm: 140,
    chords: ['D', 'A#', 'C', 'A', 'D', 'A#', 'G', 'A'],
    quality: 'mMMMmMmM',
    lead: `D5/2 F5/2 A5/4 G5/2 F5/2 E5/4  D5/2 -/2 D5/2 F5/2 A#5/4 A5/4
           C5/2 E5/2 G5/4 F5/2 E5/2 D5/4  C#5/4 E5/4 A5/8
           D6/4 C6/2 A5/2 F5/4 D5/4  A#5/4 A5/2 G5/2 F5/4 D5/4
           G5/2 A5/2 A#5/4 A5/2 G5/2 F5/4  E5/4 C#5/4 A4/8`,
    drums: 'k.h.s.h.k.h.s.hk',
  },
  // York New City: night, E minor.
  music_yorknew: {
    bpm: 120,
    chords: ['E', 'A', 'B', 'E', 'C', 'D', 'B', 'E'],
    quality: 'mmMmMMMm',
    lead: `B4/2 E5/2 G5/2 B5/6 A5/2 G5/2  A5/4 C6/2 B5/2 A5/4 E5/4
           F#5/2 A5/2 B5/4 D#5/4 F#5/4  E5/12 -/4
           G5/2 E5/2 C5/4 G5/2 A5/2 B5/4  A5/2 F#5/2 D5/4 A5/2 B5/2 C6/4
           B5/4 A5/4 F#5/4 D#5/4  E5/8 B4/4 -/4`,
    drums: 'k...h.s.k.k.h.s.',
    leadWave: 'pulse50',
  },
  // Whale Island: bright, G major.
  music_whale_island: {
    bpm: 132,
    chords: ['G', 'C', 'D', 'G', 'E', 'C', 'D', 'G'],
    quality: 'MMMMmMMM',
    lead: `G5/2 B5/2 D6/4 B5/2 G5/2 D5/4  E5/2 G5/2 C6/4 B5/2 A5/2 G5/4
           F#5/2 A5/2 D6/4 C6/2 B5/2 A5/4  G5/8 D5/4 B4/4
           E5/4 G5/4 B5/4 E6/4  C6/2 B5/2 A5/4 G5/4 E5/4
           D5/2 F#5/2 A5/4 C6/4 B5/2 A5/2  G5/12 -/4`,
    drums: 'k.hhs.h.k.hhs.hh',
    leadWave: 'pulse50',
  },
  // East Gorteau palace: dark, F minor.
  music_palace: {
    bpm: 116,
    chords: ['F', 'C#', 'D#', 'C', 'F', 'C#', 'A#', 'C'],
    quality: 'mMMMmMmM',
    lead: `F5/4 G#5/4 C6/6 A#5/2  G#5/4 F5/4 C#5/8
           D#5/4 G5/4 A#5/4 G#5/2 G5/2  E5/8 C5/8
           F5/2 G5/2 G#5/4 C6/4 C#6/4  C6/4 G#5/4 F5/8
           A#4/2 C#5/2 F5/4 A#5/4 G#5/2 G5/2  G5/4 E5/4 C5/8`,
    drums: 'k.....s.k.k...s.',
  },
  // Meteor City: gritty, B minor.
  music_meteor_city: {
    bpm: 136,
    chords: ['B', 'G', 'A', 'F#', 'B', 'G', 'E', 'F#'],
    quality: 'mMMMmMmM',
    lead: `B4/2 D5/2 F#5/4 E5/2 D5/2 C#5/4  B4/4 -/2 B4/2 D5/2 E5/2 F#5/4
           G5/4 F#5/2 E5/2 D5/4 B4/4  A4/2 C#5/2 E5/4 F#5/8
           B5/4 A5/2 F#5/2 D5/4 F#5/4  G5/2 F#5/2 E5/2 D5/2 B4/8
           E5/2 G5/2 B5/4 A5/2 G5/2 E5/4  F#5/4 C#5/4 F#4/8`,
    drums: 'k.h.s.hkk.h.s.h.',
  },
  // Phantom Troupe hideout: dark and slow, C minor.
  music_hideout: {
    bpm: 112,
    chords: ['C', 'G#', 'D#', 'G', 'C', 'F', 'G#', 'G'],
    quality: 'mMMMmmMM',
    lead: `C5/4 D#5/4 G5/6 F5/2  D#5/4 D5/4 C5/8
           G#4/2 C5/2 D#5/4 G#5/4 G5/4  G5/4 F5/2 D#5/2 D5/8
           C6/4 A#5/2 G#5/2 G5/4 D#5/4  F5/4 G#5/4 C6/4 A#5/4
           G#5/2 G5/2 F5/2 D#5/2 F5/4 G#5/4  G5/4 D5/4 B4/8`,
    drums: 'k.......s...k.h.',
  },
  // Greed Island: adventurous, D major.
  music_greed_island: {
    bpm: 138,
    chords: ['D', 'A', 'B', 'G', 'D', 'A', 'G', 'A'],
    quality: 'MMmMMMMM',
    lead: `D5/2 F#5/2 A5/4 F#5/2 A5/2 D6/4  C#6/4 A5/2 E5/2 A5/8
           B5/2 A5/2 F#5/4 D5/2 F#5/2 B5/4  G5/4 B5/4 D6/4 B5/4
           A5/2 D6/2 A5/2 F#5/2 D5/4 F#5/4  E5/2 A5/2 C#6/4 B5/2 A5/2 E5/4
           G5/2 F#5/2 E5/2 D5/2 G5/4 B5/4  A5/8 E5/4 C#5/4`,
    drums: 'k.hhs.h.k.hhs.h.',
    leadWave: 'pulse50',
  },
  // Chimera Ant nest: menacing, G minor.
  music_ant_nest: {
    bpm: 124,
    chords: ['G', 'D#', 'A#', 'D', 'G', 'C', 'D#', 'D'],
    quality: 'mMMMmmMM',
    lead: `G4/4 A#4/4 D5/6 C5/2  A#4/2 A4/2 G4/4 D5/8
           D#5/4 G5/4 A#5/4 G5/4  F#5/4 A5/4 D5/8
           G5/2 A#5/2 D6/4 C6/2 A#5/2 A5/4  C5/4 D#5/4 G5/4 C6/4
           A#5/4 G5/2 D#5/2 C5/4 G4/4  F#4/4 A4/4 D5/8`,
    drums: 'k..k..s.k.k...s.',
  },
  // Results: short victory fanfare, C major.
  music_victory: {
    bpm: 140,
    chords: ['C', 'F', 'G', 'C'],
    quality: 'MMMM',
    lead: 'G4/2 C5/2 E5/2 G5/6 E5/2 G5/2  A5/4 F5/4 C6/8  B5/2 A5/2 G5/2 F5/2 E5/4 D5/4  C5/12 -/4',
    drums: 'k...s...k.k.s...',
    leadWave: 'pulse50',
  },
};

/* ---------------- Sound effects ---------------- */

const SFX: Record<string, Voice[]> = {
  sfx_swing_light: [{ wave: 'noise', f0: 9000, f1: 4000, dur: 0.07, vol: 0.25, hold: 0.2 }],
  sfx_swing_heavy: [{ wave: 'noise', f0: 5000, f1: 1500, dur: 0.16, vol: 0.3, hold: 0.3 }],
  sfx_hit_light: [
    { wave: 'pulse50', f0: 320, f1: 110, dur: 0.08, vol: 0.35, hold: 0.2 },
    { wave: 'noise', f0: 7000, dur: 0.06, vol: 0.25, hold: 0.1 },
  ],
  sfx_hit_heavy: [
    { wave: 'pulse50', f0: 220, f1: 55, dur: 0.2, vol: 0.45, hold: 0.25 },
    { wave: 'noise', f0: 4000, f1: 800, dur: 0.18, vol: 0.35, hold: 0.15 },
  ],
  sfx_block: [
    { wave: 'pulse25', f0: 1250, f1: 1100, dur: 0.07, vol: 0.18, hold: 0.2 },
    { wave: 'pulse25', f0: 1760, f1: 1500, dur: 0.07, vol: 0.12, hold: 0.2 },
    { wave: 'noise', f0: 10000, dur: 0.03, vol: 0.15, hold: 0.1 },
  ],
  sfx_grab: [{ wave: 'pulse25', f0: 380, f1: 620, dur: 0.07, vol: 0.25, hold: 0.4 }],
  sfx_throw: [
    { wave: 'sine', f0: 140, f1: 45, dur: 0.25, vol: 0.6, hold: 0.3 },
    { wave: 'noise', f0: 2500, f1: 500, dur: 0.2, vol: 0.3, hold: 0.2 },
  ],
  sfx_tech: [
    { wave: 'pulse25', f0: 1500, dur: 0.06, vol: 0.2, hold: 0.3 },
    { wave: 'pulse25', f0: 1000, dur: 0.1, vol: 0.2, hold: 0.3, delay: 0.06 },
  ],
  sfx_guard_crush: [
    { wave: 'noise', f0: 9000, f1: 2000, dur: 0.45, vol: 0.35, hold: 0.1 },
    { wave: 'pulse25', f0: 1400, f1: 180, dur: 0.45, vol: 0.25, hold: 0.2 },
  ],
  sfx_jump: [{ wave: 'pulse50', f0: 280, f1: 560, dur: 0.08, vol: 0.12, hold: 0.4 }],
  sfx_land: [{ wave: 'noise', f0: 1500, f1: 600, dur: 0.05, vol: 0.18, hold: 0.2 }],
  sfx_projectile: [
    { wave: 'pulse25', f0: 220, f1: 880, dur: 0.22, vol: 0.2, hold: 0.5, vibrato: 0.03 },
  ],
  sfx_clash: [
    { wave: 'noise', f0: 8000, dur: 0.15, vol: 0.3, hold: 0.1 },
    { wave: 'pulse12', f0: 2100, dur: 0.25, vol: 0.15, hold: 0.2 },
  ],
  sfx_ko: [
    { wave: 'noise', f0: 3000, f1: 300, dur: 0.9, vol: 0.4, hold: 0.1 },
    { wave: 'sine', f0: 90, f1: 35, dur: 0.9, vol: 0.6, hold: 0.2 },
  ],
  sfx_menu_move: [{ wave: 'pulse50', f0: 880, dur: 0.04, vol: 0.15, hold: 0.5 }],
  sfx_menu_select: [
    { wave: 'pulse50', f0: 660, dur: 0.06, vol: 0.18, hold: 0.6 },
    { wave: 'pulse50', f0: 990, dur: 0.1, vol: 0.18, hold: 0.6, delay: 0.06 },
  ],
  sfx_menu_back: [
    { wave: 'pulse50', f0: 660, dur: 0.06, vol: 0.15, hold: 0.6 },
    { wave: 'pulse50', f0: 440, dur: 0.1, vol: 0.15, hold: 0.6, delay: 0.06 },
  ],
  sfx_round: ['C5', 'E5', 'G5', 'C6'].map((n, i) => ({
    wave: 'pulse25' as Wave,
    f0: freq(n),
    dur: 0.12,
    vol: 0.2,
    hold: 0.6,
    delay: i * 0.08,
  })),
  sfx_fight: [
    ...['C5', 'G5', 'C6'].map((n) => ({
      wave: 'pulse50' as Wave,
      f0: freq(n),
      dur: 0.4,
      vol: 0.13,
      hold: 0.5,
    })),
    { wave: 'noise', f0: 6000, dur: 0.2, vol: 0.2, hold: 0.1 },
  ],
  sfx_aura: [
    { wave: 'pulse12', f0: 180, f1: 420, dur: 0.5, vol: 0.18, hold: 0.7, vibrato: 0.04 },
    { wave: 'noise', f0: 3000, f1: 6000, dur: 0.5, vol: 0.08, hold: 0.6 },
  ],
  sfx_stock: [
    { wave: 'pulse25', f0: freq('E6'), dur: 0.08, vol: 0.18, hold: 0.5 },
    { wave: 'pulse25', f0: freq('B6'), dur: 0.14, vol: 0.18, hold: 0.5, delay: 0.07 },
  ],
  sfx_hatsu: [
    { wave: 'noise', f0: 1500, f1: 9000, dur: 0.5, vol: 0.25, hold: 0.6 },
    ...['A4', 'E5', 'A5'].map((n) => ({
      wave: 'pulse50' as Wave,
      f0: freq(n),
      dur: 0.7,
      vol: 0.11,
      hold: 0.6,
      delay: 0.25,
      vibrato: 0.01,
    })),
  ],
  sfx_ko_strike: [
    { wave: 'pulse25', f0: 120, f1: 520, dur: 0.25, vol: 0.25, hold: 0.6 },
    { wave: 'noise', f0: 2000, f1: 8000, dur: 0.25, vol: 0.15, hold: 0.5 },
  ],
  sfx_armor: [
    { wave: 'pulse25', f0: 160, f1: 120, dur: 0.12, vol: 0.3, hold: 0.4 },
    { wave: 'noise', f0: 1200, dur: 0.08, vol: 0.2, hold: 0.2 },
  ],
  sfx_pull: [{ wave: 'pulse12', f0: 900, f1: 200, dur: 0.25, vol: 0.2, hold: 0.5 }],
  sfx_steal: [
    { wave: 'pulse25', f0: freq('A5'), f1: freq('D5'), dur: 0.2, vol: 0.16, hold: 0.5 },
    {
      wave: 'pulse25',
      f0: freq('D5'),
      f1: freq('A5'),
      dur: 0.2,
      vol: 0.16,
      hold: 0.5,
      delay: 0.12,
    },
  ],
  sfx_timeover: ['G5', 'E5', 'C5'].map((n, i) => ({
    wave: 'pulse25' as Wave,
    f0: freq(n),
    dur: 0.16,
    vol: 0.2,
    hold: 0.6,
    delay: i * 0.14,
  })),
};

/* ---------------- Output ---------------- */

function wav(buf: Float32Array): Buffer {
  // Normalise peaks to -1 dB and write 16-bit mono PCM.
  const peak = buf.reduce((m, v) => Math.max(m, Math.abs(v)), 0) || 1;
  const gain = Math.min(1, 0.89 / peak);
  const data = Buffer.alloc(buf.length * 2);
  buf.forEach((v, i) =>
    data.writeInt16LE(Math.round(Math.max(-1, Math.min(1, v * gain)) * 32767), i * 2),
  );
  const head = Buffer.alloc(44);
  head.write('RIFF', 0);
  head.writeUInt32LE(36 + data.length, 4);
  head.write('WAVEfmt ', 8);
  head.writeUInt32LE(16, 16);
  head.writeUInt16LE(1, 20);
  head.writeUInt16LE(1, 22);
  head.writeUInt32LE(RATE, 24);
  head.writeUInt32LE(RATE * 2, 28);
  head.writeUInt16LE(2, 32);
  head.writeUInt16LE(16, 34);
  head.write('data', 36);
  head.writeUInt32LE(data.length, 40);
  return Buffer.concat([head, data]);
}

function encode(name: string, buf: Float32Array): void {
  const src = join(TMP, `${name}.wav`);
  writeFileSync(src, wav(buf));
  const quiet = ['-hide_banner', '-loglevel', 'error', '-y', '-i', src];
  execFileSync('ffmpeg', [...quiet, '-c:a', 'libvorbis', '-q:a', '3', join(OUT, `${name}.ogg`)]);
  execFileSync('ffmpeg', [...quiet, '-c:a', 'libmp3lame', '-q:a', '5', join(OUT, `${name}.mp3`)]);
}

mkdirSync(OUT, { recursive: true });
mkdirSync(TMP, { recursive: true });
for (const [name, song] of Object.entries(SONGS)) {
  const buf = renderSong(song);
  encode(name, buf);
  console.log(`${name}: ${(buf.length / RATE).toFixed(1)}s`);
}
for (const [name, voices] of Object.entries(SFX)) {
  const len = Math.max(...voices.map((v) => (v.delay ?? 0) + v.dur)) + 0.02;
  const buf = new Float32Array(Math.ceil(len * RATE));
  for (const v of voices) render(buf, 0, v);
  encode(name, buf);
}
console.log(`${Object.keys(SFX).length} sound effects`);
rmSync(TMP, { recursive: true, force: true });
