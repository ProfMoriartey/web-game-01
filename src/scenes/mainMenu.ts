import { SCREEN_WIDTH } from '../app/config';
import type { Scene, Services } from '../app/scene';
import type { MenuFrame } from '../input/menuInput';
import { drawText } from '../render/pixelFont';
import { COLORS, drawBackdrop, drawHint, drawMenu, drawPanel } from '../render/ui';
import { CharacterSelectScene } from './characterSelect';
import { ControlsScene } from './controls';
import { MatchScene } from './matchScene';
import { OnlineMenuScene } from './online';
import { VersusScene } from './versus';
import { TitleScene } from './title';

export class MainMenuScene implements Scene {
  private t = 0;
  private sel = 0;

  constructor(private readonly s: Services) {}

  enter(): void {
    this.s.audio.music('title');
  }

  private items(): string[] {
    const items = [
      'ARCADE',
      'VERSUS',
      'VS CPU',
      'ONLINE',
      'TRAINING',
      'CONTROLS',
      `SOUND: ${this.s.audio.settings.muted ? 'OFF' : 'ON'}`,
    ];
    // Developer check of rollback on a fake laggy network, in one window.
    if (import.meta.env.DEV) items.push('NETPLAY TEST');
    return items;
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
    const item = this.items()[this.sel] ?? '';
    if (item === 'ARCADE') this.s.go(new CharacterSelectScene(this.s, 'arcade'));
    if (item === 'VERSUS') this.s.go(new CharacterSelectScene(this.s, 'versus'));
    if (item === 'VS CPU') this.s.go(new CharacterSelectScene(this.s, 'cpu'));
    if (item === 'ONLINE') this.s.go(new OnlineMenuScene(this.s));
    if (item === 'TRAINING') this.s.go(new CharacterSelectScene(this.s, 'training'));
    if (item === 'CONTROLS') this.s.go(new ControlsScene(this.s));
    if (item.startsWith('SOUND')) this.s.audio.toggleMute();
    if (item === 'NETPLAY TEST') {
      const s = this.s;
      s.go(
        new VersusScene(
          s,
          'gon',
          'killua',
          'NETPLAY TEST',
          () => new MatchScene(s, 'gon', 'killua', 'nettest'),
        ),
      );
    }
  }

  render(ctx: CanvasRenderingContext2D): void {
    drawBackdrop(ctx, this.t);
    drawText(ctx, 'HUNTER PX HUNTER', SCREEN_WIDTH / 2, 50, COLORS.accent, {
      scale: 3,
      align: 'center',
      shadow: '#5a2a00',
    });
    drawPanel(ctx, SCREEN_WIDTH / 2 - 130, 84, 260, 22 + this.items().length * 22);
    drawMenu(ctx, this.items(), this.sel, SCREEN_WIDTH / 2, 96, this.t, 22);
    drawHint(ctx, 'UP/DOWN TO CHOOSE   LIGHT OR ENTER TO SELECT   HEAVY OR ESC TO GO BACK');
  }
}
