import { GameLoop } from './app/loop';
import { TestScene } from './app/testScene';
import { drawDebugOverlay } from './render/debugOverlay';
import { setupScreen } from './render/screen';

const canvas = document.querySelector<HTMLCanvasElement>('#screen');
if (!canvas) throw new Error('Missing #screen canvas.');

const ctx = setupScreen(canvas);
const scene = new TestScene();
let showDebug = import.meta.env.DEV;

window.addEventListener('keydown', (event) => {
  if (event.code === 'Backquote') showDebug = !showDebug;
});

const loop = new GameLoop({
  update: () => scene.update(),
  render: () => {
    scene.render(ctx);
    if (showDebug) drawDebugOverlay(ctx, loop);
  },
});
loop.start();
