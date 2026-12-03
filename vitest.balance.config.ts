import { defineConfig } from 'vitest/config';

/** Separate config for the slow balance round robin (`npm run balance`). */
export default defineConfig({
  test: {
    include: ['scripts/balance.sim.ts'],
    environment: 'node',
    testTimeout: 1_800_000,
  },
});
