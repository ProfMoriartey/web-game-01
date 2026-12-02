import { describe, expect, it } from 'vitest';
import { clamp, percent, px, towardZero } from '../src/sim/math/fixed';
import { hashState } from '../src/sim/math/hash';
import { nextRandom, randomInt } from '../src/sim/math/prng';

describe('fixed-point', () => {
  it('converts pixels to 1/256 units', () => {
    expect(px(1)).toBe(256);
    expect(px(1.7)).toBe(435);
    expect(Number.isInteger(px(0.36))).toBe(true);
  });
  it('has integer helpers', () => {
    expect(percent(34, 88)).toBe(29);
    expect(clamp(5, 0, 3)).toBe(3);
    expect(towardZero(-5, 2)).toBe(-3);
    expect(towardZero(1, 2)).toBe(0);
  });
});

describe('prng', () => {
  it('is the same sequence for the same seed', () => {
    const a = [];
    const b = [];
    let sa = 42;
    let sb = 42;
    for (let i = 0; i < 100; i++) {
      const ra = nextRandom(sa);
      const rb = nextRandom(sb);
      sa = ra.seed;
      sb = rb.seed;
      a.push(ra.value);
      b.push(rb.value);
    }
    expect(a).toEqual(b);
    expect(new Set(a).size).toBeGreaterThan(95);
  });
  it('gives integers in range', () => {
    let seed = 7;
    for (let i = 0; i < 1000; i++) {
      const r = randomInt(seed, 6);
      seed = r.seed;
      expect(r.value).toBeGreaterThanOrEqual(0);
      expect(r.value).toBeLessThan(6);
    }
  });
});

describe('hashState', () => {
  it('changes when the state changes', () => {
    expect(hashState({ a: 1 })).toBe(hashState({ a: 1 }));
    expect(hashState({ a: 1 })).not.toBe(hashState({ a: 2 }));
  });
});
