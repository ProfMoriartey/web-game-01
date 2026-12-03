import { SCREEN_WIDTH } from '../app/config';
import type { Scene, Services } from '../app/scene';
import type { Action } from '../input/bindings';
import type { MenuFrame } from '../input/menuInput';
import { drawText } from '../render/pixelFont';
import { COLORS, drawBackdrop, drawHint, drawPanel } from '../render/ui';

const ROWS: [Action, string][] = [
  ['Up', 'UP / JUMP'],
  ['Down', 'DOWN / CROUCH'],
  ['Left', 'LEFT'],
  ['Right', 'RIGHT'],
  ['Light', 'LIGHT'],
  ['Heavy', 'HEAVY'],
  ['Special', 'SPECIAL'],
  ['Grab', 'GRAB'],
  ['Hatsu', 'HATSU'],
  ['MaxHatsu', 'MAX HATSU'],
];
const RESET = ROWS.length;
const BACK = ROWS.length + 1;

/** Readable name for a KeyboardEvent.code. */
export function keyName(code: string | undefined): string {
  if (!code) return '-';
  const arrows: Record<string, string> = {
    ArrowUp: '↑',
    ArrowDown: '↓',
    ArrowLeft: '←',
    ArrowRight: '→',
  };
  if (arrows[code]) return arrows[code] as string;
  return code
    .replace(/^Key/, '')
    .replace(/^Digit/, '')
    .replace(/^Numpad/, 'NUM ')
    .replace(/(Left|Right)$/, ' $1')
    .toUpperCase();
}

/** View and change the keyboard controls of both players. */
export class ControlsScene implements Scene {
  private t = 0;
  private row = 0;
  private col: 0 | 1 = 0;
  private waiting = false;
  private message = '';
  private readonly onKey = (e: KeyboardEvent): void => {
    if (!this.waiting) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    this.waiting = false;
    if (e.code === 'Escape') {
      this.message = 'CANCELLED';
      return;
    }
    const [action] = ROWS[this.row] as [Action, string];
    if (this.s.devices.bind(this.col, action, e.code)) {
      this.message = `${keyName(e.code)} IS NOW ${this.col === 0 ? 'PLAYER 1' : 'PLAYER 2'} ${(ROWS[this.row] as [Action, string])[1]}`;
      this.s.audio.play('menu_select');
    } else this.message = 'ENTER AND ESC ARE KEPT FOR MENUS';
  };

  constructor(
    private readonly s: Services,
    private readonly back: () => Scene,
  ) {}

  enter(): void {
    // Capture phase: the next key goes to rebinding before anything else sees it.
    window.addEventListener('keydown', this.onKey, true);
  }

  exit(): void {
    window.removeEventListener('keydown', this.onKey, true);
  }

  update(m: MenuFrame): void {
    this.t++;
    if (this.waiting) return;
    const p = m.any;
    const rows = BACK + 1;
    if (p.up || p.down) {
      this.row = (this.row + (p.up ? rows - 1 : 1)) % rows;
      this.s.audio.play('menu_move');
    }
    if ((p.left || p.right) && this.row < RESET) {
      this.col = this.col === 0 ? 1 : 0;
      this.s.audio.play('menu_move');
    }
    if (m.escape || (p.back && !m.start)) {
      this.s.audio.play('menu_back');
      this.s.go(this.back());
      return;
    }
    if (!m.start) return;
    if (this.row === BACK) {
      this.s.audio.play('menu_back');
      this.s.go(this.back());
    } else if (this.row === RESET) {
      this.s.devices.resetBindings();
      this.message = 'CONTROLS RESET TO DEFAULTS';
      this.s.audio.play('menu_select');
    } else {
      this.waiting = true;
      this.message = '';
    }
  }

  render(ctx: CanvasRenderingContext2D): void {
    drawBackdrop(ctx, this.t, 0.75);
    drawText(ctx, 'CONTROLS', SCREEN_WIDTH / 2, 14, COLORS.accent, {
      scale: 3,
      align: 'center',
      shadow: '#5a2a00',
    });
    drawPanel(ctx, 70, 44, SCREEN_WIDTH - 140, 256);
    const cols = [360, 500];
    drawText(ctx, 'PLAYER 1', cols[0] as number, 52, COLORS.p1, { align: 'center' });
    drawText(ctx, 'PLAYER 2', cols[1] as number, 52, COLORS.p2, { align: 'center' });
    const keys = this.s.devices.keys;
    ROWS.forEach(([action, label], i) => {
      const y = 70 + i * 18;
      drawText(ctx, label, 90, y, i === this.row ? COLORS.accent : COLORS.text);
      for (const c of [0, 1] as const) {
        const on = i === this.row && c === this.col;
        const text =
          on && this.waiting
            ? Math.floor(this.t / 15) % 2
              ? 'PRESS A KEY'
              : ''
            : keys[c][action].map(keyName).join(' / ');
        if (on) {
          ctx.fillStyle = 'rgba(242, 193, 78, 0.18)';
          ctx.fillRect((cols[c] as number) - 60, y - 3, 120, 13);
        }
        drawText(ctx, text, cols[c] as number, y, on ? COLORS.accent : COLORS.text, {
          align: 'center',
        });
      }
    });
    drawText(
      ctx,
      'RESET TO DEFAULTS',
      90,
      70 + RESET * 18 + 4,
      this.row === RESET ? COLORS.accent : COLORS.muted,
    );
    drawText(ctx, 'BACK', 90, 70 + BACK * 18 + 4, this.row === BACK ? COLORS.accent : COLORS.muted);
    if (this.message)
      drawText(ctx, this.message, SCREEN_WIDTH / 2, 308, COLORS.p2, {
        align: 'center',
        shadow: '#000000',
      });
    drawText(
      ctx,
      'KO = HEAVY+SPECIAL   REN = HOLD SPECIAL+GRAB   KEN = HOLD HEAVY+GRAB   BACK+GRAB = BACK THROW',
      SCREEN_WIDTH / 2,
      324,
      COLORS.muted,
      { align: 'center', shadow: '#000000' },
    );
    drawHint(
      ctx,
      'ARROWS/WASD TO MOVE   ENTER TO CHANGE A KEY   ESC TO GO BACK.   PADS: X LIGHT Y HEAVY B SPECIAL A GRAB',
    );
  }
}
