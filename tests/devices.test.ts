import { describe, expect, it } from 'vitest';
import { InputDevices } from '../src/input/devices';
import { Btn } from '../src/sim/input';

function key(type: 'keydown' | 'keyup', code: string): Event {
  return Object.assign(new Event(type), { code, repeat: false });
}

describe('InputDevices', () => {
  it('a tap shorter than one tick still registers once', () => {
    const target = new EventTarget();
    const devices = new InputDevices(target as unknown as Window);
    target.dispatchEvent(key('keydown', 'KeyC'));
    target.dispatchEvent(key('keyup', 'KeyC'));
    expect(devices.read()[0] & Btn.Light).toBe(Btn.Light);
    expect(devices.read()[0] & Btn.Light).toBe(0);
  });

  it('held keys stay down across reads, per player', () => {
    const target = new EventTarget();
    const devices = new InputDevices(target as unknown as Window);
    target.dispatchEvent(key('keydown', 'KeyD'));
    target.dispatchEvent(key('keydown', 'ArrowLeft'));
    devices.read();
    expect(devices.read()).toEqual([Btn.Right, Btn.Left]);
  });
});
