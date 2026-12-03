import { describe, expect, it } from 'vitest';
import { FIGHTERS } from '../src/data/fighters';
import { AURA_MAX, AURA_STOCK, REN_GAIN, ZETSU_TICKS } from '../src/sim/constants';
import { Btn } from '../src/sim/input';
import { createMatch } from '../src/sim/state';
import { guardDamage } from '../src/sim/step';
import type { GameEvent, GameState } from '../src/sim/types';
import { match, run, tap, KH } from './helpers';

const { Right, Down, Light, Heavy, Special, Grab, Hatsu, MaxHatsu } = Btn;
const hits = (events: GameEvent[], side = 0): number[] =>
  events.flatMap((e) => (e.type === 'hit' && e.attacker === side ? [e.damage] : []));

function withAura(s: GameState, side: 0 | 1, aura: number): GameState {
  s.fighters[side].aura = aura;
  return s;
}

describe('aura', () => {
  it('fills by hitting and by getting hit', () => {
    const s = match(20);
    tap(s, Light);
    run(s, 10);
    expect(s.fighters[0].aura).toBe(15);
    expect(s.fighters[1].aura).toBe(10);
  });

  it('Ren (hold Special + Grab) charges aura; letting go stops it', () => {
    const s = match(200);
    const events = run(s, 31, Special | Grab);
    expect(events.some((e) => e.type === 'ren')).toBe(true);
    expect(s.fighters[0].mode).toBe('ren');
    expect(s.fighters[0].aura).toBe(30 * REN_GAIN);
    run(s, 2);
    expect(s.fighters[0].mode).toBe('idle');
  });

  it('caps at three stocks and reports each new stock', () => {
    const s = match(200);
    const events = run(s, 200, Special | Grab);
    expect(s.fighters[0].aura).toBe(AURA_MAX);
    expect(events.filter((e) => e.type === 'stock')).toHaveLength(3);
  });

  it('a chord pressed a tick late still counts (cancels the single press)', () => {
    const s = match(200);
    run(s, 1, Special);
    run(s, 10, Special | Grab);
    expect(s.fighters[0].mode).toBe('ren');
  });
});

describe('Ko', () => {
  it('needs a full stock', () => {
    const s = match(30);
    withAura(s, 0, 99);
    tap(s, Heavy | Special);
    expect(s.fighters[0].moveId).not.toBe('ko');
  });

  it('spends every stock, multiplies its damage and leaves the user in Zetsu', () => {
    const s = withAura(match(40), 0, 250);
    const events = [...tap(s, Heavy | Special), ...run(s, 40)];
    expect(events.find((e) => e.type === 'koStrike')).toMatchObject({ stocks: 2 });
    expect(s.fighters[0].aura).toBe(50);
    expect(hits(events)).toEqual([180]);
    expect(s.fighters[0].zetsu).toBeGreaterThan(ZETSU_TICKS - 50);
  });

  it('breaks the guard when blocked', () => {
    const s = withAura(match(40), 0, 100);
    const block = Right | Down;
    const events = [...tap(s, Heavy | Special, 0, 0, block), ...run(s, 30, 0, block)];
    expect(events.some((e) => e.type === 'guardCrush')).toBe(true);
    expect(s.fighters[1].mode).toBe('dizzy');
  });

  it('Zetsu: 25% more damage taken and no aura gain', () => {
    const s = match(20);
    s.fighters[1].zetsu = 200;
    const events = [...tap(s, Light), ...run(s, 10)];
    expect(hits(events)).toEqual([37]);
    expect(s.fighters[1].aura).toBe(0);
  });
});

describe('Ken', () => {
  it('blocks lows and highs alike and halves guard loss', () => {
    const s = withAura(match(24), 1, 300);
    run(s, 2, 0, Heavy | Grab);
    expect(s.fighters[1].mode).toBe('ken');
    const events = [...tap(s, Down | Light, 0, 0, Heavy | Grab), ...run(s, 12, 0, Heavy | Grab)];
    expect(events.some((e) => e.type === 'block')).toBe(true);
    expect(s.fighters[1].health).toBe(KH);
    expect(s.fighters[1].guard).toBe(100 - (guardDamage(24) >> 1));
  });

  it('drains aura and ends when it runs out', () => {
    const s = withAura(match(200), 0, 20);
    run(s, 2, Heavy | Grab);
    expect(s.fighters[0].mode).toBe('ken');
    run(s, 30, Heavy | Grab);
    expect(s.fighters[0].aura).toBe(0);
    expect(s.fighters[0].mode).not.toBe('ken');
  });

  it('does not stop throws', () => {
    const s = withAura(match(16), 1, 300);
    run(s, 2, 0, Heavy | Grab);
    const events = [...tap(s, Grab, 0, 0, Heavy | Grab), ...run(s, 60)];
    expect(events.some((e) => e.type === 'throw')).toBe(true);
  });
});

describe('Hatsu', () => {
  it('costs a stock, freezes the screen and hits hard', () => {
    const s = withAura(match(40), 0, 100);
    const start = tap(s, Hatsu);
    expect(start.find((e) => e.type === 'hatsu')).toMatchObject({ side: 0, max: false });
    expect(s.fighters[0].aura).toBeLessThan(AURA_STOCK);
    const events = run(s, 120);
    expect(hits(events)).toEqual([230]);
  });

  it('the freeze stops the clock and everyone', () => {
    const s = withAura(match(200), 0, 100);
    tap(s, Hatsu);
    const timer = s.round.timer;
    const x = s.fighters[1].x;
    run(s, 20, 0, Right);
    expect(s.superFreeze).toBeGreaterThan(0);
    expect(s.round.timer).toBe(timer);
    expect(s.fighters[1].x).toBe(x);
  });

  it('cannot be used without aura', () => {
    const s = match(40);
    tap(s, Hatsu);
    expect(s.fighters[0].mode).toBe('idle');
  });

  it('Max Hatsu costs two stocks and breaks guard', () => {
    const s = withAura(match(30), 0, 200);
    const block = Right | Down;
    const events = [...tap(s, MaxHatsu, 0, 0, block), ...run(s, 160, 0, block)];
    expect(events.find((e) => e.type === 'hatsu')).toMatchObject({ max: true });
    expect(events.some((e) => e.type === 'guardCrush')).toBe(true);
    expect(s.fighters[1].health).toBeLessThan(KH);
  });

  it('a normal that hits can cancel into Hatsu', () => {
    const s = withAura(match(20), 0, 100);
    tap(s, Light);
    run(s, 5);
    const events = [...tap(s, Hatsu), ...run(s, 120)];
    expect(events.some((e) => e.type === 'hatsu')).toBe(true);
    expect(hits(events).length).toBeGreaterThan(0);
  });

  it("Killua's Narukami is a multi-hit projectile", () => {
    const s = withAura(match(160), 1, 100);
    const events = [...tap(s, 0, Hatsu), ...run(s, 160)];
    expect(hits(events, 1)).toHaveLength(3);
  });
});

describe('training', () => {
  it('keeps aura full', () => {
    const s = createMatch(FIGHTERS.gon!, FIGHTERS.killua!, { training: true });
    run(s, 2);
    expect(s.fighters[0].aura).toBe(AURA_MAX);
  });
});
