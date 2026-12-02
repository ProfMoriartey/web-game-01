/**
 * Packs a fighter's frames into the atlas the game loads.
 *
 *   node scripts/pack-sprites.ts gon
 *
 * Reads art/frames/<fighter>/<anim>/*.png (frames in name order) with an optional anim.json
 * ({ "anchor": [x, y], "fps": 6, "loop": true }; anchor defaults to the bottom centre).
 * Animations without real frames yet keep their current frames from the existing atlas, so art
 * can be replaced one animation at a time. Hurtboxes set in the editor are kept.
 *
 * Writes public/sprites/<fighter>.png and src/data/sprites/<fighter>.json.
 */
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { AnimDef, FighterDef, FrameDef, SheetDef } from '../src/sim/types.ts';
import { blit, createImage, decodePng, encodePng, opaqueBounds, type Image } from './lib/png.ts';
import { shelfPack } from './lib/pack.ts';

const ROOT = new URL('..', import.meta.url).pathname;
const fighter = process.argv[2];
if (!fighter) {
  console.error('Usage: node scripts/pack-sprites.ts <fighter>');
  process.exit(1);
}

const sheetPath = join(ROOT, 'src/data/sprites', `${fighter}.json`);
const atlasPath = join(ROOT, 'public/sprites', `${fighter}.png`);
const old: SheetDef | null = existsSync(sheetPath)
  ? (JSON.parse(readFileSync(sheetPath, 'utf8')) as SheetDef)
  : null;
const oldAtlas = old && existsSync(atlasPath) ? decodePng(readFileSync(atlasPath)) : null;
const def = JSON.parse(
  readFileSync(join(ROOT, 'src/data/fighters', `${fighter}.json`), 'utf8'),
) as FighterDef;

interface Piece {
  anim: string;
  img: Image;
  ax: number;
  ay: number;
  hurt?: FrameDef['hurt'];
}

const pieces: Piece[] = [];
const meta: Record<string, Omit<AnimDef, 'frames'>> = {};
const replaced = new Set<string>();

const framesDir = join(ROOT, 'art/frames', fighter);
if (existsSync(framesDir)) {
  for (const anim of readdirSync(framesDir).sort()) {
    const dir = join(framesDir, anim);
    if (!statSync(dir).isDirectory()) continue;
    const files = readdirSync(dir)
      .filter((f) => f.toLowerCase().endsWith('.png'))
      .sort();
    if (!files.length) continue;
    const info = existsSync(join(dir, 'anim.json'))
      ? (JSON.parse(readFileSync(join(dir, 'anim.json'), 'utf8')) as {
          anchor?: [number, number];
          fps?: number;
          loop?: boolean;
        })
      : {};
    meta[anim] = { ...(info.fps ? { fps: info.fps } : {}), ...(info.loop ? { loop: true } : {}) };
    replaced.add(anim);
    files.forEach((file, i) => {
      const src = decodePng(readFileSync(join(dir, file)));
      const [axFull, ayFull] = info.anchor ?? [Math.round(src.width / 2), src.height];
      const b = opaqueBounds(src) ?? { x: 0, y: 0, w: 1, h: 1 };
      const img = createImage(b.w, b.h);
      blit(src, b.x, b.y, b.w, b.h, img, 0, 0);
      const hurt = old?.anims[anim]?.frames[i]?.hurt;
      pieces.push({ anim, img, ax: axFull - b.x, ay: ayFull - b.y, ...(hurt ? { hurt } : {}) });
    });
  }
}

// Keep every animation that has no new art yet.
if (old && oldAtlas) {
  for (const [anim, a] of Object.entries(old.anims)) {
    if (replaced.has(anim)) continue;
    meta[anim] = { ...(a.fps ? { fps: a.fps } : {}), ...(a.loop ? { loop: true } : {}) };
    for (const f of a.frames) {
      const img = createImage(f.w, f.h);
      blit(oldAtlas, f.x, f.y, f.w, f.h, img, 0, 0);
      pieces.push({ anim, img, ax: f.ax, ay: f.ay, ...(f.hurt ? { hurt: f.hurt } : {}) });
    }
  }
}
if (!pieces.length) {
  console.error(`No frames found for ${fighter} (looked in ${framesDir})`);
  process.exit(1);
}

const widest = Math.max(...pieces.map((p) => p.img.width));
const area = pieces.reduce((n, p) => n + (p.img.width + 1) * (p.img.height + 1), 0);
const width = [512, 1024, 2048].find((w) => w >= widest + 2 && w * w >= area * 1.3) ?? 2048;
const { places, height } = shelfPack(
  pieces.map((p) => ({ w: p.img.width, h: p.img.height })),
  width,
);
const atlas = createImage(width, height);
const anims: Record<string, AnimDef> = {};
pieces.forEach((p, i) => {
  const at = places[i] as { x: number; y: number };
  blit(p.img, 0, 0, p.img.width, p.img.height, atlas, at.x, at.y);
  const frame: FrameDef = { x: at.x, y: at.y, w: p.img.width, h: p.img.height, ax: p.ax, ay: p.ay };
  if (p.hurt) frame.hurt = p.hurt;
  (anims[p.anim] ??= { ...meta[p.anim], frames: [] }).frames.push(frame);
});

const sheet: SheetDef = { image: `sprites/${fighter}.png`, anims };
writeFileSync(atlasPath, encodePng(atlas));
writeFileSync(sheetPath, `${JSON.stringify(sheet, null, 2)}\n`);

// Warn when a move's animation and its frame data disagree.
for (const [id, m] of Object.entries(def.moves)) {
  const name = m.anim ?? id;
  const n = anims[name]?.frames.length ?? 0;
  if (n !== m.durations.length) {
    console.warn(
      `warning: ${name} has ${n} frames but ${id} has ${m.durations.length} durations; fix one in the editor`,
    );
  }
}
console.log(
  `${fighter}: ${replaced.size} animations from art/frames, ${Object.keys(anims).length - replaced.size} kept, atlas ${width}x${height}`,
);
