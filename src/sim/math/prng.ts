/**
 * Seeded 32-bit random number generator (mulberry32). The seed lives in game state, so a
 * rollback restores it too and both players draw the same numbers.
 */
export function nextRandom(seed: number): { seed: number; value: number } {
  const next = (seed + 0x6d2b79f5) | 0;
  let t = next;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return { seed: next, value: (t ^ (t >>> 14)) >>> 0 };
}

/** Integer in [0, max). */
export function randomInt(seed: number, max: number): { seed: number; value: number } {
  const r = nextRandom(seed);
  return { seed: r.seed, value: r.value % max };
}
