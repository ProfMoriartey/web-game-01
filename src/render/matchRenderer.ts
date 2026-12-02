import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../app/config';
import type { StageDef } from '../data/stages';
import { hitRect, hurtRect, type Rect } from '../sim/boxes';
import { frameData } from '../sim/compile';
import { toPx } from '../sim/math/fixed';
import { projectileRect, type Roster } from '../sim/step';
import type { Fighter, FighterState, GameState, Move, SheetDef } from '../sim/types';
import { pickAnim } from './animation';
import { drawText } from './pixelFont';
import { drawFrame, loopFrame, type SpriteBank } from './sprites';
import { GROUND_Y, paintPlaceholderStage } from './stagePainter';

export { GROUND_Y };

export interface Spark {
  x: number;
  y: number;
  life: number;
  kind: 'hit' | 'block' | 'clash';
}

export interface TrainingInfo {
  damage: number;
  combo: number;
  advantage: number | null;
}

export interface RenderContext {
  state: GameState;
  roster: Roster;
  sheets: Record<string, SheetDef>;
  sprites: SpriteBank;
  stage: StageDef;
  sparks: readonly Spark[];
  debug: boolean;
  training: TrainingInfo | null;
}

/** Camera left edge in pixels: centred on the fighters, kept inside the stage. */
export function cameraX(state: GameState, stageWidth: number): number {
  const mid = toPx((state.fighters[0].x + state.fighters[1].x) / 2);
  const max = Math.max(0, stageWidth - SCREEN_WIDTH);
  const centred =
    stageWidth <= SCREEN_WIDTH ? (stageWidth - SCREEN_WIDTH) / 2 : mid - SCREEN_WIDTH / 2;
  return Math.round(stageWidth <= SCREEN_WIDTH ? centred : Math.min(max, Math.max(0, centred)));
}

export function drawMatch(ctx: CanvasRenderingContext2D, rc: RenderContext): void {
  const cam = cameraX(rc.state, rc.stage.width);
  const sx = (x: number): number => Math.round(toPx(x) - cam);
  const sy = (y: number): number => Math.round(GROUND_Y - toPx(y));
  const screen = (r: Rect): [number, number, number, number] => {
    const l = sx(r.l);
    const t = sy(r.t);
    return [l, t, sx(r.r) - l, sy(r.b) - t];
  };

  paintPlaceholderStage(ctx, rc.stage, cam);

  // Shadows first, then fighters (the one attacking drawn on top), then projectiles.
  const order = [...rc.state.fighters].sort(
    (a, b) => Number(a.mode === 'move') - Number(b.mode === 'move'),
  );
  for (const f of order) {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
    const w = Math.max(10, Math.round(toPx((rc.roster[f.fighterId] as Fighter).width) * 1.6));
    ctx.fillRect(sx(f.x) - (w >> 1), GROUND_Y, w, 3);
  }
  for (const f of order) drawFighter(ctx, rc, f, sx, sy, screen);
  for (const p of rc.state.projectiles) {
    const d = rc.roster[rc.state.fighters[p.owner].fighterId] as Fighter;
    const proj = d.moves[p.moveId]?.projectile;
    const sheet = rc.sheets[d.id];
    const img = sheet ? rc.sprites.get(sheet.image) : null;
    const anim = proj && sheet ? sheet.anims[proj.anim] : undefined;
    if (img && anim) {
      const fr = anim.frames[loopFrame(anim, p.t)];
      if (fr) drawFrame(ctx, img, fr, sx(p.x), sy(p.y), p.dir);
    } else if (proj) {
      const [x, y, w, h] = screen(projectileRect(p, proj.box));
      ctx.fillStyle = '#ffe066';
      ctx.fillRect(x, y, w, h);
    }
    if (rc.debug && proj) {
      const [x, y, w, h] = screen(projectileRect(p, proj.box));
      ctx.strokeStyle = 'rgba(255, 70, 70, 0.9)';
      ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
    }
  }
  for (const s of rc.sparks) drawSpark(ctx, s, sx(s.x), sy(s.y));
  drawHud(ctx, rc);
  if (rc.training) drawTraining(ctx, rc.training);
  if (rc.debug) drawDebug(ctx, rc);
}

type ToScreen = (v: number) => number;

function drawFighter(
  ctx: CanvasRenderingContext2D,
  rc: RenderContext,
  f: FighterState,
  sx: ToScreen,
  sy: ToScreen,
  screen: (r: Rect) => [number, number, number, number],
): void {
  const d = rc.roster[f.fighterId] as Fighter;
  const sheet = rc.sheets[d.id];
  const img = sheet ? rc.sprites.get(sheet.image) : null;
  const flash = (f.mode === 'hitstun' || f.mode === 'launched') && f.modeT < 3;

  if (img && sheet) {
    const pick = pickAnim(f, d, sheet);
    const frame = sheet.anims[pick.anim]?.frames[pick.frame];
    if (frame) {
      drawFrame(ctx, img, frame, sx(f.x), sy(f.y), f.facing);
      if (flash || (f.mode === 'getup' && f.modeT % 4 < 2)) {
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = flash ? 0.6 : 0.3;
        drawFrame(ctx, img, frame, sx(f.x), sy(f.y), f.facing);
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = 'source-over';
      }
    }
  } else {
    const [x, y, w, h] = screen(hurtRect(f, d));
    ctx.fillStyle = flash ? '#ffffff' : d.color;
    ctx.fillRect(x, y, w, h);
  }

  if (!rc.debug) return;
  const [x, y, w, h] = screen(hurtRect(f, d));
  ctx.strokeStyle = 'rgba(80, 255, 120, 0.9)';
  ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
  ctx.fillStyle = '#ffff00';
  ctx.fillRect(sx(f.x), sy(f.y) - 1, 1, 3);
  if (f.mode !== 'move' || !f.moveId) return;
  const move = d.moves[f.moveId] as Move;
  const extra = move.hurt[f.frame];
  if (extra) {
    const [ex, ey, ew, eh] = screen(hitRect(f, extra));
    ctx.strokeStyle = 'rgba(80, 255, 120, 0.9)';
    ctx.strokeRect(ex + 0.5, ey + 0.5, ew - 1, eh - 1);
  }
  for (const hit of move.hits) {
    const active = f.frame >= hit.frames[0] && f.frame <= hit.frames[1];
    const [hx, hy, hw, hh] = screen(hitRect(f, hit.box));
    if (active) {
      ctx.fillStyle = 'rgba(255, 70, 70, 0.45)';
      ctx.fillRect(hx, hy, hw, hh);
    } else {
      ctx.strokeStyle = 'rgba(255, 200, 60, 0.6)';
      ctx.strokeRect(hx + 0.5, hy + 0.5, hw - 1, hh - 1);
    }
  }
}

function drawSpark(ctx: CanvasRenderingContext2D, s: Spark, x: number, y: number): void {
  const age = 10 - s.life;
  const r = s.kind === 'block' ? 6 + age : 4 + age * 2;
  ctx.fillStyle =
    s.kind === 'block'
      ? 'rgba(140, 180, 255, 0.85)'
      : s.kind === 'clash'
        ? 'rgba(255, 255, 255, 0.9)'
        : 'rgba(255, 230, 120, 0.9)';
  ctx.fillRect(x - r, y - 1, r * 2, 2);
  ctx.fillRect(x - 1, y - r, 2, r * 2);
  if (s.kind !== 'block') {
    const d = Math.round(r * 0.6);
    for (let i = -d; i <= d; i++) {
      ctx.fillRect(x + i, y + i, 1, 1);
      ctx.fillRect(x + i, y - i, 1, 1);
    }
  }
}

function drawHud(ctx: CanvasRenderingContext2D, rc: RenderContext): void {
  const barW = 240;
  for (const f of rc.state.fighters) {
    const d = rc.roster[f.fighterId] as Fighter;
    const x = f.side === 0 ? 24 : SCREEN_WIDTH - 24 - barW;
    ctx.fillStyle = '#000000';
    ctx.fillRect(x - 1, 15, barW + 2, 12);
    ctx.fillStyle = '#5b1f1f';
    ctx.fillRect(x, 16, barW, 10);
    const fill = Math.round((barW * f.health) / d.health);
    ctx.fillStyle = f.health > d.health * 0.25 ? '#f2c14e' : '#ff5a3c';
    if (f.side === 0) ctx.fillRect(x + barW - fill, 16, fill, 10);
    else ctx.fillRect(x, 16, fill, 10);
    drawText(ctx, d.name, f.side === 0 ? x : x + barW, 30, '#ffffff', {
      align: f.side === 0 ? 'left' : 'right',
      shadow: '#000000',
    });

    const opp = rc.state.fighters[1 - f.side] as FighterState;
    if (opp.comboTaken >= 2) {
      drawText(
        ctx,
        `${opp.comboTaken} HITS`,
        f.side === 0 ? 24 : SCREEN_WIDTH - 24,
        64,
        '#ffd34d',
        {
          scale: 2,
          align: f.side === 0 ? 'left' : 'right',
          shadow: '#5a2a00',
        },
      );
    }
  }
}

function drawTraining(ctx: CanvasRenderingContext2D, t: TrainingInfo): void {
  const adv = t.advantage === null ? '-' : t.advantage > 0 ? `+${t.advantage}` : `${t.advantage}`;
  const text = `TRAINING   DAMAGE ${t.damage}   COMBO ${t.combo}   ADVANTAGE ${adv}`;
  ctx.fillStyle = 'rgba(0, 0, 0, 0.55)';
  ctx.fillRect(0, 44, SCREEN_WIDTH, 13);
  drawText(ctx, text, SCREEN_WIDTH / 2, 47, '#7cfc9a', { align: 'center' });
}

function drawDebug(ctx: CanvasRenderingContext2D, rc: RenderContext): void {
  for (const f of rc.state.fighters) {
    const d = rc.roster[f.fighterId] as Fighter;
    const move = f.moveId ? d.moves[f.moveId] : undefined;
    const lines = [
      `${f.mode} T${f.modeT}${f.timer > 0 ? ` (${f.timer})` : ''}`,
      move ? `${move.id} F${f.frame} ${f.moveT}/${move.totalTicks}` : '-',
      move ? fd(move) : '',
      `X${toPx(f.x).toFixed(1)} Y${toPx(f.y).toFixed(1)}`,
    ];
    const x = f.side === 0 ? 24 : SCREEN_WIDTH - 24 - 150;
    ctx.fillStyle = 'rgba(0, 0, 0, 0.55)';
    ctx.fillRect(x - 2, 80, 152, lines.length * 10 + 4);
    lines.forEach((l, i) => drawText(ctx, l, x, 83 + i * 10, '#7cfc9a'));
  }
  drawText(
    ctx,
    'P1 WASD+C V B   P2 ARROWS+J K L   9 TRAINING   0 RESET   ` DEBUG',
    SCREEN_WIDTH / 2,
    SCREEN_HEIGHT - 12,
    '#c9c0ee',
    { align: 'center', shadow: '#000000' },
  );
}

function fd(move: Move): string {
  const { startup, active, recovery } = frameData(move);
  return `S${startup} A${active} R${recovery}`;
}
