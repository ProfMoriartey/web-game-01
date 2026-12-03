import { describe, expect, it } from 'vitest';
import { MenuInput } from '../src/input/menuInput';
import { Btn } from '../src/sim/input';

const none = new Set<string>();

describe('menu input', () => {
  it('a press counts once, not every tick it is held', () => {
    const m = new MenuInput();
    expect(m.update([Btn.Light, 0], none).players[0].confirm).toBe(true);
    expect(m.update([Btn.Light, 0], none).players[0].confirm).toBe(false);
  });

  it('holding a direction repeats after a short delay', () => {
    const m = new MenuInput();
    let moves = 0;
    for (let i = 0; i < 40; i++) if (m.update([Btn.Down, 0], none).players[0].down) moves++;
    expect(moves).toBeGreaterThan(2);
    expect(moves).toBeLessThan(8);
  });

  it('Enter confirms and Escape goes back for any menu', () => {
    const m = new MenuInput();
    const f = m.update([0, 0], new Set(['Enter']));
    expect(f.start).toBe(true);
    expect(f.any.confirm).toBe(true);
    expect(m.update([0, 0], new Set(['Escape'])).any.back).toBe(true);
  });

  it('each player has their own presses, and raw buttons pass through', () => {
    const m = new MenuInput();
    const f = m.update([0, Btn.Right | Btn.Heavy], none);
    expect(f.players[0].right).toBe(false);
    expect(f.players[1].right).toBe(true);
    expect(f.players[1].back).toBe(true);
    expect(f.raw).toEqual([0, Btn.Right | Btn.Heavy]);
  });
});
