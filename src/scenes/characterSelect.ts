import { SCREEN_WIDTH } from '../app/config';
import type { Scene, Services } from '../app/scene';
import { FIGHTER_DEFS, SHEETS } from '../data/fighters';
import type { MenuFrame, PlayerMenu } from '../input/menuInput';
import { drawText } from '../render/pixelFont';
import { COLORS, drawBackdrop, drawFighterAnim, drawHint, drawPanel } from '../render/ui';
import type { FighterDef } from '../sim/types';
import { MainMenuScene } from './mainMenu';
import { MatchScene } from './matchScene';
import { VersusScene } from './versus';

export type SelectMode = 'versus' | 'training';

const CARD_W = 64;
const CARD_H = 72;
const GAP = 8;
const PER_ROW = 6;

/**
 * Both players pick a fighter. In versus each player moves their own cursor; in training
 * player 1 picks their fighter, then the training dummy.
 */
export class CharacterSelectScene implements Scene {
  private t = 0;
  private readonly roster: FighterDef[] = Object.values(FIGHTER_DEFS);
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
  }

  enter(): void {
    this.s.audio.music('select');
  }

  /** In training only player 1's inputs choose, first for side 1 then for side 2. */
  private activeSide(): 0 | 1 {
    return this.locked[0] ? 1 : 0;
  }

  update(m: MenuFrame): void {
    this.t++;
    if (this.locked[0] && this.locked[1]) {
      if (++this.doneT >= 40) {
        const [a, b] = this.cursor.map((i) => (this.roster[i] as FighterDef).id) as [
          string,
          string,
        ];
        const training = this.mode === 'training';
        this.s.go(
          new VersusScene(
            this.s,
            a,
            b,
            training ? 'TRAINING' : '',
            () => new MatchScene(this.s, a, b, training),
          ),
        );
      }
      return;
    }
    if (this.mode === 'training') {
      const input = {
        ...m.players[0],
        confirm: m.players[0].confirm || m.start,
        back: m.players[0].back || m.escape,
      };
      this.handle(this.activeSide(), input, true);
    } else {
      this.handle(0, { ...m.players[0], confirm: m.players[0].confirm || m.start }, false);
      this.handle(1, m.players[1], false);
      if (m.escape && !this.locked[0] && !this.locked[1]) this.leave();
    }
  }

  private handle(side: 0 | 1, p: PlayerMenu, single: boolean): void {
    if (p.back) {
      if (this.locked[side]) this.locked[side] = false;
      else if (single && side === 1) this.locked[0] = false;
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
    const title =
      this.mode === 'training'
        ? this.locked[0]
          ? 'CHOOSE THE DUMMY'
          : 'CHOOSE YOUR HUNTER'
        : 'CHOOSE YOUR HUNTER';
    drawText(ctx, title, SCREEN_WIDTH / 2, 20, COLORS.accent, {
      scale: 3,
      align: 'center',
      shadow: '#5a2a00',
    });

    // Big previews of the hovered fighters.
    for (const side of [0, 1] as const) {
      const f = this.roster[this.cursor[side]] as FighterDef;
      const x = side === 0 ? 112 : SCREEN_WIDTH - 112;
      const anim = this.locked[side] ? 'win' : 'idle';
      drawFighterAnim(
        ctx,
        this.s.sprites,
        SHEETS[f.id],
        anim,
        this.t,
        x,
        260,
        side === 0 ? 1 : -1,
        3,
      );
      const color = side === 0 ? COLORS.p1 : COLORS.p2;
      drawText(ctx, f.name, x, 272, color, { scale: 3, align: 'center', shadow: '#000000' });
      if (f.nen)
        drawText(ctx, f.nen.toUpperCase(), x, 300, COLORS.muted, {
          align: 'center',
          shadow: '#000000',
        });
      const label =
        this.mode === 'training' && side === 1 ? 'DUMMY' : side === 0 ? 'PLAYER 1' : 'PLAYER 2';
      drawText(ctx, this.locked[side] ? `${label} READY` : label, x, 60, color, {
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
      const y = 100 + Math.floor(i / PER_ROW) * (CARD_H + GAP);
      drawPanel(ctx, x, y, CARD_W, CARD_H);
      drawFighterAnim(
        ctx,
        this.s.sprites,
        SHEETS[f.id],
        'idle',
        0,
        x + CARD_W / 2,
        y + CARD_H - 14,
        1,
        1,
      );
      drawText(ctx, f.name, x + CARD_W / 2, y + CARD_H - 12, COLORS.text, { align: 'center' });
      for (const side of [0, 1] as const) {
        if (this.cursor[side] !== i) continue;
        const blink = this.locked[side] || Math.floor(this.t / 10) % 3 !== 0;
        if (!blink) continue;
        ctx.strokeStyle = side === 0 ? COLORS.p1 : COLORS.p2;
        ctx.lineWidth = 2;
        const inset = side === 0 ? 1 : 4;
        ctx.strokeRect(x + inset, y + inset, CARD_W - inset * 2, CARD_H - inset * 2);
        drawText(
          ctx,
          side === 0 ? '1P' : '2P',
          side === 0 ? x + 3 : x + CARD_W - 14,
          y + 3,
          side === 0 ? COLORS.p1 : COLORS.p2,
        );
      }
    });
    drawHint(
      ctx,
      this.mode === 'training'
        ? 'PLAYER 1: LEFT/RIGHT TO CHOOSE, LIGHT TO PICK, HEAVY TO GO BACK'
        : 'EACH PLAYER: LEFT/RIGHT TO CHOOSE, LIGHT TO PICK, HEAVY TO CHANGE',
    );
  }
}
