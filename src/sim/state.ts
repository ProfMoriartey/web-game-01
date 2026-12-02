import { START_X } from './constants';
import { createInputState } from './input';
import type { Fighter, FighterState, GameState } from './types';

export function createFighterState(side: 0 | 1, def: Fighter): FighterState {
  return {
    side,
    fighterId: def.id,
    x: START_X[side],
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
    input: createInputState(),
  };
}

export function createMatch(p1: Fighter, p2: Fighter, seed = 1): GameState {
  return {
    tick: 0,
    simTick: 0,
    seed,
    hitstop: 0,
    fighters: [createFighterState(0, p1), createFighterState(1, p2)],
  };
}

/** Copy of a state for rollback snapshots. State is plain data, so this is exact. */
export function cloneState(state: GameState): GameState {
  return structuredClone(state);
}
