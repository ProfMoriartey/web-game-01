import { px } from './math/fixed';

/** Default fighting width in pixels when a stage doesn't set one. */
export const DEFAULT_STAGE_WIDTH = 608;
/** Fighters start this far from the stage centre, each side. */
export const START_OFFSET = px(80);
/**
 * Fighters can't be further apart than this, so both always fit on the 640 px screen
 * with a margin for their bodies.
 */
export const MAX_SEPARATION = px(560);

export const JUMP_SQUAT_TICKS = 4;
export const LANDING_TICKS = 3;
export const MIN_DASH_TICKS = 8;
export const BACKDASH_INVULN_TICKS = 6;
export const KNOCKDOWN_TICKS = 40;
export const GETUP_TICKS = 18;
/** Ticks a pushback slide lasts. */
export const SLIDE_TICKS = 8;
/** Extra gravity per juggle hit, so juggles can't go on forever. */
export const JUGGLE_GRAVITY = px(0.03);
/** Launch used when an airborne fighter is hit by a move without its own launch. */
export const AIR_HIT_LAUNCH: [number, number] = [px(1.4), px(3.2)];
/** Each hit after the first does 12% less, down to 30%. */
export const SCALING_STEP = 12;
export const SCALING_FLOOR = 30;
/* Throws */
/** Press Grab within this many ticks of being grabbed to break the throw. */
export const TECH_TICKS = 7;
export const TECH_PUSH = px(28);
export const TECH_STUN = 16;
/** Recovery after a throw lands. */
export const THROW_RECOVERY = 12;

/* Guard gauge */
export const GUARD_MAX = 100;
/** Ticks without blocking before the gauge refills (then 1 point per tick). */
export const GUARD_REGEN_DELAY = 90;
export const DIZZY_TICKS = 90;

/* Rounds */
export const ROUND_SECONDS = 99;
export const INTRO_TICKS = 100;
/** From KO or time over until the next round starts. */
export const ROUND_END_TICKS = 200;
/** When the winner strikes their victory pose. */
export const WIN_POSE_TICKS = 80;

/* Nen */
export const AURA_STOCK = 100;
export const AURA_MAX = 300;
/** Aura gained per tick of Ren. */
export const REN_GAIN = 2;
/** Aura drained per tick of Ken. */
export const KEN_DRAIN = 1;
/** Zetsu after a Ko. */
export const ZETSU_TICKS = 120;
/** Extra damage taken in Zetsu, in percent. */
export const ZETSU_DAMAGE = 125;
/** A second button within this many ticks turns a single press into a chord (Ko, Ren, Ken). */
export const CHORD_TICKS = 3;
