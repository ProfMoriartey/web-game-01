import { SCREEN_WIDTH } from '../app/config';
import type { Scene, Services } from '../app/scene';
import type { SoundName } from '../audio/audio';
import { FIGHTERS, SHEETS } from '../data/fighters';
import { STAGES, type StageDef } from '../data/stages';
import type { MenuFrame } from '../input/menuInput';
import { cameraX, drawMatch, type Spark, type TrainingInfo } from '../render/matchRenderer';
import { toPx } from '../sim/math/fixed';
import { createMatch } from '../sim/state';
import { step, type Roster } from '../sim/step';
import type { FighterState, GameEvent, GameState, Mode } from '../sim/types';
import { CharacterSelectScene } from './characterSelect';
import { MainMenuScene } from './mainMenu';
import { ResultsScene } from './results';

const SPARK_LIFE = 10;
const FREE: ReadonlySet<Mode> = new Set(['idle', 'walk', 'crouch', 'dash', 'air']);
const PAUSE_ITEMS = ['RESUME', 'RESTART', 'CHARACTER SELECT', 'MAIN MENU'];
/** Ticks after the match ends before the results screen. */
const RESULTS_DELAY = 150;

/** A versus or training match between two fighters. */
export class MatchScene implements Scene {
  state: GameState;
  private readonly roster: Roster = FIGHTERS;
  private readonly stage: StageDef;
  private sparks: Spark[] = [];
  private shake = 0;
  /** Health shown in red behind the bar: it catches up once a combo ends. */
  private red: [number, number] = [0, 0];
  private paused = false;
  private pauseSel = 0;
  private info: TrainingInfo = { damage: 0, combo: 0, advantage: null };
  private adv: { attacker: 0 | 1; attFree: number | null; defFree: number | null } | null = null;
  private left = false;
  private cutin: { side: 0 | 1; name: string; t: number; total: number } | null = null;

  constructor(
    private readonly s: Services,
    private readonly p1: string,
    private readonly p2: string,
    readonly training: boolean,
    stageId = 'heavensArena',
  ) {
    this.stage = STAGES[stageId] ?? (STAGES.heavensArena as StageDef);
    this.state = this.newMatch();
  }

  enter(): void {
    this.s.audio.music('heavens_arena');
  }

  restart(): void {
    this.state = this.newMatch();
    this.sparks = [];
    this.cutin = null;
    this.adv = null;
    this.info = { damage: 0, combo: 0, advantage: null };
  }

  update(m: MenuFrame): void {
    if (this.left) return;
    if (this.paused) return this.updatePause(m);
    if (m.start || m.escape) {
      this.paused = true;
      this.pauseSel = 0;
      this.s.audio.play('menu_select');
      return;
    }

    const before = this.state.round.number;
    const events = step(this.state, m.raw, this.roster);
    if (this.state.round.number !== before)
      this.red = this.state.fighters.map((f) => f.health) as [number, number];
    this.react(events);
    for (const s of this.sparks) s.life--;
    this.sparks = this.sparks.filter((s) => s.life > 0);
    if (this.shake > 0) this.shake--;
    if (this.cutin && ++this.cutin.t > this.cutin.total) this.cutin = null;
    this.updateRed();
    if (this.training) this.trainingTick();

    const r = this.state.round;
    if (r.phase === 'matchEnd' && r.phaseT >= RESULTS_DELAY && r.matchWinner !== -1) {
      this.left = true;
      this.s.go(new ResultsScene(this.s, this.p1, this.p2, r.matchWinner, [...r.wins]));
    }
  }

  private updatePause(m: MenuFrame): void {
    if (m.any.up || m.any.down) {
      this.pauseSel =
        (this.pauseSel + (m.any.up ? PAUSE_ITEMS.length - 1 : 1)) % PAUSE_ITEMS.length;
      this.s.audio.play('menu_move');
    }
    if (m.escape || (m.any.back && !m.start)) {
      this.paused = false;
      this.s.audio.play('menu_back');
      return;
    }
    if (!m.any.confirm) return;
    this.s.audio.play('menu_select');
    this.paused = false;
    if (this.pauseSel === 1) this.restart();
    if (this.pauseSel === 2) {
      this.left = true;
      this.s.go(
        new CharacterSelectScene(this.s, this.training ? 'training' : 'versus', [this.p1, this.p2]),
      );
    }
    if (this.pauseSel === 3) {
      this.left = true;
      this.s.go(new MainMenuScene(this.s));
    }
  }

  /** Sounds, sparks and screen shake for what happened this tick. */
  private react(events: GameEvent[]): void {
    const cam = cameraX(this.state, this.stage.width);
    const pan = (x: number): number => (toPx(x) - cam - SCREEN_WIDTH / 2) / (SCREEN_WIDTH / 2);
    const play = (name: SoundName, x?: number, volume = 1): void =>
      this.s.audio.play(name, volume, x === undefined ? 0 : pan(x));
    const shakeFor = (ticks: number): void => {
      this.shake = Math.max(this.shake, ticks);
    };
    for (const e of events) {
      switch (e.type) {
        case 'hit': {
          this.sparks.push({ x: e.x, y: e.y, life: SPARK_LIFE, kind: 'hit' });
          const heavy = e.damage >= 50;
          play(heavy ? 'hit_heavy' : 'hit_light', e.x);
          if (heavy) shakeFor(6);
          const target = this.state.fighters[1 - e.attacker] as FighterState;
          this.info.combo = target.comboTaken;
          this.info.damage = target.comboTaken === 1 ? e.damage : this.info.damage + e.damage;
          this.adv = { attacker: e.attacker, attFree: null, defFree: null };
          break;
        }
        case 'block':
          this.sparks.push({ x: e.x, y: e.y, life: SPARK_LIFE, kind: 'block' });
          play('block', e.x);
          this.adv = { attacker: e.attacker, attFree: null, defFree: null };
          break;
        case 'clash':
          this.sparks.push({ x: e.x, y: e.y, life: SPARK_LIFE, kind: 'clash' });
          play('clash', e.x);
          break;
        case 'tech':
          this.sparks.push({ x: e.x, y: e.y, life: SPARK_LIFE, kind: 'clash' });
          play('tech', e.x);
          break;
        case 'swing': {
          if (e.moveId === 'grab' || e.moveId === 'grabBack') break;
          const heavy =
            e.moveId.startsWith('heavy') ||
            e.moveId.startsWith('special') ||
            e.moveId.endsWith('Heavy');
          play(heavy ? 'swing_heavy' : 'swing_light', this.state.fighters[e.side].x, 0.7);
          break;
        }
        case 'grabbed':
          play('grab', this.state.fighters[e.attacker].x);
          break;
        case 'throw':
          play('throw', this.state.fighters[e.attacker].x);
          shakeFor(10);
          this.info.combo = 1;
          this.info.damage = e.damage;
          break;
        case 'guardCrush':
          play('guard_crush', this.state.fighters[e.side].x);
          shakeFor(12);
          break;
        case 'jump':
          play('jump', this.state.fighters[e.side].x, 0.6);
          break;
        case 'land':
          play('land', this.state.fighters[e.side].x, 0.4);
          break;
        case 'projectile':
          play('projectile', this.state.fighters[e.owner].x);
          break;
        case 'ko':
          play('ko');
          shakeFor(18);
          break;
        case 'roundStart':
          play('round');
          break;
        case 'fight':
          play('fight');
          break;
        case 'timeover':
          play('timeover');
          break;
        case 'hatsu': {
          const f = this.state.fighters[e.side];
          const name = this.roster[f.fighterId]?.moves[e.moveId]?.name ?? 'HATSU';
          this.cutin = { side: e.side, name, t: 0, total: this.state.superFreeze };
          play('hatsu');
          break;
        }
        case 'koStrike':
          play('ko_strike', this.state.fighters[e.side].x);
          break;
        case 'ren':
          play('aura', this.state.fighters[e.side].x, 0.8);
          break;
        case 'ken':
          play('aura', this.state.fighters[e.side].x, 0.5);
          break;
        case 'stock':
          play('stock', this.state.fighters[e.side].x, 0.7);
          break;
        default:
          break;
      }
    }
  }

  private updateRed(): void {
    const over = this.state.round.phase !== 'fight';
    this.state.fighters.forEach((f, i) => {
      const red = this.red[i] ?? f.health;
      if (red < f.health) this.red[i] = f.health;
      else if ((f.comboTaken === 0 || over) && red > f.health)
        this.red[i] = Math.max(f.health, red - 6);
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

  render(ctx: CanvasRenderingContext2D): void {
    drawMatch(ctx, {
      state: this.state,
      roster: this.roster,
      sheets: SHEETS,
      sprites: this.s.sprites,
      stage: this.stage,
      sparks: this.sparks,
      debug: this.s.debug,
      training: this.training ? this.info : null,
      red: this.red,
      shake: this.shake,
      pause: this.paused ? { items: PAUSE_ITEMS, selected: this.pauseSel } : null,
      cutin: this.cutin,
    });
  }

  private newMatch(): GameState {
    const a = this.roster[this.p1];
    const b = this.roster[this.p2];
    if (!a || !b) throw new Error('Unknown fighter');
    const state = createMatch(a, b, { stageWidth: this.stage.width, training: this.training });
    this.red = [a.health, b.health];
    return state;
  }
}
