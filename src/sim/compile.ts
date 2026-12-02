import { px } from './math/fixed';
import type { Box, Fighter, FighterDef, Hit, Move, MoveId } from './types';

const boxPx = (b: Box): Box => [px(b[0]), px(b[1]), px(b[2]), px(b[3])];

/** Turns a data file (pixels, decimals) into simulation data (fixed-point integers). */
export function compileFighter(def: FighterDef): Fighter {
  const moves: Partial<Record<MoveId, Move>> = {};
  for (const [id, m] of Object.entries(def.moves) as [
    MoveId,
    NonNullable<FighterDef['moves'][MoveId]>,
  ][]) {
    const frameStarts: number[] = [];
    let t = 0;
    for (const d of m.durations) {
      frameStarts.push(t);
      t += d;
    }
    const hits: Hit[] = m.hits.map((h) => ({
      ...h,
      box: boxPx(h.box),
      push: px(h.push),
      launch: h.launch ? [px(h.launch[0]), px(h.launch[1])] : null,
    }));
    moves[id] = {
      ...m,
      id,
      hits,
      motion: (m.motion ?? []).map(([f, vx, vy]) => [f, px(vx), px(vy)]),
      chain: m.chain ?? [],
      frameStarts,
      totalTicks: t,
    };
  }
  return {
    id: def.id,
    name: def.name,
    color: def.color,
    health: def.health,
    height: px(def.height),
    crouchHeight: px(def.crouchHeight),
    width: px(def.width),
    walk: px(def.walk),
    back: px(def.back),
    dash: px(def.dash),
    backdash: [px(def.backdash[0]), px(def.backdash[1])],
    jump: [px(def.jump[0]), px(def.jump[1])],
    gravity: px(def.gravity),
    moves,
  };
}

/** Animation frame index at a tick into the move. */
export function frameAt(move: Move, t: number): number {
  let frame = 0;
  for (let i = 0; i < move.frameStarts.length; i++) {
    if (t >= (move.frameStarts[i] ?? 0)) frame = i;
  }
  return frame;
}

/** Startup, active and recovery ticks of a move's first hit (for the frame data readout). */
export function frameData(move: Move): { startup: number; active: number; recovery: number } {
  const hit = move.hits[0];
  if (!hit) return { startup: 0, active: 0, recovery: move.totalTicks };
  const start = move.frameStarts[hit.frames[0]] ?? 0;
  const endFrame = hit.frames[1] + 1;
  const end =
    endFrame < move.frameStarts.length
      ? (move.frameStarts[endFrame] ?? move.totalTicks)
      : move.totalTicks;
  return { startup: start + 1, active: end - start, recovery: move.totalTicks - end };
}
