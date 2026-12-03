import type { Scene, Services } from '../app/scene';
import { FIGHTER_DEFS, SHEETS } from '../data/fighters';
import type { MenuFrame } from '../input/menuInput';
import { drawText } from '../render/pixelFont';
import { COLORS, drawBackdrop, drawFighterAnim, drawMenu, drawPanel } from '../render/ui';
import { CharacterSelectScene } from './characterSelect';
import { MainMenuScene } from './mainMenu';
import { MatchScene } from './matchScene';
import { VersusScene } from './versus';

const ITEMS = ['REMATCH', 'CHARACTER SELECT', 'MAIN MENU'];

/** After the match: the winner's pose, the score and what to do next. */
export class ResultsScene implements Scene {
  private t = 0;
  private sel = 0;

  constructor(
    private readonly s: Services,
    private readonly p1: string,
    private readonly p2: string,
    private readonly winner: 0 | 1,
    private readonly wins: [number, number],
  ) {}

  enter(): void {
    this.s.audio.music('victory');
  }

  update(m: MenuFrame): void {
    this.t++;
    if (m.any.up || m.any.down) {
      this.sel = (this.sel + (m.any.up ? ITEMS.length - 1 : 1)) % ITEMS.length;
      this.s.audio.play('menu_move');
    }
    if (!m.any.confirm || this.t < 30) return;
    this.s.audio.play('menu_select');
    if (this.sel === 0) {
      const { p1, p2, s } = this;
      s.go(new VersusScene(s, p1, p2, '', () => new MatchScene(s, p1, p2, false)));
    }
    if (this.sel === 1) this.s.go(new CharacterSelectScene(this.s, 'versus', [this.p1, this.p2]));
    if (this.sel === 2) this.s.go(new MainMenuScene(this.s));
  }

  render(ctx: CanvasRenderingContext2D): void {
    drawBackdrop(ctx, this.t, 0.6);
    const id = this.winner === 0 ? this.p1 : this.p2;
    const name = FIGHTER_DEFS[id]?.name ?? id;
    const color = this.winner === 0 ? COLORS.p1 : COLORS.p2;
    drawFighterAnim(ctx, this.s.sprites, SHEETS[id], 'win', this.t, 170, 300, 1, 4);
    drawText(ctx, `${name} WINS!`, 420, 70, color, {
      scale: 4,
      align: 'center',
      shadow: '#000000',
    });
    drawText(ctx, `${this.wins[0]} - ${this.wins[1]}`, 420, 116, COLORS.text, {
      scale: 3,
      align: 'center',
      shadow: '#000000',
    });
    drawPanel(ctx, 300, 160, 240, 96);
    drawMenu(ctx, ITEMS, this.sel, 420, 174, this.t, 26);
  }
}
