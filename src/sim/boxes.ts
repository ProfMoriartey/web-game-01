import type { Box, Fighter, FighterState } from './types';

/** Axis-aligned rectangle in world fixed-point: left, bottom, right, top (y grows upward). */
export interface Rect {
  l: number;
  b: number;
  r: number;
  t: number;
}

export function overlaps(a: Rect, b: Rect): boolean {
  return a.l < b.r && b.l < a.r && a.b < b.t && b.b < a.t;
}

/** A move's hitbox placed in the world, mirrored by facing. */
export function hitRect(f: FighterState, box: Box): Rect {
  const [bx, by, bw, bh] = box;
  const l = f.facing === 1 ? f.x + bx : f.x - bx - bw;
  return { l, r: l + bw, b: f.y + by, t: f.y + by + bh };
}

/** The body: where the fighter can be hit. Crouching lowers it. */
export function hurtRect(f: FighterState, def: Fighter): Rect {
  const h = f.crouching ? def.crouchHeight : def.height;
  const half = def.width >> 1;
  return { l: f.x - half, r: f.x + (def.width - half), b: f.y, t: f.y + h };
}

/** Same footprint as the body: fighters can't walk through each other. */
export const pushRect = hurtRect;
