import { SCREEN_HEIGHT, SCREEN_WIDTH } from './config';

const GROUND_Y = 300;
const BOX_SIZE = 32;
const SPEED = 3; // pixels per tick

/**
 * Milestone M0 placeholder: a box that moves a fixed number of pixels per tick.
 * If the loop is right, it crosses the screen at the same speed on any display.
 */
export class TestScene {
  private x = 40;
  private dir = 1;

  update(): void {
    this.x += SPEED * this.dir;
    if (this.x <= 40 || this.x >= SCREEN_WIDTH - 40 - BOX_SIZE) this.dir = -this.dir;
  }

  render(ctx: CanvasRenderingContext2D): void {
    ctx.fillStyle = '#1b1530';
    ctx.fillRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);

    ctx.fillStyle = '#3a2f5c';
    ctx.fillRect(0, GROUND_Y, SCREEN_WIDTH, SCREEN_HEIGHT - GROUND_Y);

    ctx.fillStyle = '#f2c14e';
    ctx.fillRect(this.x, GROUND_Y - BOX_SIZE, BOX_SIZE, BOX_SIZE);

    ctx.fillStyle = '#ffffff';
    ctx.font = '16px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('hunter-px-hunter', SCREEN_WIDTH / 2, 120);
    ctx.fillStyle = '#a99fd0';
    ctx.font = '8px monospace';
    ctx.fillText('M0: fixed 60 Hz loop  -  press ` to toggle debug', SCREEN_WIDTH / 2, 144);
    ctx.textAlign = 'start';
  }
}
