import { compileFighter } from '../../sim/compile';
import type { Fighter, FighterDef, SheetDef } from '../../sim/types';
import { validateFighter, validateSheet } from '../validate';
import gonSheet from '../sprites/gon.json';
import killuaSheet from '../sprites/killua.json';
import gonDef from './gon.json';
import killuaDef from './killua.json';

/** Fighter data and sprite sheet, side by side. Add new fighters here. */
const ENTRIES: [FighterDef, SheetDef][] = [
  [validateFighter(gonDef, 'gon.json'), validateSheet(gonSheet, 'sprites/gon.json')],
  [validateFighter(killuaDef, 'killua.json'), validateSheet(killuaSheet, 'sprites/killua.json')],
];

export const FIGHTER_DEFS: Record<string, FighterDef> = Object.fromEntries(
  ENTRIES.map(([d]) => [d.id, d]),
);

export const SHEETS: Record<string, SheetDef> = Object.fromEntries(
  ENTRIES.map(([d, s]) => [d.id, s]),
);

/** Every playable fighter, compiled to fixed-point once at startup. */
export const FIGHTERS: Record<string, Fighter> = Object.fromEntries(
  ENTRIES.map(([d, s]) => [d.id, compileFighter(d, s)]),
);

export function getFighter(id: string): Fighter {
  const f = FIGHTERS[id];
  if (!f) throw new Error(`Unknown fighter: ${id}`);
  return f;
}
