/**
 * Input inside the simulation: buttons as bits, directions relative to facing, the input buffer
 * and motion detection. Everything here works on plain numbers stored in game state.
 */

export const Btn = {
  Up: 1 << 0,
  Down: 1 << 1,
  Left: 1 << 2,
  Right: 1 << 3,
  Light: 1 << 4,
  Heavy: 1 << 5,
  Special: 1 << 6,
  Grab: 1 << 7,
  Hatsu: 1 << 8,
  MaxHatsu: 1 << 9,
} as const;

export const BUTTON_COUNT = 10;
export const ALL_BUTTONS = (1 << BUTTON_COUNT) - 1;

/** Index of each button bit, for the per-button press arrays. */
export const BtnIndex = {
  Up: 0,
  Down: 1,
  Left: 2,
  Right: 3,
  Light: 4,
  Heavy: 5,
  Special: 6,
  Grab: 7,
  Hatsu: 8,
  MaxHatsu: 9,
} as const;

/** A press stays usable for this many ticks, so a slightly early input still comes out. */
export const BUFFER_TICKS = 6;
/** Two taps of a direction within this many ticks make a dash. */
export const DOUBLE_TAP_TICKS = 12;
/** A quarter circle must be finished within this many ticks. */
export const MOTION_TICKS = 15;
/** Directions kept in history for motion detection. */
export const HISTORY_LENGTH = 20;

export interface InputState {
  prev: number;
  /** Tick of each button's latest press. */
  pressTick: number[];
  /** Tick of each button's press before that (for double taps). */
  prevPressTick: number[];
  /** Press tick that an action already used, so one press does one thing. */
  usedTick: number[];
  /** Recent directions in numpad notation, oldest first. */
  history: number[];
}

const NEVER = -10_000;

export function createInputState(): InputState {
  return {
    prev: 0,
    pressTick: new Array<number>(BUTTON_COUNT).fill(NEVER),
    prevPressTick: new Array<number>(BUTTON_COUNT).fill(NEVER),
    usedTick: new Array<number>(BUTTON_COUNT).fill(NEVER),
    history: [],
  };
}

/**
 * Direction in numpad notation, relative to facing:
 * 7 8 9
 * 4 5 6   (6 = toward where the fighter faces)
 * 1 2 3
 * Left and right together count as neither.
 */
export function numpad(mask: number, facing: number): number {
  const left = (mask & Btn.Left) !== 0;
  const right = (mask & Btn.Right) !== 0;
  const up = (mask & Btn.Up) !== 0;
  const down = (mask & Btn.Down) !== 0;
  let h = 0;
  if (left !== right) h = (right ? 1 : -1) * facing;
  const v = up === down ? 0 : up ? 1 : -1;
  return 5 + h + v * 3;
}

export const isBack = (dir: number): boolean => dir === 1 || dir === 4 || dir === 7;
export const isForward = (dir: number): boolean => dir === 3 || dir === 6 || dir === 9;
export const isDown = (dir: number): boolean => dir === 1 || dir === 2 || dir === 3;
export const isUp = (dir: number): boolean => dir === 7 || dir === 8 || dir === 9;

/** Records this tick's buttons: new presses and direction history. */
export function recordInput(input: InputState, mask: number, tick: number, facing: number): void {
  const pressed = mask & ~input.prev;
  for (let i = 0; i < BUTTON_COUNT; i++) {
    if (pressed & (1 << i)) {
      input.prevPressTick[i] = input.pressTick[i] ?? NEVER;
      input.pressTick[i] = tick;
    }
  }
  input.prev = mask;
  input.history.push(numpad(mask, facing));
  if (input.history.length > HISTORY_LENGTH) input.history.shift();
}

/** True if the button was pressed within the buffer window and that press is unused. */
export function buffered(input: InputState, index: number, tick: number): boolean {
  const at = input.pressTick[index] ?? NEVER;
  return at > (input.usedTick[index] ?? NEVER) && tick - at < BUFFER_TICKS;
}

/** True if the button was pressed within the buffer window, used or not (for chords). */
export function recent(input: InputState, index: number, tick: number): boolean {
  return tick - (input.pressTick[index] ?? NEVER) < BUFFER_TICKS;
}

export function consume(input: InputState, index: number): void {
  input.usedTick[index] = input.pressTick[index] ?? NEVER;
}

/** True if the button was tapped twice quickly and the second tap is this tick. */
export function doubleTapped(input: InputState, index: number, tick: number): boolean {
  const last = input.pressTick[index] ?? NEVER;
  const before = input.prevPressTick[index] ?? NEVER;
  return last === tick && last - before <= DOUBLE_TAP_TICKS;
}

/** Finds the directions in order within the last MOTION_TICKS ticks (others may sit between). */
function hasSequence(history: number[], sequence: number[]): boolean {
  const recent = history.slice(-MOTION_TICKS);
  let step = 0;
  for (const dir of recent) {
    if (dir === sequence[step]) step++;
    if (step === sequence.length) return true;
  }
  return false;
}

/**
 * Directions in history are stored relative to the facing at the time. A fighter who turns
 * mid-motion simply fails the motion, which is the usual behaviour.
 */
export const quarterCircleForward = (history: number[]): boolean => hasSequence(history, [2, 3, 6]);
export const quarterCircleBack = (history: number[]): boolean => hasSequence(history, [2, 1, 4]);
