import type { InputState } from './input';

/* ---------- Data files (written in pixels, easy to read and tune) ---------- */

export type Guard = 'high' | 'mid' | 'low' | 'unblockable';
export type MoveKind = 'normal' | 'special' | 'hatsu' | 'throw';
export type Stance = 'stand' | 'crouch' | 'air';

export type MoveId =
  | 'lightA'
  | 'lightB'
  | 'lightC'
  | 'lightUp'
  | 'heavy'
  | 'heavyFwd'
  | 'heavyBack'
  | 'heavyUp'
  | 'crouchLight'
  | 'crouchHeavy'
  | 'airLight'
  | 'airHeavy'
  | 'airSpecial'
  | 'specialN'
  | 'specialF'
  | 'specialB'
  | 'specialU'
  | 'specialD';

/** A box relative to the fighter: x forward from the body centre, y up from the feet. */
export type Box = [x: number, y: number, w: number, h: number];

export interface HitDef {
  /** First and last active animation frame. */
  frames: [number, number];
  box: Box;
  damage: number;
  guard: Guard;
  hitstun: number;
  blockstun: number;
  /** Distance in pixels the target slides back. */
  push: number;
  /** Ticks both fighters freeze on contact. */
  hitstop: number;
  knockdown?: boolean;
  /** Sends the target airborne: [away speed, up speed] in pixels per tick. */
  launch?: [number, number];
}

export interface MoveDef {
  name: string;
  kind: MoveKind;
  stance: Stance;
  /** Ticks each animation frame lasts. */
  durations: number[];
  hits: HitDef[];
  /** Velocity changes: [frame, forward speed, up speed] in pixels per tick. */
  motion?: [number, number, number][];
  /** Moves this one can cancel into after it connects. */
  chain?: MoveId[];
  /** Can cancel into specials after it connects. */
  cancelable?: boolean;
  /** Invincible from this frame to this frame. */
  invuln?: [number, number];
  /** Recovery ticks if an air move lands before it ends. */
  landLag?: number;
}

export interface FighterDef {
  id: string;
  name: string;
  /** Placeholder body colour until sprites exist. */
  color: string;
  health: number;
  /** Standing height, crouching height and body width in pixels (PLAN.md section 5.7). */
  height: number;
  crouchHeight: number;
  width: number;
  /** Speeds in pixels per tick. */
  walk: number;
  back: number;
  dash: number;
  backdash: [number, number];
  jump: [number, number];
  gravity: number;
  moves: Partial<Record<MoveId, MoveDef>>;
}

/* ---------- Compiled data (fixed-point integers, used by the simulation) ---------- */

export interface Hit extends Omit<HitDef, 'box' | 'push' | 'launch'> {
  box: Box;
  push: number;
  launch: [number, number] | null;
}

export interface Move extends Omit<MoveDef, 'hits' | 'motion' | 'chain'> {
  id: MoveId;
  hits: Hit[];
  motion: [number, number, number][];
  chain: MoveId[];
  /** Tick each animation frame starts at. */
  frameStarts: number[];
  totalTicks: number;
}

export interface Fighter {
  id: string;
  name: string;
  color: string;
  health: number;
  height: number;
  crouchHeight: number;
  width: number;
  walk: number;
  back: number;
  dash: number;
  backdash: [number, number];
  jump: [number, number];
  gravity: number;
  moves: Partial<Record<MoveId, Move>>;
}

/* ---------- Game state (plain integers and strings only) ---------- */

export type Mode =
  | 'idle'
  | 'walk'
  | 'crouch'
  | 'dash'
  | 'backdash'
  | 'jumpSquat'
  | 'air'
  | 'landing'
  | 'move'
  | 'hitstun'
  | 'blockstun'
  | 'launched'
  | 'knockdown'
  | 'getup'
  | 'ko';

export interface FighterState {
  side: 0 | 1;
  fighterId: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  facing: 1 | -1;
  mode: Mode;
  /** Ticks spent in the current mode. */
  modeT: number;
  /** Ticks left in timed modes (stun, landing, knockdown). */
  timer: number;
  crouching: boolean;
  jumpDir: -1 | 0 | 1;
  airAttackUsed: boolean;
  moveId: MoveId | null;
  moveT: number;
  frame: number;
  /** One bit per hit of the current move that already connected. */
  hitMask: number;
  connected: boolean;
  health: number;
  /** Hits taken in the current combo (sets damage scaling). */
  comboTaken: number;
  juggle: number;
  slideVx: number;
  slideT: number;
  input: InputState;
}

export interface GameState {
  tick: number;
  /** Counts only ticks outside hitstop; input timing uses this. */
  simTick: number;
  seed: number;
  hitstop: number;
  fighters: [FighterState, FighterState];
}

export type GameEvent =
  | { type: 'hit'; attacker: 0 | 1; damage: number; combo: number; x: number; y: number }
  | { type: 'block'; attacker: 0 | 1; x: number; y: number }
  | { type: 'ko'; loser: 0 | 1 }
  | { type: 'jump'; side: 0 | 1 }
  | { type: 'land'; side: 0 | 1 }
  | { type: 'reset' };
