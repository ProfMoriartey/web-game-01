import { describe, expect, it } from 'vitest';
import { fitScreen } from '../src/render/screen';

describe('fitScreen', () => {
  it('uses whole-number scaling on large windows', () => {
    expect(fitScreen(1920, 1080)).toEqual({ scale: 3, cssWidth: 1920, cssHeight: 1080 });
    expect(fitScreen(1366, 768)).toEqual({ scale: 2, cssWidth: 1280, cssHeight: 720 });
  });

  it('fits by the tighter side', () => {
    expect(fitScreen(2560, 800).scale).toBe(2);
  });

  it('shrinks to fit windows smaller than 640x360', () => {
    const fit = fitScreen(320, 400);
    expect(fit.scale).toBe(0.5);
    expect(fit.cssWidth).toBe(320);
    expect(fit.cssHeight).toBe(180);
  });
});
