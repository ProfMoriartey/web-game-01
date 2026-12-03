import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../app/config';
import { STAGES } from '../data/stages';
import type { SheetDef } from '../sim/types';
import { drawText } from './pixelFont';
import { drawFrame, loopFrame, type SpriteBank } from './sprites';
import { paintPlaceholderStage } from './stagePainter';

export const COLORS = {
  text: '#ffffff',
  muted: '#a99fd0',
  accent: '#f2c14e',
  p1: '#ff6b5a',
  p2: '#5aa8ff',
  panel: 'rgba(12, 10, 24, 0.82)',
  line: '#4b4570',
} as const;

/** The arena, slowly panning and dimmed: the backdrop of every menu. */
export function drawBackdrop(ctx: CanvasRenderingContext2D, tick: number, dim = 0.55): void {
  const stage = STAGES.heavensArena;
  if (stage) {
    const range = stage.width - SCREEN_WIDTH;
    const cam = Math.round(range / 2 + Math.sin(tick / 400) * (range / 2));
    paintPlaceholderStage(ctx, stage, cam);
  }
  ctx.fillStyle = `rgba(8, 6, 18, ${dim})`;
  ctx.fillRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);
}

export function drawPanel(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
): void {
  ctx.fillStyle = COLORS.panel;
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = COLORS.line;
  ctx.fillRect(x, y, w, 1);
  ctx.fillRect(x, y + h - 1, w, 1);
  ctx.fillRect(x, y, 1, h);
  ctx.fillRect(x + w - 1, y, 1, h);
}

/** A vertical list of options with a cursor; returns nothing, drawing only. */
export function drawMenu(
  ctx: CanvasRenderingContext2D,
  items: readonly string[],
  selected: number,
  cx: number,
  top: number,
  tick: number,
  spacing = 18,
): void {
  items.forEach((item, i) => {
    const y = top + i * spacing;
    const on = i === selected;
    drawText(ctx, item, cx, y, on ? COLORS.accent : COLORS.text, {
      scale: 2,
      align: 'center',
      shadow: '#000000',
    });
    if (on && Math.floor(tick / 16) % 2 === 0) {
      drawText(ctx, '>', cx - item.length * 6 - 14, y, COLORS.accent, {
        scale: 2,
        shadow: '#000000',
      });
    }
  });
}

/** Draws a fighter's looping animation, scaled up, with the feet at (x, y). */
export function drawFighterAnim(
  ctx: CanvasRenderingContext2D,
  sprites: SpriteBank,
  sheet: SheetDef | undefined,
  anim: string,
  tick: number,
  x: number,
  y: number,
  facing: 1 | -1,
  scale: number,
): void {
  if (!sheet) return;
  const img = sprites.get(sheet.image);
  const a = sheet.anims[anim] ?? sheet.anims.idle;
  if (!img || !a) return;
  const frame = a.frames[loopFrame(a, tick)];
  if (frame) drawFrame(ctx, img, frame, x, y, facing, scale);
}

/** Small "press X" hint line at the bottom of menus. */
export function drawHint(ctx: CanvasRenderingContext2D, text: string): void {
  drawText(ctx, text, SCREEN_WIDTH / 2, SCREEN_HEIGHT - 16, COLORS.muted, {
    align: 'center',
    shadow: '#000000',
  });
}

/** Largest whole-number scale (1 to `max`) that keeps a fighter of `height` within `room` pixels. */
export function fitScale(height: number, room: number, max: number): number {
  return Math.max(1, Math.min(max, Math.floor(room / height)));
}
