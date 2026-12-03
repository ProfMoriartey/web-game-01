/**
 * CPU round robin: every fighter against every other, both sides, several seeds, both CPUs at
 * the same level. Writes docs/BALANCE.md with win rates. Run with `npm run balance`.
 *
 * CPU-vs-CPU results show how strong a kit is in the CPU's hands, which is a rough guide only:
 * real players find different strengths. Use it to spot big outliers.
 */
import { writeFileSync } from 'node:fs';
import { it } from 'vitest';
import { CPU_LEVELS, CpuPlayer } from '../src/cpu/player';
import { FIGHTERS, ROSTER_ORDER } from '../src/data/fighters';
import { createMatch } from '../src/sim/state';
import { step } from '../src/sim/step';

const LEVEL = Number(process.env.BALANCE_LEVEL ?? 3);
const SEEDS = Number(process.env.BALANCE_SEEDS ?? 4);
const MAX_TICKS = 60 * 60 * 8;

function play(
  a: string,
  b: string,
  seed: number,
): { winner: -1 | 0 | 1; ticks: number; hp: [number, number] } {
  const s = createMatch(FIGHTERS[a]!, FIGHTERS[b]!, { seed });
  const level = CPU_LEVELS[LEVEL]!;
  const p1 = new CpuPlayer(0, level, seed * 31 + 7);
  const p2 = new CpuPlayer(1, level, seed * 17 + 3);
  let t = 0;
  for (; t < MAX_TICKS && s.round.phase !== 'matchEnd'; t++) {
    step(s, [p1.think(s, FIGHTERS), p2.think(s, FIGHTERS)], FIGHTERS);
  }
  return {
    winner: s.round.matchWinner,
    ticks: t,
    hp: [s.fighters[0].health, s.fighters[1].health],
  };
}

it('round robin', () => {
  const ids = ROSTER_ORDER;
  const wins: Record<string, Record<string, number>> = {};
  const games: Record<string, Record<string, number>> = {};
  for (const a of ids) {
    wins[a] = {};
    games[a] = {};
  }
  let total = 0;
  let unfinished = 0;
  for (const a of ids) {
    for (const b of ids) {
      if (a === b) continue;
      for (let seed = 1; seed <= SEEDS; seed++) {
        const r = play(a, b, seed);
        total++;
        if (r.winner === -1) unfinished++;
        for (const [me, them, side] of [
          [a, b, 0],
          [b, a, 1],
        ] as const) {
          games[me]![them] = (games[me]![them] ?? 0) + 1;
          if (r.winner === side) wins[me]![them] = (wins[me]![them] ?? 0) + 1;
        }
      }
    }
  }
  const pct = (w: number, g: number): string => (g ? `${Math.round((100 * w) / g)}%` : '-');
  const overall = ids
    .map((id) => {
      const w = ids.reduce((n, o) => n + (wins[id]![o] ?? 0), 0);
      const g = ids.reduce((n, o) => n + (games[id]![o] ?? 0), 0);
      return { id, rate: w / g, text: pct(w, g) };
    })
    .sort((x, y) => y.rate - x.rate);
  const doc = [
    '# Balance check (CPU round robin)',
    '',
    `Every fighter against every other on both sides, ${SEEDS} seeds each, both CPUs at ${CPU_LEVELS[LEVEL]!.name}. ${total} matches; ${unfinished} hit the time limit.`,
    '',
    "CPU-vs-CPU win rates only show how each kit does in the CPU's hands: a rough guide for spotting outliers, not a verdict on real matches. Run again with `npm run balance` after changing fighter data.",
    '',
    '## Overall',
    '',
    '| Fighter | Win rate |',
    '| --- | --- |',
    ...overall.map((o) => `| ${FIGHTERS[o.id]!.name} | ${o.text} |`),
    '',
    "## Matchups (row fighter's win rate against the column fighter)",
    '',
    `| | ${ids.map((id) => FIGHTERS[id]!.name).join(' | ')} |`,
    `| --- | ${ids.map(() => '---').join(' | ')} |`,
    ...ids.map(
      (a) =>
        `| **${FIGHTERS[a]!.name}** | ${ids.map((b) => (a === b ? '-' : pct(wins[a]![b] ?? 0, games[a]![b] ?? 0))).join(' | ')} |`,
    ),
    '',
  ].join('\n');
  writeFileSync(new URL('../docs/BALANCE.md', import.meta.url), doc);
  console.log(overall.map((o) => `${o.id} ${o.text}`).join('\n'));
}, 1_800_000);
