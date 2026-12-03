import { describe, expect, it } from 'vitest';
import { hurtRect } from '../src/sim/boxes';
import { compileFighter, frameAt, frameData } from '../src/sim/compile';
import { ROUND_END_TICKS } from '../src/sim/constants';
import { Btn } from '../src/sim/input';
import { px } from '../src/sim/math/fixed';
import { FIGHTER_DEFS } from '../src/data/fighters';
import { match, play, roster, run, tap } from './helpers';

const { Left, Right, Up, Down, Light, Heavy, Special } = Btn;

describe('fighter data', () => {
  it('compiles sizes to fixed-point', () => {
    const g = compileFighter(FIGHTER_DEFS.gon!);
    expect(g.height).toBe(px(50));
    expect(g.width).toBe(px(12));
  });
  it('reads frame data from durations', () => {
    const jab = roster.gon!.moves.lightA!;
    expect(frameAt(jab, 0)).toBe(0);
    expect(frameAt(jab, 5)).toBe(2);
    expect(frameData(jab)).toEqual({ startup: 6, active: 3, recovery: 8 });
  });
});

describe('movement', () => {
  it('walks forward faster than back', () => {
    const s = match();
    const x0 = s.fighters[0].x;
    run(s, 10, Right);
    const fwd = s.fighters[0].x - x0;
    const x1 = s.fighters[0].x;
    run(s, 10, Left);
    const back = x1 - s.fighters[0].x;
    expect(fwd).toBe(10 * px(1.7));
    expect(back).toBe(10 * px(1.3));
  });

  it('jumps, lands and recovers', () => {
    const s = match();
    const events = run(s, 5, Up);
    expect(events.some((e) => e.type === 'jump')).toBe(true);
    run(s, 10);
    expect(s.fighters[0].y).toBeGreaterThan(0);
    const landed = run(s, 60);
    expect(landed.some((e) => e.type === 'land')).toBe(true);
    expect(s.fighters[0].y).toBe(0);
    expect(s.fighters[0].mode).toBe('idle');
  });

  it('jumps forward with forward held', () => {
    const s = match();
    const x0 = s.fighters[0].x;
    run(s, 40, Up | Right);
    expect(s.fighters[0].x).toBeGreaterThan(x0 + px(30));
  });

  it('crouching lowers the body', () => {
    const s = match();
    run(s, 2, Down);
    const r = hurtRect(s.fighters[0], roster.gon!);
    expect(r.t - r.b).toBe(px(34));
  });

  it('dashes on a forward double tap', () => {
    const s = match();
    play(s, [
      [Right, 0],
      [0, 0],
      [Right, 0],
    ]);
    expect(s.fighters[0].mode).toBe('dash');
    const x0 = s.fighters[0].x;
    run(s, 4, Right);
    expect(s.fighters[0].x - x0).toBe(4 * px(4.4));
  });

  it('backdashes on a back double tap and lands', () => {
    const s = match();
    const x0 = s.fighters[0].x;
    play(s, [
      [Left, 0],
      [0, 0],
      [Left, 0],
    ]);
    expect(s.fighters[0].mode).toBe('backdash');
    run(s, 40);
    expect(s.fighters[0].x).toBeLessThan(x0 - px(20));
    expect(s.fighters[0].mode).toBe('idle');
  });

  it('turns to face the opponent after crossing over', () => {
    const s = match(30);
    run(s, 80, Up | Right);
    run(s, 30);
    expect(s.fighters[0].x).toBeGreaterThan(s.fighters[1].x);
    expect(s.fighters[0].facing).toBe(-1);
  });
});

describe('collision', () => {
  it('fighters cannot walk through each other', () => {
    const s = match(40);
    run(s, 60, Right, Left);
    const a = hurtRect(s.fighters[0], roster.gon!);
    const b = hurtRect(s.fighters[1], roster.killua!);
    expect(a.r).toBeLessThanOrEqual(b.l);
  });

  it('fighters stay inside the stage', () => {
    const s = match();
    run(s, 400, Left);
    expect(s.fighters[0].x).toBe(s.stage.left + (px(12) >> 1));
  });
});

describe('hits', () => {
  it('a jab hits and costs health', () => {
    const s = match(20);
    const events = [...tap(s, Light), ...run(s, 10)];
    const hit = events.find((e) => e.type === 'hit');
    expect(hit).toMatchObject({ attacker: 0, damage: 30 });
    expect(s.fighters[1].health).toBe(960 - 30);
  });

  it('a whiffed jab does nothing', () => {
    const s = match(150);
    tap(s, Light);
    run(s, 20);
    expect(s.fighters[1].health).toBe(960);
  });

  it('hitstop freezes the action after contact', () => {
    const s = match(20);
    tap(s, Light);
    let frozen = 0;
    for (let i = 0; i < 12; i++) {
      run(s, 1);
      if (s.hitstop > 0) frozen++;
    }
    expect(frozen).toBeGreaterThan(0);
  });

  it('holding back blocks a mid', () => {
    const s = match(20);
    const events = [...tap(s, Light, 0, 0, Right), ...run(s, 10, 0, Right)];
    expect(events.some((e) => e.type === 'block')).toBe(true);
    expect(s.fighters[1].health).toBe(960);
  });

  it('a low hits a standing blocker but not a crouching one', () => {
    const standing = match(20);
    tap(standing, Down | Light, 0, 0, Right);
    run(standing, 10, 0, Right);
    expect(standing.fighters[1].health).toBeLessThan(960);

    const crouching = match(20);
    tap(crouching, Down | Light, 0, 0, Right | Down);
    run(crouching, 10, 0, Right | Down);
    expect(crouching.fighters[1].health).toBe(960);
  });

  it('a jump-in must be blocked standing', () => {
    const s = match(70);
    run(s, 12, Up | Right, Right | Down);
    for (let i = 0; i < 30 && s.fighters[1].health === 960; i++) tap(s, Light, 0, 0, Right | Down);
    expect(s.fighters[1].health).toBeLessThan(960);
  });

  it('light attacks chain and later hits are scaled', () => {
    const s = match(20);
    const events = [...tap(s, Light), ...run(s, 6), ...tap(s, Light), ...run(s, 20)];
    const hits = events.filter((e) => e.type === 'hit');
    expect(hits.map((h) => h.type === 'hit' && h.damage)).toEqual([30, 29]);
    expect(s.fighters[1].health).toBe(960 - 59);
  });

  it('the combo ends when the target recovers', () => {
    const s = match(20);
    tap(s, Light);
    run(s, 60);
    expect(s.fighters[1].comboTaken).toBe(0);
  });

  it('a sweep knocks down, then the fighter gets up', () => {
    const s = match(30);
    tap(s, Down | Heavy);
    run(s, 30);
    expect(['launched', 'knockdown']).toContain(s.fighters[1].mode);
    run(s, 100);
    expect(s.fighters[1].mode).toBe('idle');
  });

  it('a knocked-down fighter cannot be hit', () => {
    const s = match(30);
    tap(s, Down | Heavy);
    for (let i = 0; i < 60 && s.fighters[1].mode !== 'knockdown'; i++) run(s, 1);
    expect(s.fighters[1].mode).toBe('knockdown');
    const hp = s.fighters[1].health;
    tap(s, Down | Light);
    run(s, 10);
    expect(s.fighters[1].health).toBe(hp);
  });

  it('quarter circle forward + Special does the forward special', () => {
    const s = match(60);
    play(s, [
      [Down, 0],
      [Down | Right, 0],
      [Right, 0],
      [Right | Special, 0],
    ]);
    expect(s.fighters[0].moveId).toBe('specialF');
  });

  it('a hit on an airborne fighter launches them', () => {
    const s = match(24);
    run(s, 6, 0, Up);
    const modes = new Set<string>();
    for (let i = 0; i < 20; i++) {
      run(s, 1, i === 0 ? Up | Heavy : 0);
      modes.add(s.fighters[1].mode);
    }
    expect(s.fighters[1].health).toBeLessThan(960);
    expect(modes.has('launched')).toBe(true);
  });

  it('a KO ends the round and the next one starts fresh', () => {
    const s = match(20);
    s.fighters[1].health = 10;
    const events = [...tap(s, Light), ...run(s, ROUND_END_TICKS + 20)];
    expect(events.some((e) => e.type === 'ko')).toBe(true);
    expect(events.find((e) => e.type === 'roundEnd')).toMatchObject({ winner: 0 });
    expect(s.round.wins).toEqual([1, 0]);
    expect(s.round.number).toBe(2);
    expect(s.fighters[1].health).toBe(960);
  });
});
