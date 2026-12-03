import { GameLoop } from './app/loop';
import { SceneManager, type Services } from './app/scene';
import { AudioEngine } from './audio/audio';
import { loadSettings } from './app/settings';
import { SHEETS } from './data/fighters';
import { InputDevices } from './input/devices';
import { drawDebugOverlay } from './render/debugOverlay';
import { setupScreen } from './render/screen';
import { SpriteBank } from './render/sprites';
import { TitleScene } from './scenes/title';

const canvas = document.querySelector<HTMLCanvasElement>('#screen');
if (!canvas) throw new Error('Missing #screen canvas.');

const ctx = setupScreen(canvas);
const devices = new InputDevices();
const scenes = new SceneManager(devices);
const sprites = new SpriteBank();
void sprites.load(Object.values(SHEETS));

const services: Services = {
  devices,
  audio: new AudioEngine(),
  sprites,
  settings: loadSettings(),
  go: (next) => scenes.go(next),
  debug: false,
};

window.addEventListener('keydown', (event) => {
  // Backquote: hitboxes, states and frame data (dev builds only). M: mute.
  if (event.code === 'Backquote' && import.meta.env.DEV) services.debug = !services.debug;
  if (event.code === 'KeyM') services.audio.toggleMute();
});

scenes.go(new TitleScene(services));

const loop = new GameLoop({
  update: () => scenes.update(),
  render: () => {
    scenes.render(ctx);
    if (services.debug) drawDebugOverlay(ctx, loop);
  },
});
loop.start();

if (import.meta.env.DEV) {
  // Handle for browser test scripts and console debugging; not present in production builds.
  Object.assign(window, { __game: { scenes, services, loop } });
}
