import { SCREEN_WIDTH } from '../app/config';
import type { Scene, Services } from '../app/scene';
import type { SoundName } from '../audio/audio';
import { FIGHTERS, SHEETS } from '../data/fighters';
import { STAGES, type StageDef } from '../data/stages';
import type { MenuFrame } from '../input/menuInput';
import type { NetLink } from '../net/link';
import { cameraX, drawMatch, type Spark, type TrainingInfo } from '../render/matchRenderer';
import { toPx } from '../sim/math/fixed';
import { createMatch } from '../sim/state';
import type { Roster } from '../sim/step';
import type { FighterState, GameEvent, GameState, Mode } from '../sim/types';
import { CPU_LEVELS, CpuPlayer } from '../cpu/player';
import { CharacterSelectScene } from './characterSelect';
import { MainMenuScene } from './mainMenu';
import { LocalDriver, NetDriver, NetTestDriver, type MatchDriver } from './matchDrivers';
import { OnlineResultsScene } from './online';
import { ResultsScene } from './results';

const SPARK_LIFE = 10;
const FREE: ReadonlySet<Mode> = new Set(['idle', 'walk', 'crouch', 'dash', 'air']);
const PAUSE_ITEMS = ['RESUME', 'RESTART', 'CHARACTER SELECT', 'MAIN MENU'];
/** Online the game can't stop, so the menu only offers to leave. */
const ONLINE_ITEMS = ['RESUME', 'LEAVE MATCH'];
/** Ticks after the match ends before the results screen. */
const RESULTS_DELAY = 150;

export type MatchMode = 'versus' | 'training' | 'cpu' | 'arcade' | 'online' | 'nettest';

export interface MatchOptions {
  /** Online: the connection to the other player. */
  link?: NetLink;
  /** Online: both machines must start from the same seed. */
  seed?: number;
  stage?: string;
  /** Versus CPU and arcade: the computer's difficulty (index into CPU_LEVELS). */
  cpuLevel?: number;
  /** What comes after the match (arcade); defaults to the results screen. */
  onEnd?: (winner: 0 | 1, wins: [number, number]) => Scene;
}

/** A match between two fighters: local versus, training, online, or the netplay test. */
export class MatchScene implements Scene {
  readonly training: boolean;
  private readonly mode: MatchMode;
  private driver: MatchDriver;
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
    trainingOrMode: boolean | MatchMode,
    private readonly options: MatchOptions = {},
  ) {
    const stageId = options.stage ?? 'heavensArena';
    this.mode =
      typeof trainingOrMode === 'boolean'
        ? trainingOrMode
          ? 'training'
          : 'versus'
        : trainingOrMode;
    this.training = this.mode === 'training';
    this.stage = STAGES[stageId] ?? (STAGES.heavensArena as StageDef);
    this.driver = this.newDriver();
  }

  /** The game state on screen (for debugging and browser tests). */
  get state(): GameState {
    return this.driver.state;
  }

  enter(): void {
    this.s.audio.music(this.stage.music);
  }

  exit(): void {
    this.driver.dispose();
  }

  restart(): void {
    if (this.driver.online) return;
    this.driver.dispose();
    this.driver = this.newDriver();
    this.sparks = [];
    this.cutin = null;
    this.adv = null;
    this.info = { damage: 0, combo: 0, advantage: null };
  }

  update(m: MenuFrame): void {
    if (this.left) return;
    const problem = this.driver.problem();
    if (problem?.startsWith('OPPONENT')) {
      if (m.any.confirm || m.any.back) this.leave(new MainMenuScene(this.s));
      return;
    }
    const online = this.driver.online;
    if (this.paused) {
      this.updatePause(m);
      if (!online || this.left) return;
    } else if (m.start || m.escape) {
      this.paused = true;
      this.pauseSel = 0;
      this.s.audio.play('menu_select');
      if (!online) return;
    }

    // Online the game keeps running under the menu, without this player's input.
    const raw: readonly [number, number] = this.paused ? [0, 0] : m.raw;
    const before = this.state.round.number;
    const events = this.driver.tick(raw);
    if (this.state.round.number !== before) {
      this.red = this.state.fighters.map((f) => f.health) as [number, number];
    }
    this.react(events);
    for (const s of this.sparks) s.life--;
    this.sparks = this.sparks.filter((s) => s.life > 0);
    if (this.shake > 0) this.shake--;
    if (this.cutin && ++this.cutin.t > this.cutin.total) this.cutin = null;
    this.updateRed();
    if (this.training) this.trainingTick();

    const r = this.state.round;
    if (r.phase === 'matchEnd' && r.phaseT >= RESULTS_DELAY && r.matchWinner !== -1) {
      const wins: [number, number] = [r.wins[0], r.wins[1]];
      const link = this.options.link;
      const { s, p1, p2, mode } = this;
      if (this.options.onEnd) this.leave(this.options.onEnd(r.matchWinner, wins));
      else if (this.mode === 'online' && link) {
        this.leave(new OnlineResultsScene(this.s, link, this.p1, this.p2, r.matchWinner, wins));
      } else if (this.mode === 'nettest') this.leave(new MainMenuScene(this.s));
      else {
        const replay = (): Scene =>
          new MatchScene(s, p1, p2, mode, {
            ...this.options,
            seed: Math.floor(Math.random() * 0xffffffff),
          });
        const reselect = (): Scene =>
          new CharacterSelectScene(s, mode === 'cpu' ? 'cpu' : 'versus', [p1, p2]);
        this.leave(new ResultsScene(s, p1, p2, r.matchWinner, wins, replay, reselect));
      }
    }
  }

  private leave(next: Scene): void {
    this.left = true;
    this.s.go(next);
  }

  private pauseItems(): string[] {
    return this.driver.online ? ONLINE_ITEMS : PAUSE_ITEMS;
  }

  private updatePause(m: MenuFrame): void {
    const items = this.pauseItems();
    if (m.any.up || m.any.down) {
      this.pauseSel = (this.pauseSel + (m.any.up ? items.length - 1 : 1)) % items.length;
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
    if (this.driver.online) {
      if (this.pauseSel === 1) {
        this.options.link?.close();
        this.leave(new MainMenuScene(this.s));
      }
      return;
    }
    if (this.pauseSel === 1) this.restart();
    if (this.pauseSel === 2) {
      const back =
        this.mode === 'training' || this.mode === 'cpu' || this.mode === 'arcade'
          ? this.mode
          : 'versus';
      this.leave(new CharacterSelectScene(this.s, back, [this.p1, this.p2]));
    }
    if (this.pauseSel === 3) this.leave(new MainMenuScene(this.s));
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
      shake: this.s.settings.shake ? this.shake : 0,
      pause: this.paused ? { items: this.pauseItems(), selected: this.pauseSel } : null,
      cutin: this.cutin,
      status: this.driver.status(),
      problem: this.driver.problem(),
    });
  }

  private newDriver(): MatchDriver {
    const a = this.roster[this.p1];
    const b = this.roster[this.p2];
    if (!a || !b) throw new Error('Unknown fighter');
    // Online both machines must agree, so match length is fixed there.
    const offline = this.mode !== 'online' && this.mode !== 'nettest';
    const state = createMatch(a, b, {
      stageWidth: this.stage.width,
      training: this.training,
      ...(offline ? { roundsToWin: this.s.settings.roundsToWin } : {}),
      ...(this.options.seed !== undefined ? { seed: this.options.seed } : {}),
    });
    this.red = [a.health, b.health];
    if (this.mode === 'online' && this.options.link) return new NetDriver(state, this.options.link);
    if (this.mode === 'nettest') return new NetTestDriver(state);
    if (this.mode === 'cpu' || this.mode === 'arcade') {
      const level =
        CPU_LEVELS[this.options.cpuLevel ?? 1] ?? (CPU_LEVELS[1] as (typeof CPU_LEVELS)[number]);
      return new LocalDriver(
        state,
        new CpuPlayer(1, level, Math.floor(Math.random() * 0xffffffff)),
      );
    }
    return new LocalDriver(state);
  }
}
