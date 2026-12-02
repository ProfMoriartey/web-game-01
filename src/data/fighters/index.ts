import { compileFighter } from '../../sim/compile';
import type { Fighter } from '../../sim/types';
import { gon } from './gon';
import { killua } from './killua';

const defs = [gon, killua];

/** Every playable fighter, compiled to fixed-point once at startup. */
export const FIGHTERS: Record<string, Fighter> = Object.fromEntries(
  defs.map((d) => [d.id, compileFighter(d)]),
);

export function getFighter(id: string): Fighter {
  const f = FIGHTERS[id];
  if (!f) throw new Error(`Unknown fighter: ${id}`);
  return f;
}
