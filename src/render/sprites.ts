import type { AnimDef, FrameDef, SheetDef } from '../sim/types';

/** Loads sprite atlas images once and hands them out by path. */
export class SpriteBank {
  private readonly images = new Map<string, HTMLImageElement>();

  load(sheets: Iterable<SheetDef>): Promise<void> {
    const jobs = [...sheets].map(
      (s) =>
        new Promise<void>((resolve) => {
          if (this.images.has(s.image)) return resolve();
          const img = new Image();
          img.onload = () => resolve();
          img.onerror = () => {
            console.warn(`Sprite atlas missing: ${s.image}`);
            this.images.delete(s.image);
            resolve();
          };
          img.src = `${import.meta.env.BASE_URL}${s.image}`;
          this.images.set(s.image, img);
        }),
    );
    return Promise.all(jobs).then(() => undefined);
  }

  get(path: string): HTMLImageElement | null {
    const img = this.images.get(path);
    return img?.complete && img.naturalWidth > 0 ? img : null;
  }
}

/**
 * Draws one frame with its anchor (the feet) at screen position (x, y).
 * Sprites face right in the atlas; facing -1 mirrors them.
 */
export function drawFrame(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  frame: FrameDef,
  x: number,
  y: number,
  facing: 1 | -1,
  scale = 1,
): void {
  const w = frame.w * scale;
  const h = frame.h * scale;
  const left = facing === 1 ? x - frame.ax * scale : x + frame.ax * scale - w;
  const top = y - frame.ay * scale;
  if (facing === 1) {
    ctx.drawImage(img, frame.x, frame.y, frame.w, frame.h, left, top, w, h);
    return;
  }
  ctx.save();
  ctx.translate(left + w, top);
  ctx.scale(-1, 1);
  ctx.drawImage(img, frame.x, frame.y, frame.w, frame.h, 0, 0, w, h);
  ctx.restore();
}

/** Frame of a looping animation at a tick count. */
export function loopFrame(anim: AnimDef, ticks: number, reverse = false): number {
  const fps = anim.fps ?? 10;
  const i = Math.floor((ticks * fps) / 60) % anim.frames.length;
  return reverse ? anim.frames.length - 1 - i : i;
}
