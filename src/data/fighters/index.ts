import { compileFighter } from '../../sim/compile';
import type { Fighter, FighterDef, SheetDef } from '../../sim/types';
import { validateFighter, validateSheet } from '../validate';

/**
 * Character select order, in rows of six: Hunters, the Phantom Troupe, then the Chimera Ants.
 * Every fighter needs `<id>.json` here and `../sprites/<id>.json`.
 */
export const ROSTER_ORDER = [
  'gon',
  'killua',
  'kurapika',
  'leorio',
  'bisky',
  'netero',
  'chrollo',
  'uvogin',
  'nobunaga',
  'feitan',
  'machi',
  'phinks',
  'shalnark',
  'franklin',
  'shizuku',
  'pakunoda',
  'bonolenov',
  'kortopi',
  'hisoka',
  'kalluto',
  'pitou',
  'pouf',
  'youpi',
  'meruem',
];

const defFiles = import.meta.glob<unknown>('./*.json', { eager: true, import: 'default' });
const sheetFiles = import.meta.glob<unknown>('../sprites/*.json', {
  eager: true,
  import: 'default',
});

const ENTRIES: [FighterDef, SheetDef][] = ROSTER_ORDER.map((id) => {
  const def = defFiles[`./${id}.json`];
  const sheet = sheetFiles[`../sprites/${id}.json`];
  if (!def || !sheet) throw new Error(`Fighter ${id} is missing its data or sprite sheet`);
  return [validateFighter(def, `${id}.json`), validateSheet(sheet, `sprites/${id}.json`)];
});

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
