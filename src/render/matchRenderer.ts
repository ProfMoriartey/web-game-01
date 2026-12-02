import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../app/config';
import { hitRect, hurtRect, type Rect } from '../sim/boxes';
import { frameData } from '../sim/compile';
import { STAGE_LEFT, STAGE_RIGHT } from '../sim/constants';
import { toPx } from '../sim/math/fixed';
import type { Roster } from '../sim/step';
import type { Fighter, FighterState, GameState } from '../sim/types';

/** Screen row of the floor. World y = 0 is drawn here; world y grows upward. */
export const GROUND_Y = 300;

export interface Spark {
  x: number;
  y: number;
  life: number;
  blocked: boolean;
}

const sx = (x: number): number => Math.round(toPx(x));
const sy = (y: number): number => Math.round(GROUND_Y - toPx(y));

function rectToScreen(r: Rect): [number, number, number, number] {
  const l = sx(r.l);
  const t = sy(r.t);
  return [l, t, sx(r.r) - l, sy(r.b) - t];
}

export function drawMatch(
  ctx: CanvasRenderingContext2D,
  state: GameState,
  roster: Roster,
  sparks: readonly Spark[],
  debug: boolean,
): void {
  drawStage(ctx);
  for (const f of state.fighters) drawFighter(ctx, f, roster[f.fighterId] as Fighter, debug);
  for (const s of sparks) drawSpark(ctx, s);
  drawHud(ctx, state, roster);
  if (debug) drawDebug(ctx, state, roster);
}

function drawStage(ctx: CanvasRenderingContext2D): void {
  ctx.fillStyle = '#1b1530';
  ctx.fillRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);
  ctx.fillStyle = '#3a2f5c';
  ctx.fillRect(0, GROUND_Y, SCREEN_WIDTH, SCREEN_HEIGHT - GROUND_Y);
  ctx.fillStyle = '#5a4b8a';
  ctx.fillRect(0, GROUND_Y, SCREEN_WIDTH, 1);
  ctx.fillStyle = '#2a2147';
  ctx.fillRect(0, 0, sx(STAGE_LEFT), GROUND_Y);
  ctx.fillRect(sx(STAGE_RIGHT), 0, SCREEN_WIDTH - sx(STAGE_RIGHT), GROUND_Y);
}

function drawFighter(
  ctx: CanvasRenderingContext2D,
  f: FighterState,
  d: Fighter,
  debug: boolean,
): void {
  const [x, y, w, h] = rectToScreen(hurtRect(f, d));
  const lying = f.mode === 'knockdown' || f.mode === 'ko';
  const stunned = f.mode === 'hitstun' || f.mode === 'launched';

  ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
  ctx.fillRect(sx(f.x) - 9, GROUND_Y + 1, 18, 2);

  ctx.fillStyle = stunned && f.modeT < 4 ? '#ffffff' : f.mode === 'blockstun' ? '#9fb4ff' : d.color;
  if (lying) {
    ctx.fillRect(sx(f.x) - (h >> 1), GROUND_Y - w, h, w);
  } else {
    ctx.fillRect(x, y, w, h);
    // Face marker: which way the fighter looks.
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(f.facing === 1 ? x + w - 4 : x + 1, y + 4, 3, 3);
  }

  if (f.mode === 'getup' && f.modeT % 4 < 2) {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.fillRect(x, y, w, h);
  }

  if (f.mode === 'move' && f.moveId) {
    const move = d.moves[f.moveId];
    for (const hit of move?.hits ?? []) {
      const active = f.frame >= hit.frames[0] && f.frame <= hit.frames[1];
      if (!active && !debug) continue;
      const [hx, hy, hw, hh] = rectToScreen(hitRect(f, hit.box));
      if (active) {
        ctx.fillStyle = 'rgba(255, 70, 70, 0.55)';
        ctx.fillRect(hx, hy, hw, hh);
      } else {
        ctx.strokeStyle = 'rgba(255, 200, 60, 0.6)';
        ctx.strokeRect(hx + 0.5, hy + 0.5, hw - 1, hh - 1);
      }
    }
  }

  if (debug) {
    ctx.strokeStyle = 'rgba(80, 255, 120, 0.9)';
    ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
    ctx.fillStyle = '#ffff00';
    ctx.fillRect(sx(f.x), sy(f.y) - 1, 1, 3);
  }
}

function drawSpark(ctx: CanvasRenderingContext2D, s: Spark): void {
  const r = s.blocked ? 6 + (10 - s.life) : 4 + (10 - s.life) * 2;
  ctx.fillStyle = s.blocked ? 'rgba(140, 180, 255, 0.8)' : 'rgba(255, 230, 120, 0.9)';
  const x = sx(s.x);
  const y = sy(s.y);
  ctx.fillRect(x - r, y - 1, r * 2, 2);
  ctx.fillRect(x - 1, y - r, 2, r * 2);
}

function drawHud(ctx: CanvasRenderingContext2D, state: GameState, roster: Roster): void {
  const barW = 240;
  for (const f of state.fighters) {
    const d = roster[f.fighterId] as Fighter;
    const x = f.side === 0 ? 24 : SCREEN_WIDTH - 24 - barW;
    ctx.fillStyle = '#000000';
    ctx.fillRect(x - 1, 15, barW + 2, 12);
    ctx.fillStyle = '#5b1f1f';
    ctx.fillRect(x, 16, barW, 10);
    const fill = Math.round((barW * f.health) / d.health);
    ctx.fillStyle = f.health > d.health * 0.25 ? '#f2c14e' : '#ff5a3c';
    if (f.side === 0) ctx.fillRect(x + barW - fill, 16, fill, 10);
    else ctx.fillRect(x, 16, fill, 10);

    ctx.fillStyle = '#ffffff';
    ctx.font = '8px monospace';
    ctx.textBaseline = 'top';
    ctx.textAlign = f.side === 0 ? 'left' : 'right';
    ctx.fillText(d.name.toUpperCase(), f.side === 0 ? x : x + barW, 30);

    const opp = state.fighters[1 - f.side] as FighterState;
    if (opp.comboTaken >= 2) {
      ctx.fillStyle = '#ffd34d';
      ctx.font = '16px monospace';
      ctx.fillText(`${opp.comboTaken} HITS`, f.side === 0 ? 24 : SCREEN_WIDTH - 24, 60);
    }
  }
  ctx.textAlign = 'start';
}

function drawDebug(ctx: CanvasRenderingContext2D, state: GameState, roster: Roster): void {
  ctx.font = '8px monospace';
  ctx.textBaseline = 'top';
  for (const f of state.fighters) {
    const d = roster[f.fighterId] as Fighter;
    const move = f.moveId ? d.moves[f.moveId] : undefined;
    const lines = [
      `${f.mode} t${f.modeT}${f.timer > 0 ? ` (${f.timer})` : ''}`,
      move ? `${move.id} f${f.frame} ${f.moveT}/${move.totalTicks}` : '-',
      move ? fd(move) : '',
      `x${toPx(f.x).toFixed(1)} y${toPx(f.y).toFixed(1)}`,
    ];
    const x = f.side === 0 ? 100 : SCREEN_WIDTH - 220;
    ctx.fillStyle = 'rgba(0, 0, 0, 0.55)';
    ctx.fillRect(x - 2, 40, 122, lines.length * 10 + 4);
    ctx.fillStyle = '#7cfc9a';
    lines.forEach((l, i) => ctx.fillText(l, x, 42 + i * 10));
  }
  ctx.fillStyle = '#a99fd0';
  ctx.textAlign = 'center';
  ctx.fillText(
    'P1 WASD + C V B   P2 arrows + J K L   0 reset   ` debug',
    SCREEN_WIDTH / 2,
    SCREEN_HEIGHT - 14,
  );
  ctx.textAlign = 'start';
}

function fd(move: Parameters<typeof frameData>[0]): string {
  const { startup, active, recovery } = frameData(move);
  return `S${startup} A${active} R${recovery}`;
}
