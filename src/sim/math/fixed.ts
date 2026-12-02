/**
 * Fixed-point numbers for the simulation.
 *
 * Every position, speed and size inside the simulation is an integer count of 1/256 pixel.
 * Integers add and compare identically on every machine, which rollback netcode depends on.
 */
export const FP = 256;

/** Converts a pixel value from data files to fixed-point. Rounded once, at load time. */
export function px(value: number): number {
  return Math.round(value * FP);
}

/** Converts fixed-point back to pixels, for drawing only. */
export function toPx(value: number): number {
  return value / FP;
}

/** Integer percentage of a value, rounded down. */
export function percent(value: number, pct: number): number {
  return Math.floor((value * pct) / 100);
}

export function clamp(value: number, min: number, max: number): number {
  return value < min ? min : value > max ? max : value;
}

/** Moves a value toward 0 by `step`, never past it. */
export function towardZero(value: number, step: number): number {
  if (value > 0) return Math.max(0, value - step);
  if (value < 0) return Math.min(0, value + step);
  return 0;
}
