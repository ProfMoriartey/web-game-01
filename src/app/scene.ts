import type { AudioEngine } from '../audio/audio';
import type { InputDevices } from '../input/devices';
import { MenuInput, type MenuFrame } from '../input/menuInput';
import type { SpriteBank } from '../render/sprites';
import type { GameSettings } from './settings';
import { SCREEN_HEIGHT, SCREEN_WIDTH } from './config';

/** One screen of the game: title, menus, the match... */
export interface Scene {
  /** Runs once per tick (60 times a second) with this tick's menu presses. */
  update(menu: MenuFrame): void;
  render(ctx: CanvasRenderingContext2D): void;
  /** Called when the scene becomes current. */
  enter?(): void;
  /** Called when another scene replaces this one. */
  exit?(): void;
}

/** What every scene can use. */
export interface Services {
  devices: InputDevices;
  audio: AudioEngine;
  sprites: SpriteBank;
  settings: GameSettings;
  /** Moves to another scene with a short fade. */
  go(next: Scene): void;
  debug: boolean;
}

const FADE_TICKS = 10;

/** Holds the current scene and fades between scenes. */
export class SceneManager {
  private current: Scene | null = null;
  private next: Scene | null = null;
  /** -1 fading in, 1 fading out, 0 none; `fade` is 0 (clear) to 1 (black). */
  private dir = 0;
  private fade = 0;
  private readonly menu = new MenuInput();

  constructor(private readonly devices: InputDevices) {}

  /** The scene on screen (for debugging and browser tests). */
  get scene(): Scene | null {
    return this.current;
  }

  go(scene: Scene): void {
    if (!this.current) {
      this.current = scene;
      scene.enter?.();
      return;
    }
    this.next = scene;
    this.dir = 1;
  }

  update(): void {
    if (this.dir === 1) {
      this.fade = Math.min(1, this.fade + 1 / FADE_TICKS);
      if (this.fade >= 1 && this.next) {
        this.current?.exit?.();
        this.current = this.next;
        this.next = null;
        this.dir = -1;
        this.current.enter?.();
      }
      return;
    }
    if (this.dir === -1) {
      this.fade = Math.max(0, this.fade - 1 / FADE_TICKS);
      if (this.fade <= 0) this.dir = 0;
    }
    // Devices are read exactly once per tick; scenes get both menu presses and raw buttons.
    const masks = this.devices.read();
    this.current?.update(this.menu.update(masks, this.devices.takeSystem()));
  }

  render(ctx: CanvasRenderingContext2D): void {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    this.current?.render(ctx);
    if (this.fade > 0) {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.fillStyle = `rgba(0, 0, 0, ${this.fade})`;
      ctx.fillRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);
    }
  }
}
