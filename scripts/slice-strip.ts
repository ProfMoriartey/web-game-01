/**
 * Turns one image-model animation strip into game-ready frames.
 *
 *   node scripts/slice-strip.ts art/raw/gon_idle.png gon idle --frames 6
 *
 * Options:
 *   --frames N     number of frames in the strip (required)
 *   --scale S      shrink factor (e.g. 0.05). Without it, the first frame of the strip is scaled
 *                  so the character matches their height from the fighter file, and that scale
 *                  is saved in art/frames/<fighter>/scale.json for the fighter's other strips.
 *   --fps N        playback speed for looping animations
 *   --loop         the animation loops (idle, walk...)
 *   --projectile   anchor at the centre instead of the feet
 *   --range A-B    keep only frames A to B of the strip (1-based), so one strip can feed
 *                  several animations (e.g. a 9-frame combo strip -> lightA, lightB, lightC)
 *
 * Steps: removes the magenta (#FF00FF) background, cuts the strip into equal frames, shrinks
 * them with averaging, and writes art/frames/<fighter>/<anim>/01.png, 02.png ... plus anim.json
 * with the anchor (feet) position. Clean the frames in Aseprite if needed, then run
 * `node scripts/pack-sprites.ts <fighter>`.
 */
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseArgs } from './lib/args.ts';
import { blit, createImage, decodePng, encodePng, opaqueBounds, type Image } from './lib/png.ts';

const ROOT = new URL('..', import.meta.url).pathname;
const { pos, opts } = parseArgs(process.argv.slice(2));
const [file, fighter, anim] = pos;
const count = Number(opts.frames);
if (!file || !fighter || !anim || !count) {
  console.error(
    'Usage: node scripts/slice-strip.ts <strip.png> <fighter> <anim> --frames N [--scale S] [--fps N] [--loop] [--projectile]',
  );
  process.exit(1);
}

/** Pixels close to magenta become transparent; magenta-tinted edges are cleaned too. */
function removeBackground(img: Image): void {
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const r = d[i] as number;
    const g = d[i + 1] as number;
    const b = d[i + 2] as number;
    const dist = Math.hypot(255 - r, g, 255 - b);
    const tinted = r > 180 && b > 180 && g < 90;
    if (dist < 110 || tinted) d[i + 3] = 0;
  }
}

/** Shrinks by averaging each block of source pixels; mostly-transparent blocks become transparent. */
function shrink(src: Image, scale: number): Image {
  const w = Math.max(1, Math.round(src.width * scale));
  const h = Math.max(1, Math.round(src.height * scale));
  const out = createImage(w, h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const x0 = Math.floor(x / scale);
      const y0 = Math.floor(y / scale);
      const x1 = Math.min(src.width, Math.max(x0 + 1, Math.floor((x + 1) / scale)));
      const y1 = Math.min(src.height, Math.max(y0 + 1, Math.floor((y + 1) / scale)));
      let r = 0;
      let g = 0;
      let b = 0;
      let opaque = 0;
      let total = 0;
      for (let sy = y0; sy < y1; sy++) {
        for (let sx = x0; sx < x1; sx++) {
          const i = (sy * src.width + sx) * 4;
          total++;
          if ((src.data[i + 3] as number) < 128) continue;
          r += src.data[i] as number;
          g += src.data[i + 1] as number;
          b += src.data[i + 2] as number;
          opaque++;
        }
      }
      if (opaque * 2 < total || opaque === 0) continue;
      out.data.set(
        [Math.round(r / opaque), Math.round(g / opaque), Math.round(b / opaque), 255],
        (y * w + x) * 4,
      );
    }
  }
  return out;
}

const strip = decodePng(readFileSync(file));
removeBackground(strip);
const frameW = Math.floor(strip.width / count);
const frames: Image[] = [];
for (let i = 0; i < count; i++) {
  const f = createImage(frameW, strip.height);
  blit(strip, i * frameW, 0, frameW, strip.height, f, 0, 0);
  frames.push(f);
}

const dir = join(ROOT, 'art/frames', fighter);
mkdirSync(dir, { recursive: true });
const scaleFile = join(dir, 'scale.json');
let scale = opts.scale ? Number(opts.scale) : NaN;
if (!scale) {
  if (existsSync(scaleFile)) {
    scale = (JSON.parse(readFileSync(scaleFile, 'utf8')) as { scale: number }).scale;
  } else {
    const def = JSON.parse(
      readFileSync(join(ROOT, 'src/data/fighters', `${fighter}.json`), 'utf8'),
    ) as { height: number };
    const b = opaqueBounds(frames[0] as Image);
    if (!b) throw new Error('The first frame is empty after removing the background');
    scale = def.height / b.h;
    writeFileSync(scaleFile, `${JSON.stringify({ scale }, null, 2)}\n`);
    console.log(
      `Scale ${scale.toFixed(4)} saved (first frame is ${b.h}px tall, ${fighter} is ${def.height}px)`,
    );
  }
}

let picked = frames;
if (opts.range) {
  const [a, b] = opts.range.split('-').map(Number) as [number, number];
  if (!a || !b || a > b || b > frames.length)
    throw new Error(`--range must be within 1-${frames.length}`);
  picked = frames.slice(a - 1, b);
}
const small = picked.map((f) => shrink(f, scale));
// Ground line = the lowest opaque row across the whole strip; anchor x = frame centre.
let ground = 0;
for (const f of small) {
  const b = opaqueBounds(f);
  if (b) ground = Math.max(ground, b.y + b.h);
}
const fw = (small[0] as Image).width;
const fh = (small[0] as Image).height;
const anchor: [number, number] = opts.projectile
  ? [Math.round(fw / 2), Math.round(fh / 2)]
  : [Math.round(fw / 2), ground];

const out = join(dir, anim);
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
small.forEach((f, i) =>
  writeFileSync(join(out, `${String(i + 1).padStart(2, '0')}.png`), encodePng(f)),
);
const meta: Record<string, unknown> = { anchor };
if (opts.fps) meta.fps = Number(opts.fps);
if (opts.loop) meta.loop = true;
writeFileSync(join(out, 'anim.json'), `${JSON.stringify(meta, null, 2)}\n`);
console.log(
  `${fighter}/${anim}: ${count} frames of ${fw}x${fh}, anchor ${anchor.join(',')} -> ${out}`,
);
