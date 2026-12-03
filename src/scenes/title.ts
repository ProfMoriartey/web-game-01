import { SCREEN_WIDTH } from '../app/config';
import type { Scene, Services } from '../app/scene';
import { SHEETS } from '../data/fighters';
import type { MenuFrame } from '../input/menuInput';
import { drawText } from '../render/pixelFont';
import { COLORS, drawBackdrop, drawFighterAnim } from '../render/ui';
import { MainMenuScene } from './mainMenu';

export class TitleScene implements Scene {
  private t = 0;

  constructor(private readonly s: Services) {}

  enter(): void {
    this.s.audio.music('title');
  }

  update(m: MenuFrame): void {
    this.t++;
    if (m.any.confirm) {
      this.s.audio.play('menu_select');
      this.s.go(new MainMenuScene(this.s));
    }
  }

  render(ctx: CanvasRenderingContext2D): void {
    drawBackdrop(ctx, this.t, 0.4);
    const cx = SCREEN_WIDTH / 2;
    drawText(ctx, 'HUNTER', cx, 46, COLORS.accent, {
      scale: 6,
      align: 'center',
      shadow: '#5a2a00',
    });
    drawText(ctx, 'PX', cx, 98, COLORS.p1, { scale: 4, align: 'center', shadow: '#3a0a00' });
    drawText(ctx, 'HUNTER', cx, 136, COLORS.accent, {
      scale: 6,
      align: 'center',
      shadow: '#5a2a00',
    });
    drawFighterAnim(ctx, this.s.sprites, SHEETS.gon, 'idle', this.t, 150, 300, 1, 3);
    drawFighterAnim(ctx, this.s.sprites, SHEETS.killua, 'idle', this.t, 490, 300, -1, 3);
    if (Math.floor(this.t / 30) % 2 === 0) {
      drawText(ctx, 'PRESS ENTER', cx, 222, COLORS.text, {
        scale: 2,
        align: 'center',
        shadow: '#000000',
      });
    }
    drawText(
      ctx,
      'UNOFFICIAL FAN GAME. HUNTER X HUNTER BELONGS TO Y. TOGASHI AND SHUEISHA.',
      cx,
      344,
      COLORS.muted,
      {
        align: 'center',
        shadow: '#000000',
      },
    );
  }
}
