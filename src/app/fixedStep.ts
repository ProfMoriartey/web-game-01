import { MAX_TICKS_PER_FRAME, TICK_MS } from './config';

/**
 * Turns real elapsed time into a whole number of fixed simulation ticks.
 *
 * Call `advance(now)` once per animation frame with a millisecond timestamp. It returns how many
 * ticks to run this frame (0, 1, or a few when catching up). Time that does not fill a whole tick
 * is carried over to the next frame, so the game runs at the same speed on 60 Hz and 144 Hz
 * screens.
 */
/** Tolerance for float rounding: 16.666...ms minus a hair still counts as a full tick. */
const EPSILON_MS = 1e-6;

export class FixedStepClock {
  private accumulator = 0;
  private last: number | null = null;
  private total = 0;

  constructor(
    private readonly tickMs: number = TICK_MS,
    private readonly maxTicksPerFrame: number = MAX_TICKS_PER_FRAME,
  ) {}

  /** Total ticks run since creation. */
  get ticks(): number {
    return this.total;
  }

  advance(now: number): number {
    if (this.last === null) {
      this.last = now;
      return 0;
    }
    const elapsed = Math.max(0, now - this.last);
    this.last = now;
    this.accumulator += elapsed;

    let ticks = 0;
    while (this.accumulator + EPSILON_MS >= this.tickMs && ticks < this.maxTicksPerFrame) {
      this.accumulator = Math.max(0, this.accumulator - this.tickMs);
      ticks++;
    }
    // Too far behind (tab in background, long stall): drop the backlog rather than fast-forward.
    if (this.accumulator + EPSILON_MS >= this.tickMs) {
      this.accumulator = 0;
    }
    this.total += ticks;
    return ticks;
  }

  /** Forget the last timestamp, e.g. when the tab becomes visible again. */
  reset(): void {
    this.last = null;
    this.accumulator = 0;
  }
}
