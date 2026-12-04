/**
 * Plays music and sound effects from public/audio (made by scripts/make-audio.ts).
 *
 * Browsers only allow sound after the player presses a key or clicks, so the engine starts
 * silent and wakes up on the first input. Files load on first use.
 */

export type SoundName =
  | 'swing_light'
  | 'swing_heavy'
  | 'hit_light'
  | 'hit_heavy'
  | 'block'
  | 'grab'
  | 'throw'
  | 'tech'
  | 'guard_crush'
  | 'jump'
  | 'land'
  | 'projectile'
  | 'clash'
  | 'ko'
  | 'menu_move'
  | 'menu_select'
  | 'menu_back'
  | 'round'
  | 'fight'
  | 'timeover'
  | 'aura'
  | 'stock'
  | 'hatsu'
  | 'ko_strike'
  | 'armor'
  | 'pull'
  | 'steal';

export type MusicName =
  | 'title'
  | 'select'
  | 'heavens_arena'
  | 'trick_tower'
  | 'yorknew'
  | 'whale_island'
  | 'palace'
  | 'meteor_city'
  | 'hideout'
  | 'greed_island'
  | 'ant_nest'
  | 'victory';

export interface AudioSettings {
  music: number;
  sfx: number;
  muted: boolean;
}

const STORAGE_KEY = 'hunter-px-hunter.audio.v1';

export class AudioEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private readonly buffers = new Map<string, Promise<AudioBuffer | null>>();
  private current: { name: MusicName; source: AudioBufferSourceNode; gain: GainNode } | null = null;
  private wanted: MusicName | null = null;
  private readonly ext: string;
  readonly settings: AudioSettings = loadSettings();

  constructor(target: Window = window) {
    const probe = typeof Audio !== 'undefined' ? new Audio() : null;
    this.ext = probe?.canPlayType('audio/ogg; codecs="vorbis"') ? 'ogg' : 'mp3';
    const wake = (): void => this.unlock();
    target.addEventListener('keydown', wake);
    target.addEventListener('pointerdown', wake);
  }

  /** Creates the audio context on the first player input. */
  private unlock(): void {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') void this.ctx.resume();
      return;
    }
    try {
      this.ctx = new AudioContext();
    } catch {
      return;
    }
    this.master = this.ctx.createGain();
    this.musicGain = this.ctx.createGain();
    this.sfxGain = this.ctx.createGain();
    this.musicGain.connect(this.master);
    this.sfxGain.connect(this.master);
    this.master.connect(this.ctx.destination);
    this.applySettings();
    if (this.wanted) this.music(this.wanted);
  }

  private load(name: string): Promise<AudioBuffer | null> {
    const ctx = this.ctx;
    if (!ctx) return Promise.resolve(null);
    let p = this.buffers.get(name);
    if (!p) {
      p = fetch(`${import.meta.env.BASE_URL}audio/${name}.${this.ext}`)
        .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(r.statusText))))
        .then((data) => ctx.decodeAudioData(data))
        .catch((e: unknown) => {
          console.warn(`Sound ${name} failed to load`, e);
          return null;
        });
      this.buffers.set(name, p);
    }
    return p;
  }

  /** Plays a sound effect. `pan` from -1 (left) to 1 (right). */
  play(name: SoundName, volume = 1, pan = 0): void {
    const ctx = this.ctx;
    const out = this.sfxGain;
    if (!ctx || !out) return;
    void this.load(`sfx_${name}`).then((buffer) => {
      if (!buffer) return;
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      const gain = ctx.createGain();
      gain.gain.value = volume;
      const panner = ctx.createStereoPanner();
      panner.pan.value = Math.max(-1, Math.min(1, pan));
      src.connect(gain).connect(panner).connect(out);
      src.start();
    });
  }

  /** Switches the looping music track, fading the old one out. Same track = no change. */
  music(name: MusicName | null): void {
    this.wanted = name;
    const ctx = this.ctx;
    const out = this.musicGain;
    if (!ctx || !out) return;
    if (this.current?.name === name) return;
    const old = this.current;
    this.current = null;
    if (old) {
      old.gain.gain.setTargetAtTime(0, ctx.currentTime, 0.15);
      old.source.stop(ctx.currentTime + 0.8);
    }
    if (!name) return;
    void this.load(`music_${name}`).then((buffer) => {
      if (!buffer || this.wanted !== name || this.current) return;
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.loop = name !== 'victory';
      const gain = ctx.createGain();
      gain.gain.value = 1;
      source.connect(gain).connect(out);
      source.start();
      this.current = { name, source, gain };
    });
  }

  toggleMute(): void {
    this.settings.muted = !this.settings.muted;
    this.applySettings();
  }

  setVolume(kind: 'music' | 'sfx', value: number): void {
    this.settings[kind] = Math.max(0, Math.min(1, value));
    this.applySettings();
  }

  private applySettings(): void {
    if (this.master) this.master.gain.value = this.settings.muted ? 0 : 1;
    if (this.musicGain) this.musicGain.gain.value = this.settings.music * 0.6;
    if (this.sfxGain) this.sfxGain.gain.value = this.settings.sfx;
    saveSettings(this.settings);
  }
}

function loadSettings(): AudioSettings {
  const defaults: AudioSettings = { music: 0.8, sfx: 0.9, muted: false };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...defaults, ...(JSON.parse(raw) as Partial<AudioSettings>) } : defaults;
  } catch {
    return defaults;
  }
}

function saveSettings(s: AudioSettings): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
  } catch {
    // Storage unavailable: settings last for this session.
  }
}
