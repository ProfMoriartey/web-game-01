/** Internal resolution. Everything is drawn at this size, then scaled to the window. */
export const SCREEN_WIDTH = 640;
export const SCREEN_HEIGHT = 360;

/** The simulation advances exactly this many times per second, on every display. */
export const TICK_RATE = 60;
export const TICK_MS = 1000 / TICK_RATE;

/**
 * Most ticks to run for one displayed frame. If the browser stalls for longer than this,
 * the extra time is dropped instead of fast-forwarding the game.
 */
export const MAX_TICKS_PER_FRAME = 5;
