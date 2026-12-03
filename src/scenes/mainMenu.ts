import { SCREEN_WIDTH } from '../app/config';
import type { Scene, Services } from '../app/scene';
import type { MenuFrame } from '../input/menuInput';
import { drawText } from '../render/pixelFont';
import { COLORS, drawBackdrop, drawHint, drawMenu, drawPanel } from '../render/ui';
import { CharacterSelectScene } from './characterSelect';
import { ControlsScene } from './controls';
import { TitleScene } from './title';

export class MainMenuScene implements Scene {
  private t = 0;
  private sel = 0;

  constructor(private readonly s: Services) {}

  enter(): void {
    this.s.audio.music('title');
  }

  private items(): string[] {
    return [
      'VERSUS',
      'TRAINING',
      'CONTROLS',
      `SOUND: ${this.s.audio.settings.muted ? 'OFF' : 'ON'}`,
    ];
  }

  update(m: MenuFrame): void {
    this.t++;
    const n = this.items().length;
    if (m.any.up || m.any.down) {
      this.sel = (this.sel + (m.any.up ? n - 1 : 1)) % n;
      this.s.audio.play('menu_move');
    }
    if (m.any.back) {
      this.s.audio.play('menu_back');
      this.s.go(new TitleScene(this.s));
      return;
    }
    if (!m.any.confirm) return;
    this.s.audio.play('menu_select');
    if (this.sel === 0) this.s.go(new CharacterSelectScene(this.s, 'versus'));
    if (this.sel === 1) this.s.go(new CharacterSelectScene(this.s, 'training'));
    if (this.sel === 2) this.s.go(new ControlsScene(this.s));
    if (this.sel === 3) this.s.audio.toggleMute();
  }

  render(ctx: CanvasRenderingContext2D): void {
    drawBackdrop(ctx, this.t);
    drawText(ctx, 'HUNTER PX HUNTER', SCREEN_WIDTH / 2, 50, COLORS.accent, {
      scale: 3,
      align: 'center',
      shadow: '#5a2a00',
    });
    drawPanel(ctx, SCREEN_WIDTH / 2 - 130, 110, 260, 110);
    drawMenu(ctx, this.items(), this.sel, SCREEN_WIDTH / 2, 124, this.t, 24);
    drawHint(ctx, 'UP/DOWN TO CHOOSE   LIGHT OR ENTER TO SELECT   HEAVY OR ESC TO GO BACK');
  }
}
