import { describe, expect, it } from 'vitest';
import { RateCounter } from '../src/app/rateCounter';

describe('RateCounter', () => {
  it('reports events per second after a full window', () => {
    const counter = new RateCounter();
    for (let i = 0; i <= 60; i++) counter.add((i * 1000) / 60);
    expect(counter.perSecond).toBe(61);
  });

  it('reads 0 before the first window completes', () => {
    const counter = new RateCounter();
    counter.add(0);
    counter.add(500);
    expect(counter.perSecond).toBe(0);
  });
});
