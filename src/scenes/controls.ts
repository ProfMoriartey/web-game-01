import { SCREEN_WIDTH } from '../app/config';
import type { Scene, Services } from '../app/scene';
import type { MenuFrame } from '../input/menuInput';
import { drawText } from '../render/pixelFont';
import { COLORS, drawBackdrop, drawHint, drawPanel } from '../render/ui';
import { MainMenuScene } from './mainMenu';

const ROWS: [string, string, string][] = [
  ['MOVE / JUMP / CROUCH', 'W A S D', 'ARROWS'],
  ['BLOCK', 'HOLD BACK', 'HOLD BACK'],
  ['LIGHT', 'C', 'J'],
  ['HEAVY', 'V', 'K'],
  ['SPECIAL', 'B', 'L'],
  ['GRAB (BACK+GRAB: BACK THROW)', 'F', 'U'],
  ['HATSU / MAX HATSU (SOON)', 'G / H', 'I / O'],
  ['DASH / BACKDASH', 'TAP FWD x2', 'TAP BACK x2'],
  ['BREAK A THROW', 'GRAB WHEN GRABBED', ''],
  ['PAUSE', 'ENTER OR ESC', 'START (PAD)'],
];

export class ControlsScene implements Scene {
  private t = 0;

  constructor(private readonly s: Services) {}

  update(m: MenuFrame): void {
    this.t++;
    if (m.any.back || m.any.confirm) {
      this.s.audio.play('menu_back');
      this.s.go(new MainMenuScene(this.s));
    }
  }

  render(ctx: CanvasRenderingContext2D): void {
    drawBackdrop(ctx, this.t, 0.7);
    drawText(ctx, 'CONTROLS', SCREEN_WIDTH / 2, 26, COLORS.accent, {
      scale: 3,
      align: 'center',
      shadow: '#5a2a00',
    });
    drawPanel(ctx, 40, 64, SCREEN_WIDTH - 80, 250);
    drawText(ctx, 'PLAYER 1', 390, 76, COLORS.p1, { align: 'center' });
    drawText(ctx, 'PLAYER 2', 530, 76, COLORS.p2, { align: 'center' });
    ROWS.forEach(([what, p1, p2], i) => {
      const y = 98 + i * 20;
      drawText(ctx, what, 56, y, COLORS.text);
      drawText(ctx, p1, 390, y, COLORS.accent, { align: 'center' });
      drawText(ctx, p2, 530, y, COLORS.accent, { align: 'center' });
    });
    drawHint(ctx, 'GAMEPADS WORK TOO: X LIGHT, Y HEAVY, B SPECIAL, A GRAB, RB HATSU, RT MAX HATSU');
  }
}
