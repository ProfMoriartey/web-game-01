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
  | 'specialD'
  | 'grab'
  | 'grabBack'
  | 'ko'
  | 'hatsu'
  | 'maxHatsu';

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
  /** If blocked, the guard breaks at once (Ko, Max Hatsu). Also breaks armor. */
  guardBreak?: boolean;
  /** Marks the target for this many ticks, hit or blocked (Hisoka's Bungee Gum). */
  tag?: number;
}

/** A thrown attack that travels on its own (Jajanken Paper, yo-yo). */
export interface ProjectileDef {
  /** Animation frame of the move on which it appears. */
  atFrame: number;
  /** Spawn point relative to the fighter: [forward, up] in pixels. */
  offset: [number, number];
  /** [forward, up] pixels per tick. */
  speed: [number, number];
  /** Added to the speed every tick: a negative forward value slows it and brings it back (yo-yo). */
  accel?: [number, number];
  /** Appears at the opponent's position instead of the thrower's (Leorio's warp punch). */
  atTarget?: boolean;
  /** Ticks before it disappears. */
  life: number;
  box: Box;
  /** How many times it can hit before it disappears (default 1). */
  hits?: number;
  /** Ticks between hits for multi-hit projectiles. */
  rehit?: number;
  /** Sprite animation name (defaults to `<moveId>_projectile`). */
  anim?: string;
  hit: Omit<HitDef, 'frames' | 'box'>;
}

export interface MoveDef {
  name: string;
  /** Sprite animation name; defaults to the move id. Animation frame i = move frame i. */
  anim?: string;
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
  projectile?: ProjectileDef;
  /** Aura spent to use the move (100 = one stock). */
  cost?: number;
  /** Ko: spends every full stock; each hit's damage is multiplied by the stocks spent. */
  spendAll?: boolean;
  /** Ticks the whole screen freezes for the cut-in when the move starts (Hatsu). */
  superFreeze?: number;
  /** Super armor between these frames: hits still hurt but don't interrupt (Uvogin). */
  armor?: [number, number];
  /** Timed power-up when the move starts (Kurapika's Emperor Time). */
  install?: InstallDef;
  /** If the opponent is tagged, yank them over at this speed in px per tick (Hisoka). */
  pull?: number;
  /** Uses the opponent's last special move instead, if they have used one (Chrollo). */
  steal?: boolean;
  /** Makes the move a throw: on contact the target is held, then released with damage. */
  grab?: GrabDef;
  /**
   * Counter stance: a hit landing between these frames does no damage and the fighter answers
   * with the `into` move at once (Nobunaga's iai, Feitan's Pain Packer). Throws still work.
   */
  counter?: CounterDef;
  /** Only reachable as a counter's answer, never from a button press. */
  followUp?: boolean;
  /** Health restored when the move starts, up to the fighter's maximum (Machi, Pitou, Bisky). */
  heal?: number;
}

export interface CounterDef {
  frames: [number, number];
  into: MoveId;
}

export interface InstallDef {
  ticks: number;
  /** Damage dealt during the power-up, in percent (120 = +20%). */
  damage: number;
  /** Lose 1 health every this many ticks while it lasts (0 = no drain). */
  drain: number;
  /** Hits don't interrupt while it lasts, except guard-breaking ones (Youpi's Rage). */
  armor?: boolean;
}

export interface GrabDef {
  damage: number;
  /** Ticks the target is held before the throw lands (the tech window is inside this). */
  hold: number;
  /** [away, up] pixels per tick when released. */
  launch: [number, number];
  /** Back throw: the target ends up on the other side. */
  swap?: boolean;
}

export interface FighterDef {
  id: string;
  name: string;
  /** Nen type shown on character select. */
  nen?: string;
  /** Placeholder body colour until sprites exist. */
  color: string;
  /** Colour of the fighter's Nen aura glow. */
  aura?: string;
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

export interface Projectile extends Omit<
  ProjectileDef,
  'offset' | 'speed' | 'accel' | 'box' | 'hit'
> {
  offset: [number, number];
  speed: [number, number];
  accel: [number, number];
  box: Box;
  hits: number;
  rehit: number;
  anim: string;
  hit: Hit;
}

export interface Move extends Omit<
  MoveDef,
  'hits' | 'motion' | 'chain' | 'projectile' | 'anim' | 'grab'
> {
  id: MoveId;
  grab: (Omit<GrabDef, 'launch'> & { launch: [number, number] }) | null;
  anim: string;
  hits: Hit[];
  /** Extra hurtbox per animation frame (a stretched arm can be hit), from the sprite sheet. */
  hurt: (Box | null)[];
  projectile: Projectile | null;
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
  aura: string;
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

/* ---------- Sprite sheets (written by the packer and the editor) ---------- */

export interface FrameDef {
  /** Where the frame sits in the atlas image. */
  x: number;
  y: number;
  w: number;
  h: number;
  /** The fighter's feet (body centre, ground line) inside the frame. */
  ax: number;
  ay: number;
  /** Extra hurtbox for this frame, relative to the fighter like a hitbox. */
  hurt?: Box;
}

export interface AnimDef {
  /** Playback speed for looping animations (moves use their own durations). */
  fps?: number;
  loop?: boolean;
  frames: FrameDef[];
}

export interface SheetDef {
  /** Atlas image path under public/. */
  image: string;
  /** True for script-drawn stand-in art; real art sheets are never overwritten by the placeholder script. */
  placeholder?: boolean;
  anims: Record<string, AnimDef>;
}

/* ---------- Game state (plain integers and strings only) ---------- */

export interface ProjectileState {
  id: number;
  owner: 0 | 1;
  /** Fighter whose move made it (differs from the owner's fighter for stolen moves). */
  fighter: string;
  moveId: MoveId;
  /** Facing of the thrower: sets which way it hits and how its box is mirrored. */
  dir: 1 | -1;
  x: number;
  y: number;
  vx: number;
  vy: number;
  /** Ticks alive so far, and ticks left. */
  t: number;
  life: number;
  hitsLeft: number;
  /** Ticks until it may hit again. */
  cooldown: number;
}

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
  | 'ko'
  | 'dizzy'
  | 'throwing'
  | 'thrown'
  | 'win'
  | 'ren'
  | 'ken';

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
  /** Guard gauge: blocking drains it; empty means a guard crush (dizzy). */
  guard: number;
  /** Ticks before the guard gauge starts refilling. */
  guardWait: number;
  /** Nen aura, 0-300: three stocks of 100. */
  aura: number;
  /** Stocks spent on the current Ko (multiplies its damage). */
  koStocks: number;
  /** Ticks of Zetsu left after a Ko: no aura gain and 25% more damage taken. */
  zetsu: number;
  /** Ticks left on a Bungee Gum tag. */
  tag: number;
  /** Power-up (install) ticks left, its damage percent and health drain rate. */
  install: number;
  installPct: number;
  installDrain: number;
  installArmor: boolean;
  /** The last special move this fighter used (Chrollo can steal it). */
  lastSpecial: MoveId | null;
  /** While using a stolen move: whose move it is ('' = own). */
  borrow: string;
  input: InputState;
}

export type Phase = 'intro' | 'fight' | 'ko' | 'timeover' | 'matchEnd';

export interface Rules {
  roundsToWin: number;
  /** Round length in ticks; 0 = no timer. */
  roundTicks: number;
  /** Training: no timer, no KO, no rounds. */
  training: boolean;
}

export interface RoundState {
  number: number;
  phase: Phase;
  phaseT: number;
  /** Ticks left on the round clock. */
  timer: number;
  wins: [number, number];
  /** Winner of the current round once decided: side, 2 for a draw, -1 while fighting. */
  winner: -1 | 0 | 1 | 2;
  /** Winner of the match once over, else -1. */
  matchWinner: -1 | 0 | 1;
}

export interface GameState {
  tick: number;
  /** Fighting area edges in fixed-point. */
  stage: { left: number; right: number };
  projectiles: ProjectileState[];
  nextId: number;
  /** Counts only ticks outside hitstop; input timing uses this. */
  simTick: number;
  seed: number;
  hitstop: number;
  /** Ticks the screen stays frozen for a Hatsu cut-in. */
  superFreeze: number;
  rules: Rules;
  round: RoundState;
  fighters: [FighterState, FighterState];
}

export type GameEvent =
  | { type: 'hit'; attacker: 0 | 1; damage: number; combo: number; x: number; y: number }
  | { type: 'block'; attacker: 0 | 1; x: number; y: number }
  | { type: 'jump'; side: 0 | 1 }
  | { type: 'land'; side: 0 | 1 }
  | { type: 'projectile'; owner: 0 | 1 }
  | { type: 'clash'; x: number; y: number }
  | { type: 'swing'; side: 0 | 1; moveId: MoveId }
  | { type: 'grabbed'; attacker: 0 | 1 }
  | { type: 'throw'; attacker: 0 | 1; damage: number }
  | { type: 'tech'; x: number; y: number }
  | { type: 'guardCrush'; side: 0 | 1 }
  | { type: 'roundStart'; round: number }
  | { type: 'fight' }
  | { type: 'timeover' }
  | { type: 'roundEnd'; winner: 0 | 1 | 2 }
  | { type: 'matchEnd'; winner: 0 | 1 }
  | { type: 'hatsu'; side: 0 | 1; moveId: MoveId; max: boolean }
  | { type: 'ko'; loser: 0 | 1 }
  | { type: 'koStrike'; side: 0 | 1; stocks: number }
  | { type: 'ren'; side: 0 | 1 }
  | { type: 'ken'; side: 0 | 1 }
  | { type: 'stock'; side: 0 | 1 }
  | { type: 'armor'; side: 0 | 1; x: number; y: number }
  | { type: 'tagged'; side: 0 | 1 }
  | { type: 'pull'; side: 0 | 1 }
  | { type: 'install'; side: 0 | 1 }
  | { type: 'counter'; side: 0 | 1; x: number; y: number }
  | { type: 'heal'; side: 0 | 1; amount: number }
  | { type: 'steal'; side: 0 | 1; moveId: MoveId; from: string };
