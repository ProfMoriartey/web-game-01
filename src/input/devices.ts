import { Btn } from '../sim/input';
import {
  ACTIONS,
  DEFAULT_KEYS,
  DEFAULT_PAD,
  keysToMask,
  loadKeyBindings,
  rebind,
  saveKeyBindings,
  type Action,
  type KeyBindings,
} from './bindings';

const STICK_DEADZONE = 0.5;

/** Reads keyboard and gamepads into one button mask per player, once per tick. */
export class InputDevices {
  readonly keys: [KeyBindings, KeyBindings] = loadKeyBindings();
  private readonly held = new Set<string>();
  /** Keys pressed since the last read: a tap shorter than one tick still counts once. */
  private readonly tapped = new Set<string>();
  /** Menu keys (Enter, Escape, gamepad Start) pressed since they were last taken. */
  private readonly system = new Set<string>();
  private padStart = [false, false];
  /** Keys that belong to the game, so the page doesn't scroll on arrows or space. */
  private readonly gameKeys = new Set<string>();

  constructor(target: Window = window) {
    this.refreshGameKeys();
    target.addEventListener('keydown', (e) => {
      if (this.gameKeys.has(e.code)) e.preventDefault();
      if (!e.repeat) this.tapped.add(e.code);
      if (!e.repeat && SYSTEM_KEYS.has(e.code)) this.system.add(e.code);
      if (SYSTEM_KEYS.has(e.code)) e.preventDefault();
      this.held.add(e.code);
    });
    target.addEventListener('keyup', (e) => this.held.delete(e.code));
    target.addEventListener('blur', () => this.held.clear());
  }

  private refreshGameKeys(): void {
    this.gameKeys.clear();
    for (const p of this.keys) for (const a of ACTIONS) for (const c of p[a]) this.gameKeys.add(c);
  }

  /** Changes one key and saves the bindings. Enter and Escape stay reserved for menus. */
  bind(player: 0 | 1, action: Action, code: string): boolean {
    if (SYSTEM_KEYS.has(code)) return false;
    rebind(this.keys, player, action, code);
    this.refreshGameKeys();
    saveKeyBindings(this.keys);
    return true;
  }

  resetBindings(): void {
    const fresh = structuredClone(DEFAULT_KEYS);
    this.keys[0] = fresh[0];
    this.keys[1] = fresh[1];
    this.refreshGameKeys();
    saveKeyBindings(this.keys);
  }

  /** Menu keys pressed since the last call ('Enter', 'Escape', 'Start'). */
  takeSystem(): Set<string> {
    const out = new Set(this.system);
    this.system.clear();
    const pads = connectedPads();
    pads.forEach((pad, i) => {
      const down = pad.buttons[9]?.pressed === true;
      if (down && !this.padStart[i]) out.add('Start');
      this.padStart[i] = down;
    });
    return out;
  }

  read(): [number, number] {
    const pads = readPads();
    const down = new Set([...this.held, ...this.tapped]);
    this.tapped.clear();
    return [0, 1].map((p) => keysToMask(down, this.keys[p as 0 | 1]) | (pads[p] ?? 0)) as [
      number,
      number,
    ];
  }
}

const SYSTEM_KEYS = new Set(['Enter', 'Escape', 'NumpadEnter']);

function connectedPads(): Gamepad[] {
  try {
    const pads =
      typeof navigator !== 'undefined' && navigator.getGamepads ? [...navigator.getGamepads()] : [];
    return pads.filter((p): p is Gamepad => p !== null && p.connected).slice(0, 2);
  } catch {
    return [];
  }
}

/** Gamepad 1 drives player 1, gamepad 2 drives player 2. */
function readPads(): number[] {
  return connectedPads().map(padToMask);
}

export function padToMask(pad: Pick<Gamepad, 'buttons' | 'axes'>): number {
  let mask = 0;
  for (const a of ACTIONS) {
    if (DEFAULT_PAD[a].some((i) => pad.buttons[i]?.pressed)) mask |= Btn[a];
  }
  const x = pad.axes[0] ?? 0;
  const y = pad.axes[1] ?? 0;
  if (x < -STICK_DEADZONE) mask |= Btn.Left;
  if (x > STICK_DEADZONE) mask |= Btn.Right;
  if (y < -STICK_DEADZONE) mask |= Btn.Up;
  if (y > STICK_DEADZONE) mask |= Btn.Down;
  return mask;
}
