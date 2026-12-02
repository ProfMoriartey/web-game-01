import { px } from './math/fixed';

/** Stage edges in fixed-point (the 640 px screen with a 16 px margin). Scrolling stages come later. */
export const STAGE_LEFT = px(16);
export const STAGE_RIGHT = px(624);
export const START_X: [number, number] = [px(240), px(400)];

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
