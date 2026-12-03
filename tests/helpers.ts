import { FIGHTERS } from '../src/data/fighters';
import { px } from '../src/sim/math/fixed';
import { createMatch } from '../src/sim/state';
import { step } from '../src/sim/step';
import type { GameEvent, GameState } from '../src/sim/types';

export const roster = FIGHTERS;
/** Killua's health (tests use Killua as the usual opponent). */
export const KH = FIGHTERS.killua!.health;

/** Gon (P1, left) vs Killua (P2, right), optionally a set distance apart in pixels. */
export function match(distance?: number): GameState {
  const s = createMatch(FIGHTERS.gon!, FIGHTERS.killua!, { skipIntro: true });
  if (distance !== undefined) {
    s.fighters[0].x = px(320 - distance / 2);
    s.fighters[1].x = px(320 + distance / 2);
  }
  return s;
}

/** Runs ticks with fixed inputs and returns every event. */
export function run(state: GameState, ticks: number, p1 = 0, p2 = 0): GameEvent[] {
  const events: GameEvent[] = [];
  for (let i = 0; i < ticks; i++) events.push(...step(state, [p1, p2], roster));
  return events;
}

/** Runs a list of per-tick inputs. */
export function play(state: GameState, inputs: [number, number][]): GameEvent[] {
  const events: GameEvent[] = [];
  for (const i of inputs) events.push(...step(state, i, roster));
  return events;
}

/** Presses a button for one tick, then releases. */
export function tap(state: GameState, p1: number, p2 = 0, hold1 = 0, hold2 = 0): GameEvent[] {
  return [...run(state, 1, p1 | hold1, p2 | hold2), ...run(state, 1, hold1, hold2)];
}
