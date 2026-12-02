import { describe, expect, it } from 'vitest';
import { FixedStepClock } from '../src/app/fixedStep';
import { TICK_MS } from '../src/app/config';

/** Feeds the clock frames at a given display rate and returns ticks run. */
function simulate(clock: FixedStepClock, hz: number, seconds: number): number {
  const frameMs = 1000 / hz;
  let ticks = 0;
  for (let i = 0; i <= hz * seconds; i++) ticks += clock.advance(i * frameMs);
  return ticks;
}

describe('FixedStepClock', () => {
  it('runs no ticks on the first frame', () => {
    expect(new FixedStepClock().advance(1234)).toBe(0);
  });

  it.each([30, 60, 75, 120, 144, 240])('runs 60 ticks per second on a %i Hz display', (hz) => {
    const clock = new FixedStepClock();
    const ticks = simulate(clock, hz, 10);
    expect(Math.abs(ticks - 600)).toBeLessThanOrEqual(1);
    expect(clock.ticks).toBe(ticks);
  });

  it('carries leftover time to the next frame', () => {
    const clock = new FixedStepClock();
    clock.advance(0);
    expect(clock.advance(TICK_MS * 0.6)).toBe(0);
    expect(clock.advance(TICK_MS * 1.2)).toBe(1);
  });

  it('caps catch-up ticks and drops the backlog after a long stall', () => {
    const clock = new FixedStepClock(TICK_MS, 5);
    clock.advance(0);
    expect(clock.advance(5000)).toBe(5);
    expect(clock.advance(5000 + TICK_MS)).toBe(1);
  });

  it('ignores time going backwards', () => {
    const clock = new FixedStepClock();
    clock.advance(1000);
    expect(clock.advance(500)).toBe(0);
  });

  it('starts fresh after reset', () => {
    const clock = new FixedStepClock();
    clock.advance(0);
    clock.reset();
    expect(clock.advance(10_000)).toBe(0);
    expect(clock.advance(10_000 + TICK_MS)).toBe(1);
  });
});
