import { FIGHTERS } from '../data/fighters';
import type { InputDevices } from '../input/devices';
import { drawMatch, type Spark } from '../render/matchRenderer';
import { createMatch } from '../sim/state';
import { step, type Roster } from '../sim/step';
import type { GameState } from '../sim/types';

const SPARK_LIFE = 10;

/** Local versus between two box fighters (milestone M1). */
export class MatchScene {
  state: GameState;
  private readonly roster: Roster = FIGHTERS;
  private sparks: Spark[] = [];

  constructor(
    private readonly devices: InputDevices,
    private readonly p1 = 'gon',
    private readonly p2 = 'killua',
  ) {
    this.state = this.newMatch();
  }

  reset(): void {
    this.state = this.newMatch();
    this.sparks = [];
  }

  update(): void {
    const events = step(this.state, this.devices.read(), this.roster);
    for (const e of events) {
      if (e.type === 'hit' || e.type === 'block') {
        this.sparks.push({ x: e.x, y: e.y, life: SPARK_LIFE, blocked: e.type === 'block' });
      }
    }
    for (const s of this.sparks) s.life--;
    this.sparks = this.sparks.filter((s) => s.life > 0);
  }

  render(ctx: CanvasRenderingContext2D, debug: boolean): void {
    drawMatch(ctx, this.state, this.roster, this.sparks, debug);
  }

  private newMatch(): GameState {
    const a = this.roster[this.p1];
    const b = this.roster[this.p2];
    if (!a || !b) throw new Error('Unknown fighter');
    return createMatch(a, b);
  }
}
