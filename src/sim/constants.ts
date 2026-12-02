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
/** Ticks after a KO before the M1 test match resets. */
export const KO_RESET_TICKS = 120;
