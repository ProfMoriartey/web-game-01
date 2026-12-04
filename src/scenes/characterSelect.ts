import { SCREEN_WIDTH } from '../app/config';
import type { Scene, Services } from '../app/scene';
import { FIGHTER_DEFS, ROSTER_ORDER, SHEETS } from '../data/fighters';
import type { MenuFrame, PlayerMenu } from '../input/menuInput';
import { drawText } from '../render/pixelFont';
import { COLORS, drawBackdrop, drawFighterAnim, drawHint, drawPanel, fitScale } from '../render/ui';
import type { FighterDef } from '../sim/types';
import { ArcadeScene } from './arcade';
import { MainMenuScene } from './mainMenu';
import { StageSelectScene } from './stageSelect';

export type SelectMode = 'versus' | 'training' | 'cpu' | 'arcade';

const CARD_W = 40;
const CARD_H = 44;
const GAP = 4;
/** Rows of six: Hunters, then the Phantom Troupe, then the Chimera Ants. */
const PER_ROW = 6;
const GRID_TOP = 48;

const TITLES: Record<SelectMode, [string, string]> = {
  versus: ['CHOOSE YOUR HUNTER', 'CHOOSE YOUR HUNTER'],
  training: ['CHOOSE YOUR HUNTER', 'CHOOSE THE DUMMY'],
  cpu: ['CHOOSE YOUR HUNTER', 'CHOOSE YOUR OPPONENT'],
  arcade: ['ARCADE: CHOOSE YOUR HUNTER', ''],
};

/**
 * Picking fighters. In versus each player moves their own cursor; in training and versus CPU
 * player 1 picks both sides in turn; in arcade player 1 picks one fighter.
 */
export class CharacterSelectScene implements Scene {
  private t = 0;
  private readonly roster: FighterDef[] = ROSTER_ORDER.map((id) => FIGHTER_DEFS[id] as FighterDef);
  private readonly cursor: [number, number];
  private readonly locked: [boolean, boolean] = [false, false];
  private doneT = 0;

  constructor(
    private readonly s: Services,
    private readonly mode: SelectMode,
    start: [string, string] = ['gon', 'killua'],
  ) {
    const at = (id: string, fallback: number): number => {
      const i = this.roster.findIndex((f) => f.id === id);
      return i >= 0 ? i : fallback;
    };
    this.cursor = [at(start[0], 0), at(start[1], Math.min(1, this.roster.length - 1))];
    if (mode === 'arcade') this.locked[1] = true;
  }

  enter(): void {
    this.s.audio.music('select');
  }

  private get single(): boolean {
    return this.mode !== 'versus';
  }

  /** In single-player modes player 1 chooses side 1, then side 2. */
  private activeSide(): 0 | 1 {
    return this.locked[0] ? 1 : 0;
  }

  update(m: MenuFrame): void {
    this.t++;
    if (this.locked[0] && this.locked[1]) {
      if (++this.doneT >= 30) this.next();
      return;
    }
    if (this.single) {
      const p = m.players[0];
      this.handle(this.activeSide(), {
        ...p,
        confirm: p.confirm || m.start,
        back: p.back || m.escape,
      });
    } else {
      this.handle(0, { ...m.players[0], confirm: m.players[0].confirm || m.start }, false);
      this.handle(1, m.players[1], false);
      if (m.escape && !this.locked[0] && !this.locked[1]) this.leave();
    }
  }

  private next(): void {
    this.doneT = -9999;
    const [a, b] = this.cursor.map((i) => (this.roster[i] as FighterDef).id) as [string, string];
    if (this.mode === 'arcade') this.s.go(ArcadeScene.start(this.s, a));
    else this.s.go(new StageSelectScene(this.s, a, b, this.mode));
  }

  private handle(side: 0 | 1, p: PlayerMenu, single = true): void {
    if (p.back) {
      if (this.locked[side]) this.locked[side] = false;
      else if (single && side === 1 && this.mode !== 'arcade') this.locked[0] = false;
      else return this.leave();
      this.s.audio.play('menu_back');
      return;
    }
    if (this.locked[side]) return;
    const n = this.roster.length;
    let c = this.cursor[side];
    if (p.left) c = (c + n - 1) % n;
    if (p.right) c = (c + 1) % n;
    if (p.up && c - PER_ROW >= 0) c -= PER_ROW;
    if (p.down && c + PER_ROW < n) c += PER_ROW;
    if (c !== this.cursor[side]) {
      this.cursor[side] = c;
      this.s.audio.play('menu_move');
    }
    if (p.confirm) {
      this.locked[side] = true;
      this.s.audio.play('menu_select');
    }
  }

  private leave(): void {
    this.s.audio.play('menu_back');
    this.s.go(new MainMenuScene(this.s));
  }

  render(ctx: CanvasRenderingContext2D): void {
    drawBackdrop(ctx, this.t, 0.65);
    const title = TITLES[this.mode][this.single && this.locked[0] ? 1 : 0];
    drawText(ctx, title, SCREEN_WIDTH / 2, 16, COLORS.accent, {
      scale: 2,
      align: 'center',
      shadow: '#5a2a00',
    });

    // Big previews of the hovered fighters, scaled so giants still fit.
    const sides: (0 | 1)[] = this.mode === 'arcade' ? [0] : [0, 1];
    for (const side of sides) {
      const f = this.roster[this.cursor[side]] as FighterDef;
      const x = side === 0 ? 100 : SCREEN_WIDTH - 100;
      const anim = this.locked[side] ? 'win' : 'idle';
      const scale = fitScale(f.height, 140, 3);
      drawFighterAnim(
        ctx,
        this.s.sprites,
        SHEETS[f.id],
        anim,
        this.t,
        x,
        300,
        side === 0 ? 1 : -1,
        scale,
      );
      const color = side === 0 ? COLORS.p1 : COLORS.p2;
      drawText(ctx, f.name, x, 310, color, { scale: 2, align: 'center', shadow: '#000000' });
      if (f.nen)
        drawText(ctx, f.nen.toUpperCase(), x, 330, COLORS.muted, {
          align: 'center',
          shadow: '#000000',
        });
      const label =
        this.mode === 'versus'
          ? side === 0
            ? 'PLAYER 1'
            : 'PLAYER 2'
          : side === 0
            ? 'YOU'
            : this.mode === 'training'
              ? 'DUMMY'
              : 'CPU';
      drawText(ctx, this.locked[side] ? `${label} READY` : label, x, 40, color, {
        align: 'center',
        shadow: '#000000',
      });
    }

    // Roster grid.
    const n = this.roster.length;
    const cols = Math.min(PER_ROW, n);
    const gridW = cols * CARD_W + (cols - 1) * GAP;
    const left = Math.round((SCREEN_WIDTH - gridW) / 2);
    this.roster.forEach((f, i) => {
      const x = left + (i % PER_ROW) * (CARD_W + GAP);
      const y = GRID_TOP + Math.floor(i / PER_ROW) * (CARD_H + GAP);
      drawPanel(ctx, x, y, CARD_W, CARD_H);
      // Head and shoulders: the idle pose with the top of the head near the top of the card.
      ctx.save();
      ctx.beginPath();
      ctx.rect(x + 1, y + 1, CARD_W - 2, CARD_H - 2);
      ctx.clip();
      drawFighterAnim(
        ctx,
        this.s.sprites,
        SHEETS[f.id],
        'idle',
        0,
        x + CARD_W / 2,
        y + 5 + f.height,
        1,
        1,
      );
      ctx.restore();
      for (const side of sides) {
        if (this.cursor[side] !== i) continue;
        if (!this.locked[side] && Math.floor(this.t / 10) % 3 === 0) continue;
        ctx.strokeStyle = side === 0 ? COLORS.p1 : COLORS.p2;
        ctx.lineWidth = 2;
        const inset = side === 0 ? 1 : 4;
        ctx.strokeRect(x + inset, y + inset, CARD_W - inset * 2, CARD_H - inset * 2);
        drawText(
          ctx,
          side === 0 ? '1P' : '2P',
          side === 0 ? x + 3 : x + CARD_W - 14,
          y + CARD_H - 10,
          side === 0 ? COLORS.p1 : COLORS.p2,
          { shadow: '#000000' },
        );
      }
    });
    drawHint(
      ctx,
      this.single
        ? 'PLAYER 1: MOVE TO CHOOSE, LIGHT TO PICK, HEAVY TO GO BACK'
        : 'EACH PLAYER: MOVE TO CHOOSE, LIGHT TO PICK, HEAVY TO CHANGE',
    );
  }
}
