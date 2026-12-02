import { FIGHTERS, SHEETS } from '../data/fighters';
import { STAGES, type StageDef } from '../data/stages';
import type { InputDevices } from '../input/devices';
import { drawMatch, type Spark, type TrainingInfo } from '../render/matchRenderer';
import { SpriteBank } from '../render/sprites';
import { createMatch } from '../sim/state';
import { step, type Roster } from '../sim/step';
import type { FighterState, GameState, Mode } from '../sim/types';

const SPARK_LIFE = 10;
const FREE: ReadonlySet<Mode> = new Set(['idle', 'walk', 'crouch', 'dash', 'air']);

/** Local versus (and training) between two fighters. */
export class MatchScene {
  state: GameState;
  training = false;
  private readonly roster: Roster = FIGHTERS;
  private readonly sprites = new SpriteBank();
  private readonly stage: StageDef;
  private sparks: Spark[] = [];
  private info: TrainingInfo = { damage: 0, combo: 0, advantage: null };
  /** Frame-advantage measurement after the last hit or block. */
  private adv: {
    attacker: 0 | 1;
    attFree: number | null;
    defFree: number | null;
    tick: number;
  } | null = null;

  constructor(
    private readonly devices: InputDevices,
    private readonly p1 = 'gon',
    private readonly p2 = 'killua',
    stageId = 'heavensArena',
  ) {
    this.stage = STAGES[stageId] ?? (STAGES.heavensArena as StageDef);
    this.state = this.newMatch();
    void this.sprites.load(Object.values(SHEETS));
  }

  reset(): void {
    this.state = this.newMatch();
    this.sparks = [];
    this.adv = null;
    this.info = { damage: 0, combo: 0, advantage: null };
  }

  toggleTraining(): void {
    this.training = !this.training;
    this.reset();
  }

  update(): void {
    const events = step(this.state, this.devices.read(), this.roster);
    for (const e of events) {
      if (e.type === 'hit' || e.type === 'block' || e.type === 'clash') {
        this.sparks.push({ x: e.x, y: e.y, life: SPARK_LIFE, kind: e.type });
      }
      if (e.type === 'hit') {
        const target = this.state.fighters[1 - e.attacker] as FighterState;
        this.info.combo = target.comboTaken;
        this.info.damage = target.comboTaken === 1 ? e.damage : this.info.damage + e.damage;
      }
      if (e.type === 'hit' || e.type === 'block') {
        this.adv = { attacker: e.attacker, attFree: null, defFree: null, tick: this.state.simTick };
      }
    }
    for (const s of this.sparks) s.life--;
    this.sparks = this.sparks.filter((s) => s.life > 0);
    if (this.training) this.trainingTick();
  }

  render(ctx: CanvasRenderingContext2D, debug: boolean): void {
    drawMatch(ctx, {
      state: this.state,
      roster: this.roster,
      sheets: SHEETS,
      sprites: this.sprites,
      stage: this.stage,
      sparks: this.sparks,
      debug,
      training: this.training ? this.info : null,
    });
  }

  /** Training: health refills once a combo ends; measure who recovers first after a hit. */
  private trainingTick(): void {
    for (const f of this.state.fighters) {
      const max = this.roster[f.fighterId]?.health ?? f.health;
      if (f.comboTaken === 0 && FREE.has(f.mode) && f.health < max) f.health = max;
    }
    const a = this.adv;
    if (!a) return;
    const att = this.state.fighters[a.attacker];
    const def = this.state.fighters[1 - a.attacker] as FighterState;
    const free = (f: FighterState): boolean => FREE.has(f.mode) && !(f.mode === 'air' && f.moveId);
    if (a.attFree === null && free(att)) a.attFree = this.state.simTick;
    if (a.defFree === null && free(def)) a.defFree = this.state.simTick;
    if (a.attFree !== null && a.defFree !== null) {
      this.info.advantage = a.defFree - a.attFree;
      this.adv = null;
    }
  }

  private newMatch(): GameState {
    const a = this.roster[this.p1];
    const b = this.roster[this.p2];
    if (!a || !b) throw new Error('Unknown fighter');
    return createMatch(a, b, { stageWidth: this.stage.width });
  }
}
