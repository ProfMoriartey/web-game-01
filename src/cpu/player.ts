import { toPx } from '../sim/math/fixed';
import { nextRandom } from '../sim/math/prng';
import { Btn } from '../sim/input';
import { effectiveFighter, type Roster } from '../sim/step';
import type { Fighter, FighterState, GameState, Move, MoveId } from '../sim/types';

/** How a difficulty level plays. Chances are 0-1; ticks are 1/60 s. */
export interface CpuLevel {
  name: string;
  /** Ticks before it reacts to an attack starting. */
  reaction: number;
  block: number;
  /** How often it chooses to attack rather than wait. */
  aggression: number;
  /** How far it carries combos. */
  combo: number;
  antiAir: number;
  /** Chance it breaks a throw. */
  tech: number;
  /** How willing it is to spend aura (Ko, Hatsu) and charge it (Ren). */
  nen: number;
  /** Ticks between fresh decisions in neutral. */
  think: number;
}

export const CPU_LEVELS: readonly CpuLevel[] = [
  {
    name: 'EASY',
    reaction: 30,
    block: 0.12,
    aggression: 0.3,
    combo: 0.2,
    antiAir: 0.1,
    tech: 0.05,
    nen: 0.25,
    think: 30,
  },
  {
    name: 'NORMAL',
    reaction: 22,
    block: 0.35,
    aggression: 0.45,
    combo: 0.45,
    antiAir: 0.3,
    tech: 0.2,
    nen: 0.45,
    think: 22,
  },
  {
    name: 'HARD',
    reaction: 15,
    block: 0.58,
    aggression: 0.55,
    combo: 0.65,
    antiAir: 0.55,
    tech: 0.4,
    nen: 0.65,
    think: 15,
  },
  {
    name: 'EXPERT',
    reaction: 10,
    block: 0.76,
    aggression: 0.65,
    combo: 0.82,
    antiAir: 0.75,
    tech: 0.6,
    nen: 0.8,
    think: 10,
  },
  {
    name: 'HUNTER',
    reaction: 6,
    block: 0.9,
    aggression: 0.75,
    combo: 0.95,
    antiAir: 0.9,
    tech: 0.8,
    nen: 1,
    think: 6,
  },
];

const { Up, Down, Left, Right, Light, Heavy, Special, Grab, Hatsu, MaxHatsu } = Btn;
const DIRS = Up | Down | Left | Right;

/**
 * A computer opponent. Each tick it looks at the game and returns the buttons it holds, the
 * same way a player's keyboard would. It runs outside the simulation (offline modes only) and
 * uses its own seeded random numbers.
 */
export class CpuPlayer {
  private seed: number;
  /** Planned inputs, one mask per tick (combos, motions, chords). */
  private queue: number[] = [];
  private wait = 0;
  /** Decision about the opponent's current attack: block it or not (decided once per attack). */
  private attackSeen = '';
  private blocking = false;
  private walk = 0;

  constructor(
    readonly side: 0 | 1,
    readonly level: CpuLevel,
    seed = 12345,
  ) {
    this.seed = seed;
  }

  private chance(p: number): boolean {
    const r = nextRandom(this.seed);
    this.seed = r.seed;
    return r.value / 0x100000000 < p;
  }

  private pick<T>(items: readonly T[]): T {
    const r = nextRandom(this.seed);
    this.seed = r.seed;
    return items[r.value % items.length] as T;
  }

  think(state: GameState, roster: Roster): number {
    if (state.round.phase !== 'fight') {
      this.queue = [];
      return 0;
    }
    const me = state.fighters[this.side];
    const opp = state.fighters[1 - this.side] as FighterState;
    const d = effectiveFighter(roster, me);
    const od = effectiveFighter(roster, opp);
    const fwd = me.facing === 1 ? Right : Left;
    const back = me.facing === 1 ? Left : Right;
    const dist = Math.abs(toPx(opp.x - me.x));

    // Break throws.
    if (
      me.mode === 'thrown' &&
      me.modeT === Math.min(5, this.level.reaction >> 2) &&
      this.chance(this.level.tech)
    ) {
      return Grab;
    }

    // Defence first: a planned action is dropped when an attack needs blocking.
    const defence = this.defend(me, d, opp, od, back, dist, state);
    if (defence !== null) return defence;
    if (this.queue.length) return this.queue.shift() ?? 0;

    // Can't act: hold block in case the next hit comes while recovering.
    const busy =
      me.mode === 'move' ||
      me.mode === 'hitstun' ||
      me.mode === 'blockstun' ||
      me.mode === 'launched';
    if (
      busy ||
      me.mode === 'knockdown' ||
      me.mode === 'getup' ||
      me.mode === 'thrown' ||
      me.mode === 'dizzy'
    ) {
      return me.mode === 'blockstun' ? back | (me.crouching ? Down : 0) : 0;
    }
    if (me.mode === 'air') return me.airAttackUsed ? 0 : this.airAttack(me, opp, dist);

    // Keep charging Ren while it's safe.
    if (me.mode === 'ren') return dist > 160 && me.aura < 300 ? Special | Grab : 0;

    // Punish an opponent stuck in recovery or reeling.
    const reeling = opp.mode === 'hitstun' || opp.mode === 'dizzy';
    const recovering = opp.mode === 'move' && this.inRecovery(opp, od);
    if ((reeling || recovering) && dist < 70 && this.chance(this.level.combo)) {
      this.combo(me, d, fwd);
      return this.queue.shift() ?? 0;
    }

    // Anti-air.
    if (opp.y > 0 && dist < 80 && opp.vy < 0 && this.chance(this.level.antiAir / 3)) {
      this.press(d.moves.specialU ? Up | Special : Up | Heavy, 2, 6);
      return this.queue.shift() ?? 0;
    }

    if (this.wait > 0) {
      this.wait--;
      return this.walk;
    }
    this.wait = this.level.think;
    this.walk = 0;
    this.plan(me, opp, d, fwd, back, dist);
    return this.queue.shift() ?? this.walk;
  }

  /** Blocks attacks it has noticed, low or high as needed; returns null if not defending. */
  private defend(
    me: FighterState,
    d: Fighter,
    opp: FighterState,
    od: Fighter,
    back: number,
    dist: number,
    state: GameState,
  ): number | null {
    const canBlock =
      me.mode === 'idle' || me.mode === 'walk' || me.mode === 'crouch' || me.mode === 'blockstun';
    const threats = state.projectiles.some(
      (p) =>
        p.owner === opp.side &&
        Math.abs(toPx(p.x - me.x)) < 110 &&
        // Travelling toward us, or appearing on top of us (a warp attack).
        (Math.sign(p.vx) === Math.sign(me.x - p.x) || Math.abs(toPx(p.x - me.x)) < 40),
    );
    const move = opp.mode === 'move' && opp.moveId ? od.moves[opp.moveId] : undefined;
    const key = move ? `${opp.moveId}@${opp.modeT - opp.moveT}` : '';
    if (key && key !== this.attackSeen) {
      this.attackSeen = key;
      this.blocking = this.chance(this.level.block);
    }
    const near = move ? dist < reach(move) + 24 : false;
    const noticed = move ? opp.moveT >= Math.min(this.level.reaction, 4) : false;
    if (
      canBlock &&
      ((move && near && noticed && this.blocking) || (threats && this.chance(this.level.block)))
    ) {
      // A counter stance (Nobunaga, Feitan, Shaiapouf) catches the attack instead, sometimes.
      if (
        move &&
        me.mode !== 'blockstun' &&
        d.moves.specialD?.counter &&
        !move.grab &&
        this.chance(this.level.block * 0.35)
      ) {
        this.queue = [];
        this.press(Down | Special, 2, 4);
        return this.queue.shift() ?? 0;
      }
      const low = move?.hits.some((h) => h.guard === 'low') === true;
      const overhead = opp.y > 0 || move?.hits.some((h) => h.guard === 'high') === true;
      this.queue = [];
      return back | (low && !overhead ? Down : 0);
    }
    return null;
  }

  private inRecovery(opp: FighterState, od: Fighter): boolean {
    const move = opp.moveId ? od.moves[opp.moveId] : undefined;
    if (!move || !move.hits.length) return false;
    const lastActive = Math.max(...move.hits.map((h) => h.frames[1]));
    return opp.frame > lastActive;
  }

  private airAttack(me: FighterState, opp: FighterState, dist: number): number {
    if (dist < 50 && me.vy < 0 && opp.y === 0) return this.chance(0.5) ? Heavy : Light;
    return 0;
  }

  /** Neutral: walk, dash, jump in, poke, zone, throw or charge aura, depending on distance. */
  private plan(
    me: FighterState,
    opp: FighterState,
    d: Fighter,
    fwd: number,
    back: number,
    dist: number,
  ): void {
    const has = (id: MoveId): boolean => Boolean(d.moves[id]);
    const shot = d.moves.specialN?.projectile;
    // Only throw a projectile that can reach from here (a yo-yo is short-ranged).
    const projectile = Boolean(
      shot && !d.moves.specialN?.steal && (shot.atTarget || projectileRange(shot) >= dist - 20),
    );
    const attack = this.chance(this.level.aggression);

    // Hisoka: yank a tagged opponent in, then go for a combo.
    if (d.moves.specialB?.pull && opp.tag > 0 && dist > 50 && this.chance(0.7)) {
      this.press(back | Special, 2, 12);
      this.combo(me, d, fwd);
      return;
    }

    // Healing Hatsu (Machi, Neferpitou, Bisky): from a safe distance when hurt.
    const heals = Boolean(d.moves.hatsu?.heal && !d.moves.hatsu.hits.length);
    if (heals && me.aura >= 100 && dist > 140 && me.health < d.health * 0.6 && this.chance(0.5))
      return this.press(Hatsu, 2, 10);
    // Power-ups on down + special (Phinks, Bonolenov): wind up from far away.
    const powerUp = d.moves.specialD?.install && !d.moves.specialD.counter;
    if (powerUp && me.install === 0 && dist > 150 && this.chance(0.4))
      return this.press(Down | Special, 2, 12);

    // Nen: Hatsu or Ko when it's likely to land, Ren from far away.
    if (me.aura >= 100 && dist < 60 && this.chance(this.level.nen * 0.25)) {
      if (me.aura >= 200 && has('maxHatsu') && this.chance(0.5)) return this.press(MaxHatsu, 2, 10);
      if (has('hatsu') && !heals && this.chance(0.6)) return this.press(Hatsu, 2, 10);
      if (has('ko')) return this.press(Heavy | Special, 2, 10);
    }
    if (dist > 220 && me.aura < 300 && this.chance(this.level.nen * 0.2)) {
      for (let i = 0; i < 40; i++) this.queue.push(Special | Grab);
      return;
    }

    if (dist > 160) {
      if (projectile && this.chance(0.35)) return this.press(Special, 2, 14);
      if (this.chance(0.3)) {
        // Dash in: tap forward twice.
        this.queue.push(fwd, 0, fwd, fwd, fwd, fwd, fwd, fwd);
        return;
      }
      this.walk = fwd;
      return;
    }
    if (dist > 70) {
      if (!attack) {
        // Careful players back off (which also blocks); beginners mostly stand or walk in.
        this.walk = this.chance(this.level.block * 0.5) ? back : this.chance(0.5) ? fwd : 0;
        return;
      }
      const options: (() => void)[] = [
        () => this.press(fwd | Heavy, 2, 10),
        () => {
          for (let i = 0; i < 12; i++) this.queue.push(Up | fwd);
          for (let i = 0; i < 8; i++) this.queue.push(0);
          this.queue.push(Heavy, Heavy, 0, 0);
        },
        () => (has('specialF') ? this.press(fwd | Special, 2, 12) : this.press(fwd | Heavy, 2, 10)),
      ];
      if (projectile) options.push(() => this.press(Special, 2, 14));
      this.pick(options)();
      return;
    }
    // Close range.
    if (!attack) {
      const careful = this.chance(this.level.block * 0.8);
      this.walk = careful ? (this.chance(0.5) ? back : back | Down) : this.chance(0.3) ? fwd : 0;
      return;
    }
    const close: (() => void)[] = [
      () => this.combo(me, d, fwd),
      () => this.press(Grab, 2, 8),
      () => this.press(Down | Light, 2, 6),
      () => this.press(Down | Heavy, 2, 10),
      () => this.press(Heavy, 2, 10),
    ];
    if (opp.mode === 'crouch' || opp.crouching) close.push(() => this.press(Heavy, 2, 10));
    this.pick(close)();
  }

  /** A combo whose length depends on skill: lights into a heavy into a special or Hatsu. */
  private combo(me: FighterState, d: Fighter, fwd: number): void {
    const steps: number[] = [Light, Light];
    if (this.chance(this.level.combo)) steps.push(Light);
    if (this.chance(this.level.combo)) steps.push(d.moves.specialF ? fwd | Special : Heavy);
    for (const s of steps) this.press(s, 2, 5);
    const hatsu = d.moves.hatsu;
    if (me.aura >= 100 && hatsu && !hatsu.heal && this.chance(this.level.nen * 0.4))
      this.press(Hatsu, 2, 6);
  }

  /** Hold `mask` for `hold` ticks, then let go of the buttons (directions stay) for `gap` ticks. */
  private press(mask: number, hold: number, gap: number): void {
    for (let i = 0; i < hold; i++) this.queue.push(mask);
    for (let i = 0; i < gap; i++) this.queue.push(mask & DIRS & ~Up);
  }
}

/** Furthest a projectile gets from its thrower, in pixels (simulated with its speed and slowdown). */
function projectileRange(p: NonNullable<Move['projectile']>): number {
  let x = p.offset[0];
  let v = p.speed[0];
  let best = x;
  for (let t = 0; t < p.life; t++) {
    x += v;
    v += p.accel[0];
    best = Math.max(best, x);
  }
  return toPx(best + p.box[0] + p.box[2]);
}

/** How far a move's hitboxes reach in front of the body, in pixels. */
function reach(move: Move): number {
  let r = 0;
  for (const h of move.hits) r = Math.max(r, toPx(h.box[0] + h.box[2]));
  if (move.projectile) r = Math.max(r, 200);
  return r;
}
