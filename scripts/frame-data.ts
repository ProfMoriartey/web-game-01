/**
 * Writes docs/FRAME_DATA.md: startup, active, recovery and advantage for every move.
 *
 *   node scripts/frame-data.ts
 *
 * Frames are ticks (1/60 s). Advantage = how many frames earlier the attacker can act than the
 * defender after the first hit connects on its first active frame (+ is good for the attacker).
 * Hitstop freezes both equally, so it doesn't change advantage. Knockdowns show "KD".
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { FighterDef, MoveDef, MoveId } from '../src/sim/types.ts';

const ROOT = new URL('..', import.meta.url).pathname;
/** Roster order, read from the fighter index (it uses Vite-only imports, so it can't be imported here). */
const ORDER = [
  ...(
    /ROSTER_ORDER = \[([^\]]*)\]/.exec(
      readFileSync(join(ROOT, 'src/data/fighters/index.ts'), 'utf8'),
    )?.[1] ?? ''
  ).matchAll(/'([a-z]+)'/g),
].map((m) => m[1] as string);
const SLOTS: MoveId[] = [
  'lightA',
  'lightB',
  'lightC',
  'lightUp',
  'heavy',
  'heavyFwd',
  'heavyBack',
  'heavyUp',
  'crouchLight',
  'crouchHeavy',
  'airLight',
  'airHeavy',
  'airSpecial',
  'specialN',
  'specialF',
  'specialB',
  'specialU',
  'specialD',
  'grab',
  'grabBack',
  'ko',
  'hatsu',
  'maxHatsu',
];

export interface FrameRow {
  startup: number;
  active: number;
  recovery: number;
  total: number;
  onHit: string;
  onBlock: string;
}

export function frameRow(m: MoveDef): FrameRow {
  const starts: number[] = [];
  let t = 0;
  for (const d of m.durations) {
    starts.push(t);
    t += d;
  }
  const h = m.hits[0];
  if (!h) return { startup: 0, active: 0, recovery: t, total: t, onHit: '-', onBlock: '-' };
  const s = starts[h.frames[0]] ?? 0;
  const last = Math.max(...m.hits.map((x) => x.frames[1]));
  const e = last + 1 < starts.length ? (starts[last + 1] ?? t) : t;
  // Ticks the attacker still needs after the first hit lands on its first active tick.
  const after = t - s;
  const sign = (n: number): string => (n > 0 ? `+${n}` : `${n}`);
  const lastHit = m.hits.at(-1) ?? h;
  const ko = lastHit.knockdown === true || lastHit.launch !== undefined;
  return {
    startup: s + 1,
    active: e - s,
    recovery: t - e,
    total: t,
    onHit: m.grab ? 'throw' : ko ? 'KD' : sign(lastHit.hitstun - after),
    onBlock: m.grab ? '-' : lastHit.guard === 'unblockable' ? '-' : sign(lastHit.blockstun - after),
  };
}

function table(def: FighterDef): string {
  const lines = [
    `## ${def.name} (${def.nen ?? ''}), ${def.health} health, ${def.height} px tall`,
    '',
    '| Move | Name | Startup | Active | Recovery | Damage | Guard | On hit | On block |',
    '| --- | --- | --- | --- | --- | --- | --- | --- | --- |',
  ];
  for (const id of SLOTS) {
    const m = def.moves[id];
    if (!m) continue;
    const r = frameRow(m);
    const damage = m.grab
      ? String(m.grab.damage)
      : m.hits.length
        ? m.hits.map((h) => h.damage).join('+')
        : m.projectile
          ? `${m.projectile.hit.damage}${(m.projectile.hits ?? 1) > 1 ? ` x${m.projectile.hits}` : ''}`
          : '-';
    const guard = m.grab ? 'throw' : (m.hits[0]?.guard ?? m.projectile?.hit.guard ?? '-');
    const notes = [
      m.cost ? `${m.cost / 100} stock` : '',
      m.spendAll ? 'all stocks' : '',
      m.armor ? 'armor' : '',
      m.projectile ? 'projectile' : '',
    ]
      .filter(Boolean)
      .join(', ');
    const startup =
      m.projectile && !m.hits.length ? `${(frameRowStart(m) ?? 0) + 1}*` : String(r.startup);
    lines.push(
      `| ${id} | ${m.name}${notes ? ` (${notes})` : ''} | ${startup} | ${r.active || '-'} | ${r.recovery} | ${damage} | ${guard} | ${r.onHit} | ${r.onBlock} |`,
    );
  }
  return lines.join('\n');
}

function frameRowStart(m: MoveDef): number | undefined {
  if (!m.projectile) return undefined;
  let t = 0;
  for (let i = 0; i < m.projectile.atFrame; i++) t += m.durations[i] ?? 0;
  return t;
}

const defs = ORDER.map(
  (id) =>
    JSON.parse(readFileSync(join(ROOT, 'src/data/fighters', `${id}.json`), 'utf8')) as FighterDef,
);
const doc = [
  '# Frame data',
  '',
  'Written by `npm run frame-data` from `src/data/fighters/`; edit the data or use the editor, then run it again.',
  '',
  "Frames are 1/60 s. **Startup** includes the first active frame (a jab with startup 6 hits on frame 6). **On hit / on block**: frames the attacker recovers before the defender (+ means the attacker can act first). **KD** = knockdown. `*` = the projectile appears on that frame (it still has to travel). Multi-hit moves list each hit's damage.",
  '',
  ...defs.map(table).flatMap((t) => [t, '']),
].join('\n');
writeFileSync(join(ROOT, 'docs/FRAME_DATA.md'), doc);
console.log(`docs/FRAME_DATA.md: ${defs.length} fighters`);
