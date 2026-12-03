import { SCREEN_WIDTH } from '../app/config';
import type { Scene, Services } from '../app/scene';
import { CPU_LEVELS } from '../cpu/player';
import { STAGE_ORDER, STAGES, type StageDef } from '../data/stages';
import type { MenuFrame } from '../input/menuInput';
import { drawText } from '../render/pixelFont';
import { paintPlaceholderStage } from '../render/stagePainter';
import { COLORS, drawHint, drawPanel } from '../render/ui';
import { CharacterSelectScene } from './characterSelect';
import { MatchScene } from './matchScene';
import { VersusScene } from './versus';

const DEFAULT_LEVEL = 1;

/** Choose the stage (and, against the CPU, its difficulty), shown live in the background. */
export class StageSelectScene implements Scene {
  private t = 0;
  private stage = 0;
  private level = DEFAULT_LEVEL;
  private row = 0;

  constructor(
    private readonly s: Services,
    private readonly p1: string,
    private readonly p2: string,
    private readonly mode: 'versus' | 'training' | 'cpu',
  ) {}

  private get rows(): number {
    return this.mode === 'cpu' ? 2 : 1;
  }

  private current(): StageDef {
    return STAGES[STAGE_ORDER[this.stage] ?? 'heavensArena'] as StageDef;
  }

  update(m: MenuFrame): void {
    this.t++;
    const p = m.any;
    if (p.up || p.down) {
      this.row = (this.row + 1) % this.rows;
      this.s.audio.play('menu_move');
    }
    if (p.left || p.right) {
      const step = p.left ? -1 : 1;
      if (this.row === 0)
        this.stage = (this.stage + step + STAGE_ORDER.length) % STAGE_ORDER.length;
      else this.level = Math.max(0, Math.min(CPU_LEVELS.length - 1, this.level + step));
      this.s.audio.play('menu_move');
    }
    if (p.back) {
      this.s.audio.play('menu_back');
      this.s.go(new CharacterSelectScene(this.s, this.mode, [this.p1, this.p2]));
      return;
    }
    if (!p.confirm) return;
    this.s.audio.play('menu_select');
    const { s, p1, p2, mode } = this;
    const stage = this.current().id;
    const cpuLevel = this.level;
    const label =
      mode === 'training'
        ? 'TRAINING'
        : mode === 'cpu'
          ? `VS CPU: ${CPU_LEVELS[cpuLevel]?.name ?? ''}`
          : '';
    s.go(
      new VersusScene(
        s,
        p1,
        p2,
        label,
        () => new MatchScene(s, p1, p2, mode, { stage, ...(mode === 'cpu' ? { cpuLevel } : {}) }),
      ),
    );
  }

  render(ctx: CanvasRenderingContext2D): void {
    const stage = this.current();
    const range = Math.max(0, stage.width - SCREEN_WIDTH);
    paintPlaceholderStage(ctx, stage, Math.round(range / 2 + Math.sin(this.t / 120) * (range / 2)));
    ctx.fillStyle = 'rgba(8, 6, 18, 0.35)';
    ctx.fillRect(0, 0, SCREEN_WIDTH, 360);
    drawText(ctx, 'CHOOSE THE STAGE', SCREEN_WIDTH / 2, 24, COLORS.accent, {
      scale: 3,
      align: 'center',
      shadow: '#000000',
    });
    const h = 30 + this.rows * 34;
    drawPanel(ctx, SCREEN_WIDTH / 2 - 190, 130, 380, h);
    const row = (i: number, label: string, value: string): void => {
      const y = 146 + i * 34;
      const on = this.row === i;
      drawText(ctx, label, SCREEN_WIDTH / 2 - 170, y + 4, COLORS.muted, { shadow: '#000000' });
      const text = `< ${value} >`;
      drawText(ctx, text, SCREEN_WIDTH / 2 + 40, y, on ? COLORS.accent : COLORS.text, {
        scale: 2,
        align: 'center',
        shadow: '#000000',
      });
    };
    row(0, 'STAGE', stage.name.toUpperCase());
    if (this.mode === 'cpu') row(1, 'CPU LEVEL', CPU_LEVELS[this.level]?.name ?? '');
    drawHint(ctx, 'LEFT/RIGHT TO CHANGE   UP/DOWN TO SWITCH ROW   LIGHT OR ENTER TO FIGHT');
  }
}
