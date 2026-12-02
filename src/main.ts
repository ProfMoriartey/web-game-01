import { GameLoop } from './app/loop';
import { InputDevices } from './input/devices';
import { drawDebugOverlay } from './render/debugOverlay';
import { setupScreen } from './render/screen';
import { MatchScene } from './scenes/matchScene';

const canvas = document.querySelector<HTMLCanvasElement>('#screen');
if (!canvas) throw new Error('Missing #screen canvas.');

const ctx = setupScreen(canvas);
const devices = new InputDevices();
const scene = new MatchScene(devices);
let showDebug = import.meta.env.DEV;

window.addEventListener('keydown', (event) => {
  if (event.code === 'Backquote') showDebug = !showDebug;
  if (event.code === 'Digit0') scene.reset();
  if (event.code === 'Digit9') scene.toggleTraining();
});

const loop = new GameLoop({
  update: () => scene.update(),
  render: () => {
    scene.render(ctx, showDebug);
    if (showDebug) drawDebugOverlay(ctx, loop);
  },
});
loop.start();

if (import.meta.env.DEV) {
  // Handle for browser test scripts and console debugging; not present in production builds.
  Object.assign(window, { __game: { scene, loop } });
}
