/**
 * Draws placeholder sprite sheets for every fighter until real art exists.
 *
 *   node scripts/make-placeholder-sprites.ts
 *
 * Each fighter becomes a simple mannequin at their real height and width. Attack frames reach
 * exactly to the move's hitbox, so what you see matches what hits. Writes the atlas image to
 * public/sprites/<id>.png and the frame table to src/data/sprites/<id>.json.
 *
 * Sheets made from real art (no `"placeholder": true`) are never overwritten.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { AnimDef, Box, FighterDef, FrameDef, MoveDef, SheetDef } from '../src/sim/types.ts';
import { createImage, encodePng, opaqueBounds, blit, type Image } from './lib/png.ts';
import { shelfPack } from './lib/pack.ts';

const ROOT = new URL('..', import.meta.url).pathname;
const FIGHTERS = join(ROOT, 'src/data/fighters');
const SHEETS = join(ROOT, 'src/data/sprites');
const IMAGES = join(ROOT, 'public/sprites');
const ATLAS_WIDTH = 512;

type RGBA = [number, number, number, number];
type Vec = [number, number];

interface Palette {
  outfit: RGBA;
  sleeve: RGBA;
  legs: RGBA;
  skin: RGBA;
  hair: RGBA;
  hairTip: RGBA;
  outline: RGBA;
  fx: RGBA;
}

const hex = (h: string, a = 255): RGBA => [
  parseInt(h.slice(1, 3), 16),
  parseInt(h.slice(3, 5), 16),
  parseInt(h.slice(5, 7), 16),
  a,
];

const PALETTES: Record<string, Palette> = {
  gon: {
    outfit: hex('#3f9d4a'),
    sleeve: hex('#3f9d4a'),
    legs: hex('#2f7a39'),
    skin: hex('#f1c49a'),
    hair: hex('#1a1a1a'),
    hairTip: hex('#2e6b35'),
    outline: hex('#14210f'),
    fx: hex('#ffe066'),
  },
  killua: {
    outfit: hex('#eceef6'),
    sleeve: hex('#2b3466'),
    legs: hex('#5a3d7a'),
    skin: hex('#f6dcc6'),
    hair: hex('#e9eef7'),
    hairTip: hex('#c9d2e6'),
    outline: hex('#191a2b'),
    fx: hex('#bcd8ff'),
  },
};

Object.assign(PALETTES, {
  kurapika: {
    outfit: hex('#3e5fb8'),
    sleeve: hex('#e8e2cf'),
    legs: hex('#2c3f7a'),
    skin: hex('#f4d2b0'),
    hair: hex('#f2d36b'),
    hairTip: hex('#d9b84a'),
    outline: hex('#141b33'),
    fx: hex('#c8a2ff'),
  },
  leorio: {
    outfit: hex('#3a3a46'),
    sleeve: hex('#3a3a46'),
    legs: hex('#2a2a33'),
    skin: hex('#e9c29a'),
    hair: hex('#1b1b1b'),
    hairTip: hex('#1b1b1b'),
    outline: hex('#0f0f14'),
    fx: hex('#9ee6a8'),
  },
  hisoka: {
    outfit: hex('#e9e0f0'),
    sleeve: hex('#e9e0f0'),
    legs: hex('#7a4aa0'),
    skin: hex('#f6dcc6'),
    hair: hex('#d9467a'),
    hairTip: hex('#ff6a9a'),
    outline: hex('#2a1030'),
    fx: hex('#ff7ac8'),
  },
  chrollo: {
    outfit: hex('#1c1c26'),
    sleeve: hex('#1c1c26'),
    legs: hex('#2a2a36'),
    skin: hex('#f1d6bf'),
    hair: hex('#0e0e12'),
    hairTip: hex('#e8e8f0'),
    outline: hex('#050508'),
    fx: hex('#b0b8ff'),
  },
  uvogin: {
    outfit: hex('#7a5230'),
    sleeve: hex('#c99a6a'),
    legs: hex('#4a3420'),
    skin: hex('#c99a6a'),
    hair: hex('#5a3a1c'),
    hairTip: hex('#7a5230'),
    outline: hex('#20140a'),
    fx: hex('#ffb35a'),
  },
  netero: {
    outfit: hex('#e8e4d8'),
    sleeve: hex('#e8e4d8'),
    legs: hex('#c9c3b2'),
    skin: hex('#e6c49e'),
    hair: hex('#e6c49e'),
    hairTip: hex('#f4f4f4'),
    outline: hex('#2a261c'),
    fx: hex('#ffe9a8'),
  },
  nobunaga: {
    outfit: hex('#4a4a5e'),
    sleeve: hex('#4a4a5e'),
    legs: hex('#2e2e3c'),
    skin: hex('#e6c09a'),
    hair: hex('#1a1a1a'),
    hairTip: hex('#1a1a1a'),
    outline: hex('#101018'),
    fx: hex('#a8c8ff'),
  },
  feitan: {
    outfit: hex('#1e2230'),
    sleeve: hex('#1e2230'),
    legs: hex('#2a2e3e'),
    skin: hex('#f0d8c4'),
    hair: hex('#141418'),
    hairTip: hex('#2a2a3a'),
    outline: hex('#08080c'),
    fx: hex('#ff6a3a'),
  },
  machi: {
    outfit: hex('#4a3a5a'),
    sleeve: hex('#4a3a5a'),
    legs: hex('#3a3046'),
    skin: hex('#f4d8c0'),
    hair: hex('#f0a8c8'),
    hairTip: hex('#d888b0'),
    outline: hex('#1a1020'),
    fx: hex('#ffb0d8'),
  },
  phinks: {
    outfit: hex('#202a4a'),
    sleeve: hex('#202a4a'),
    legs: hex('#1a2240'),
    skin: hex('#e8c4a0'),
    hair: hex('#e8d070'),
    hairTip: hex('#c8b050'),
    outline: hex('#0a0e1c'),
    fx: hex('#ffd28a'),
  },
  shalnark: {
    outfit: hex('#3a6a4a'),
    sleeve: hex('#3a6a4a'),
    legs: hex('#5a4a36'),
    skin: hex('#f4d6b8'),
    hair: hex('#f0d878'),
    hairTip: hex('#d8c060'),
    outline: hex('#10201a'),
    fx: hex('#9affd0'),
  },
  franklin: {
    outfit: hex('#4a3a3a'),
    sleeve: hex('#4a3a3a'),
    legs: hex('#2e2626'),
    skin: hex('#c8b8a8'),
    hair: hex('#1a1a1a'),
    hairTip: hex('#1a1a1a'),
    outline: hex('#140e0e'),
    fx: hex('#ff9a5a'),
  },
  shizuku: {
    outfit: hex('#1e1e2a'),
    sleeve: hex('#1e1e2a'),
    legs: hex('#2a2a3a'),
    skin: hex('#f4dcc8'),
    hair: hex('#141418'),
    hairTip: hex('#141418'),
    outline: hex('#06060a'),
    fx: hex('#d8b0ff'),
  },
  pakunoda: {
    outfit: hex('#2a2a3a'),
    sleeve: hex('#2a2a3a'),
    legs: hex('#1e1e2a'),
    skin: hex('#f0d2b8'),
    hair: hex('#e8c060'),
    hairTip: hex('#c8a048'),
    outline: hex('#0a0a12'),
    fx: hex('#ffe0a0'),
  },
  bonolenov: {
    outfit: hex('#d8cfb0'),
    sleeve: hex('#d8cfb0'),
    legs: hex('#b8ae90'),
    skin: hex('#d8cfb0'),
    hair: hex('#d8cfb0'),
    hairTip: hex('#b8ae90'),
    outline: hex('#3a3020'),
    fx: hex('#c0a0ff'),
  },
  kortopi: {
    outfit: hex('#a8a8b4'),
    sleeve: hex('#a8a8b4'),
    legs: hex('#8a8a98'),
    skin: hex('#a8a8b4'),
    hair: hex('#b8b8c4'),
    hairTip: hex('#c8c8d4'),
    outline: hex('#2a2a34'),
    fx: hex('#b0ffb0'),
  },
  kalluto: {
    outfit: hex('#b48ac8'),
    sleeve: hex('#b48ac8'),
    legs: hex('#8a6a9a'),
    skin: hex('#f6e0d0'),
    hair: hex('#141418'),
    hairTip: hex('#141418'),
    outline: hex('#24142c'),
    fx: hex('#e6d0ff'),
  },
  pitou: {
    outfit: hex('#e8e4ee'),
    sleeve: hex('#e8e4ee'),
    legs: hex('#6a4a3a'),
    skin: hex('#f6e4d8'),
    hair: hex('#f0f0f4'),
    hairTip: hex('#d8d0e8'),
    outline: hex('#2a2030'),
    fx: hex('#d8a0ff'),
  },
  pouf: {
    outfit: hex('#d8d0e8'),
    sleeve: hex('#d8d0e8'),
    legs: hex('#b0a8c4'),
    skin: hex('#f4e0d0'),
    hair: hex('#f0d070'),
    hairTip: hex('#e0b850'),
    outline: hex('#2a2030'),
    fx: hex('#ffd0f0'),
  },
  youpi: {
    outfit: hex('#a06a50'),
    sleeve: hex('#a06a50'),
    legs: hex('#5a3a2a'),
    skin: hex('#a06a50'),
    hair: hex('#e8e0d0'),
    hairTip: hex('#d0c8b8'),
    outline: hex('#2a1410'),
    fx: hex('#ff5a5a'),
  },
  meruem: {
    outfit: hex('#2a4a3a'),
    sleeve: hex('#6a9a7a'),
    legs: hex('#2a4a3a'),
    skin: hex('#9ab8a0'),
    hair: hex('#2a4a3a'),
    hairTip: hex('#4a7a5a'),
    outline: hex('#0a1a12'),
    fx: hex('#8affb0'),
  },
  bisky: {
    outfit: hex('#e8a0c0'),
    sleeve: hex('#f4f0f4'),
    legs: hex('#e8a0c0'),
    skin: hex('#f8e0d0'),
    hair: hex('#f0d878'),
    hairTip: hex('#e8c860'),
    outline: hex('#3a1a2a'),
    fx: hex('#ffd0e8'),
  },
} satisfies Record<string, Palette>);

function paletteFor(def: FighterDef): Palette {
  return (
    PALETTES[def.id] ?? {
      outfit: hex(def.color),
      sleeve: hex(def.color),
      legs: hex('#444444'),
      skin: hex('#f1c49a'),
      hair: hex('#222222'),
      hairTip: hex('#222222'),
      outline: hex('#111111'),
      fx: hex('#ffffff'),
    }
  );
}

/* ---------------- Raster drawing ---------------- */

class Canvas {
  readonly img: Image;
  readonly w: number;
  readonly h: number;
  /** Drawing origin: the fighter's feet. Points are given with y up. */
  readonly ox: number;
  readonly oy: number;
  /** Rotation in degrees around the origin (for lying and tumbling poses). */
  readonly rot: number;
  readonly lift: number;

  constructor(w: number, h: number, ox: number, oy: number, rot = 0, lift = 0) {
    this.w = w;
    this.h = h;
    this.ox = ox;
    this.oy = oy;
    this.rot = rot;
    this.lift = lift;
    this.img = createImage(w, h);
  }

  private map([x, y]: Vec): Vec {
    const r = (this.rot * Math.PI) / 180;
    const rx = x * Math.cos(r) - y * Math.sin(r);
    const ry = x * Math.sin(r) + y * Math.cos(r);
    return [this.ox + rx, this.oy - ry - this.lift];
  }

  private plot(x: number, y: number, c: RGBA): void {
    const ix = Math.round(x);
    const iy = Math.round(y);
    if (ix < 0 || iy < 0 || ix >= this.w || iy >= this.h) return;
    this.img.data.set(c, (iy * this.w + ix) * 4);
  }

  disc(p: Vec, r: number, c: RGBA, top = false): void {
    const [cx, cy] = this.map(p);
    for (let y = -r; y <= r; y++) {
      for (let x = -r; x <= r; x++) {
        if (x * x + y * y <= r * r + r * 0.6 && (!top || y <= 0)) this.plot(cx + x, cy + y, c);
      }
    }
  }

  line(a: Vec, b: Vec, thick: number, c: RGBA): void {
    const steps = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) * 2));
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      this.disc([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], thick / 2, c);
    }
  }

  /** Adds a 1-pixel outline around everything drawn so far. */
  outline(c: RGBA): void {
    const src = this.img.data.slice();
    const alpha = (x: number, y: number): number =>
      x < 0 || y < 0 || x >= this.w || y >= this.h ? 0 : (src[(y * this.w + x) * 4 + 3] as number);
    for (let y = 0; y < this.h; y++) {
      for (let x = 0; x < this.w; x++) {
        if (alpha(x, y)) continue;
        if (alpha(x - 1, y) || alpha(x + 1, y) || alpha(x, y - 1) || alpha(x, y + 1)) {
          this.img.data.set(c, (y * this.w + x) * 4);
        }
      }
    }
  }
}

/* ---------------- The mannequin ---------------- */

interface Pose {
  crouch?: number;
  lean?: number;
  armF?: number;
  armB?: number;
  footF?: Vec;
  footB?: Vec;
  /** Attack: a limb reaching to this point (relative to the feet). */
  reach?: Vec;
  /** Tucked legs for jumps and air attacks. */
  tuck?: boolean;
  rot?: number;
  lift?: number;
  /** Raised arm for the victory pose. */
  cheer?: boolean;
}

function dir(deg: number, len: number, from: Vec): Vec {
  const r = (deg * Math.PI) / 180;
  return [from[0] + Math.cos(r) * len, from[1] + Math.sin(r) * len];
}

function drawFighter(def: FighterDef, pal: Palette, pose: Pose, fw: number, fh: number): Canvas {
  const H = def.height;
  const W = def.width;
  const cv = new Canvas(fw, fh, Math.round(fw / 2), fh - 2, pose.rot ?? 0, pose.lift ?? 0);
  const crouch = pose.crouch ?? 0;
  const legLen = H * 0.46;
  const hip: Vec = [(pose.lean ?? 0) * H * 0.1, legLen * (1 - 0.42 * crouch)];
  const torso = H * 0.3;
  const shoulder: Vec = [hip[0] + (pose.lean ?? 0) * H * 0.18, hip[1] + torso];
  const headR = Math.max(4, Math.round(H * 0.115));
  const head: Vec = [shoulder[0] + (pose.lean ?? 0) * 2, shoulder[1] + headR + 1];
  const limb = Math.max(3, Math.round(W * 0.32));
  const armLen = H * 0.3;

  const footF: Vec = pose.tuck
    ? [hip[0] + W * 0.5, hip[1] - legLen * 0.5]
    : (pose.footF ?? [W * 0.45, 0]);
  const footB: Vec = pose.tuck
    ? [hip[0] - W * 0.3, hip[1] - legLen * 0.45]
    : (pose.footB ?? [-W * 0.45, 0]);
  const kick = pose.reach && pose.reach[1] < hip[1] * 0.9;
  const punch = pose.reach && !kick;

  // Back limbs first, then body, then front limbs.
  cv.line(shoulder, dir(pose.armB ?? -110, armLen, shoulder), limb, pal.sleeve);
  cv.line(hip, footB, limb + 1, pal.legs);
  cv.line(hip, kick && pose.reach ? pose.reach : footF, limb + 1, pal.legs);
  if (kick && pose.reach) cv.disc(pose.reach, limb * 0.8, pal.skin);
  cv.line(hip, shoulder, Math.max(5, W * 0.85), pal.outfit);
  cv.disc(head, headR, pal.skin);
  cv.disc([head[0], head[1] + 1], headR, pal.hair, true);
  cv.disc([head[0] - headR * 0.6, head[1] + headR * 0.9], Math.max(1, headR * 0.45), pal.hairTip);
  cv.disc([head[0] + headR * 0.4, head[1] - headR * 0.15], 1, pal.outline);
  const hand =
    punch && pose.reach ? pose.reach : dir(pose.cheer ? 45 : (pose.armF ?? -30), armLen, shoulder);
  cv.line(shoulder, hand, limb, pal.sleeve);
  cv.disc(hand, limb * 0.7, pal.skin);
  cv.outline(pal.outline);
  return cv;
}

function drawProjectile(pal: Palette, kind: string, frame: number, size: number): Canvas {
  const cv = new Canvas(size * 2 + 6, size * 2 + 6, size + 3, size + 3);
  if (kind === 'yoyo') {
    cv.disc([0, size], size * 0.8, [160, 168, 184, 255]);
    cv.disc([0, size], size * 0.35, [90, 96, 110, 255]);
    cv.line([0, size], dir(frame * 90, size * 0.7, [0, size]), 1.5, [230, 236, 245, 255]);
  } else {
    const r = size * (0.8 + 0.12 * Math.sin((frame * Math.PI) / 2));
    cv.disc([0, size], r, [pal.fx[0], pal.fx[1], pal.fx[2], 255]);
    cv.disc([0, size], r * 0.55, [255, 255, 240, 255]);
  }
  cv.outline(pal.outline);
  return cv;
}

/* ---------------- Poses per animation ---------------- */

const wave = (i: number, n: number): number => Math.sin((i / n) * Math.PI * 2);

function basicAnims(
  def: FighterDef,
): Record<string, { fps?: number; loop?: boolean; poses: Pose[] }> {
  const W = def.width;
  const guard = { armF: -15, armB: -35 };
  return {
    idle: {
      fps: 6,
      loop: true,
      poses: [0, 1, 2, 3, 4, 5].map((i) => ({ ...guard, crouch: 0.06 + 0.04 * wave(i, 6) })),
    },
    walk: {
      fps: 10,
      loop: true,
      poses: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => ({
        ...guard,
        crouch: 0.05,
        footF: [W * 0.9 * wave(i, 8), Math.max(0, 3 * wave(i + 2, 8))] as Vec,
        footB: [-W * 0.9 * wave(i, 8), Math.max(0, -3 * wave(i + 2, 8))] as Vec,
      })),
    },
    dash: {
      fps: 14,
      loop: true,
      poses: [0, 1, 2, 3, 4, 5].map((i) => ({
        lean: 1.6,
        armF: -60,
        armB: -150,
        crouch: 0.15,
        footF: [W * 1.4 * wave(i, 6), Math.max(0, 5 * wave(i + 1.5, 6))] as Vec,
        footB: [-W * 1.4 * wave(i, 6), Math.max(0, -5 * wave(i + 1.5, 6))] as Vec,
      })),
    },
    backdash: {
      poses: [
        { lean: -1, armF: 10, armB: -20, tuck: true },
        { lean: -0.8, tuck: true },
        { lean: -0.4, crouch: 0.2 },
      ],
    },
    crouch: { poses: [{ ...guard, crouch: 0.45, footF: [W * 0.7, 0], footB: [-W * 0.7, 0] }] },
    jump: {
      poses: [
        { crouch: 0.35, armF: -60, armB: -120 },
        { tuck: true, armF: 60, armB: 120 },
        { tuck: true, armF: 30, armB: 150 },
        { armF: 20, armB: 160, footF: [W * 0.3, 0], footB: [-W * 0.4, 3] },
      ],
    },
    guard: {
      poses: [
        { armF: 70, armB: 80, crouch: 0.1, lean: -0.3 },
        { armF: 65, armB: 75, crouch: 0.12, lean: -0.4 },
      ],
    },
    guardLow: {
      poses: [
        { armF: 60, armB: 70, crouch: 0.45, lean: -0.3, footF: [W * 0.7, 0], footB: [-W * 0.7, 0] },
      ],
    },
    hit: {
      poses: [
        { lean: -1.2, armF: 140, armB: -160 },
        { lean: -0.8, armF: 120, armB: -150 },
      ],
    },
    launched: {
      poses: [
        { rot: 25, tuck: true, armF: 140 },
        { rot: 55, tuck: true, armF: 150 },
        { rot: 80, armF: 160 },
      ],
    },
    down: { poses: [{ rot: 90, lift: -2, armF: 170, armB: 190 }] },
    getup: {
      poses: [
        { rot: 60, tuck: true },
        { crouch: 0.5, armF: -80 },
        { crouch: 0.25, ...guard },
      ],
    },
    dizzy: {
      fps: 4,
      loop: true,
      poses: [0, 1, 2, 3].map((i) => ({
        lean: 0.5 * wave(i, 4),
        armF: -100,
        armB: -80,
        crouch: 0.15,
      })),
    },
    ren: {
      fps: 8,
      loop: true,
      poses: [0, 1].map((i) => ({ crouch: 0.3 + 0.04 * i, armF: -60, armB: -120, lean: -0.1 })),
    },
    ken: {
      poses: [
        {
          crouch: 0.12,
          armF: 50,
          armB: 60,
          footF: [def.width * 0.7, 0] as Vec,
          footB: [-def.width * 0.7, 0] as Vec,
        },
      ],
    },
    thrown: { poses: [{ lean: -1.4, tuck: true, armF: 150, armB: 170 }] },
    win: {
      fps: 6,
      loop: true,
      poses: [0, 1, 2, 3].map((i) => ({ cheer: true, armB: -60, crouch: 0.04 * (1 + wave(i, 4)) })),
    },
  };
}

function movePoses(move: MoveDef): Pose[] {
  const n = move.durations.length;
  const air = move.stance === 'air';
  const crouch = move.stance === 'crouch' ? 0.45 : 0.08;
  const active = (i: number): Box | null =>
    move.hits.find((h) => i >= h.frames[0] && i <= h.frames[1])?.box ?? null;
  const firstActive = move.hits.length
    ? Math.min(...move.hits.map((h) => h.frames[0]))
    : (move.projectile?.atFrame ?? 1);
  const shot = move.projectile;
  const target = (b: Box): Vec => [b[0] + b[2], b[1] + b[3] / 2];
  const reachFor = (i: number): Vec | undefined => {
    const b = active(i);
    if (b) {
      // Tall upward boxes (rising attacks) reach up instead of forward.
      return b[3] > b[2] * 1.5 ? [b[0] + b[2] * 0.6, b[1] + b[3] - 4] : target(b);
    }
    if (shot && i >= shot.atFrame && i <= shot.atFrame + 1) return [shot.offset[0], shot.offset[1]];
    return undefined;
  };
  const lastBox = move.hits.at(-1)?.box;
  return Array.from({ length: n }, (_, i) => {
    const reach = reachFor(i);
    const base: Pose = { crouch, tuck: air, armF: -20, armB: -40 };
    if (reach) return { ...base, reach, lean: 0.4 };
    if (i < firstActive) return { ...base, lean: -0.4, armF: -150, armB: -80 };
    // Recovery: pulling the limb back in.
    const t = (i - firstActive) / Math.max(1, n - firstActive);
    const from = lastBox ? target(lastBox) : shot ? shot.offset : undefined;
    return from && t < 0.5 ? { ...base, reach: [from[0] * (1 - t), from[1]], lean: 0.2 } : base;
  });
}

/** A hurtbox on the extended limb: shorter than the hitbox so the attack still wins at its tip. */
function limbHurt(def: FighterDef, pose: Pose): Box | undefined {
  if (!pose.reach) return undefined;
  const [tx, ty] = pose.reach;
  const body = def.width / 2;
  const len = (tx - body) * 0.7;
  if (len < 6) return undefined;
  return [Math.round(body), Math.round(ty - 4), Math.round(len), 8];
}

/* ---------------- Build one sheet ---------------- */

interface RawFrame {
  anim: string;
  img: Image;
  ax: number;
  ay: number;
  hurt?: Box;
}

function build(def: FighterDef): { sheet: SheetDef; atlas: Image } {
  const pal = paletteFor(def);
  const fw = Math.round(def.height * 2.6);
  const fh = Math.round(def.height * 1.6);
  const raws: RawFrame[] = [];
  const meta: Record<string, Omit<AnimDef, 'frames'>> = {};

  const add = (anim: string, cv: Canvas, hurt?: Box): void => {
    const b = opaqueBounds(cv.img);
    if (!b) throw new Error(`Empty frame in ${def.id}/${anim}`);
    const img = createImage(b.w, b.h);
    blit(cv.img, b.x, b.y, b.w, b.h, img, 0, 0);
    raws.push({ anim, img, ax: cv.ox - b.x, ay: cv.oy - b.y, ...(hurt ? { hurt } : {}) });
  };

  for (const [anim, a] of Object.entries(basicAnims(def))) {
    meta[anim] = { ...(a.fps ? { fps: a.fps } : {}), ...(a.loop ? { loop: true } : {}) };
    for (const pose of a.poses) add(anim, drawFighter(def, pal, pose, fw, fh));
  }
  for (const [id, move] of Object.entries(def.moves) as [string, MoveDef][]) {
    const anim = move.anim ?? id;
    meta[anim] = {};
    for (const pose of movePoses(move))
      add(anim, drawFighter(def, pal, pose, fw, fh), limbHurt(def, pose));
    if (move.projectile) {
      const pAnim = move.projectile.anim ?? `${id}_projectile`;
      meta[pAnim] = { fps: 12, loop: true };
      const size = Math.max(5, Math.round(move.projectile.box[3] / 2));
      const kind = def.id === 'killua' && id === 'specialN' ? 'yoyo' : 'orb';
      for (let i = 0; i < 4; i++) {
        const cv = drawProjectile(pal, kind, i, size);
        const b = opaqueBounds(cv.img);
        if (!b) continue;
        const img = createImage(b.w, b.h);
        blit(cv.img, b.x, b.y, b.w, b.h, img, 0, 0);
        // Projectile anchor = its centre (the projectile's position).
        raws.push({ anim: pAnim, img, ax: cv.ox - b.x, ay: cv.oy - size - b.y });
      }
    }
  }

  const { places, height } = shelfPack(
    raws.map((r) => ({ w: r.img.width, h: r.img.height })),
    ATLAS_WIDTH,
  );
  const atlas = createImage(ATLAS_WIDTH, height);
  const anims: Record<string, AnimDef> = {};
  raws.forEach((r, i) => {
    const p = places[i] as { x: number; y: number };
    blit(r.img, 0, 0, r.img.width, r.img.height, atlas, p.x, p.y);
    const frame: FrameDef = { x: p.x, y: p.y, w: r.img.width, h: r.img.height, ax: r.ax, ay: r.ay };
    if (r.hurt) frame.hurt = r.hurt;
    (anims[r.anim] ??= { ...meta[r.anim], frames: [] }).frames.push(frame);
  });
  return { sheet: { image: `sprites/${def.id}.png`, placeholder: true, anims }, atlas };
}

/* ---------------- Main ---------------- */

mkdirSync(SHEETS, { recursive: true });
mkdirSync(IMAGES, { recursive: true });
for (const file of readdirSync(FIGHTERS).filter((f) => f.endsWith('.json'))) {
  const def = JSON.parse(readFileSync(join(FIGHTERS, file), 'utf8')) as FighterDef;
  const sheetPath = join(SHEETS, `${def.id}.json`);
  if (existsSync(sheetPath)) {
    const old = JSON.parse(readFileSync(sheetPath, 'utf8')) as SheetDef;
    if (!old.placeholder) {
      console.log(`${def.id}: real art sheet, left alone`);
      continue;
    }
  }
  const { sheet, atlas } = build(def);
  writeFileSync(join(IMAGES, `${def.id}.png`), encodePng(atlas));
  writeFileSync(sheetPath, `${JSON.stringify(sheet, null, 2)}\n`);
  const frames = Object.values(sheet.anims).reduce((n, a) => n + a.frames.length, 0);
  console.log(
    `${def.id}: ${Object.keys(sheet.anims).length} animations, ${frames} frames, atlas ${atlas.width}x${atlas.height}`,
  );
}
