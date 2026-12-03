import { describe, expect, it } from 'vitest';
import { FIGHTERS } from '../src/data/fighters';
import {
  DIZZY_TICKS,
  GUARD_MAX,
  INTRO_TICKS,
  ROUND_END_TICKS,
  TECH_TICKS,
} from '../src/sim/constants';
import { Btn } from '../src/sim/input';
import { createMatch } from '../src/sim/state';
import { guardDamage } from '../src/sim/step';
import type { GameState } from '../src/sim/types';
import { match, run, tap, KH } from './helpers';

const { Left, Right, Light, Grab, Down } = Btn;

/** Ticks until a condition holds (or the limit). */
function until(s: GameState, done: () => boolean, limit = 400, p1 = 0, p2 = 0): number {
  for (let i = 0; i < limit; i++) {
    if (done()) return i;
    run(s, 1, p1, p2);
  }
  return limit;
}

describe('round flow', () => {
  it('starts with an intro where nobody can move', () => {
    const s = createMatch(FIGHTERS.gon!, FIGHTERS.killua!);
    const x = s.fighters[0].x;
    const events = run(s, INTRO_TICKS - 1, Right);
    expect(events.some((e) => e.type === 'roundStart')).toBe(true);
    expect(s.fighters[0].x).toBe(x);
    expect(run(s, 1).some((e) => e.type === 'fight')).toBe(true);
    run(s, 5, Right);
    expect(s.fighters[0].x).toBeGreaterThan(x);
  });

  it('the clock counts down 99 seconds only while fighting', () => {
    const s = match();
    expect(s.round.timer).toBe(99 * 60);
    run(s, 60);
    expect(s.round.timer).toBe(98 * 60);
  });

  it('time over gives the round to whoever has more health left', () => {
    const s = match();
    s.fighters[0].health = 500; // 50% of 1000
    s.fighters[1].health = Math.ceil(KH * 0.55); // 55% of Killua's health
    s.round.timer = 2;
    const events = run(s, 5);
    expect(events.some((e) => e.type === 'timeover')).toBe(true);
    expect(s.round.winner).toBe(1);
  });

  it('equal health at time over is a draw and nobody scores', () => {
    const s = match();
    s.fighters[1].fighterId = 'gon';
    s.fighters[1].health = 1000;
    s.round.timer = 1;
    run(s, ROUND_END_TICKS + 5);
    expect(s.round.wins).toEqual([0, 0]);
    expect(s.round.number).toBe(2);
  });

  it('the winner strikes a victory pose, and two round wins take the match', () => {
    const s = match(20);
    s.round.wins = [1, 0];
    s.fighters[1].health = 5;
    tap(s, Light);
    const poses = new Set<string>();
    const events = [];
    for (let i = 0; i < ROUND_END_TICKS + 10; i++) {
      events.push(...run(s, 1));
      poses.add(s.fighters[0].mode);
    }
    expect(poses.has('win')).toBe(true);
    expect(events.find((e) => e.type === 'matchEnd')).toMatchObject({ winner: 0 });
    expect(s.round.phase).toBe('matchEnd');
    expect(s.round.matchWinner).toBe(0);
  });

  it('a double KO is a draw', () => {
    const s = match(20);
    s.fighters[1].fighterId = 'gon';
    s.fighters[0].health = 1;
    s.fighters[1].health = 1;
    tap(s, Light, Light);
    run(s, 20);
    expect(s.round.winner).toBe(2);
  });

  it('training has no clock and nobody can be knocked out', () => {
    const s = createMatch(FIGHTERS.gon!, FIGHTERS.killua!, { training: true });
    expect(s.round.phase).toBe('fight');
    s.fighters[0].x = s.fighters[1].x - 20 * 256;
    s.fighters[1].health = 5;
    tap(s, Light);
    run(s, 300);
    expect(s.fighters[1].health).toBe(1);
    expect(s.round.phase).toBe('fight');
    expect(s.round.timer).toBe(0);
  });
});

describe('throws', () => {
  it('a throw beats blocking', () => {
    const s = match(16);
    const block = Right | Down;
    const events = [...tap(s, Grab, 0, 0, block), ...run(s, 80, 0, block)];
    expect(events.some((e) => e.type === 'grabbed')).toBe(true);
    expect(events.find((e) => e.type === 'throw')).toMatchObject({ attacker: 0, damage: 110 });
    expect(s.fighters[1].health).toBe(KH - 110);
  });

  it('a throw misses from too far away', () => {
    const s = match(60);
    const events = [...tap(s, Grab), ...run(s, 40)];
    expect(events.some((e) => e.type === 'grabbed')).toBe(false);
    expect(events.find((e) => e.type === 'swing')).toMatchObject({ moveId: 'grab' });
  });

  it('pressing Grab in time breaks the throw', () => {
    const s = match(16);
    tap(s, Grab);
    until(s, () => s.fighters[1].mode === 'thrown');
    run(s, TECH_TICKS - 3);
    const events = [...tap(s, 0, Grab), ...run(s, 40)];
    expect(events.some((e) => e.type === 'tech')).toBe(true);
    expect(events.some((e) => e.type === 'throw')).toBe(false);
    expect(s.fighters[1].health).toBe(KH);
  });

  it('pressing Grab too late does not break it', () => {
    const s = match(16);
    tap(s, Grab);
    until(s, () => s.fighters[1].mode === 'thrown');
    run(s, TECH_TICKS + 2);
    const events = [...tap(s, 0, Grab), ...run(s, 40)];
    expect(events.some((e) => e.type === 'throw')).toBe(true);
  });

  it('two throws on the same tick cancel out', () => {
    const s = match(16);
    const events = [...tap(s, Grab, Grab), ...run(s, 30)];
    expect(events.some((e) => e.type === 'tech')).toBe(true);
    expect(s.fighters[0].health).toBe(1000);
    expect(s.fighters[1].health).toBe(KH);
  });

  it('a back throw puts the opponent on the other side', () => {
    const s = match(16);
    tap(s, Left | Grab);
    run(s, 90);
    expect(s.fighters[1].x).toBeLessThan(s.fighters[0].x);
    expect(s.fighters[1].health).toBe(KH - 110);
  });

  it('cannot throw someone in the air or in blockstun', () => {
    const air = match(16);
    run(air, 8, 0, Btn.Up);
    const e1 = [...tap(air, Grab), ...run(air, 20)];
    expect(e1.some((e) => e.type === 'grabbed')).toBe(false);

    const stun = match(16);
    stun.fighters[1].mode = 'blockstun';
    stun.fighters[1].timer = 30;
    const e2 = [...tap(stun, Grab), ...run(stun, 6)];
    expect(e2.some((e) => e.type === 'grabbed')).toBe(false);
  });
});

describe('guard gauge', () => {
  it('blocking drains the gauge by a sixth of the damage', () => {
    const s = match(20);
    tap(s, Light, 0, 0, Right);
    run(s, 10, 0, Right);
    expect(s.fighters[1].guard).toBe(GUARD_MAX - guardDamage(30));
  });

  it('an empty gauge means a guard crush and a dizzy fighter', () => {
    const s = match(20);
    s.fighters[1].guard = 3;
    s.fighters[1].guardWait = 60;
    const events = [...tap(s, Light, 0, 0, Right), ...run(s, 10, 0, Right)];
    expect(events.some((e) => e.type === 'guardCrush')).toBe(true);
    expect(s.fighters[1].mode).toBe('dizzy');
    const hp = s.fighters[1].health;
    tap(s, Down | Light, 0, 0, Right);
    run(s, 10, 0, Right);
    expect(s.fighters[1].health).toBeLessThan(hp);
  });

  it('a dizzy fighter recovers with a full gauge', () => {
    const s = match(200);
    s.fighters[1].mode = 'dizzy';
    s.fighters[1].timer = DIZZY_TICKS;
    s.fighters[1].guard = 0;
    run(s, DIZZY_TICKS + 2);
    expect(s.fighters[1].mode).toBe('idle');
    expect(s.fighters[1].guard).toBe(GUARD_MAX);
  });

  it('the gauge refills after a pause in blocking', () => {
    const s = match(200);
    s.fighters[1].guard = 50;
    s.fighters[1].guardWait = 10;
    run(s, 10);
    expect(s.fighters[1].guard).toBe(50);
    run(s, 20);
    expect(s.fighters[1].guard).toBe(70);
  });
});

describe('events for sound', () => {
  it('starting a move reports a swing', () => {
    const s = match(200);
    const events = tap(s, Light);
    expect(events.find((e) => e.type === 'swing')).toMatchObject({ side: 0, moveId: 'lightA' });
  });

  it('presses during the intro do not carry into the fight', () => {
    const s = createMatch(FIGHTERS.gon!, FIGHTERS.killua!);
    run(s, INTRO_TICKS - 2, Light);
    run(s, 4);
    expect(s.fighters[0].mode).toBe('idle');
    void Left;
  });
});
