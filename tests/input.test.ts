import { describe, expect, it } from 'vitest';
import { keysToMask, DEFAULT_KEYS, rebind } from '../src/input/bindings';
import { padToMask } from '../src/input/devices';
import {
  Btn,
  BtnIndex,
  buffered,
  consume,
  createInputState,
  doubleTapped,
  numpad,
  quarterCircleBack,
  quarterCircleForward,
  recordInput,
} from '../src/sim/input';

describe('numpad directions', () => {
  it('is relative to facing', () => {
    expect(numpad(Btn.Right, 1)).toBe(6);
    expect(numpad(Btn.Right, -1)).toBe(4);
    expect(numpad(Btn.Down | Btn.Left, 1)).toBe(1);
    expect(numpad(Btn.Up | Btn.Left, -1)).toBe(9);
    expect(numpad(0, 1)).toBe(5);
  });
  it('treats left and right together as neutral', () => {
    expect(numpad(Btn.Left | Btn.Right, 1)).toBe(5);
    expect(numpad(Btn.Up | Btn.Down, 1)).toBe(5);
  });
});

describe('input buffer', () => {
  it('keeps a press usable for 6 ticks, once', () => {
    const input = createInputState();
    recordInput(input, Btn.Light, 10, 1);
    recordInput(input, Btn.Light, 11, 1);
    expect(buffered(input, BtnIndex.Light, 15)).toBe(true);
    expect(buffered(input, BtnIndex.Light, 16)).toBe(false);
    consume(input, BtnIndex.Light);
    expect(buffered(input, BtnIndex.Light, 12)).toBe(false);
  });
  it('holding a button is one press, not many', () => {
    const input = createInputState();
    for (let t = 1; t <= 20; t++) recordInput(input, Btn.Light, t, 1);
    expect(buffered(input, BtnIndex.Light, 20)).toBe(false);
  });
});

describe('double tap', () => {
  it('detects two taps within 12 ticks', () => {
    const input = createInputState();
    recordInput(input, Btn.Right, 1, 1);
    recordInput(input, 0, 2, 1);
    recordInput(input, Btn.Right, 5, 1);
    expect(doubleTapped(input, BtnIndex.Right, 5)).toBe(true);
  });
  it('ignores slow taps', () => {
    const input = createInputState();
    recordInput(input, Btn.Right, 1, 1);
    recordInput(input, 0, 2, 1);
    recordInput(input, Btn.Right, 20, 1);
    expect(doubleTapped(input, BtnIndex.Right, 20)).toBe(false);
  });
});

describe('motions', () => {
  it('finds a quarter circle forward', () => {
    expect(quarterCircleForward([5, 2, 2, 3, 6])).toBe(true);
    expect(quarterCircleForward([5, 2, 6])).toBe(false);
    expect(quarterCircleBack([2, 1, 4, 5])).toBe(true);
  });
  it('must be recent', () => {
    expect(quarterCircleForward([2, 3, 6, ...new Array<number>(15).fill(5)])).toBe(false);
  });
});

describe('bindings', () => {
  it('maps default keys to buttons', () => {
    const held = new Set(['KeyD', 'KeyC']);
    expect(keysToMask(held, DEFAULT_KEYS[0])).toBe(Btn.Right | Btn.Light);
    expect(keysToMask(held, DEFAULT_KEYS[1])).toBe(0);
  });
  it('rebinds a key and frees it elsewhere', () => {
    const keys = structuredClone(DEFAULT_KEYS);
    rebind(keys, 0, 'Light', 'KeyJ');
    expect(keys[0].Light).toEqual(['KeyJ']);
    expect(keys[1].Light).toEqual([]);
  });
  it('reads gamepad buttons and stick', () => {
    const pressed = (i: number) => ({ pressed: i === 2, touched: false, value: 0 });
    const pad = { buttons: Array.from({ length: 16 }, (_, i) => pressed(i)), axes: [0.9, -0.9] };
    expect(padToMask(pad)).toBe(Btn.Light | Btn.Right | Btn.Up);
  });
});
