import { describe, expect, it } from 'vitest';
import { ALL_BUTTONS } from '../src/sim/input';
import { hashState } from '../src/sim/math/hash';
import { nextRandom } from '../src/sim/math/prng';
import { cloneState } from '../src/sim/state';
import { step } from '../src/sim/step';
import type { GameState } from '../src/sim/types';
import { match, roster } from './helpers';

/** Inputs that look like real play: buttons held for a few ticks at a time. */
function randomInputs(seed: number, ticks: number): [number, number][] {
  const out: [number, number][] = [];
  let s = seed;
  let held: [number, number] = [0, 0];
  for (let i = 0; i < ticks; i++) {
    for (const p of [0, 1] as const) {
      const r = nextRandom(s);
      s = r.seed;
      if (r.value % 5 === 0) held[p] = (r.value >>> 3) & ALL_BUTTONS;
    }
    out.push([held[0], held[1]]);
    held = [held[0], held[1]];
  }
  return out;
}

function simulate(state: GameState, inputs: [number, number][]): number[] {
  const hashes: number[] = [];
  for (const i of inputs) {
    step(state, i, roster);
    hashes.push(hashState(state));
  }
  return hashes;
}

function allIntegers(value: unknown, path = 'state'): string[] {
  if (typeof value === 'number') return Number.isInteger(value) ? [] : [path];
  if (Array.isArray(value)) return value.flatMap((v, i) => allIntegers(v, `${path}[${i}]`));
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([k, v]) => allIntegers(v, `${path}.${k}`));
  }
  return [];
}

describe('determinism', () => {
  const inputs = randomInputs(1234, 10_000);

  it('the same inputs give the same state for 10,000 ticks', () => {
    const a = simulate(match(), inputs);
    const b = simulate(match(), inputs);
    expect(a.at(-1)).toBe(b.at(-1));
    expect(a).toEqual(b);
  });

  it('random play actually exercises the game', () => {
    const s = match();
    let hits = 0;
    let modes = new Set<string>();
    for (const i of inputs) {
      hits += step(s, i, roster).filter((e) => e.type === 'hit' || e.type === 'block').length;
      for (const f of s.fighters) modes.add(f.mode);
    }
    expect(hits).toBeGreaterThan(20);
    modes = new Set([...modes].filter((m) => m !== 'ko'));
    expect(modes.size).toBeGreaterThanOrEqual(10);
  });

  it('restoring a snapshot and replaying gives the same result (rollback)', () => {
    const full = match();
    const reference = simulate(full, inputs.slice(0, 3000));

    const s = match();
    simulate(s, inputs.slice(0, 1500));
    const snapshot = cloneState(s);
    simulate(s, inputs.slice(1500, 1700));
    const restored = cloneState(snapshot);
    const replay = simulate(restored, inputs.slice(1500, 3000));
    expect(replay.at(-1)).toBe(reference.at(-1));
  });

  it('state holds only integers', () => {
    const s = match();
    for (const i of inputs.slice(0, 5000)) {
      step(s, i, roster);
      const bad = allIntegers(s);
      if (bad.length) throw new Error(`non-integer values: ${bad.join(', ')}`);
    }
  });
});
