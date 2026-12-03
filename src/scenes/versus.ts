import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../app/config';
import type { Scene, Services } from '../app/scene';
import { FIGHTER_DEFS, SHEETS } from '../data/fighters';
import type { MenuFrame } from '../input/menuInput';
import { drawText } from '../render/pixelFont';
import { COLORS, drawBackdrop, drawFighterAnim, fitScale } from '../render/ui';

const LENGTH = 150;

/** The split screen before a fight: both fighters, their names and a big VS. */
export class VersusScene implements Scene {
  private t = 0;

  constructor(
    private readonly s: Services,
    private readonly p1: string,
    private readonly p2: string,
    /** Small label at the top (TRAINING, ONLINE...). */
    private readonly label: string,
    /** The match to start afterwards. */
    private readonly next: () => Scene,
    /** Online: both players see the same timing, so no skipping. */
    private readonly skippable = true,
  ) {}

  update(m: MenuFrame): void {
    this.t++;
    if (this.t >= LENGTH || (this.skippable && this.t > 20 && m.any.confirm)) {
      this.s.go(this.next());
      this.t = -9999;
    }
  }

  render(ctx: CanvasRenderingContext2D): void {
    drawBackdrop(ctx, this.t, 0.75);
    ctx.fillStyle = 'rgba(255, 107, 90, 0.18)';
    ctx.fillRect(0, 0, SCREEN_WIDTH / 2, SCREEN_HEIGHT);
    ctx.fillStyle = 'rgba(90, 168, 255, 0.18)';
    ctx.fillRect(SCREEN_WIDTH / 2, 0, SCREEN_WIDTH / 2, SCREEN_HEIGHT);
    const slide = Math.max(0, 40 - this.t) * 6;
    drawFighterAnim(
      ctx,
      this.s.sprites,
      SHEETS[this.p1],
      'idle',
      this.t,
      150 - slide,
      280,
      1,
      fitScale(FIGHTER_DEFS[this.p1]?.height ?? 60, 220, 4),
    );
    drawFighterAnim(
      ctx,
      this.s.sprites,
      SHEETS[this.p2],
      'idle',
      this.t,
      SCREEN_WIDTH - 150 + slide,
      280,
      -1,
      fitScale(FIGHTER_DEFS[this.p2]?.height ?? 60, 220, 4),
    );
    const n1 = FIGHTER_DEFS[this.p1]?.name ?? this.p1;
    const n2 = FIGHTER_DEFS[this.p2]?.name ?? this.p2;
    drawText(ctx, n1, 150, 296, COLORS.p1, { scale: 3, align: 'center', shadow: '#000000' });
    drawText(ctx, n2, SCREEN_WIDTH - 150, 296, COLORS.p2, {
      scale: 3,
      align: 'center',
      shadow: '#000000',
    });
    if (this.t > 30) {
      const scale = this.t < 40 ? 12 - (this.t - 30) / 2 : 7;
      drawText(ctx, 'VS', SCREEN_WIDTH / 2, 140, COLORS.accent, {
        scale: Math.round(scale),
        align: 'center',
        shadow: '#5a2a00',
      });
    }
    if (this.label) {
      drawText(ctx, this.label, SCREEN_WIDTH / 2, 40, COLORS.muted, { scale: 2, align: 'center' });
    }
  }
}
