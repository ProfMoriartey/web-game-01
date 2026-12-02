/** Counts events per second over a rolling one-second window (for FPS and ticks-per-second). */
export class RateCounter {
  private windowStart: number | null = null;
  private count = 0;
  private current = 0;

  get perSecond(): number {
    return this.current;
  }

  add(now: number, events = 1): void {
    if (this.windowStart === null) this.windowStart = now;
    this.count += events;
    const elapsed = now - this.windowStart;
    if (elapsed >= 1000) {
      this.current = Math.round((this.count * 1000) / elapsed);
      this.count = 0;
      this.windowStart = now;
    }
  }
}
