import { DEFAULT_STAGE_WIDTH, GUARD_MAX, ROUND_SECONDS, START_OFFSET } from './constants';
import { px } from './math/fixed';
import { createInputState } from './input';
import type { Fighter, FighterState, GameState, Rules } from './types';

export function createFighterState(side: 0 | 1, def: Fighter, centre: number): FighterState {
  return {
    side,
    fighterId: def.id,
    x: centre + (side === 0 ? -START_OFFSET : START_OFFSET),
    y: 0,
    vx: 0,
    vy: 0,
    facing: side === 0 ? 1 : -1,
    mode: 'idle',
    modeT: 0,
    timer: 0,
    crouching: false,
    jumpDir: 0,
    airAttackUsed: false,
    moveId: null,
    moveT: 0,
    frame: 0,
    hitMask: 0,
    connected: false,
    health: def.health,
    comboTaken: 0,
    juggle: 0,
    slideVx: 0,
    slideT: 0,
    guard: GUARD_MAX,
    guardWait: 0,
    aura: 0,
    koStocks: 0,
    zetsu: 0,
    tag: 0,
    install: 0,
    installPct: 100,
    installDrain: 0,
    installArmor: false,
    lastSpecial: null,
    borrow: '',
    input: createInputState(),
  };
}

export interface MatchOptions {
  seed?: number;
  /** Fighting width in pixels (from the stage). */
  stageWidth?: number;
  roundsToWin?: number;
  /** Round length in seconds; 0 = no timer. */
  roundSeconds?: number;
  training?: boolean;
  /** Start straight in the fight, without the round intro (tests, training). */
  skipIntro?: boolean;
}

export function createMatch(p1: Fighter, p2: Fighter, options: MatchOptions = {}): GameState {
  const width = px(options.stageWidth ?? DEFAULT_STAGE_WIDTH);
  const centre = width >> 1;
  const training = options.training ?? false;
  const rules: Rules = {
    roundsToWin: options.roundsToWin ?? 2,
    roundTicks: training ? 0 : (options.roundSeconds ?? ROUND_SECONDS) * 60,
    training,
  };
  const fight = training || options.skipIntro === true;
  return {
    rules,
    round: {
      number: 1,
      phase: fight ? 'fight' : 'intro',
      phaseT: 0,
      timer: rules.roundTicks,
      wins: [0, 0],
      winner: -1,
      matchWinner: -1,
    },
    tick: 0,
    stage: { left: 0, right: width },
    projectiles: [],
    nextId: 1,
    simTick: 0,
    seed: options.seed ?? 1,
    hitstop: 0,
    superFreeze: 0,
    fighters: [createFighterState(0, p1, centre), createFighterState(1, p2, centre)],
  };
}

/** Centre of the stage, where fighters start. */
export function stageCentre(state: GameState): number {
  return (state.stage.left + state.stage.right) >> 1;
}

/** Copy of a state for rollback snapshots. State is plain data, so this is exact. */
export function cloneState(state: GameState): GameState {
  return structuredClone(state);
}
