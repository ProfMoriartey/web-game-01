import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../app/config';
import type { StageDef } from '../data/stages';
import { hitRect, hurtRect, type Rect } from '../sim/boxes';
import { frameData } from '../sim/compile';
import { AURA_STOCK, GUARD_MAX } from '../sim/constants';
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
  /** Health shown in red behind each bar (damage that just happened). */
  red: readonly [number, number];
  /** Ticks of screen shake left. */
  shake: number;
  pause: { items: readonly string[]; selected: number } | null;
  /** Online status line (ping, rollbacks). */
  status?: string | null;
  /** Something wrong with the online match (disconnect, desync). */
  problem?: string | null;
  /** Hatsu cut-in banner while the screen is frozen. */
  cutin: { side: 0 | 1; name: string; t: number; total: number } | null;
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
  // Shake moves the world, never the HUD.
  const jolt = rc.shake > 0 ? (rc.shake % 2 === 0 ? 2 : -2) * Math.min(1, rc.shake / 4) : 0;
  const sx = (x: number): number => Math.round(toPx(x) - cam + jolt);
  const sy = (y: number): number => Math.round(GROUND_Y - toPx(y) + jolt / 2);
  const screen = (r: Rect): [number, number, number, number] => {
    const l = sx(r.l);
    const t = sy(r.t);
    return [l, t, sx(r.r) - l, sy(r.b) - t];
  };

  paintPlaceholderStage(ctx, rc.stage, cam - jolt);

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
  if (rc.cutin) drawCutin(ctx, rc, rc.cutin);
  drawHud(ctx, rc);
  drawAuraBars(ctx, rc);
  if (rc.training) drawTraining(ctx, rc.training);
  else drawAnnouncement(ctx, rc);
  if (rc.debug) drawDebug(ctx, rc);
  if (rc.status) {
    drawText(ctx, rc.status, SCREEN_WIDTH / 2, SCREEN_HEIGHT - 12, '#9ec8ff', {
      align: 'center',
      shadow: '#000000',
    });
  }
  if (rc.pause) drawPause(ctx, rc.pause.items, rc.pause.selected, rc.state.tick);
  if (rc.problem) drawProblem(ctx, rc.problem);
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
  const current = f.mode === 'move' && f.moveId ? d.moves[f.moveId] : undefined;
  const nen =
    f.mode === 'ren' || f.mode === 'ken' || current?.kind === 'hatsu' || current?.spendAll === true;
  if (nen) {
    const [bx, by, bw, bh] = screen(hurtRect(f, d));
    drawAura(
      ctx,
      bx,
      by,
      bw,
      bh,
      rc.roster[f.fighterId]?.aura ?? '#ffffff',
      rc.state.tick,
      f.mode === 'ken',
    );
  }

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

  if (f.zetsu > 0 && Math.floor(rc.state.tick / 6) % 2 === 0) {
    const [zx, zy, zw] = screen(hurtRect(f, d));
    drawText(ctx, 'ZETSU', zx + zw / 2, zy - 12, '#b78cff', { align: 'center', shadow: '#000000' });
  }
  if (f.mode === 'ken') {
    const [kx, ky, kw] = screen(hurtRect(f, d));
    drawText(ctx, 'KEN', kx + kw / 2, ky - 12, '#ffffff', { align: 'center', shadow: '#000000' });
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

/** Nen aura: a flickering glow around the body with sparks rising off it. */
function drawAura(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  color: string,
  tick: number,
  steady: boolean,
): void {
  const pulse = steady ? 6 : 6 + ((tick >> 2) % 3) * 2;
  ctx.save();
  ctx.fillStyle = color;
  // Outer and inner glow, then sparks rising off the body.
  ctx.globalAlpha = 0.16;
  ctx.fillRect(x - pulse - 3, y - pulse - 6, w + (pulse + 3) * 2, h + pulse + 6);
  ctx.globalAlpha = steady ? 0.3 : 0.24;
  ctx.fillRect(x - pulse, y - pulse - 2, w + pulse * 2, h + pulse + 2);
  ctx.globalAlpha = 0.45;
  ctx.fillRect(x - 2, y - 2, w + 4, h + 2);
  ctx.globalAlpha = 0.95;
  for (let i = 0; i < 10; i++) {
    const px = x - pulse + ((i * 37 + tick * 3) % (w + pulse * 2));
    const rise = (tick * 2 + i * 23) % (h + 20);
    ctx.fillRect(px, y + h - rise, 2, 2);
  }
  ctx.restore();
}

function drawCutin(
  ctx: CanvasRenderingContext2D,
  rc: RenderContext,
  c: { side: 0 | 1; name: string; t: number; total: number },
): void {
  const f = rc.state.fighters[c.side];
  const d = rc.roster[f.fighterId];
  const color = d?.aura ?? '#ffffff';
  // Dim the frozen world, then a banner that slides in from the fighter's side.
  ctx.fillStyle = 'rgba(4, 2, 12, 0.55)';
  ctx.fillRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);
  const slide = Math.max(0, 12 - c.t) * 50;
  const dir = c.side === 0 ? -1 : 1;
  ctx.save();
  ctx.translate(dir * slide, 0);
  ctx.fillStyle = '#0b0818';
  ctx.fillRect(0, 118, SCREEN_WIDTH, 104);
  ctx.fillStyle = color;
  ctx.fillRect(0, 118, SCREEN_WIDTH, 3);
  ctx.fillRect(0, 219, SCREEN_WIDTH, 3);
  ctx.globalAlpha = 0.25;
  for (let i = 0; i < 14; i++) {
    const ly = 126 + ((i * 29 + c.t * 9) % 90);
    ctx.fillRect(0, ly, SCREEN_WIDTH, 1);
  }
  ctx.globalAlpha = 1;
  const sheet = rc.sheets[f.fighterId];
  const img = sheet ? rc.sprites.get(sheet.image) : null;
  const anim = sheet?.anims.ren ?? sheet?.anims.idle;
  const frame = anim?.frames[(c.t >> 3) % (anim?.frames.length ?? 1)];
  const fx = c.side === 0 ? 150 : SCREEN_WIDTH - 150;
  if (img && frame) drawFrame(ctx, img, frame, fx, 218, c.side === 0 ? 1 : -1, 3);
  const tx = c.side === 0 ? 400 : 240;
  drawText(ctx, c.name.toUpperCase(), tx, 150, color, {
    scale: 3,
    align: 'center',
    shadow: '#000000',
  });
  drawText(ctx, (d?.name ?? '').toUpperCase(), tx, 186, '#ffffff', {
    scale: 2,
    align: 'center',
    shadow: '#000000',
  });
  ctx.restore();
}

/** Aura gauges along the bottom: three stocks each, with the stock count. */
function drawAuraBars(ctx: CanvasRenderingContext2D, rc: RenderContext): void {
  const segW = 56;
  for (const f of rc.state.fighters) {
    const left = f.side === 0;
    const x0 = left ? 44 : SCREEN_WIDTH - 44 - segW * 3 - 4;
    const y = 338;
    const color = rc.roster[f.fighterId]?.aura ?? '#ffffff';
    ctx.fillStyle = '#000000';
    ctx.fillRect(x0 - 1, y - 1, segW * 3 + 6, 9);
    for (let i = 0; i < 3; i++) {
      const sx0 = left ? x0 + i * (segW + 2) : x0 + (2 - i) * (segW + 2);
      const fillPart = Math.max(0, Math.min(AURA_STOCK, f.aura - i * AURA_STOCK));
      const w = Math.round((segW * fillPart) / AURA_STOCK);
      ctx.fillStyle = '#1d1a2e';
      ctx.fillRect(sx0, y, segW, 7);
      const full = fillPart >= AURA_STOCK;
      ctx.fillStyle = f.zetsu > 0 ? '#5a4a7a' : full ? color : '#7a6f9a';
      ctx.fillRect(left ? sx0 : sx0 + segW - w, y, w, 7);
      if (full && f.zetsu === 0 && Math.floor((rc.state.tick + i * 10) / 20) % 3 === 0) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
        ctx.fillRect(left ? sx0 : sx0 + segW - w, y, w, 2);
      }
    }
    const stocks = Math.floor(f.aura / AURA_STOCK);
    drawText(
      ctx,
      String(stocks),
      left ? 24 : SCREEN_WIDTH - 24,
      y - 4,
      stocks > 0 ? color : '#7a6f9a',
      {
        scale: 2,
        align: left ? 'left' : 'right',
        shadow: '#000000',
      },
    );
    drawText(
      ctx,
      f.zetsu > 0 ? 'ZETSU' : 'AURA',
      left ? x0 : x0 + segW * 3 + 4,
      y - 11,
      f.zetsu > 0 ? '#b78cff' : '#c9c0ee',
      {
        align: left ? 'left' : 'right',
        shadow: '#000000',
      },
    );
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
  const r = rc.state.round;
  for (const f of rc.state.fighters) {
    const d = rc.roster[f.fighterId] as Fighter;
    const left = f.side === 0;
    const x = left ? 24 : SCREEN_WIDTH - 24 - barW;
    const width = (v: number): number => Math.round((barW * Math.max(0, v)) / d.health);
    const bar = (w: number, y: number, h: number, color: string): void => {
      ctx.fillStyle = color;
      ctx.fillRect(left ? x + barW - w : x, y, w, h);
    };
    // Health: dark track, red recent damage, then the health itself.
    ctx.fillStyle = '#000000';
    ctx.fillRect(x - 1, 15, barW + 2, 12);
    ctx.fillStyle = '#2a1420';
    ctx.fillRect(x, 16, barW, 10);
    bar(width(rc.red[f.side] ?? f.health), 16, 10, '#d8343a');
    bar(width(f.health), 16, 10, f.health > d.health * 0.25 ? '#f2c14e' : '#ff8a3c');
    ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
    ctx.fillRect(x, 16, barW, 1);

    // Guard gauge under the health bar; flashes when nearly empty.
    const gw = Math.round(((barW - 60) * f.guard) / GUARD_MAX);
    const gx = left ? x + 60 : x;
    ctx.fillStyle = '#000000';
    ctx.fillRect(gx - 1, 28, barW - 58, 5);
    const low = f.guard < GUARD_MAX * 0.25 && Math.floor(rc.state.tick / 8) % 2 === 0;
    ctx.fillStyle = f.mode === 'dizzy' ? '#ff5a3c' : low ? '#ffffff' : '#5aa8ff';
    ctx.fillRect(left ? gx + (barW - 60) - gw : gx, 29, gw, 3);

    drawText(ctx, d.name, left ? x : x + barW, 37, '#ffffff', {
      align: left ? 'left' : 'right',
      shadow: '#000000',
    });

    // Round wins as pips next to the timer.
    for (let i = 0; i < rc.state.rules.roundsToWin && !rc.state.rules.training; i++) {
      const px = left ? x + barW - 8 - i * 10 : x + i * 10;
      ctx.fillStyle = '#000000';
      ctx.fillRect(px, 37, 7, 7);
      ctx.fillStyle = i < (r.wins[f.side] ?? 0) ? '#f2c14e' : '#3a3552';
      ctx.fillRect(px + 1, 38, 5, 5);
    }

    const opp = rc.state.fighters[1 - f.side] as FighterState;
    if (opp.comboTaken >= 2) {
      drawText(ctx, `${opp.comboTaken} HITS`, left ? 24 : SCREEN_WIDTH - 24, 70, '#ffd34d', {
        scale: 2,
        align: left ? 'left' : 'right',
        shadow: '#5a2a00',
      });
    }
  }

  // Round clock.
  const cx = SCREEN_WIDTH / 2;
  ctx.fillStyle = '#000000';
  ctx.fillRect(cx - 18, 10, 36, 24);
  ctx.fillStyle = '#2a2147';
  ctx.fillRect(cx - 17, 11, 34, 22);
  const secs =
    rc.state.rules.roundTicks === 0 ? '--' : String(Math.ceil(r.timer / 60)).padStart(2, '0');
  const urgent = rc.state.rules.roundTicks > 0 && r.timer <= 10 * 60;
  drawText(ctx, secs, cx, 15, urgent ? '#ff5a3c' : '#ffffff', { scale: 2, align: 'center' });
}

/** Big centre text for round start, KO, time over and the winner. */
function drawAnnouncement(ctx: CanvasRenderingContext2D, rc: RenderContext): void {
  const r = rc.state.round;
  const rules = rc.state.rules;
  const name = (side: number): string => {
    const f = rc.state.fighters[side];
    return f ? (rc.roster[f.fighterId]?.name ?? f.fighterId).toUpperCase() : '';
  };
  let text = '';
  let color = '#ffffff';
  if (r.phase === 'intro') {
    const final = r.wins[0] === rules.roundsToWin - 1 && r.wins[1] === rules.roundsToWin - 1;
    text = r.phaseT < 60 ? (final ? 'FINAL ROUND' : `ROUND ${r.number}`) : 'FIGHT!';
    color = r.phaseT < 60 ? '#ffffff' : '#f2c14e';
  } else if (r.phase === 'fight' && r.phaseT < 30) {
    text = 'FIGHT!';
    color = '#f2c14e';
  } else if (r.phase === 'ko' || r.phase === 'timeover') {
    if (r.phaseT < 90) {
      const both = rc.state.fighters.every((f) => f.health === 0);
      text = r.phase === 'timeover' ? 'TIME' : both ? 'DOUBLE K.O.' : 'K.O.';
      color = '#ff5a3c';
    } else {
      text = r.winner === 2 ? 'DRAW' : `${name(r.winner)} WINS`;
    }
  } else if (r.phase === 'matchEnd' && r.matchWinner !== -1) {
    text = `${name(r.matchWinner)} WINS`;
    color = '#f2c14e';
  }
  if (!text) return;
  const scale = text.length > 10 ? 4 : 5;
  drawText(ctx, text, SCREEN_WIDTH / 2, 130, color, { scale, align: 'center', shadow: '#000000' });
}

function drawProblem(ctx: CanvasRenderingContext2D, text: string): void {
  if (text.startsWith('OPPONENT')) {
    ctx.fillStyle = 'rgba(8, 6, 18, 0.75)';
    ctx.fillRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);
    drawText(ctx, text, SCREEN_WIDTH / 2, 140, '#ff5a3c', {
      scale: 3,
      align: 'center',
      shadow: '#000000',
    });
    drawText(ctx, 'PRESS ENTER', SCREEN_WIDTH / 2, 190, '#ffffff', {
      scale: 2,
      align: 'center',
      shadow: '#000000',
    });
    return;
  }
  drawText(ctx, text, SCREEN_WIDTH / 2, 64, '#ff5a3c', { align: 'center', shadow: '#000000' });
}

function drawPause(
  ctx: CanvasRenderingContext2D,
  items: readonly string[],
  selected: number,
  tick: number,
): void {
  ctx.fillStyle = 'rgba(8, 6, 18, 0.6)';
  ctx.fillRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);
  drawText(ctx, 'PAUSED', SCREEN_WIDTH / 2, 90, '#f2c14e', {
    scale: 4,
    align: 'center',
    shadow: '#000000',
  });
  items.forEach((item, i) => {
    const on = i === selected;
    const y = 150 + i * 24;
    drawText(ctx, item, SCREEN_WIDTH / 2, y, on ? '#f2c14e' : '#ffffff', {
      scale: 2,
      align: 'center',
      shadow: '#000000',
    });
    if (on && Math.floor(tick / 16) % 2 === 0) {
      drawText(ctx, '>', SCREEN_WIDTH / 2 - item.length * 6 - 14, y, '#f2c14e', {
        scale: 2,
        shadow: '#000000',
      });
    }
  });
}

function drawTraining(ctx: CanvasRenderingContext2D, t: TrainingInfo): void {
  const adv = t.advantage === null ? '-' : t.advantage > 0 ? `+${t.advantage}` : `${t.advantage}`;
  const text = `TRAINING   DAMAGE ${t.damage}   COMBO ${t.combo}   ADVANTAGE ${adv}`;
  ctx.fillStyle = 'rgba(0, 0, 0, 0.55)';
  ctx.fillRect(0, 50, SCREEN_WIDTH, 13);
  drawText(ctx, text, SCREEN_WIDTH / 2, 53, '#7cfc9a', { align: 'center' });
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
    SCREEN_HEIGHT - 50,
    '#c9c0ee',
    { align: 'center', shadow: '#000000' },
  );
}

function fd(move: Move): string {
  const { startup, active, recovery } = frameData(move);
  return `S${startup} A${active} R${recovery}`;
}
