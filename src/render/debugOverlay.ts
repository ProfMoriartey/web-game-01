import type { GameLoop } from '../app/loop';

/** Top-left readout of frames per second, ticks per second and the tick counter. */
export function drawDebugOverlay(ctx: CanvasRenderingContext2D, loop: GameLoop): void {
  const lines = [
    `FPS ${loop.fps.perSecond}`,
    `TPS ${loop.tps.perSecond}`,
    `TICK ${loop.clock.ticks}`,
  ];
  ctx.save();
  ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
  ctx.fillRect(4, 4, 84, 6 + lines.length * 10);
  ctx.fillStyle = '#7CFC9A';
  ctx.font = '8px monospace';
  ctx.textBaseline = 'top';
  lines.forEach((line, i) => ctx.fillText(line, 8, 8 + i * 10));
  ctx.restore();
}
