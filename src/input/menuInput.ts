import { Btn } from '../sim/input';

export interface PlayerMenu {
  up: boolean;
  down: boolean;
  left: boolean;
  right: boolean;
  /** Light button. */
  confirm: boolean;
  /** Heavy button. */
  back: boolean;
}

export interface MenuFrame {
  /** Raw button masks this tick (what the match feeds the simulation). */
  raw: readonly [number, number];
  players: [PlayerMenu, PlayerMenu];
  /** Enter or gamepad Start. */
  start: boolean;
  escape: boolean;
  /** Either player, or the system keys: handy for single-cursor menus. */
  any: PlayerMenu;
}

const REPEAT_DELAY = 18;
const REPEAT_EVERY = 5;
const DIRS = [
  ['up', Btn.Up],
  ['down', Btn.Down],
  ['left', Btn.Left],
  ['right', Btn.Right],
] as const;

/**
 * Turns held buttons into menu presses: one press per tap, and auto-repeat after a short hold
 * so a held direction scrolls through a list.
 */
export class MenuInput {
  private prev: [number, number] = [0, 0];
  private held: [Record<string, number>, Record<string, number>] = [{}, {}];

  update(masks: readonly [number, number], system: ReadonlySet<string>): MenuFrame {
    const players = [0, 1].map((p) => this.player(p as 0 | 1, masks[p] ?? 0)) as [
      PlayerMenu,
      PlayerMenu,
    ];
    const start = system.has('Enter') || system.has('NumpadEnter') || system.has('Start');
    const escape = system.has('Escape');
    const [a, b] = players;
    const any: PlayerMenu = {
      up: a.up || b.up,
      down: a.down || b.down,
      left: a.left || b.left,
      right: a.right || b.right,
      confirm: a.confirm || b.confirm || start,
      back: a.back || b.back || escape,
    };
    return { raw: masks, players, start, escape, any };
  }

  private player(p: 0 | 1, mask: number): PlayerMenu {
    const pressed = mask & ~this.prev[p];
    this.prev[p] = mask;
    const out: PlayerMenu = {
      up: false,
      down: false,
      left: false,
      right: false,
      confirm: (pressed & Btn.Light) !== 0,
      back: (pressed & Btn.Heavy) !== 0,
    };
    const held = this.held[p];
    for (const [name, bit] of DIRS) {
      if (mask & bit) {
        const t = (held[name] = (held[name] ?? 0) + 1);
        out[name] = t === 1 || (t > REPEAT_DELAY && (t - REPEAT_DELAY) % REPEAT_EVERY === 0);
      } else held[name] = 0;
    }
    return out;
  }
}
