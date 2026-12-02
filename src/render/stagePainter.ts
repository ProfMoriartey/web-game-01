import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../app/config';
import type { StageDef } from '../data/stages';
import { drawText } from './pixelFont';

export const GROUND_Y = 300;

/**
 * Placeholder Heavens Arena background, drawn with rectangles until the real art exists.
 * Far layers scroll slower than the floor (parallax), so the camera movement reads as depth.
 */
export function paintPlaceholderStage(
  ctx: CanvasRenderingContext2D,
  stage: StageDef,
  camX: number,
): void {
  // Sky-dark arena ceiling.
  ctx.fillStyle = '#120f22';
  ctx.fillRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);

  // Spotlights (far layer, 0.3 parallax).
  const far = Math.round(camX * 0.3);
  ctx.fillStyle = 'rgba(255, 240, 200, 0.06)';
  for (let i = 0; i < 6; i++) {
    const x = i * 170 - (far % 170);
    ctx.beginPath();
    ctx.moveTo(x + 40, 0);
    ctx.lineTo(x + 70, 0);
    ctx.lineTo(x + 140, 230);
    ctx.lineTo(x - 30, 230);
    ctx.fill();
  }

  // Tiered stands with a crowd (0.5 parallax).
  const mid = Math.round(camX * 0.5);
  const tiers = ['#2a2246', '#30284f', '#372d59', '#3e3463'];
  tiers.forEach((c, t) => {
    const y = 120 + t * 32;
    ctx.fillStyle = c;
    ctx.fillRect(0, y, SCREEN_WIDTH, 32);
    for (let x = -(mid % 9); x < SCREEN_WIDTH; x += 9) {
      const seed = (Math.floor((x + mid) / 9) * 7 + t * 13) % 5;
      ctx.fillStyle = ['#8a5a44', '#d9b38c', '#4a3a6a', '#b07050', '#e0c8a8'][seed] as string;
      ctx.fillRect(x + 2, y + 6, 5, 5);
      ctx.fillStyle = ['#5a3d7a', '#7a2f2f', '#2f5a7a', '#3f6a3a', '#6a6a2f'][seed] as string;
      ctx.fillRect(x + 1, y + 11, 7, 10);
    }
  });

  // Barrier wall between the crowd and the ring, with sponsor panels (0.75 parallax).
  const near = Math.round(camX * 0.75);
  ctx.fillStyle = '#4a2a2a';
  ctx.fillRect(0, 248, SCREEN_WIDTH, GROUND_Y - 248);
  ctx.fillStyle = '#6b3b34';
  ctx.fillRect(0, 248, SCREEN_WIDTH, 3);
  for (let x = -(near % 160); x < SCREEN_WIDTH; x += 160) {
    ctx.fillStyle = '#2b1a1a';
    ctx.fillRect(x + 8, 258, 144, 30);
    drawText(
      ctx,
      (Math.floor((x + near) / 160) & 1) === 0 ? '200TH FLOOR' : 'FLOOR MASTER',
      x + 80,
      269,
      '#e8c170',
      {
        align: 'center',
      },
    );
  }

  // Big screens on the wall (0.5 parallax).
  for (let i = 0; i < 3; i++) {
    const x = 60 + i * 300 - mid;
    ctx.fillStyle = '#0c0a18';
    ctx.fillRect(x - 2, 38, 124, 64);
    ctx.fillStyle = '#1d3a5f';
    ctx.fillRect(x, 40, 120, 60);
    drawText(ctx, 'HEAVENS ARENA', x + 60, 66, '#9ec8ff', { align: 'center' });
  }

  // Ring floor (moves with the fighters).
  ctx.fillStyle = '#6d6a7c';
  ctx.fillRect(0, GROUND_Y, SCREEN_WIDTH, SCREEN_HEIGHT - GROUND_Y);
  ctx.fillStyle = '#5b5869';
  for (let x = -(camX % 48); x < SCREEN_WIDTH; x += 48)
    ctx.fillRect(Math.round(x), GROUND_Y, 1, 60);
  for (let y = GROUND_Y + 14; y < SCREEN_HEIGHT; y += 16) ctx.fillRect(0, y, SCREEN_WIDTH, 1);
  ctx.fillStyle = '#8b889b';
  ctx.fillRect(0, GROUND_Y, SCREEN_WIDTH, 2);

  // Ring edges at the stage walls.
  ctx.fillStyle = '#1a1730';
  const left = -camX;
  const right = stage.width - camX;
  if (left > 0) ctx.fillRect(0, 0, Math.round(left), SCREEN_HEIGHT);
  if (right < SCREEN_WIDTH)
    ctx.fillRect(Math.round(right), 0, SCREEN_WIDTH - Math.round(right), SCREEN_HEIGHT);
}
