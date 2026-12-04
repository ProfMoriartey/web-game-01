import { describe, expect, it } from 'vitest';
import { FIGHTER_DEFS, FIGHTERS } from '../src/data/fighters';
import { px } from '../src/sim/math/fixed';
import { Btn } from '../src/sim/input';
import { createMatch } from '../src/sim/state';
import type { GameEvent, GameState } from '../src/sim/types';
import { run, tap } from './helpers';

const { Left, Down, Light, Special, Grab, Hatsu, MaxHatsu } = Btn;

function vs(a: string, b: string, distance = 40): GameState {
  const s = createMatch(FIGHTERS[a]!, FIGHTERS[b]!, { skipIntro: true });
  s.fighters[0].x = px(320 - distance / 2);
  s.fighters[1].x = px(320 + distance / 2);
  return s;
}

const hitsBy = (events: GameEvent[], side: 0 | 1): number[] =>
  events.flatMap((e) => (e.type === 'hit' && e.attacker === side ? [e.damage] : []));

describe('counter stances', () => {
  it("Nobunaga's iai stance catches a jab and answers with Iai Flash", () => {
    const s = vs('nobunaga', 'gon', 28);
    const events = [...tap(s, Down | Special), ...run(s, 2), ...tap(s, 0, Light), ...run(s, 40)];
    expect(events.some((e) => e.type === 'counter' && e.side === 0)).toBe(true);
    expect(s.fighters[0].health).toBe(FIGHTERS.nobunaga!.health);
    expect(hitsBy(events, 0)[0]).toBe(FIGHTER_DEFS.nobunaga!.moves.specialB!.hits[0]!.damage);
    expect(hitsBy(events, 1)).toEqual([]);
  });

  it('a whiffed stance leaves the fighter open, and the answer has no button of its own', () => {
    const s = vs('nobunaga', 'gon', 36);
    const events = [...tap(s, Down | Special), ...run(s, 40)];
    expect(events.some((e) => e.type === 'counter')).toBe(false);
    expect(s.fighters[0].mode).toBe('idle');
    tap(s, Left | Special);
    expect(s.fighters[0].moveId).toBe('specialN');
  });

  it('throws beat a counter stance', () => {
    const s = vs('feitan', 'gon', 14);
    const events = [...tap(s, Down | Special), ...run(s, 2), ...tap(s, 0, Grab), ...run(s, 60)];
    expect(events.some((e) => e.type === 'counter')).toBe(false);
    expect(events.some((e) => e.type === 'throw' && e.attacker === 1)).toBe(true);
  });

  it("Feitan's Pain Packer also catches a warp punch", () => {
    const s = vs('feitan', 'leorio', 200);
    const events = [...tap(s, 0, Special), ...run(s, 8), ...tap(s, Down | Special), ...run(s, 40)];
    expect(events.some((e) => e.type === 'counter' && e.side === 0)).toBe(true);
    expect(s.fighters[0].health).toBe(FIGHTERS.feitan!.health);
  });
});

describe('healing', () => {
  it("Machi's Nen Stitch restores health for one stock", () => {
    const s = vs('machi', 'gon', 200);
    s.fighters[0].health = 500;
    s.fighters[0].aura = 100;
    const events = [...tap(s, Hatsu), ...run(s, 5)];
    expect(s.fighters[0].health).toBe(500 + FIGHTER_DEFS.machi!.moves.hatsu!.heal!);
    expect(s.fighters[0].aura).toBe(0);
    expect(events.some((e) => e.type === 'heal' && e.side === 0)).toBe(true);
  });

  it('never heals past full health', () => {
    const s = vs('pitou', 'gon', 200);
    const full = FIGHTERS.pitou!.health;
    s.fighters[0].health = full - 30;
    s.fighters[0].aura = 100;
    tap(s, Hatsu);
    expect(s.fighters[0].health).toBe(full);
  });
});

describe('armored power-ups', () => {
  it("Youpi's Rage keeps him moving through hits", () => {
    const s = vs('youpi', 'gon', 300);
    s.fighters[0].aura = 100;
    tap(s, Hatsu);
    run(s, 100);
    expect(s.fighters[0].install).toBeGreaterThan(0);
    s.fighters[1].x = s.fighters[0].x + px(36);
    const before = s.fighters[0].health;
    const events = [...tap(s, 0, Light), ...run(s, 20)];
    expect(events.some((e) => e.type === 'armor' && e.side === 0)).toBe(true);
    expect(s.fighters[0].health).toBeLessThan(before);
    expect(s.fighters[0].mode).not.toBe('hitstun');
  });

  it("Bisky's True Form powers up her hits", () => {
    const s = vs('bisky', 'gon', 300);
    s.fighters[0].aura = 200;
    tap(s, MaxHatsu);
    expect(s.fighters[0].install).toBeGreaterThan(0);
    expect(s.fighters[0].installArmor).toBe(true);
  });

  it("Phinks's Arm Spin is a power-up without armor", () => {
    const s = vs('phinks', 'gon', 300);
    tap(s, Down | Special);
    expect(s.fighters[0].install).toBeGreaterThan(0);
    expect(s.fighters[0].installArmor).toBe(false);
  });
});

describe("Shizuku's Blinky", () => {
  it('pulls the opponent in instead of pushing them away', () => {
    const s = vs('shizuku', 'gon', 90);
    const gap = (): number => s.fighters[1].x - s.fighters[0].x;
    const before = gap();
    const events = [...tap(s, Special), ...run(s, 30)];
    expect(hitsBy(events, 0).length).toBe(1);
    expect(gap()).toBeLessThan(before - px(20));
  });
});
