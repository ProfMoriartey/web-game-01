import { SCREEN_WIDTH } from '../app/config';
import type { Scene, Services } from '../app/scene';
import { saveSettings } from '../app/settings';
import type { MenuFrame } from '../input/menuInput';
import { drawText } from '../render/pixelFont';
import { COLORS, drawBackdrop, drawHint, drawPanel } from '../render/ui';
import { ControlsScene } from './controls';
import { MainMenuScene } from './mainMenu';

type Row = {
  label: string;
  value: () => string;
  change?: (step: number) => void;
  open?: () => void;
};

const pct = (v: number): string => `${Math.round(v * 100)}%`;

/** Sound, screen shake, match length and controls. */
export class OptionsScene implements Scene {
  private t = 0;
  private row = 0;
  private readonly rows: Row[];

  constructor(private readonly s: Services) {
    const a = s.audio;
    const g = s.settings;
    const volume = (kind: 'music' | 'sfx') => (step: number) =>
      a.setVolume(kind, Math.round((a.settings[kind] + step * 0.1) * 10) / 10);
    this.rows = [
      { label: 'MUSIC VOLUME', value: () => pct(a.settings.music), change: volume('music') },
      {
        label: 'EFFECTS VOLUME',
        value: () => pct(a.settings.sfx),
        change: (step) => {
          volume('sfx')(step);
          a.play('hit_light');
        },
      },
      {
        label: 'SOUND',
        value: () => (a.settings.muted ? 'OFF' : 'ON'),
        change: () => a.toggleMute(),
      },
      {
        label: 'SCREEN SHAKE',
        value: () => (g.shake ? 'ON' : 'OFF'),
        change: () => {
          g.shake = !g.shake;
          saveSettings(g);
        },
      },
      {
        label: 'MATCH LENGTH',
        value: () => `BEST OF ${g.roundsToWin * 2 - 1}`,
        change: (step) => {
          g.roundsToWin = Math.max(1, Math.min(3, g.roundsToWin + step));
          saveSettings(g);
        },
      },
      {
        label: 'CONTROLS',
        value: () => '',
        open: () => this.s.go(new ControlsScene(this.s, () => new OptionsScene(this.s))),
      },
      { label: 'BACK', value: () => '', open: () => this.s.go(new MainMenuScene(this.s)) },
    ];
  }

  update(m: MenuFrame): void {
    this.t++;
    const p = m.any;
    const row = this.rows[this.row] as Row;
    if (p.up || p.down) {
      this.row = (this.row + (p.up ? this.rows.length - 1 : 1)) % this.rows.length;
      this.s.audio.play('menu_move');
    }
    if ((p.left || p.right) && row.change) {
      row.change(p.left ? -1 : 1);
      this.s.audio.play('menu_move');
    }
    if (p.back) {
      this.s.audio.play('menu_back');
      this.s.go(new MainMenuScene(this.s));
      return;
    }
    if (p.confirm) {
      this.s.audio.play('menu_select');
      if (row.open) row.open();
      else row.change?.(1);
    }
  }

  render(ctx: CanvasRenderingContext2D): void {
    drawBackdrop(ctx, this.t);
    drawText(ctx, 'OPTIONS', SCREEN_WIDTH / 2, 36, COLORS.accent, {
      scale: 4,
      align: 'center',
      shadow: '#5a2a00',
    });
    drawPanel(ctx, SCREEN_WIDTH / 2 - 200, 90, 400, 30 + this.rows.length * 26);
    this.rows.forEach((r, i) => {
      const y = 104 + i * 26;
      const on = i === this.row;
      drawText(ctx, r.label, SCREEN_WIDTH / 2 - 180, y + 2, on ? COLORS.accent : COLORS.text, {
        shadow: '#000000',
      });
      const v = r.value();
      if (v)
        drawText(
          ctx,
          r.change ? `< ${v} >` : v,
          SCREEN_WIDTH / 2 + 110,
          y,
          on ? COLORS.accent : COLORS.text,
          { scale: 2, align: 'center', shadow: '#000000' },
        );
    });
    drawHint(
      ctx,
      'UP/DOWN TO CHOOSE   LEFT/RIGHT TO CHANGE   LIGHT OR ENTER TO OPEN   HEAVY OR ESC TO GO BACK',
    );
  }
}
