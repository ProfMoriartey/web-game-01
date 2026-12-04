import { SCREEN_WIDTH } from '../app/config';
import type { Scene, Services } from '../app/scene';
import { CPU_LEVELS } from '../cpu/player';
import { FIGHTER_DEFS, ROSTER_ORDER, SHEETS } from '../data/fighters';
import { STAGE_ORDER } from '../data/stages';
import type { MenuFrame } from '../input/menuInput';
import { drawText } from '../render/pixelFont';
import {
  COLORS,
  drawBackdrop,
  drawFighterAnim,
  drawHint,
  drawMenu,
  drawPanel,
  fitScale,
} from '../render/ui';
import { MainMenuScene } from './mainMenu';
import { MatchScene } from './matchScene';
import { TitleScene } from './title';
import { VersusScene } from './versus';

export interface Ladder {
  player: string;
  fights: { opponent: string; stage: string; level: number }[];
  index: number;
  continues: number;
}

const BOSS = 'meruem';
/** Fights before the boss. */
const LADDER_FIGHTS = 7;

/** Arcade: a ladder of CPU fights, harder each time, ending with a boss. */
export class ArcadeScene implements Scene {
  private t = 0;
  private sel = 0;

  /** Builds a new ladder: seven random opponents, then Meruem (Netero if you are Meruem). */
  static start(s: Services, player: string, random: () => number = Math.random): ArcadeScene {
    const boss = player === BOSS ? 'netero' : BOSS;
    const others = ROSTER_ORDER.filter((id) => id !== player && id !== boss);
    for (let i = others.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [others[i], others[j]] = [others[j] as string, others[i] as string];
    }
    const order = [...others.slice(0, LADDER_FIGHTS), boss];
    const fights = order.map((opponent, i) => ({
      opponent,
      stage: STAGE_ORDER[Math.floor(random() * STAGE_ORDER.length)] ?? 'heavensArena',
      level: Math.min(CPU_LEVELS.length - 1, Math.floor((i * CPU_LEVELS.length) / order.length)),
    }));
    return new ArcadeScene(s, { player, fights, index: 0, continues: 0 }, 'next');
  }

  constructor(
    private readonly s: Services,
    private readonly ladder: Ladder,
    /** 'next': the fight ahead; 'continue': after a loss. */
    private readonly screen: 'next' | 'continue',
  ) {}

  enter(): void {
    this.s.audio.music('select');
  }

  private fight(): void {
    const { s, ladder } = this;
    const f = ladder.fights[ladder.index];
    if (!f) return;
    const label = `ARCADE ${ladder.index + 1}/${ladder.fights.length}`;
    s.go(
      new VersusScene(
        s,
        ladder.player,
        f.opponent,
        label,
        () =>
          new MatchScene(s, ladder.player, f.opponent, 'arcade', {
            stage: f.stage,
            cpuLevel: f.level,
            onEnd: (winner) => {
              if (winner === 0) {
                const next = { ...ladder, index: ladder.index + 1 };
                return next.index >= ladder.fights.length
                  ? new EndingScene(s, ladder)
                  : new ArcadeScene(s, next, 'next');
              }
              return new ArcadeScene(s, ladder, 'continue');
            },
          }),
      ),
    );
  }

  update(m: MenuFrame): void {
    this.t++;
    if (this.screen === 'continue') {
      if (m.any.up || m.any.down) {
        this.sel = 1 - this.sel;
        this.s.audio.play('menu_move');
      }
      if (!m.any.confirm || this.t < 20) return;
      this.s.audio.play('menu_select');
      if (this.sel === 0) {
        this.ladder.continues++;
        this.fight();
      } else this.s.go(new MainMenuScene(this.s));
      return;
    }
    if (m.any.back) {
      this.s.audio.play('menu_back');
      this.s.go(new MainMenuScene(this.s));
      return;
    }
    if (m.any.confirm && this.t > 20) {
      this.s.audio.play('menu_select');
      this.fight();
    }
  }

  render(ctx: CanvasRenderingContext2D): void {
    drawBackdrop(ctx, this.t, 0.7);
    const { ladder } = this;
    const f = ladder.fights[ladder.index];
    if (this.screen === 'continue') {
      drawText(ctx, 'CONTINUE?', SCREEN_WIDTH / 2, 90, COLORS.p1, {
        scale: 4,
        align: 'center',
        shadow: '#000000',
      });
      drawPanel(ctx, SCREEN_WIDTH / 2 - 80, 150, 160, 70);
      drawMenu(ctx, ['YES', 'NO'], this.sel, SCREEN_WIDTH / 2, 164, this.t, 26);
      return;
    }
    drawText(
      ctx,
      `ARCADE  ${ladder.index + 1} / ${ladder.fights.length}`,
      SCREEN_WIDTH / 2,
      20,
      COLORS.accent,
      {
        scale: 3,
        align: 'center',
        shadow: '#5a2a00',
      },
    );
    // The ladder: beaten fighters dimmed, the next one highlighted.
    const n = ladder.fights.length;
    const w = 66;
    const left = Math.round((SCREEN_WIDTH - n * w) / 2);
    ladder.fights.forEach((fight, i) => {
      const x = left + i * w;
      drawPanel(ctx, x + 2, 70, w - 4, 70);
      ctx.save();
      ctx.globalAlpha = i < ladder.index ? 0.35 : 1;
      drawFighterAnim(
        ctx,
        this.s.sprites,
        SHEETS[fight.opponent],
        'idle',
        i === ladder.index ? this.t : 0,
        x + w / 2,
        132,
        -1,
        1,
      );
      ctx.restore();
      if (i === ladder.index) {
        ctx.strokeStyle = COLORS.accent;
        ctx.lineWidth = 2;
        ctx.strokeRect(x + 3, 71, w - 6, 68);
      }
    });
    if (f) {
      const def = FIGHTER_DEFS[f.opponent];
      drawFighterAnim(
        ctx,
        this.s.sprites,
        SHEETS[f.opponent],
        'idle',
        this.t,
        SCREEN_WIDTH / 2,
        300,
        -1,
        fitScale(def?.height ?? 60, 130, 3),
      );
      drawText(
        ctx,
        `NEXT: ${(def?.name ?? f.opponent).toUpperCase()}`,
        SCREEN_WIDTH / 2,
        160,
        COLORS.text,
        {
          scale: 2,
          align: 'center',
          shadow: '#000000',
        },
      );
      drawText(
        ctx,
        `CPU LEVEL: ${CPU_LEVELS[f.level]?.name ?? ''}`,
        SCREEN_WIDTH / 2,
        184,
        COLORS.muted,
        { align: 'center', shadow: '#000000' },
      );
    }
    drawHint(ctx, 'LIGHT OR ENTER TO FIGHT   HEAVY OR ESC TO QUIT');
  }
}

/** Beating the whole ladder. */
export class EndingScene implements Scene {
  private t = 0;

  constructor(
    private readonly s: Services,
    private readonly ladder: Ladder,
  ) {}

  enter(): void {
    this.s.audio.music('victory');
  }

  update(m: MenuFrame): void {
    this.t++;
    if (this.t > 90 && m.any.confirm) this.s.go(new TitleScene(this.s));
  }

  render(ctx: CanvasRenderingContext2D): void {
    drawBackdrop(ctx, this.t, 0.5);
    const def = FIGHTER_DEFS[this.ladder.player];
    drawFighterAnim(
      ctx,
      this.s.sprites,
      SHEETS[this.ladder.player],
      'win',
      this.t,
      160,
      320,
      1,
      fitScale(def?.height ?? 60, 200, 4),
    );
    drawText(ctx, 'CONGRATULATIONS!', 410, 60, COLORS.accent, {
      scale: 3,
      align: 'center',
      shadow: '#5a2a00',
    });
    drawText(ctx, `${(def?.name ?? '').toUpperCase()} CLEARED THE ARCADE`, 410, 110, COLORS.text, {
      scale: 2,
      align: 'center',
      shadow: '#000000',
    });
    const cont = this.ladder.continues;
    drawText(
      ctx,
      cont === 0 ? 'NO CONTINUES. A TRUE HUNTER!' : `CONTINUES USED: ${cont}`,
      410,
      140,
      COLORS.muted,
      {
        align: 'center',
        shadow: '#000000',
      },
    );
    drawText(ctx, 'HUNTER PX HUNTER', 410, 200, COLORS.text, {
      align: 'center',
      shadow: '#000000',
    });
    drawText(ctx, 'A FAN GAME MADE WITH LOVE FOR HUNTER X HUNTER', 410, 214, COLORS.muted, {
      align: 'center',
      shadow: '#000000',
    });
    if (this.t > 90 && Math.floor(this.t / 30) % 2 === 0) {
      drawText(ctx, 'PRESS ENTER', 410, 280, COLORS.text, {
        scale: 2,
        align: 'center',
        shadow: '#000000',
      });
    }
  }
}
