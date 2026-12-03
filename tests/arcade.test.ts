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

  it('fights everyone else once and ends with Netero', () => {
    const l = ladderOf('gon');
    expect(l.fights).toHaveLength(ROSTER_ORDER.length - 1);
    expect(new Set(l.fights.map((f) => f.opponent)).size).toBe(ROSTER_ORDER.length - 1);
    expect(l.fights.map((f) => f.opponent)).not.toContain('gon');
    expect(l.fights.at(-1)!.opponent).toBe('netero');
  });

  it('Netero players face Uvogin last', () => {
    expect(ladderOf('netero').fights.at(-1)!.opponent).toBe('uvogin');
  });

  it('gets harder, ending at the top level', () => {
    const levels = ladderOf('killua').fights.map((f) => f.level);
    expect([...levels].sort((a, b) => a - b)).toEqual(levels);
    expect(levels.at(-1)).toBe(CPU_LEVELS.length - 1);
  });
});
