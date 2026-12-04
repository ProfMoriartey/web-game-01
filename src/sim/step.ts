import { hitRect, hurtRect, overlaps, pushRect, type Rect } from './boxes';
import { frameAt } from './compile';
import {
  AIR_HIT_LAUNCH,
  BACKDASH_INVULN_TICKS,
  GETUP_TICKS,
  JUGGLE_GRAVITY,
  JUMP_SQUAT_TICKS,
  AURA_MAX,
  AURA_STOCK,
  CHORD_TICKS,
  KEN_DRAIN,
  KNOCKDOWN_TICKS,
  REN_GAIN,
  ZETSU_DAMAGE,
  ZETSU_TICKS,
  DIZZY_TICKS,
  GUARD_MAX,
  GUARD_REGEN_DELAY,
  INTRO_TICKS,
  ROUND_END_TICKS,
  TECH_PUSH,
  TECH_STUN,
  TECH_TICKS,
  THROW_RECOVERY,
  WIN_POSE_TICKS,
  LANDING_TICKS,
  MAX_SEPARATION,
  MIN_DASH_TICKS,
  SCALING_FLOOR,
  SCALING_STEP,
  SLIDE_TICKS,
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
  recent,
  recordInput,
} from './input';
import { clamp, percent } from './math/fixed';
import { createFighterState, stageCentre } from './state';
import type {
  Box,
  Fighter,
  FighterState,
  GameEvent,
  GameState,
  Guard,
  Hit,
  Mode,
  Move,
  MoveId,
  Projectile,
  ProjectileState,
} from './types';

/** Fighter data by id. Passed in so the simulation never reaches outside its arguments. */
export type Roster = Readonly<Record<string, Fighter>>;

type Stage = GameState['stage'];
type Pair<T> = readonly [T, T];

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
  activeRoster = roster;
  let defs: Pair<Fighter> = [def(roster, fighters[0]), def(roster, fighters[1])];
  state.tick++;
  // Outside the fight (intro, KO, time over) nobody can act.
  const ins: readonly [number, number] = state.round.phase === 'fight' ? inputs : [0, 0];

  // Hitstop: the world freezes, but presses still register so they can be buffered.
  if (state.hitstop > 0) {
    for (const f of fighters) {
      recordInput(f.input, ins[f.side] & ALL_BUTTONS, state.simTick, f.facing);
    }
    state.hitstop--;
    return events;
  }
  // Hatsu cut-in: the same freeze, longer.
  if (state.superFreeze > 0) {
    for (const f of fighters) {
      recordInput(f.input, ins[f.side] & ALL_BUTTONS, state.simTick, f.facing);
    }
    state.superFreeze--;
    return events;
  }

  state.simTick++;
  const t = state.simTick;
  for (const f of fighters) recordInput(f.input, ins[f.side] & ALL_BUTTONS, t, f.facing);

  for (const f of fighters) {
    const opp = other(fighters, f);
    if (canTurn(f.mode) && opp.x !== f.x) f.facing = opp.x > f.x ? 1 : -1;
  }

  for (const f of fighters) control(state, f, defs[f.side], t, events);
  // A stolen move (Chrollo) may have started: look the fighters up again.
  defs = [def(roster, fighters[0]), def(roster, fighters[1])];
  for (const f of fighters) {
    if (f.mode === 'move' && f.moveT === 0 && f.moveId) {
      events.push({ type: 'swing', side: f.side, moveId: f.moveId });
    }
  }
  for (const f of fighters) physics(state.stage, f, defs[f.side], events);
  separate(state.stage, fighters, defs);
  limitSeparation(state.stage, fighters, defs);
  transferCornerPush(state.stage, fighters, defs);
  for (const f of fighters) spawnProjectile(state, f, defs[f.side], events);
  moveProjectiles(state, events);

  // Find every hit first, then apply them, so attacks on the same tick trade.
  const found = fighters.map((f) => findHit(f, other(fighters, f), defs[f.side], other(defs, f)));
  const shots = state.projectiles.map((p) => findProjectileHit(state, p, defs));
  if (found[0]?.grab && found[1]?.grab) {
    // Both grabbed on the same tick: the throws cancel out.
    tech(state, events);
    found[0] = null;
    found[1] = null;
  }
  found.forEach((h, side) => {
    const att = fighters[side] as FighterState;
    if (h?.grab) {
      startThrow(att, other(fighters, att), h.index, events);
      return;
    }
    if (h)
      applyHit(
        state,
        att.side,
        att.x <= other(fighters, att).x ? 1 : -1,
        other(fighters, att),
        h.hit,
        h.where,
        events,
        () => {
          att.hitMask |= 1 << h.index;
          att.connected = true;
        },
        h.mult,
      );
  });
  shots.forEach((h, i) => {
    const p = state.projectiles[i] as ProjectileState;
    if (!h) return;
    applyHit(
      state,
      p.owner,
      p.dir,
      fighters[1 - p.owner] as FighterState,
      h.hit,
      h.where,
      events,
      () => {
        p.hitsLeft--;
        p.cooldown = h.rehit;
      },
    );
  });
  state.projectiles = state.projectiles.filter((p) => p.life > 0 && p.hitsLeft > 0);

  for (const f of fighters) advance(state, f, defs[f.side], events);
  for (const f of fighters) updateMeters(state, f);
  updateRound(state, defs, events);
  return events;
}

/**
 * The roster of the step being run. Set at the top of `step()` (which never runs re-entrantly)
 * so deep helpers can look up other fighters' moves for stolen moves and projectiles.
 */
let activeRoster: Roster = {};

/** Fighters with one borrowed move added, cached so the same pair is built once. */
const borrowed = new Map<string, Fighter>();

function def(roster: Roster, f: FighterState): Fighter {
  const d = roster[f.fighterId];
  if (!d) throw new Error(`Fighter not in roster: ${f.fighterId}`);
  if (!f.borrow || !f.moveId) return d;
  const move = roster[f.borrow]?.moves[f.moveId];
  if (!move) return d;
  const key = `${d.id}|${f.borrow}|${f.moveId}`;
  let merged = borrowed.get(key);
  if (!merged) {
    merged = { ...d, moves: { ...d.moves, [f.moveId]: move } };
    borrowed.set(key, merged);
  }
  return merged;
}

/** A fighter's data as it stands this tick, including a stolen move (for drawing). */
export function effectiveFighter(roster: Roster, f: FighterState): Fighter {
  return def(roster, f);
}

function other<T>(pair: Pair<T>, f: { side: 0 | 1 }): T {
  return pair[1 - f.side] as T;
}

/* ---------------- Modes ---------------- */

function canTurn(mode: Mode): boolean {
  return (
    mode === 'idle' ||
    mode === 'walk' ||
    mode === 'crouch' ||
    mode === 'landing' ||
    mode === 'ren' ||
    mode === 'ken'
  );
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
  f.borrow = '';
}

/* ---------------- Control: turning input into actions ---------------- */

function control(
  state: GameState,
  f: FighterState,
  d: Fighter,
  t: number,
  events: GameEvent[],
): void {
  const dir = numpad(f.input.prev, f.facing);

  switch (f.mode) {
    case 'idle':
    case 'walk':
    case 'crouch':
    case 'dash': {
      if (tryAttack(state, f, d, dir, t, false, events)) return;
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
      if (!f.airAttackUsed) tryAttack(state, f, d, dir, t, true, events);
      return;
    case 'move':
      moveControl(state, f, d, dir, t, events);
      return;
    case 'ren':
      // Charging aura for as long as Special + Grab stay held.
      if ((f.input.prev & Btn.Special) !== 0 && (f.input.prev & Btn.Grab) !== 0)
        gainAura(f, REN_GAIN, events);
      else toNeutral(f);
      return;
    case 'ken':
      // Full guard for as long as Heavy + Grab stay held and aura lasts.
      if ((f.input.prev & Btn.Heavy) !== 0 && (f.input.prev & Btn.Grab) !== 0 && f.aura > 0) {
        f.aura = Math.max(0, f.aura - KEN_DRAIN);
      } else toNeutral(f);
      return;
    case 'thrown':
      if (f.modeT < TECH_TICKS && buffered(f.input, BtnIndex.Grab, t)) {
        consume(f.input, BtnIndex.Grab);
        tech(state, events);
      }
      return;
    default:
      return;
  }
}

const ATTACK_BUTTONS = [
  [Btn.Grab, BtnIndex.Grab],
  [Btn.Special, BtnIndex.Special],
  [Btn.Heavy, BtnIndex.Heavy],
  [Btn.Light, BtnIndex.Light],
] as const;

/**
 * Whether a move can start now: one projectile at a time, and enough aura for Nen moves.
 */
function allowed(state: GameState, f: FighterState, move: Move): boolean {
  if (move.projectile && state.projectiles.some((p) => p.owner === f.side)) return false;
  if (move.spendAll) return f.aura >= AURA_STOCK;
  return f.aura >= (move.cost ?? 0);
}

/** Starts a move and pays for it: aura, Zetsu after a Ko, the Hatsu screen freeze. */
function beginMove(state: GameState, f: FighterState, own: Move, events: GameEvent[]): void {
  let move = own;
  let borrow = '';
  if (own.steal) {
    // Skill Hunter: use the opponent's last special instead, if there is one to take.
    const opp = state.fighters[1 - f.side] as FighterState;
    const id = opp.lastSpecial;
    const stolen = id ? activeRoster[opp.fighterId]?.moves[id] : undefined;
    if (
      id &&
      stolen &&
      !stolen.steal &&
      !stolen.counter &&
      !stolen.superFreeze &&
      allowed(state, f, stolen)
    ) {
      move = stolen;
      borrow = opp.fighterId;
      events.push({ type: 'steal', side: f.side, moveId: id, from: opp.fighterId });
    }
  }
  if (move.spendAll) {
    const stocks = Math.floor(f.aura / AURA_STOCK);
    f.koStocks = stocks;
    f.aura -= stocks * AURA_STOCK;
    f.zetsu = ZETSU_TICKS;
    events.push({ type: 'koStrike', side: f.side, stocks });
  } else if (move.cost) {
    f.aura -= move.cost;
  }
  startMove(f, move);
  f.borrow = borrow;
  if (move.kind === 'special' && !borrow && !move.steal) f.lastSpecial = move.id;
  if (move.install) {
    f.install = move.install.ticks;
    f.installPct = move.install.damage;
    f.installDrain = move.install.drain;
    f.installArmor = move.install.armor === true;
    events.push({ type: 'install', side: f.side });
  }
  if (move.heal) {
    const max = (activeRoster[f.fighterId] as Fighter).health;
    const amount = Math.max(0, Math.min(move.heal, max - f.health));
    f.health += amount;
    events.push({ type: 'heal', side: f.side, amount });
  }
  if (move.pull) pullOpponent(state, f, move.pull, events);
  if (move.superFreeze) {
    state.superFreeze = Math.max(state.superFreeze, move.superFreeze);
    events.push({ type: 'hatsu', side: f.side, moveId: move.id, max: move.id === 'maxHatsu' });
  }
}

/** Two buttons pressed together. One of them may already have started a move (chord cancel). */
function chord(f: FighterState, a: number, b: number, t: number): boolean {
  return (
    recent(f.input, a, t) &&
    recent(f.input, b, t) &&
    (buffered(f.input, a, t) || buffered(f.input, b, t))
  );
}

/** Ko (Heavy + Special), Ren (Special + Grab), Ken (Heavy + Grab), Hatsu and Max Hatsu. */
function tryNen(
  state: GameState,
  f: FighterState,
  d: Fighter,
  t: number,
  events: GameEvent[],
  attacksOnly = false,
): boolean {
  if (f.y > 0) return false;
  const { Heavy, Special, Grab, Hatsu, MaxHatsu } = BtnIndex;
  const use = (...idx: number[]): void => idx.forEach((i) => consume(f.input, i));
  const ko = d.moves.ko;
  if (ko && chord(f, Heavy, Special, t) && allowed(state, f, ko)) {
    use(Heavy, Special);
    beginMove(state, f, ko, events);
    return true;
  }
  if (!attacksOnly && chord(f, Special, Grab, t)) {
    use(Special, Grab);
    setMode(f, 'ren');
    f.moveId = null;
    f.vx = 0;
    f.crouching = false;
    events.push({ type: 'ren', side: f.side });
    return true;
  }
  if (!attacksOnly && chord(f, Heavy, Grab, t) && f.aura > 0) {
    use(Heavy, Grab);
    setMode(f, 'ken');
    f.moveId = null;
    f.vx = 0;
    f.crouching = false;
    events.push({ type: 'ken', side: f.side });
    return true;
  }
  for (const [index, id] of [
    [MaxHatsu, 'maxHatsu'],
    [Hatsu, 'hatsu'],
  ] as const) {
    const move = d.moves[id];
    if (move && buffered(f.input, index, t) && allowed(state, f, move)) {
      use(index);
      beginMove(state, f, move, events);
      return true;
    }
  }
  return false;
}

function tryAttack(
  state: GameState,
  f: FighterState,
  d: Fighter,
  dir: number,
  t: number,
  air: boolean,
  events: GameEvent[],
): boolean {
  if (!air && tryNen(state, f, d, t, events)) return true;
  for (const [button, index] of ATTACK_BUTTONS) {
    if (!buffered(f.input, index, t)) continue;
    const id = pickMove(d, f, button, dir, air);
    consume(f.input, index);
    const move = id ? d.moves[id] : undefined;
    if (move && allowed(state, f, move)) {
      beginMove(state, f, move, events);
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
  const has = (id: MoveId): MoveId | null => {
    const m = d.moves[id];
    return m && !m.followUp ? id : null;
  };
  if (button === Btn.Grab) {
    if (air) return null;
    return isBack(dir) ? (has('grabBack') ?? has('grab')) : has('grab');
  }
  if (air) {
    if (button === Btn.Light) return has('airLight');
    if (button === Btn.Heavy) return has('airHeavy');
    return has('airSpecial');
  }
  if (button === Btn.Special) {
    const h = f.input.history;
    const flat = !isDown(dir) && !isUp(dir);
    let pick: MoveId = 'specialN';
    if (quarterCircleForward(h)) pick = 'specialF';
    else if (quarterCircleBack(h)) pick = 'specialB';
    else if (isForward(dir) && flat) pick = 'specialF';
    else if (isBack(dir) && flat) pick = 'specialB';
    else if (isUp(dir)) pick = 'specialU';
    else if (isDown(dir)) pick = 'specialD';
    return has(pick) ?? has('specialN');
  }
  if (isDown(dir)) return has(button === Btn.Light ? 'crouchLight' : 'crouchHeavy');
  if (button === Btn.Light) {
    if (f.mode === 'move' && f.moveId === 'lightA') return has('lightB');
    if (f.mode === 'move' && f.moveId === 'lightB') return has('lightC');
    return isUp(dir) ? (has('lightUp') ?? has('lightA')) : has('lightA');
  }
  let heavy: MoveId = 'heavy';
  if (isForward(dir)) heavy = 'heavyFwd';
  else if (isBack(dir)) heavy = 'heavyBack';
  else if (isUp(dir)) heavy = 'heavyUp';
  return has(heavy) ?? has('heavy');
}

/** Bungee Gum: a tagged opponent is yanked over, reeling, ready to be hit. */
function pullOpponent(state: GameState, f: FighterState, speed: number, events: GameEvent[]): void {
  const opp = state.fighters[1 - f.side] as FighterState;
  if (opp.tag <= 0 || opp.mode === 'knockdown' || opp.mode === 'getup' || opp.mode === 'ko') return;
  opp.tag = 0;
  setMode(opp, 'hitstun', 30);
  opp.moveId = null;
  opp.borrow = '';
  opp.vx = 0;
  const gap = Math.abs(opp.x - f.x);
  const toward = opp.x > f.x ? -1 : 1;
  opp.slideVx = speed * toward;
  opp.slideT = Math.min(24, Math.floor(Math.max(0, gap - 28 * 256) / speed));
  events.push({ type: 'pull', side: f.side });
}

function startMove(f: FighterState, move: Move): void {
  setMode(f, 'move');
  f.borrow = '';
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

function moveControl(
  state: GameState,
  f: FighterState,
  d: Fighter,
  dir: number,
  t: number,
  events: GameEvent[],
): void {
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

  // A second button right after the first turns a single press into a chord (Ko, Ren, Ken).
  const early = f.moveT <= CHORD_TICKS && !f.connected && move.kind !== 'hatsu';
  if (early && move.stance !== 'air' && tryNen(state, f, d, t, events)) return;

  // Cancels: only after the move connected (hit or block).
  if (!f.connected) return;
  const air = move.stance === 'air';
  // Normals and specials cancel into Nen moves (Ko, Hatsu) on contact.
  if (
    !air &&
    move.kind !== 'hatsu' &&
    move.kind !== 'throw' &&
    tryNen(state, f, d, t, events, true)
  )
    return;
  for (const [button, index] of ATTACK_BUTTONS) {
    if (button === Btn.Grab || !buffered(f.input, index, t)) continue;
    const id = pickMove(d, f, button, dir, air);
    const next = id ? d.moves[id] : undefined;
    if (!next || !allowed(state, f, next)) continue;
    const chained = move.chain.includes(next.id);
    const special = next.kind === 'special' && move.kind === 'normal' && move.cancelable === true;
    if (chained || special) {
      consume(f.input, index);
      beginMove(state, f, next, events);
      return;
    }
  }
}

/* ---------------- Physics ---------------- */

function physics(stage: Stage, f: FighterState, d: Fighter, events: GameEvent[]): void {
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
  clampToStage(stage, f, d);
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

function bounds(stage: Stage, d: Fighter): [number, number] {
  const half = d.width >> 1;
  return [stage.left + half, stage.right - (d.width - half)];
}

function clampToStage(stage: Stage, f: FighterState, d: Fighter): void {
  const [lo, hi] = bounds(stage, d);
  f.x = clamp(f.x, lo, hi);
}

/** -1 at the left wall, 1 at the right wall, 0 otherwise. */
function wallSide(stage: Stage, f: FighterState, d: Fighter): -1 | 0 | 1 {
  const [lo, hi] = bounds(stage, d);
  if (f.x <= lo) return -1;
  if (f.x >= hi) return 1;
  return 0;
}

/** Fighters can't overlap. Push them apart; if one is against the wall, the other moves. */
function separate(stage: Stage, [a, b]: Pair<FighterState>, [da, db]: Pair<Fighter>): void {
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
    } else if (wallSide(stage, a, da) !== 0) {
      // Second pass: one was stopped by a wall, so the other takes the rest.
      b.x -= sign * overlap;
    } else {
      a.x += sign * overlap;
    }
    clampToStage(stage, a, da);
    clampToStage(stage, b, db);
  }
}

/**
 * The camera shows 640 px, so fighters can't walk further apart than that. Whoever is moving
 * away gets held back; if both are, each gives up half.
 */
function limitSeparation(stage: Stage, [a, b]: Pair<FighterState>, [da, db]: Pair<Fighter>): void {
  const gap = Math.abs(a.x - b.x);
  if (gap <= MAX_SEPARATION) return;
  const excess = gap - MAX_SEPARATION;
  const aLeft = a.x < b.x;
  const aAway = aLeft ? a.vx + a.slideVx < 0 : a.vx + a.slideVx > 0;
  const bAway = aLeft ? b.vx + b.slideVx > 0 : b.vx + b.slideVx < 0;
  const aShare = aAway && bAway ? excess >> 1 : aAway ? excess : bAway ? 0 : excess >> 1;
  const toward = aLeft ? 1 : -1;
  a.x += toward * aShare;
  b.x -= toward * (excess - aShare);
  clampToStage(stage, a, da);
  clampToStage(stage, b, db);
}

/** A fighter pushed into the wall can't slide further, so the attacker slides back instead. */
function transferCornerPush(stage: Stage, fighters: Pair<FighterState>, defs: Pair<Fighter>): void {
  for (const f of fighters) {
    if (f.slideT <= 0) continue;
    const wall = wallSide(stage, f, defs[f.side]);
    if (wall === 0 || Math.sign(f.slideVx) !== wall) continue;
    const opp = other(fighters, f);
    if (opp.y === 0 && opp.slideT === 0) {
      opp.slideVx = -f.slideVx;
      opp.slideT = f.slideT;
    }
    f.slideT = 0;
    f.slideVx = 0;
  }
}

/* ---------------- Projectiles ---------------- */

function spawnProjectile(state: GameState, f: FighterState, d: Fighter, events: GameEvent[]): void {
  if (f.mode !== 'move' || !f.moveId) return;
  const move = d.moves[f.moveId];
  const p = move?.projectile;
  if (!move || !p || f.frame !== p.atFrame || f.moveT !== move.frameStarts[p.atFrame]) return;
  // A warp attack appears at the opponent instead of in front of the thrower.
  const opp = state.fighters[1 - f.side] as FighterState;
  const at = p.atTarget ? { x: opp.x, y: 0 } : { x: f.x, y: f.y };
  state.projectiles.push({
    id: state.nextId++,
    owner: f.side,
    fighter: f.borrow || f.fighterId,
    moveId: move.id,
    dir: f.facing,
    x: at.x + p.offset[0] * f.facing,
    y: at.y + p.offset[1],
    vx: p.speed[0] * f.facing,
    vy: p.speed[1],
    t: 0,
    life: p.life,
    hitsLeft: p.hits,
    cooldown: 0,
  });
  events.push({ type: 'projectile', owner: f.side });
}

/** The projectile's box in the world, mirrored by its direction of travel. */
export function projectileRect(p: ProjectileState, box: Box): Rect {
  const [bx, by, bw, bh] = box;
  const l = p.dir === 1 ? p.x + bx : p.x - bx - bw;
  return { l, r: l + bw, b: p.y + by, t: p.y + by + bh };
}

function projectileOf(p: ProjectileState): Projectile | undefined {
  return activeRoster[p.fighter]?.moves[p.moveId]?.projectile ?? undefined;
}

function moveProjectiles(state: GameState, events: GameEvent[]): void {
  for (const p of state.projectiles) {
    const accel = projectileOf(p)?.accel;
    p.x += p.vx;
    p.y += p.vy;
    if (accel) {
      p.vx += accel[0] * p.dir;
      p.vy += accel[1];
    }
    p.t++;
    p.life--;
    if (p.cooldown > 0) p.cooldown--;
    if (p.x < state.stage.left || p.x > state.stage.right || p.y < 0) p.life = 0;
  }
  // Two opposing projectiles that touch cancel each other out.
  const [a, b] = [0, 1].map((o) => state.projectiles.find((p) => p.owner === o && p.life > 0));
  const boxA = a && projectileOf(a)?.box;
  const boxB = b && projectileOf(b)?.box;
  if (a && b && boxA && boxB && overlaps(projectileRect(a, boxA), projectileRect(b, boxB))) {
    a.life = 0;
    b.life = 0;
    events.push({ type: 'clash', x: (a.x + b.x) >> 1, y: (a.y + b.y) >> 1 });
  }
}

/* ---------------- Hits ---------------- */

interface FoundHit {
  hit: Hit;
  /** Damage multiplier (stocks spent on a Ko). */
  mult: number;
  index: number;
  where: Rect;
  /** A throw connected: hold the target instead of hitting it. */
  grab: boolean;
}

function invulnerable(f: FighterState, d: Fighter): boolean {
  if (f.mode === 'knockdown' || f.mode === 'getup' || f.mode === 'ko') return true;
  if (f.mode === 'thrown' || f.mode === 'throwing' || f.mode === 'win') return true;
  if (f.mode === 'backdash' && f.modeT < BACKDASH_INVULN_TICKS) return true;
  if (f.mode === 'move' && f.moveId) {
    const inv = d.moves[f.moveId]?.invuln;
    if (inv && f.frame >= inv[0] && f.frame <= inv[1]) return true;
  }
  return false;
}

/** Everywhere the fighter can be hit: the body, plus any extra box from the current frame. */
function hurtRects(f: FighterState, d: Fighter): Rect[] {
  const rects = [hurtRect(f, d)];
  if (f.mode === 'move' && f.moveId) {
    const extra = d.moves[f.moveId]?.hurt[f.frame];
    if (extra) rects.push(hitRect(f, extra));
  }
  return rects;
}

function intersection(a: Rect, b: Rect): Rect {
  return {
    l: Math.max(a.l, b.l),
    r: Math.min(a.r, b.r),
    b: Math.max(a.b, b.b),
    t: Math.min(a.t, b.t),
  };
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
  if (move.grab && !grabbable(target)) return null;
  const bodies = hurtRects(target, dt);
  for (let i = 0; i < move.hits.length; i++) {
    const hit = move.hits[i] as Hit;
    if (att.hitMask & (1 << i)) continue;
    if (att.frame < hit.frames[0] || att.frame > hit.frames[1]) continue;
    const box = hitRect(att, hit.box);
    const body = bodies.find((r) => overlaps(box, r));
    if (body) {
      const mult = move.spendAll ? Math.max(1, att.koStocks) : 1;
      return { hit, mult, index: i, where: intersection(box, body), grab: move.grab !== null };
    }
  }
  return null;
}

/** Throws only catch fighters standing on the ground who aren't already reeling. */
const UNGRABBABLE: ReadonlySet<Mode> = new Set([
  'hitstun',
  'blockstun',
  'launched',
  'knockdown',
  'getup',
  'ko',
  'thrown',
  'throwing',
  'win',
]);

function grabbable(f: FighterState): boolean {
  return f.y === 0 && f.vy === 0 && !UNGRABBABLE.has(f.mode);
}

/* ---------------- Throws ---------------- */

function startThrow(
  att: FighterState,
  tgt: FighterState,
  index: number,
  events: GameEvent[],
): void {
  // The hold length is read from the move at release; the timers just run in step.
  att.hitMask |= 1 << index;
  att.connected = true;
  att.vx = 0;
  att.slideT = 0;
  setMode(att, 'throwing');
  setMode(tgt, 'thrown');
  tgt.vx = 0;
  tgt.vy = 0;
  tgt.slideT = 0;
  tgt.moveId = null;
  tgt.crouching = false;
  events.push({ type: 'grabbed', attacker: att.side });
}

/** A throw is broken: both fighters are pushed apart and recover together. */
function tech(state: GameState, events: GameEvent[]): void {
  const [a, b] = state.fighters;
  const aLeft = a.x <= b.x;
  for (const f of state.fighters) {
    setMode(f, 'blockstun', TECH_STUN);
    f.moveId = null;
    f.vx = 0;
    f.crouching = false;
    slide(f, TECH_PUSH, (f === a) === aLeft ? -1 : 1);
  }
  events.push({ type: 'tech', x: (a.x + b.x) >> 1, y: 32 * 256 });
}

function landThrow(
  state: GameState,
  att: FighterState,
  tgt: FighterState,
  d: Fighter,
  events: GameEvent[],
): void {
  const g = att.moveId ? d.moves[att.moveId]?.grab : null;
  att.moveId = null;
  setMode(att, 'landing', THROW_RECOVERY);
  if (!g) {
    toNeutral(tgt);
    return;
  }
  if (g.swap) {
    const gap = Math.max(Math.abs(tgt.x - att.x), 16 * 256);
    tgt.x = att.x - att.facing * gap;
    clampToStage(state.stage, tgt, d);
  }
  const away = g.swap ? -att.facing : att.facing;
  const floor = state.rules.training ? 1 : 0;
  const damage = Math.min(g.damage, tgt.health - floor);
  tgt.health -= damage;
  tgt.comboTaken++;
  gainAura(att, Math.floor(damage / 2), events);
  gainAura(tgt, Math.floor(damage / 3), events);
  setMode(tgt, 'launched');
  tgt.vx = g.launch[0] * away;
  tgt.vy = g.launch[1];
  tgt.juggle++;
  events.push({ type: 'throw', attacker: att.side, damage });
  if (tgt.health === 0) events.push({ type: 'ko', loser: tgt.side });
}

function findProjectileHit(
  state: GameState,
  p: ProjectileState,
  defs: Pair<Fighter>,
): { hit: Hit; rehit: number; where: Rect } | null {
  if (p.life <= 0 || p.hitsLeft <= 0 || p.cooldown > 0) return null;
  const proj = projectileOf(p);
  const target = state.fighters[1 - p.owner] as FighterState;
  const dt = defs[target.side];
  if (!proj || invulnerable(target, dt)) return null;
  const box = projectileRect(p, proj.box);
  const body = hurtRects(target, dt).find((r) => overlaps(box, r));
  return body ? { hit: proj.hit, rehit: proj.rehit, where: intersection(box, body) } : null;
}

function guardOk(guard: Guard, crouching: boolean): boolean {
  if (guard === 'unblockable') return false;
  if (guard === 'low') return crouching;
  if (guard === 'high') return !crouching;
  return true;
}

const CAN_BLOCK: ReadonlySet<Mode> = new Set(['idle', 'walk', 'crouch', 'blockstun']);
/** Modes in which a power-up's armor holds (not while already reeling or knocked down). */
const ARMOR_MODES: ReadonlySet<Mode> = new Set([
  'idle',
  'walk',
  'crouch',
  'dash',
  'backdash',
  'jumpSquat',
  'air',
  'landing',
  'move',
  'ren',
]);

/**
 * Applies one hit to `tgt`. `away` is the direction the target gets pushed (1 = right).
 * `onContact` lets the source (a move or a projectile) record that it connected.
 */
function applyHit(
  state: GameState,
  attacker: 0 | 1,
  away: 1 | -1,
  tgt: FighterState,
  hit: Hit,
  where: Rect,
  events: GameEvent[],
  onContact: () => void,
  mult = 1,
): void {
  const att = state.fighters[attacker];
  const x = (where.l + where.r) >> 1;
  const y = (where.b + where.t) >> 1;
  state.hitstop = Math.max(state.hitstop, hit.hitstop);
  const tMove =
    tgt.mode === 'move' && tgt.moveId ? def(activeRoster, tgt).moves[tgt.moveId] : undefined;

  // Counter stance: the hit is caught (it doesn't count as connecting) and answered.
  const c = tMove?.counter;
  if (c && tgt.frame >= c.frames[0] && tgt.frame <= c.frames[1] && hit.guard !== 'unblockable') {
    const was = att.connected;
    onContact();
    att.connected = was;
    const owner = tgt.borrow || tgt.fighterId;
    const answer = activeRoster[owner]?.moves[c.into];
    if (answer) {
      const borrow = tgt.borrow;
      tgt.facing = att.x >= tgt.x ? 1 : -1;
      startMove(tgt, answer);
      tgt.borrow = borrow;
    }
    events.push({ type: 'counter', side: tgt.side, x, y });
    return;
  }
  onContact();

  const mask = tgt.input.prev;
  const awayBtn = away === 1 ? Btn.Right : Btn.Left;
  const towardBtn = away === 1 ? Btn.Left : Btn.Right;
  const holdingAway = (mask & awayBtn) !== 0 && (mask & towardBtn) === 0;
  const down = (mask & Btn.Down) !== 0;
  const grounded = tgt.y === 0;

  // Ken guards against everything except throws and unblockables, from any direction.
  const ken = tgt.mode === 'ken' && hit.guard !== 'unblockable';
  const normalBlock =
    grounded && CAN_BLOCK.has(tgt.mode) && holdingAway && guardOk(hit.guard, down);
  if (ken || normalBlock) {
    const loss = guardDamage(hit.damage * mult);
    setMode(tgt, 'blockstun', hit.blockstun);
    tgt.crouching = ken ? false : down;
    tgt.vx = 0;
    slide(tgt, hit.push, away);
    events.push({ type: 'block', attacker, x, y });
    tagTarget(tgt, hit, events);
    gainAura(att, Math.floor(hit.damage / 4), events);
    gainAura(tgt, Math.floor(hit.damage / 6), events);
    tgt.guard -= ken ? loss >> 1 : loss;
    if (hit.guardBreak) tgt.guard = 0;
    tgt.guardWait = GUARD_REGEN_DELAY;
    if (tgt.guard <= 0) {
      tgt.guard = 0;
      setMode(tgt, 'dizzy', DIZZY_TICKS);
      tgt.crouching = false;
      tgt.slideT = 0;
      events.push({ type: 'guardCrush', side: tgt.side });
    }
    return;
  }

  const scale = Math.max(SCALING_FLOOR, 100 - SCALING_STEP * tgt.comboTaken);
  const floor = state.rules.training ? 1 : 0;
  const boost = att.install > 0 ? att.installPct : 100;
  const raw = percent(
    percent(percent(hit.damage * mult, scale), tgt.zetsu > 0 ? ZETSU_DAMAGE : 100),
    boost,
  );
  const damage = Math.max(1, Math.min(raw, tgt.health - floor));
  gainAura(att, Math.floor(damage / 2), events);
  gainAura(tgt, Math.floor(damage / 3), events);
  tagTarget(tgt, hit, events);

  // Super armor: the hit hurts but doesn't stop the move (guard-breaking hits do).
  const moveArmor = tMove?.armor && tgt.frame >= tMove.armor[0] && tgt.frame <= tMove.armor[1];
  const installArmor = tgt.install > 0 && tgt.installArmor && ARMOR_MODES.has(tgt.mode);
  const armored = (moveArmor || installArmor) && !hit.guardBreak;
  if (armored && damage < tgt.health) {
    tgt.health -= damage;
    events.push({ type: 'armor', side: tgt.side, x, y });
    return;
  }
  tgt.health = Math.max(floor, tgt.health - damage);
  tgt.comboTaken++;
  tgt.moveId = null;
  events.push({ type: 'hit', attacker, damage, combo: tgt.comboTaken, x, y });

  const knock = hit.knockdown === true || !grounded || tgt.health === 0;
  const launch = hit.launch ?? (knock ? AIR_HIT_LAUNCH : null);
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

function tagTarget(tgt: FighterState, hit: Hit, events: GameEvent[]): void {
  if (!hit.tag) return;
  tgt.tag = hit.tag;
  events.push({ type: 'tagged', side: tgt.side });
}

/** Guard gauge lost per blocked hit: one sixth of the damage, at least 3. */
export function guardDamage(damage: number): number {
  return Math.max(3, Math.floor(damage / 6));
}

function slide(f: FighterState, push: number, away: number): void {
  f.slideVx = Math.trunc(push / SLIDE_TICKS) * away;
  f.slideT = SLIDE_TICKS;
}

/* ---------------- End of tick ---------------- */

function advance(state: GameState, f: FighterState, d: Fighter, events: GameEvent[]): void {
  f.modeT++;
  switch (f.mode) {
    case 'thrown': {
      // Released without a throw if the thrower was interrupted.
      const att = state.fighters[1 - f.side] as FighterState;
      if (att.mode !== 'throwing') toNeutral(f);
      return;
    }
    case 'throwing': {
      const tgt = state.fighters[1 - f.side] as FighterState;
      const hold = (f.moveId ? d.moves[f.moveId]?.grab?.hold : undefined) ?? 1;
      if (tgt.mode !== 'thrown') {
        // The throw was broken or interrupted.
        if (f.mode === 'throwing') toNeutral(f);
        return;
      }
      if (f.modeT >= hold) landThrow(state, f, tgt, d, events);
      return;
    }
    case 'dizzy':
      f.timer--;
      if (f.timer > 0) return;
      f.guard = GUARD_MAX;
      toNeutral(f);
      return;
    case 'move': {
      const move = f.moveId ? d.moves[f.moveId] : undefined;
      f.moveT++;
      if (!move || f.moveT >= move.totalTicks) {
        f.moveId = null;
        f.borrow = '';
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

/** Adds aura (not in Zetsu), reporting each new full stock. */
function gainAura(f: FighterState, amount: number, events: GameEvent[]): void {
  if (f.zetsu > 0 || amount <= 0) return;
  const before = Math.floor(f.aura / AURA_STOCK);
  f.aura = Math.min(AURA_MAX, f.aura + amount);
  if (Math.floor(f.aura / AURA_STOCK) > before) events.push({ type: 'stock', side: f.side });
}

function updateMeters(state: GameState, f: FighterState): void {
  if (f.zetsu > 0) f.zetsu--;
  if (f.tag > 0) f.tag--;
  if (f.install > 0) {
    f.install--;
    // Emperor Time and similar power-ups burn health while they last (never the last point).
    if (f.installDrain > 0 && f.install % f.installDrain === 0 && f.health > 1) f.health--;
  }
  if (state.rules.training && f.mode !== 'ken' && f.mode !== 'move') f.aura = AURA_MAX;
  updateGuard(f);
}

function updateGuard(f: FighterState): void {
  if (f.mode === 'blockstun' || f.mode === 'dizzy') return;
  if (f.guardWait > 0) f.guardWait--;
  else if (f.guard < GUARD_MAX) f.guard++;
}

/* ---------------- Rounds ---------------- */

const POSE_READY: ReadonlySet<Mode> = new Set(['idle', 'walk', 'crouch']);

function updateRound(state: GameState, defs: Pair<Fighter>, events: GameEvent[]): void {
  const r = state.round;
  const rules = state.rules;
  const [a, b] = state.fighters;
  r.phaseT++;
  switch (r.phase) {
    case 'intro':
      if (r.phaseT === 1) events.push({ type: 'roundStart', round: r.number });
      if (r.phaseT >= INTRO_TICKS) {
        r.phase = 'fight';
        r.phaseT = 0;
        events.push({ type: 'fight' });
      }
      return;
    case 'fight': {
      if (rules.training) return;
      const downA = a.health === 0;
      const downB = b.health === 0;
      if (downA || downB) {
        r.phase = 'ko';
        r.phaseT = 0;
        r.winner = downA && downB ? 2 : downA ? 1 : 0;
        return;
      }
      if (rules.roundTicks > 0) {
        r.timer = Math.max(0, r.timer - 1);
        if (r.timer === 0) {
          // Higher share of health left wins (compared without division).
          const shareA = a.health * defs[1].health;
          const shareB = b.health * defs[0].health;
          r.phase = 'timeover';
          r.phaseT = 0;
          r.winner = shareA > shareB ? 0 : shareB > shareA ? 1 : 2;
          events.push({ type: 'timeover' });
        }
      }
      return;
    }
    case 'ko':
    case 'timeover': {
      if (r.winner === 0 || r.winner === 1) {
        const w = state.fighters[r.winner];
        if (r.phaseT >= WIN_POSE_TICKS && POSE_READY.has(w.mode) && w.y === 0) setMode(w, 'win');
      }
      if (r.phaseT < ROUND_END_TICKS) return;
      if (r.winner === 0 || r.winner === 1) r.wins[r.winner]++;
      events.push({ type: 'roundEnd', winner: r.winner === -1 ? 2 : r.winner });
      const champ = r.wins[0] >= rules.roundsToWin ? 0 : r.wins[1] >= rules.roundsToWin ? 1 : -1;
      if (champ !== -1) {
        r.phase = 'matchEnd';
        r.phaseT = 0;
        r.matchWinner = champ;
        events.push({ type: 'matchEnd', winner: champ });
        return;
      }
      r.number++;
      r.phase = 'intro';
      r.phaseT = 0;
      r.timer = rules.roundTicks;
      r.winner = -1;
      resetFighters(state, defs);
      return;
    }
    case 'matchEnd':
      return;
  }
}

function resetFighters(state: GameState, defs: Pair<Fighter>): void {
  const centre = stageCentre(state);
  state.fighters = state.fighters.map((f) => {
    const fresh = createFighterState(f.side, defs[f.side], centre);
    fresh.input = f.input;
    return fresh;
  }) as [FighterState, FighterState];
  state.projectiles = [];
  state.hitstop = 0;
}
