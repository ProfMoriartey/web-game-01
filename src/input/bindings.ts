import { Btn } from '../sim/input';

export type Action = keyof typeof Btn;
export const ACTIONS = Object.keys(Btn) as Action[];

/** Keyboard codes (KeyboardEvent.code) for each action, per player. */
export type KeyBindings = Record<Action, string[]>;

export const DEFAULT_KEYS: [KeyBindings, KeyBindings] = [
  {
    Up: ['KeyW'],
    Down: ['KeyS'],
    Left: ['KeyA'],
    Right: ['KeyD'],
    Light: ['KeyC'],
    Heavy: ['KeyV'],
    Special: ['KeyB'],
    Grab: ['KeyF'],
    Hatsu: ['KeyG'],
    MaxHatsu: ['KeyH'],
  },
  {
    Up: ['ArrowUp'],
    Down: ['ArrowDown'],
    Left: ['ArrowLeft'],
    Right: ['ArrowRight'],
    Light: ['KeyJ'],
    Heavy: ['KeyK'],
    Special: ['KeyL'],
    Grab: ['KeyU'],
    Hatsu: ['KeyI'],
    MaxHatsu: ['KeyO'],
  },
];

/**
 * Gamepad buttons (standard mapping) for each action. D-pad and left stick also move.
 * Xbox names: A 0, B 1, X 2, Y 3, LB 4, RB 5, LT 6, RT 7.
 */
export const DEFAULT_PAD: Record<Action, number[]> = {
  Up: [12],
  Down: [13],
  Left: [14],
  Right: [15],
  Light: [2],
  Heavy: [3],
  Special: [1],
  Grab: [0],
  Hatsu: [5],
  MaxHatsu: [7],
};

const STORAGE_KEY = 'hunter-px-hunter.keys.v1';

/** Loads saved key bindings, falling back to the defaults if none are saved or storage fails. */
export function loadKeyBindings(): [KeyBindings, KeyBindings] {
  const defaults = structuredClone(DEFAULT_KEYS);
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const saved = JSON.parse(raw) as Partial<KeyBindings>[];
    return defaults.map((d, i) => ({ ...d, ...saved[i] })) as [KeyBindings, KeyBindings];
  } catch {
    return defaults;
  }
}

export function saveKeyBindings(bindings: [KeyBindings, KeyBindings]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bindings));
  } catch {
    // Storage unavailable (private window): bindings last for this session only.
  }
}

/** Rebinds one action for one player to a single key, removing that key from other actions. */
export function rebind(
  bindings: [KeyBindings, KeyBindings],
  player: 0 | 1,
  action: Action,
  code: string,
): void {
  for (const p of bindings) {
    for (const a of ACTIONS) p[a] = p[a].filter((c) => c !== code);
  }
  bindings[player][action] = [code];
}

/** Turns held keys into a button mask for one player. */
export function keysToMask(held: ReadonlySet<string>, keys: KeyBindings): number {
  let mask = 0;
  for (const a of ACTIONS) {
    if (keys[a].some((c) => held.has(c))) mask |= Btn[a];
  }
  return mask;
}
