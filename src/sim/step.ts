import { hitRect, hurtRect, overlaps, pushRect, type Rect } from './boxes';
import { frameAt } from './compile';
import {
  AIR_HIT_LAUNCH,
  BACKDASH_INVULN_TICKS,
  GETUP_TICKS,
  JUGGLE_GRAVITY,
  JUMP_SQUAT_TICKS,
  KNOCKDOWN_TICKS,
  KO_RESET_TICKS,
  LANDING_TICKS,
  MIN_DASH_TICKS,
  SCALING_FLOOR,
  SCALING_STEP,
  SLIDE_TICKS,
  STAGE_LEFT,
  STAGE_RIGHT,
} from './constants';
import {
  ALL_BUTTONS,
  Btn,
  BtnIndex,
  buffered,
  consume,
  doubleTapped,
  isBack,
  isDown,
  isForward,
  isUp,
  numpad,
  quarterCircleBack,
  quarterCircleForward,
  recordInput,
} from './input';
import { clamp, percent } from './math/fixed';
import { createFighterState } from './state';
import type {
  Fighter,
  FighterState,
  GameEvent,
  GameState,
  Guard,
  Hit,
  Mode,
  Move,
  MoveId,
} from './types';

/** Fighter data by id. Passed in so the simulation never reaches outside its arguments. */
export type Roster = Readonly<Record<string, Fighter>>;

/**
 * Advances the game by one tick (1/60 s).
 *
 * Deterministic: the same state, inputs and roster always produce the same result. It changes
 * `state` in place and returns what happened this tick (for sound and effects). Callers that need
 * the old state (rollback) clone it first.
 */
export function step(
  state: GameState,
  inputs: readonly [number, number],
  roster: Roster,
): GameEvent[] {
  const events: GameEvent[] = [];
  const fighters = state.fighters;
  const defs = [def(roster, fighters[0]), def(roster, fighters[1])] as const;
  state.tick++;

  // Hitstop: the world freezes, but presses still register so they can be buffered.
  if (state.hitstop > 0) {
    for (const f of fighters)
      recordInput(f.input, inputs[f.side] & ALL_BUTTONS, state.simTick, f.facing);
    state.hitstop--;
    return events;
  }

  state.simTick++;
  const t = state.simTick;
  for (const f of fighters) recordInput(f.input, inputs[f.side] & ALL_BUTTONS, t, f.facing);

  for (const f of fighters) {
    const opp = fighters[1 - f.side] as FighterState;
    if (canTurn(f.mode) && opp.x !== f.x) f.facing = opp.x > f.x ? 1 : -1;
  }

  for (const f of fighters) control(f, defs[f.side], t, events);
  for (const f of fighters) physics(f, defs[f.side], events);
  separate(fighters[0], fighters[1], defs[0], defs[1]);
  transferCornerPush(fighters, defs);

  // Find both hits first, then apply them, so two attacks on the same tick trade.
  const found = fighters.map((f) =>
    findHit(f, fighters[1 - f.side] as FighterState, defs[f.side], defs[1 - f.side] as Fighter),
  );
  found.forEach((h, side) => {
    if (h)
      applyHit(
        state,
        fighters[side] as FighterState,
        fighters[1 - side] as FighterState,
        h.hit,
        h.index,
        h.where,
        events,
      );
  });

  for (const f of fighters) advance(f, defs[f.side]);

  const ko = fighters.find((f) => f.mode === 'ko' && f.modeT >= KO_RESET_TICKS);
  if (ko) {
    resetFighters(state, defs);
    events.push({ type: 'reset' });
  }
  return events;
}

function def(roster: Roster, f: FighterState): Fighter {
  const d = roster[f.fighterId];
  if (!d) throw new Error(`Fighter not in roster: ${f.fighterId}`);
  return d;
}

/* ---------------- Modes ---------------- */

function canTurn(mode: Mode): boolean {
  return mode === 'idle' || mode === 'walk' || mode === 'crouch' || mode === 'landing';
}

function setMode(f: FighterState, mode: Mode, timer = 0): void {
  if (f.mode !== mode) f.modeT = 0;
  f.mode = mode;
  f.timer = timer;
}

/** Back to a neutral state after stun or recovery; the combo against this fighter ends. */
function toNeutral(f: FighterState): void {
  const down = (f.input.prev & Btn.Down) !== 0;
  setMode(f, down ? 'crouch' : 'idle');
  f.crouching = down;
  f.vx = 0;
  f.comboTaken = 0;
  f.juggle = 0;
  f.moveId = null;
}

/* ---------------- Control: turning input into actions ---------------- */

function control(f: FighterState, d: Fighter, t: number, events: GameEvent[]): void {
  const dir = numpad(f.input.prev, f.facing);

  switch (f.mode) {
    case 'idle':
    case 'walk':
    case 'crouch':
    case 'dash': {
      if (tryAttack(f, d, dir, t, false)) return;
      if (isUp(dir)) {
        setMode(f, 'jumpSquat');
        f.jumpDir = dir === 7 ? -1 : dir === 9 ? 1 : 0;
        f.crouching = false;
        f.vx = 0;
        return;
      }
      if (isDown(dir)) {
        setMode(f, 'crouch');
        f.crouching = true;
        f.vx = 0;
        return;
      }
      f.crouching = false;
      const fwd = f.facing === 1 ? BtnIndex.Right : BtnIndex.Left;
      const back = f.facing === 1 ? BtnIndex.Left : BtnIndex.Right;
      if (doubleTapped(f.input, back, t)) {
        setMode(f, 'backdash');
        f.vx = -d.backdash[0] * f.facing;
        f.vy = d.backdash[1];
        return;
      }
      if (doubleTapped(f.input, fwd, t)) setMode(f, 'dash');
      if (f.mode === 'dash' && (isForward(dir) || f.modeT < MIN_DASH_TICKS)) {
        f.vx = d.dash * f.facing;
        return;
      }
      if (isForward(dir)) {
        setMode(f, 'walk');
        f.vx = d.walk * f.facing;
      } else if (isBack(dir)) {
        setMode(f, 'walk');
        f.vx = -d.back * f.facing;
      } else {
        setMode(f, 'idle');
        f.vx = 0;
      }
      return;
    }
    case 'jumpSquat':
      if (f.modeT >= JUMP_SQUAT_TICKS) {
        setMode(f, 'air');
        f.vx = f.jumpDir * d.jump[0] * f.facing;
        f.vy = d.jump[1];
        f.airAttackUsed = false;
        events.push({ type: 'jump', side: f.side });
      }
      return;
    case 'air':
      if (!f.airAttackUsed) tryAttack(f, d, dir, t, true);
      return;
    case 'move':
      moveControl(f, d, dir, t);
      return;
    default:
      return;
  }
}

const ATTACK_BUTTONS = [
  [Btn.Special, BtnIndex.Special],
  [Btn.Heavy, BtnIndex.Heavy],
  [Btn.Light, BtnIndex.Light],
] as const;

function tryAttack(f: FighterState, d: Fighter, dir: number, t: number, air: boolean): boolean {
  for (const [button, index] of ATTACK_BUTTONS) {
    if (!buffered(f.input, index, t)) continue;
    const id = pickMove(d, f, button, dir, air);
    consume(f.input, index);
    if (id) {
      startMove(f, d.moves[id] as Move);
      return true;
    }
  }
  return false;
}

/** Which move a button press means, given stance and the direction held. */
export function pickMove(
  d: Fighter,
  f: FighterState,
  button: number,
  dir: number,
  air: boolean,
): MoveId | null {
  const has = (id: MoveId): MoveId | null => (d.moves[id] ? id : null);
  if (air) {
    if (button === Btn.Light) return has('airLight');
    if (button === Btn.Heavy) return has('airHeavy');
    return has('airSpecial');
  }
  if (button === Btn.Special) {
    const h = f.input.history;
    const pick: MoveId = quarterCircleForward(h)
      ? 'specialF'
      : quarterCircleBack(h)
        ? 'specialB'
        : isForward(dir) && !isDown(dir) && !isUp(dir)
          ? 'specialF'
          : isBack(dir) && !isDown(dir) && !isUp(dir)
            ? 'specialB'
            : isUp(dir)
              ? 'specialU'
              : isDown(dir)
                ? 'specialD'
                : 'specialN';
    return has(pick) ?? has('specialN');
  }
  if (isDown(dir)) return has(button === Btn.Light ? 'crouchLight' : 'crouchHeavy');
  if (button === Btn.Light) {
    if (f.mode === 'move' && f.moveId === 'lightA') return has('lightB');
    if (f.mode === 'move' && f.moveId === 'lightB') return has('lightC');
    return isUp(dir) ? (has('lightUp') ?? has('lightA')) : has('lightA');
  }
  const heavy: MoveId = isForward(dir)
    ? 'heavyFwd'
    : isBack(dir)
      ? 'heavyBack'
      : isUp(dir)
        ? 'heavyUp'
        : 'heavy';
  return has(heavy) ?? has('heavy');
}

function startMove(f: FighterState, move: Move): void {
  setMode(f, 'move');
  f.moveId = move.id;
  f.moveT = 0;
  f.frame = 0;
  f.hitMask = 0;
  f.connected = false;
  if (move.stance === 'air') {
    f.airAttackUsed = true;
  } else {
    f.vx = 0;
    f.crouching = move.stance === 'crouch';
  }
}

function moveControl(f: FighterState, d: Fighter, dir: number, t: number): void {
  const move = f.moveId ? d.moves[f.moveId] : undefined;
  if (!move) {
    toNeutral(f);
    return;
  }
  f.frame = frameAt(move, f.moveT);
  for (const [frame, vx, vy] of move.motion) {
    if (frame === f.frame && f.moveT === move.frameStarts[frame]) {
      f.vx = vx * f.facing;
      if (vy !== 0) f.vy = vy;
    }
  }

  // Cancels: only after the move connected (hit or block).
  if (!f.connected) return;
  const air = move.stance === 'air';
  for (const [button, index] of ATTACK_BUTTONS) {
    if (!buffered(f.input, index, t)) continue;
    const id = pickMove(d, f, button, dir, air);
    const next = id ? d.moves[id] : undefined;
    if (!next) continue;
    const chained = move.chain.includes(next.id);
    const special = next.kind === 'special' && move.kind === 'normal' && move.cancelable === true;
    if (chained || special) {
      consume(f.input, index);
      startMove(f, next);
      f.frame = 0;
      return;
    }
  }
}

/* ---------------- Physics ---------------- */

function physics(f: FighterState, d: Fighter, events: GameEvent[]): void {
  if (f.slideT > 0) {
    f.x += f.slideVx;
    f.slideT--;
  }
  const airborne = f.y > 0 || f.vy > 0;
  f.x += f.vx;
  if (airborne) {
    f.y += f.vy;
    f.vy -= d.gravity + (f.mode === 'launched' ? f.juggle * JUGGLE_GRAVITY : 0);
    if (f.y <= 0) land(f, d, events);
  }
  clampToStage(f, d);
}

function land(f: FighterState, d: Fighter, events: GameEvent[]): void {
  f.y = 0;
  f.vy = 0;
  f.vx = 0;
  events.push({ type: 'land', side: f.side });
  if (f.mode === 'launched') {
    if (f.health <= 0) setMode(f, 'ko');
    else setMode(f, 'knockdown', KNOCKDOWN_TICKS);
    return;
  }
  if (f.mode === 'move') {
    const move = f.moveId ? d.moves[f.moveId] : undefined;
    if (move?.stance !== 'air') return;
    f.moveId = null;
    setMode(f, 'landing', move.landLag ?? LANDING_TICKS);
    return;
  }
  setMode(f, 'landing', LANDING_TICKS);
}

function clampToStage(f: FighterState, d: Fighter): number {
  const half = d.width >> 1;
  const before = f.x;
  f.x = clamp(f.x, STAGE_LEFT + half, STAGE_RIGHT - (d.width - half));
  return f.x - before;
}

/** Fighters can't overlap. Push them apart; if one is against the wall, the other moves. */
function separate(a: FighterState, b: FighterState, da: Fighter, db: Fighter): void {
  for (let pass = 0; pass < 2; pass++) {
    const ra = pushRect(a, da);
    const rb = pushRect(b, db);
    if (!overlaps(ra, rb)) return;
    const overlap = Math.min(ra.r, rb.r) - Math.max(ra.l, rb.l);
    const aLeft = a.x < b.x || (a.x === b.x && a.side === 0);
    const sign = aLeft ? -1 : 1;
    if (pass === 0) {
      const half = overlap >> 1;
      a.x += sign * half;
      b.x -= sign * (overlap - half);
    } else {
      // Second pass: one was stopped by a wall, so the other takes the rest.
      if (atWall(a, da)) b.x -= sign * overlap;
      else a.x += sign * overlap;
    }
    clampToStage(a, da);
    clampToStage(b, db);
  }
}

/** -1 at the left wall, 1 at the right wall, 0 otherwise. */
function wallSide(f: FighterState, d: Fighter): -1 | 0 | 1 {
  const half = d.width >> 1;
  if (f.x <= STAGE_LEFT + half) return -1;
  if (f.x >= STAGE_RIGHT - (d.width - half)) return 1;
  return 0;
}

const atWall = (f: FighterState, d: Fighter): boolean => wallSide(f, d) !== 0;

/** A fighter pushed into the wall can't slide further, so the attacker slides back instead. */
function transferCornerPush(
  fighters: [FighterState, FighterState],
  defs: readonly [Fighter, Fighter],
): void {
  for (const f of fighters) {
    if (f.slideT <= 0) continue;
    const wall = wallSide(f, defs[f.side]);
    if (wall === 0 || Math.sign(f.slideVx) !== wall) continue;
    const other = fighters[1 - f.side] as FighterState;
    if (other.y === 0 && other.slideT === 0) {
      other.slideVx = -f.slideVx;
      other.slideT = f.slideT;
    }
    f.slideT = 0;
    f.slideVx = 0;
  }
}

/* ---------------- Hits ---------------- */

interface FoundHit {
  hit: Hit;
  index: number;
  where: Rect;
}

function invulnerable(f: FighterState, d: Fighter): boolean {
  if (f.mode === 'knockdown' || f.mode === 'getup' || f.mode === 'ko') return true;
  if (f.mode === 'backdash' && f.modeT < BACKDASH_INVULN_TICKS) return true;
  if (f.mode === 'move' && f.moveId) {
    const inv = d.moves[f.moveId]?.invuln;
    if (inv && f.frame >= inv[0] && f.frame <= inv[1]) return true;
  }
  return false;
}

function findHit(
  att: FighterState,
  target: FighterState,
  da: Fighter,
  dt: Fighter,
): FoundHit | null {
  if (att.mode !== 'move' || !att.moveId) return null;
  const move = da.moves[att.moveId];
  if (!move || invulnerable(target, dt)) return null;
  const body = hurtRect(target, dt);
  for (let i = 0; i < move.hits.length; i++) {
    const hit = move.hits[i] as Hit;
    if (att.hitMask & (1 << i)) continue;
    if (att.frame < hit.frames[0] || att.frame > hit.frames[1]) continue;
    const box = hitRect(att, hit.box);
    if (overlaps(box, body)) {
      const where = {
        l: Math.max(box.l, body.l),
        r: Math.min(box.r, body.r),
        b: Math.max(box.b, body.b),
        t: Math.min(box.t, body.t),
      };
      return { hit, index: i, where };
    }
  }
  return null;
}

function guardOk(guard: Guard, crouching: boolean): boolean {
  if (guard === 'unblockable') return false;
  if (guard === 'low') return crouching;
  if (guard === 'high') return !crouching;
  return true;
}

const CAN_BLOCK: ReadonlySet<Mode> = new Set(['idle', 'walk', 'crouch', 'blockstun']);

function applyHit(
  state: GameState,
  att: FighterState,
  tgt: FighterState,
  hit: Hit,
  index: number,
  where: Rect,
  events: GameEvent[],
): void {
  att.hitMask |= 1 << index;
  att.connected = true;
  const away = att.x <= tgt.x ? 1 : -1;
  const x = (where.l + where.r) >> 1;
  const y = (where.b + where.t) >> 1;
  state.hitstop = Math.max(state.hitstop, hit.hitstop);

  const mask = tgt.input.prev;
  const holdingAway =
    (mask & (away === 1 ? Btn.Right : Btn.Left)) !== 0 &&
    (mask & (away === 1 ? Btn.Left : Btn.Right)) === 0;
  const down = (mask & Btn.Down) !== 0;
  const grounded = tgt.y === 0;

  if (grounded && CAN_BLOCK.has(tgt.mode) && holdingAway && guardOk(hit.guard, down)) {
    setMode(tgt, 'blockstun', hit.blockstun);
    tgt.crouching = down;
    tgt.vx = 0;
    slide(tgt, hit.push, away);
    events.push({ type: 'block', attacker: att.side, x, y });
    return;
  }

  const scale = Math.max(SCALING_FLOOR, 100 - SCALING_STEP * tgt.comboTaken);
  const damage = Math.max(1, percent(hit.damage, scale));
  tgt.health = Math.max(0, tgt.health - damage);
  tgt.comboTaken++;
  tgt.moveId = null;
  events.push({ type: 'hit', attacker: att.side, damage, combo: tgt.comboTaken, x, y });

  const launch =
    hit.launch ?? (hit.knockdown || !grounded || tgt.health === 0 ? AIR_HIT_LAUNCH : null);
  if (launch) {
    setMode(tgt, 'launched');
    tgt.crouching = false;
    tgt.vx = launch[0] * away;
    tgt.vy = launch[1];
    tgt.juggle++;
    tgt.slideT = 0;
  } else {
    setMode(tgt, 'hitstun', hit.hitstun);
    tgt.vx = 0;
    slide(tgt, hit.push, away);
  }
  if (tgt.health === 0) events.push({ type: 'ko', loser: tgt.side });
}

function slide(f: FighterState, push: number, away: number): void {
  f.slideVx = Math.trunc(push / 8) * away;
  f.slideT = SLIDE_TICKS;
}

/* ---------------- End of tick ---------------- */

function advance(f: FighterState, d: Fighter): void {
  f.modeT++;
  switch (f.mode) {
    case 'move': {
      const move = f.moveId ? d.moves[f.moveId] : undefined;
      f.moveT++;
      if (!move || f.moveT >= move.totalTicks) {
        f.moveId = null;
        if (f.y > 0) setMode(f, 'air');
        else toNeutral(f);
      }
      return;
    }
    case 'landing':
    case 'hitstun':
    case 'blockstun':
    case 'knockdown':
    case 'getup':
      f.timer--;
      if (f.timer > 0) return;
      if (f.mode === 'knockdown') setMode(f, 'getup', GETUP_TICKS);
      else toNeutral(f);
      return;
    default:
      return;
  }
}

function resetFighters(state: GameState, defs: readonly [Fighter, Fighter]): void {
  state.fighters = state.fighters.map((f) => {
    const fresh = createFighterState(f.side, defs[f.side]);
    fresh.input = f.input;
    return fresh;
  }) as [FighterState, FighterState];
  state.hitstop = 0;
}
