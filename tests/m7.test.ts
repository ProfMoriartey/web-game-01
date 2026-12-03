import { describe, expect, it } from 'vitest';
import { loadSettings } from '../src/app/settings';
import { DEFAULT_KEYS } from '../src/input/bindings';
import { InputDevices } from '../src/input/devices';
import { keyName } from '../src/scenes/controls';
import { Btn } from '../src/sim/input';

describe('options', () => {
  it('fall back to defaults when nothing is saved', () => {
    expect(loadSettings()).toEqual({ shake: true, roundsToWin: 2 });
  });

  it('show key names readably', () => {
    expect(keyName('KeyW')).toBe('W');
    expect(keyName('ArrowLeft')).toBe('←');
    expect(keyName('Digit7')).toBe('7');
    expect(keyName('ShiftLeft')).toBe('SHIFT LEFT');
  });
});

describe('rebinding keys', () => {
  function key(type: 'keydown' | 'keyup', code: string): Event {
    return Object.assign(new Event(type), { code, repeat: false, preventDefault: () => undefined });
  }

  it('a new key takes over the action at once', () => {
    const target = new EventTarget();
    const devices = new InputDevices(target as unknown as Window);
    expect(devices.bind(0, 'Light', 'KeyN')).toBe(true);
    target.dispatchEvent(key('keydown', 'KeyN'));
    expect(devices.read()[0] & Btn.Light).toBe(Btn.Light);
    target.dispatchEvent(key('keyup', 'KeyN'));
    target.dispatchEvent(key('keydown', 'KeyC'));
    expect(devices.read()[0] & Btn.Light).toBe(0);
  });

  it('Enter and Escape stay reserved for menus', () => {
    const devices = new InputDevices(new EventTarget() as unknown as Window);
    expect(devices.bind(0, 'Light', 'Enter')).toBe(false);
    expect(devices.keys[0].Light).toEqual(DEFAULT_KEYS[0].Light);
  });

  it('reset brings the defaults back', () => {
    const devices = new InputDevices(new EventTarget() as unknown as Window);
    devices.bind(1, 'Heavy', 'KeyZ');
    devices.resetBindings();
    expect(devices.keys).toEqual(DEFAULT_KEYS);
  });
});
