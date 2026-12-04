import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../app/config';
import type { StageDef } from '../data/stages';
import { drawText } from './pixelFont';

export const GROUND_Y = 300;

/**
 * Placeholder stage backgrounds, drawn with rectangles until the real art exists. Far layers
 * scroll slower than the floor (parallax), so camera movement reads as depth.
 */
export function paintPlaceholderStage(
  ctx: CanvasRenderingContext2D,
  stage: StageDef,
  camX: number,
): void {
  // Clear everything first: any pixel a painter misses would keep the last frame's fighters.
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);
  switch (stage.id) {
    case 'trickTower':
      paintTrickTower(ctx, camX);
      break;
    case 'yorknew':
      paintYorknew(ctx, camX);
      break;
    case 'whaleIsland':
      paintWhaleIsland(ctx, camX);
      break;
    case 'palace':
      paintPalace(ctx, camX);
      break;
    case 'meteorCity':
      paintMeteorCity(ctx, camX);
      break;
    case 'hideout':
      paintHideout(ctx, camX);
      break;
    case 'greedIsland':
      paintGreedIsland(ctx, camX);
      break;
    case 'antNest':
      paintAntNest(ctx, camX);
      break;
    default:
      paintHeavensArena(ctx, camX);
  }
  // Darken past the stage edges.
  ctx.fillStyle = 'rgba(10, 8, 20, 0.85)';
  const left = -camX;
  const right = stage.width - camX;
  if (left > 0) ctx.fillRect(0, 0, Math.round(left), SCREEN_HEIGHT);
  if (right < SCREEN_WIDTH)
    ctx.fillRect(Math.round(right), 0, SCREEN_WIDTH - Math.round(right), SCREEN_HEIGHT);
}

/* ---------------- Helpers ---------------- */

/** Horizontal colour bands from top to bottom (a cheap sky gradient). */
function bands(
  ctx: CanvasRenderingContext2D,
  colors: readonly string[],
  top: number,
  bottom: number,
): void {
  const h = (bottom - top) / colors.length;
  colors.forEach((c, i) => {
    ctx.fillStyle = c;
    ctx.fillRect(0, Math.round(top + i * h), SCREEN_WIDTH, Math.ceil(h) + 1);
  });
}

/** Repeating pattern across the screen with parallax: `draw(x, index)` for each tile. */
function tiles(
  camX: number,
  parallax: number,
  step: number,
  draw: (x: number, i: number) => void,
): void {
  const off = camX * parallax;
  const first = Math.floor(off / step) - 1;
  for (let i = first; i * step - off < SCREEN_WIDTH + step; i++)
    draw(Math.round(i * step - off), i);
}

/** Deterministic pseudo-random 0..1 from an integer, for varied scenery that doesn't flicker. */
function hash01(n: number): number {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function floor(
  ctx: CanvasRenderingContext2D,
  camX: number,
  base: string,
  line: string,
  edge: string,
  tile = 48,
): void {
  ctx.fillStyle = base;
  ctx.fillRect(0, GROUND_Y, SCREEN_WIDTH, SCREEN_HEIGHT - GROUND_Y);
  ctx.fillStyle = line;
  tiles(camX, 1, tile, (x) => ctx.fillRect(x, GROUND_Y, 1, SCREEN_HEIGHT - GROUND_Y));
  for (let y = GROUND_Y + 14; y < SCREEN_HEIGHT; y += 16) ctx.fillRect(0, y, SCREEN_WIDTH, 1);
  ctx.fillStyle = edge;
  ctx.fillRect(0, GROUND_Y, SCREEN_WIDTH, 2);
}

/* ---------------- Heavens Arena ---------------- */

function paintHeavensArena(ctx: CanvasRenderingContext2D, camX: number): void {
  ctx.fillStyle = '#120f22';
  ctx.fillRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);
  // Spotlights.
  ctx.fillStyle = 'rgba(255, 240, 200, 0.06)';
  tiles(camX, 0.3, 170, (x) => {
    ctx.beginPath();
    ctx.moveTo(x + 40, 0);
    ctx.lineTo(x + 70, 0);
    ctx.lineTo(x + 140, 230);
    ctx.lineTo(x - 30, 230);
    ctx.fill();
  });
  // Tiered stands with a crowd.
  const tiers = ['#2a2246', '#30284f', '#372d59', '#3e3463'];
  tiers.forEach((c, t) => {
    const y = 120 + t * 32;
    ctx.fillStyle = c;
    ctx.fillRect(0, y, SCREEN_WIDTH, 32);
    tiles(camX, 0.5, 9, (x, i) => {
      const seed = (i * 7 + t * 13) % 5;
      ctx.fillStyle = ['#8a5a44', '#d9b38c', '#4a3a6a', '#b07050', '#e0c8a8'][
        (seed + 5) % 5
      ] as string;
      ctx.fillRect(x + 2, y + 6, 5, 5);
      ctx.fillStyle = ['#5a3d7a', '#7a2f2f', '#2f5a7a', '#3f6a3a', '#6a6a2f'][
        (seed + 5) % 5
      ] as string;
      ctx.fillRect(x + 1, y + 11, 7, 10);
    });
  });
  // Barrier wall with sponsor panels.
  ctx.fillStyle = '#4a2a2a';
  ctx.fillRect(0, 248, SCREEN_WIDTH, GROUND_Y - 248);
  ctx.fillStyle = '#6b3b34';
  ctx.fillRect(0, 248, SCREEN_WIDTH, 3);
  tiles(camX, 0.75, 160, (x, i) => {
    ctx.fillStyle = '#2b1a1a';
    ctx.fillRect(x + 8, 258, 144, 30);
    drawText(ctx, (i & 1) === 0 ? '200TH FLOOR' : 'FLOOR MASTER', x + 80, 269, '#e8c170', {
      align: 'center',
    });
  });
  // Big screens.
  tiles(camX, 0.5, 300, (x) => {
    ctx.fillStyle = '#0c0a18';
    ctx.fillRect(x + 58, 38, 124, 64);
    ctx.fillStyle = '#1d3a5f';
    ctx.fillRect(x + 60, 40, 120, 60);
    drawText(ctx, 'HEAVENS ARENA', x + 120, 66, '#9ec8ff', { align: 'center' });
  });
  floor(ctx, camX, '#6d6a7c', '#5b5869', '#8b889b');
}

/* ---------------- Trick Tower rooftop at dusk ---------------- */

function paintTrickTower(ctx: CanvasRenderingContext2D, camX: number): void {
  bands(ctx, ['#2a1b3d', '#4a2650', '#7a3a55', '#b4545a', '#e07a52', '#f2a65a'], 0, 230);
  // Sun low on the horizon.
  ctx.fillStyle = '#ffd27a';
  const sun = Math.round(420 - camX * 0.05);
  ctx.fillRect(sun - 24, 196, 48, 34);
  ctx.fillRect(sun - 30, 204, 60, 26);
  // Far mountains.
  ctx.fillStyle = '#5a3550';
  tiles(camX, 0.15, 120, (x, i) => {
    const h = 30 + Math.round(hash01(i) * 40);
    ctx.beginPath();
    ctx.moveTo(x - 20, 232);
    ctx.lineTo(x + 60, 232 - h);
    ctx.lineTo(x + 140, 232);
    ctx.fill();
  });
  // Clouds.
  ctx.fillStyle = 'rgba(255, 220, 200, 0.25)';
  tiles(camX, 0.25, 220, (x, i) => {
    const y = 50 + Math.round(hash01(i + 9) * 70);
    ctx.fillRect(x, y, 90, 8);
    ctx.fillRect(x + 20, y - 6, 50, 6);
  });
  // The tower's top edge: battlements and a stone parapet.
  ctx.fillStyle = '#3a3440';
  ctx.fillRect(0, 232, SCREEN_WIDTH, GROUND_Y - 232);
  ctx.fillStyle = '#4c4554';
  tiles(camX, 0.9, 40, (x) => ctx.fillRect(x, 222, 24, 12));
  ctx.fillStyle = '#2a2530';
  tiles(camX, 0.9, 64, (x) => ctx.fillRect(x, 240, 1, GROUND_Y - 240));
  // Trapdoors in the floor (the tower's way down).
  floor(ctx, camX, '#6a6270', '#58505e', '#857c8a', 32);
  ctx.fillStyle = '#3c3542';
  tiles(camX, 1, 256, (x) => {
    ctx.fillRect(x + 100, GROUND_Y + 18, 30, 14);
    ctx.fillStyle = '#2a2430';
    ctx.fillRect(x + 102, GROUND_Y + 20, 26, 10);
    ctx.fillStyle = '#3c3542';
  });
}

/* ---------------- York New City at night ---------------- */

function paintYorknew(ctx: CanvasRenderingContext2D, camX: number): void {
  bands(ctx, ['#05060f', '#0a0d1f', '#10152e', '#18203f', '#22294d'], 0, 262);
  // Stars.
  ctx.fillStyle = '#c9d6ff';
  tiles(camX, 0.05, 37, (x, i) => {
    if (hash01(i) > 0.55)
      ctx.fillRect(x + Math.round(hash01(i + 3) * 30), Math.round(hash01(i + 7) * 120), 1, 1);
  });
  // Far skyline.
  tiles(camX, 0.3, 34, (x, i) => {
    const h = 60 + Math.round(hash01(i) * 90);
    ctx.fillStyle = '#141a33';
    ctx.fillRect(x, 240 - h, 30, h);
    ctx.fillStyle = '#e8c86a';
    for (let wy = 240 - h + 6; wy < 236; wy += 8) {
      for (let wx = 4; wx < 28; wx += 7)
        if (hash01(i * 31 + wx * 7 + wy) > 0.72) ctx.fillRect(x + wx, wy, 2, 3);
    }
  });
  // Near buildings.
  tiles(camX, 0.6, 90, (x, i) => {
    const h = 90 + Math.round(hash01(i + 50) * 80);
    ctx.fillStyle = '#0c1024';
    ctx.fillRect(x, 262 - h, 80, h);
    ctx.fillStyle = '#ffd98a';
    for (let wy = 262 - h + 8; wy < 256; wy += 12) {
      for (let wx = 8; wx < 76; wx += 12)
        if (hash01(i * 17 + wx + wy * 3) > 0.6) ctx.fillRect(x + wx, wy, 4, 5);
    }
  });
  // Street, sidewalk and street lights.
  ctx.fillStyle = '#2a2a34';
  ctx.fillRect(0, 262, SCREEN_WIDTH, GROUND_Y - 262);
  tiles(camX, 0.85, 200, (x) => {
    ctx.fillStyle = '#3a3a44';
    ctx.fillRect(x + 40, 200, 3, 62);
    ctx.fillRect(x + 40, 200, 16, 3);
    ctx.fillStyle = 'rgba(255, 230, 160, 0.9)';
    ctx.fillRect(x + 52, 203, 6, 3);
    ctx.fillStyle = 'rgba(255, 230, 160, 0.08)';
    ctx.fillRect(x + 30, 206, 50, 56);
  });
  floor(ctx, camX, '#3b3b46', '#34343e', '#5a5a66', 64);
  ctx.fillStyle = '#d8c060';
  tiles(camX, 1, 80, (x) => ctx.fillRect(x + 20, GROUND_Y + 30, 34, 3));
}

/* ---------------- Whale Island shore ---------------- */

function paintWhaleIsland(ctx: CanvasRenderingContext2D, camX: number): void {
  bands(ctx, ['#4fa3e6', '#62b2ec', '#78c0f0', '#90cdf2', '#a9d9f4'], 0, 190);
  // Clouds.
  ctx.fillStyle = '#ffffff';
  tiles(camX, 0.1, 180, (x, i) => {
    const y = 30 + Math.round(hash01(i) * 60);
    ctx.fillRect(x, y, 70, 10);
    ctx.fillRect(x + 14, y - 8, 40, 8);
    ctx.fillRect(x + 8, y + 10, 54, 4);
  });
  // Distant island and the sea.
  ctx.fillStyle = '#4f8a5a';
  const isle = Math.round(300 - camX * 0.12);
  ctx.fillRect(isle, 176, 120, 14);
  ctx.fillRect(isle + 30, 168, 50, 8);
  bands(ctx, ['#2d7fc1', '#2a74b2', '#2669a3', '#225e94'], 190, 262);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
  tiles(camX, 0.35, 48, (x, i) =>
    ctx.fillRect(x + Math.round(hash01(i) * 20), 200 + (i % 4) * 14, 14, 1),
  );
  // Palm trees.
  tiles(camX, 0.8, 260, (x) => {
    ctx.fillStyle = '#7a5a34';
    for (let k = 0; k < 9; k++) ctx.fillRect(x + 30 + k, 190 + k * 8, 5, 9);
    ctx.fillStyle = '#2f8a3a';
    ctx.fillRect(x + 6, 186, 60, 6);
    ctx.fillRect(x + 16, 180, 40, 6);
    ctx.fillRect(x + 2, 192, 14, 6);
    ctx.fillRect(x + 56, 192, 14, 6);
  });
  // Wet sand at the waterline, then the beach.
  ctx.fillStyle = '#d9c38c';
  ctx.fillRect(0, 262, SCREEN_WIDTH, GROUND_Y - 262);
  floor(ctx, camX, '#e8d39a', '#dcc78c', '#f2e2b0', 72);
  ctx.fillStyle = '#c9b37a';
  tiles(camX, 1, 53, (x, i) =>
    ctx.fillRect(x + Math.round(hash01(i) * 40), GROUND_Y + 10 + (i % 3) * 12, 3, 2),
  );
}

/* ---------------- East Gorteau palace courtyard ---------------- */

function paintPalace(ctx: CanvasRenderingContext2D, camX: number): void {
  bands(ctx, ['#0b0a18', '#141128', '#1e1838', '#2a2046'], 0, 210);
  // Moon.
  ctx.fillStyle = '#f3e9c8';
  const mx = Math.round(500 - camX * 0.04);
  ctx.fillRect(mx - 18, 40, 36, 36);
  ctx.fillRect(mx - 22, 46, 44, 24);
  // Palace silhouette with domes.
  tiles(camX, 0.35, 320, (x) => {
    ctx.fillStyle = '#1a1530';
    ctx.fillRect(x + 20, 120, 280, 90);
    ctx.fillRect(x + 140, 80, 40, 40);
    ctx.fillRect(x + 150, 64, 20, 16);
    ctx.fillRect(x + 40, 100, 24, 20);
    ctx.fillRect(x + 256, 100, 24, 20);
    ctx.fillStyle = '#e8b85a';
    for (let wx = 36; wx < 290; wx += 22) ctx.fillRect(x + wx, 140, 4, 8);
  });
  // Courtyard wall with lanterns.
  ctx.fillStyle = '#3a2c4a';
  ctx.fillRect(0, 210, SCREEN_WIDTH, GROUND_Y - 210);
  ctx.fillStyle = '#4a3a5c';
  tiles(camX, 0.8, 60, (x) => ctx.fillRect(x, 204, 40, 8));
  tiles(camX, 0.8, 180, (x) => {
    ctx.fillStyle = '#2a1f38';
    ctx.fillRect(x + 60, 230, 3, 40);
    ctx.fillStyle = '#ff9a4a';
    ctx.fillRect(x + 56, 224, 11, 10);
    ctx.fillStyle = 'rgba(255, 154, 74, 0.1)';
    ctx.fillRect(x + 36, 214, 50, 60);
  });
  // Marble floor.
  floor(ctx, camX, '#8a8296', '#7a7286', '#b0a8bc', 40);
}

/* ---------------- Meteor City ---------------- */

function paintMeteorCity(ctx: CanvasRenderingContext2D, camX: number): void {
  bands(ctx, ['#8a8270', '#9a8f78', '#a99c80', '#b8a886', '#c4b48c'], 0, 262);
  // Hazy sun.
  ctx.fillStyle = 'rgba(255, 240, 200, 0.5)';
  const sun = Math.round(150 - camX * 0.04);
  ctx.fillRect(sun - 16, 40, 32, 32);
  ctx.fillRect(sun - 20, 46, 40, 20);
  // Far mountains of junk.
  ctx.fillStyle = '#7a6e5a';
  tiles(camX, 0.15, 150, (x, i) => {
    const h = 50 + Math.round(hash01(i) * 50);
    ctx.beginPath();
    ctx.moveTo(x - 30, 210);
    ctx.lineTo(x + 50, 210 - h);
    ctx.lineTo(x + 150, 210);
    ctx.fill();
  });
  // Broken towers.
  tiles(camX, 0.35, 210, (x, i) => {
    const h = 60 + Math.round(hash01(i + 9) * 60);
    ctx.fillStyle = '#5e5446';
    ctx.fillRect(x + 20, 236 - h, 36, h);
    ctx.fillRect(x + 20, 230 - h, 14, 6);
    ctx.fillStyle = '#3e372e';
    for (let wy = 244 - h; wy < 226; wy += 14) ctx.fillRect(x + 26, wy, 6, 6);
  });
  // Near junk heaps: tyres, car shells, scrap.
  tiles(camX, 0.65, 120, (x, i) => {
    ctx.fillStyle = '#6a5a44';
    ctx.beginPath();
    ctx.moveTo(x - 10, 262);
    ctx.lineTo(x + 40, 218 + Math.round(hash01(i) * 14));
    ctx.lineTo(x + 110, 262);
    ctx.fill();
    ctx.fillStyle = '#2a2622';
    ctx.fillRect(x + 30, 244, 12, 12);
    ctx.fillStyle = '#6a5a44';
    ctx.fillRect(x + 34, 248, 4, 4);
    ctx.fillStyle = '#7a3e2e';
    ctx.fillRect(x + 56, 236, 24, 10);
    ctx.fillStyle = '#9a9488';
    ctx.fillRect(x + 14, 250, 10, 3);
  });
  ctx.fillStyle = '#8a7a5c';
  ctx.fillRect(0, 262, SCREEN_WIDTH, GROUND_Y - 262);
  floor(ctx, camX, '#7a6a50', '#706048', '#9a8a6a', 56);
  ctx.fillStyle = '#5a4c38';
  tiles(camX, 1, 47, (x, i) =>
    ctx.fillRect(x + Math.round(hash01(i) * 30), GROUND_Y + 8 + (i % 3) * 14, 6, 3),
  );
}

/* ---------------- Phantom Troupe hideout ---------------- */

function paintHideout(ctx: CanvasRenderingContext2D, camX: number): void {
  // Inside a ruined building: cracked concrete walls with holes onto the night sky.
  bands(ctx, ['#1c1c24', '#22222c', '#282832', '#2e2e38', '#34343e'], 0, 262);
  tiles(camX, 0.45, 230, (x, i) => {
    const w = 60 + Math.round(hash01(i) * 40);
    const y = 50 + Math.round(hash01(i + 4) * 50);
    ctx.fillStyle = '#0a0d1f';
    ctx.fillRect(x + 40, y, w, 60);
    ctx.fillRect(x + 50, y - 8, w - 24, 8);
    ctx.fillStyle = '#c9d6ff';
    ctx.fillRect(x + 52, y + 14, 1, 1);
    ctx.fillRect(x + 40 + w - 20, y + 30, 1, 1);
    if (i % 2 === 0) {
      ctx.fillStyle = '#e8e4cc';
      ctx.fillRect(x + 40 + Math.round(w / 2), y + 10, 10, 10);
    }
  });
  // Cracks.
  ctx.fillStyle = '#16161c';
  tiles(camX, 0.45, 97, (x, i) => {
    for (let k = 0; k < 6; k++) ctx.fillRect(x + k * 3, 140 + k * 7 + (i % 3) * 10, 2, 8);
  });
  // Concrete pillars and rubble.
  tiles(camX, 0.75, 180, (x, i) => {
    ctx.fillStyle = '#3e3e48';
    ctx.fillRect(x + 20, 30, 26, 232);
    ctx.fillStyle = '#4a4a54';
    ctx.fillRect(x + 20, 30, 4, 232);
    ctx.fillStyle = '#26262e';
    ctx.fillRect(x + 42, 30, 4, 232);
    ctx.fillStyle = '#44444e';
    ctx.fillRect(x + 70, 246 - (i % 3) * 4, 40, 16 + (i % 3) * 4);
    ctx.fillRect(x + 80, 238 - (i % 3) * 4, 18, 8);
  });
  // Broken floor slab, then the concrete floor.
  ctx.fillStyle = '#2a2a32';
  ctx.fillRect(0, 262, SCREEN_WIDTH, GROUND_Y - 262);
  floor(ctx, camX, '#4a4a52', '#42424a', '#5e5e68', 64);
  ctx.fillStyle = '#383840';
  tiles(camX, 1, 71, (x, i) =>
    ctx.fillRect(x + Math.round(hash01(i) * 40), GROUND_Y + 12 + (i % 3) * 12, 10, 2),
  );
}

/* ---------------- Greed Island ---------------- */

function paintGreedIsland(ctx: CanvasRenderingContext2D, camX: number): void {
  bands(ctx, ['#5aa8e8', '#6cb4ec', '#80c0ee', '#96ccf0', '#acd8f2'], 0, 200);
  // Clouds.
  ctx.fillStyle = '#ffffff';
  tiles(camX, 0.08, 210, (x, i) => {
    const y = 24 + Math.round(hash01(i) * 50);
    ctx.fillRect(x, y, 80, 10);
    ctx.fillRect(x + 16, y - 8, 44, 8);
  });
  // Rocky mountains far away.
  tiles(camX, 0.18, 170, (x, i) => {
    const h = 70 + Math.round(hash01(i + 2) * 50);
    ctx.fillStyle = '#7a8a9a';
    ctx.beginPath();
    ctx.moveTo(x - 40, 200);
    ctx.lineTo(x + 40, 200 - h);
    ctx.lineTo(x + 130, 200);
    ctx.fill();
    ctx.fillStyle = '#e8eef4';
    ctx.beginPath();
    ctx.moveTo(x + 40, 200 - h);
    ctx.lineTo(x + 26, 214 - h);
    ctx.lineTo(x + 54, 214 - h);
    ctx.fill();
  });
  // Rolling green hills.
  bands(ctx, ['#5a9a4a', '#4e8e40', '#468238'], 200, 262);
  ctx.fillStyle = '#6aaa56';
  tiles(camX, 0.4, 140, (x) => {
    ctx.fillRect(x, 196, 90, 6);
    ctx.fillRect(x + 20, 190, 50, 6);
  });
  // Trees.
  tiles(camX, 0.7, 240, (x, i) => {
    if (i % 3 === 2) return;
    ctx.fillStyle = '#6a4a2a';
    ctx.fillRect(x + 40, 210, 8, 52);
    ctx.fillStyle = '#2f7a34';
    ctx.fillRect(x + 20, 180, 48, 34);
    ctx.fillRect(x + 28, 168, 32, 12);
    ctx.fillStyle = '#3e9244';
    ctx.fillRect(x + 24, 184, 14, 10);
  });
  // Dirt path through the grass.
  ctx.fillStyle = '#3e7a34';
  ctx.fillRect(0, 262, SCREEN_WIDTH, GROUND_Y - 262);
  floor(ctx, camX, '#b49a6a', '#a88e60', '#cbb488', 64);
  ctx.fillStyle = '#4e8e40';
  tiles(camX, 1, 37, (x, i) => ctx.fillRect(x + Math.round(hash01(i) * 20), GROUND_Y + 2, 2, 4));
}

/* ---------------- Chimera Ant nest (NGL) ---------------- */

function paintAntNest(ctx: CanvasRenderingContext2D, camX: number): void {
  bands(ctx, ['#1a2a2a', '#22363a', '#2c4440', '#3a5444', '#4a6248'], 0, 230);
  // The giant nest mound looming in the distance.
  ctx.fillStyle = '#4a3a2e';
  const nx = Math.round(330 - camX * 0.1);
  ctx.beginPath();
  ctx.moveTo(nx - 150, 230);
  ctx.lineTo(nx - 60, 70);
  ctx.lineTo(nx - 20, 40);
  ctx.lineTo(nx + 30, 50);
  ctx.lineTo(nx + 80, 100);
  ctx.lineTo(nx + 170, 230);
  ctx.fill();
  ctx.fillStyle = '#2e241c';
  for (let k = 0; k < 6; k++) ctx.fillRect(nx - 50 + k * 22, 100 + (k % 3) * 30, 8, 12);
  // Jungle canopy.
  tiles(camX, 0.4, 60, (x, i) => {
    ctx.fillStyle = i % 2 ? '#1e3a28' : '#24442e';
    const h = 30 + Math.round(hash01(i) * 30);
    ctx.fillRect(x - 6, 230 - h, 72, h);
  });
  bands(ctx, ['#1e3a28', '#1a3424', '#162e20'], 230, 262);
  // Near trees with hanging vines.
  tiles(camX, 0.8, 200, (x, i) => {
    ctx.fillStyle = '#3a2a1e';
    ctx.fillRect(x + 30, 0, 18, 262);
    ctx.fillStyle = '#2a4a2a';
    ctx.fillRect(x + 4, 0, 74, 30);
    ctx.fillStyle = '#3a6a34';
    for (let k = 0; k < 4; k++)
      ctx.fillRect(x + 8 + k * 18, 30, 2, 40 + Math.round(hash01(i * 4 + k) * 60));
  });
  ctx.fillStyle = '#20301e';
  ctx.fillRect(0, 262, SCREEN_WIDTH, GROUND_Y - 262);
  floor(ctx, camX, '#4a3a2a', '#423224', '#5e4a36', 56);
  ctx.fillStyle = '#2e4a26';
  tiles(camX, 1, 43, (x, i) => ctx.fillRect(x + Math.round(hash01(i) * 20), GROUND_Y + 2, 6, 3));
}
