import { FixedStepClock } from './fixedStep';
import { RateCounter } from './rateCounter';

export interface LoopHandlers {
  /** Runs once per fixed tick (60 times a second). Game logic goes here. */
  update(): void;
  /** Runs once per displayed frame, after any ticks. Drawing goes here. */
  render(): void;
}

/** Drives `update` at a fixed 60 Hz and `render` once per animation frame. */
export class GameLoop {
  readonly clock = new FixedStepClock();
  readonly fps = new RateCounter();
  readonly tps = new RateCounter();
  private frameId: number | null = null;

  constructor(private readonly handlers: LoopHandlers) {}

  start(): void {
    if (this.frameId !== null) return;
    document.addEventListener('visibilitychange', this.onVisibility);
    this.frameId = requestAnimationFrame(this.frame);
  }

  stop(): void {
    if (this.frameId !== null) cancelAnimationFrame(this.frameId);
    this.frameId = null;
    document.removeEventListener('visibilitychange', this.onVisibility);
  }

  private readonly frame = (now: number): void => {
    const ticks = this.clock.advance(now);
    for (let i = 0; i < ticks; i++) this.handlers.update();
    this.tps.add(now, ticks);
    this.fps.add(now);
    this.handlers.render();
    this.frameId = requestAnimationFrame(this.frame);
  };

  private readonly onVisibility = (): void => {
    if (document.visibilityState === 'visible') this.clock.reset();
  };
}
