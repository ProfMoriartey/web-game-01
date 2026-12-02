import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../app/config';

export interface ScreenFit {
  scale: number;
  cssWidth: number;
  cssHeight: number;
}

/**
 * How big to show the 640x360 canvas in a window. Uses whole-number scaling when the window
 * is at least 640x360, so every game pixel is the same size on screen. Smaller windows get a
 * fractional fit so the game is never cropped.
 */
export function fitScreen(windowWidth: number, windowHeight: number): ScreenFit {
  const ratio = Math.min(windowWidth / SCREEN_WIDTH, windowHeight / SCREEN_HEIGHT);
  const scale = ratio >= 1 ? Math.floor(ratio) : Math.max(ratio, 0.1);
  return {
    scale,
    cssWidth: Math.round(SCREEN_WIDTH * scale),
    cssHeight: Math.round(SCREEN_HEIGHT * scale),
  };
}

/** Prepares the canvas for pixel art and keeps it fitted to the window. */
export function setupScreen(canvas: HTMLCanvasElement): CanvasRenderingContext2D {
  canvas.width = SCREEN_WIDTH;
  canvas.height = SCREEN_HEIGHT;
  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) throw new Error('Canvas 2D is not supported in this browser.');
  ctx.imageSmoothingEnabled = false;

  const resize = (): void => {
    const fit = fitScreen(window.innerWidth, window.innerHeight);
    canvas.style.width = `${fit.cssWidth}px`;
    canvas.style.height = `${fit.cssHeight}px`;
  };
  window.addEventListener('resize', resize);
  resize();
  return ctx;
}
