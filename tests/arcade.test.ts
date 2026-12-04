import { describe, expect, it } from 'vitest';
import { CPU_LEVELS } from '../src/cpu/player';
import { ROSTER_ORDER } from '../src/data/fighters';

describe('arcade ladder', async () => {
  // The scene needs a browser; build the ladder through its static helper with stub services.
  const { ArcadeScene } = await import('../src/scenes/arcade');
  const stub = {} as never;
  const ladderOf = (player: string) =>
    (
      ArcadeScene.start(stub, player, () => 0.42) as unknown as {
        ladder: { fights: { opponent: string; level: number }[] };
      }
    ).ladder;

  it('fights seven different opponents, then Meruem', () => {
    const l = ladderOf('gon');
    expect(l.fights).toHaveLength(8);
    expect(new Set(l.fights.map((f) => f.opponent)).size).toBe(8);
    expect(l.fights.map((f) => f.opponent)).not.toContain('gon');
    for (const f of l.fights) expect(ROSTER_ORDER).toContain(f.opponent);
    expect(l.fights.at(-1)!.opponent).toBe('meruem');
  });

  it('Meruem players face Netero last', () => {
    expect(ladderOf('meruem').fights.at(-1)!.opponent).toBe('netero');
  });

  it('gets harder, ending at the top level', () => {
    const levels = ladderOf('killua').fights.map((f) => f.level);
    expect([...levels].sort((a, b) => a - b)).toEqual(levels);
    expect(levels.at(-1)).toBe(CPU_LEVELS.length - 1);
  });
});
