import { SCREEN_WIDTH } from '../app/config';
import type { Scene, Services } from '../app/scene';
import { FIGHTER_DEFS, ROSTER_ORDER, SHEETS } from '../data/fighters';
import { STAGE_ORDER, STAGES } from '../data/stages';
import type { MenuFrame } from '../input/menuInput';
import { CODE_ALPHABET, isLobbyCode, makeLobbyCode } from '../net/config';
import { NetLink } from '../net/link';
import { hostLobby, joinLobby, NetError, type Pending } from '../net/peer';
import { NET_VERSION, type NetMessage } from '../net/protocol';
import { drawText } from '../render/pixelFont';
import { COLORS, drawBackdrop, drawFighterAnim, drawHint, drawMenu, drawPanel } from '../render/ui';
import type { FighterDef } from '../sim/types';
import { MainMenuScene } from './mainMenu';
import { MatchScene } from './matchScene';
import { VersusScene } from './versus';

const JOIN_TIMEOUT_TICKS = 20 * 60;

/** Random 32-bit seed for a new online match (picked by the host, sent to the guest). */
function newSeed(): number {
  return Math.floor(Math.random() * 0xffffffff);
}

function randomStage(): string {
  return STAGE_ORDER[Math.floor(Math.random() * STAGE_ORDER.length)] ?? 'heavensArena';
}

/** Both players go to the versus screen, then the online match. */
function startMatch(
  s: Services,
  link: NetLink,
  p1: string,
  p2: string,
  seed: number,
  stage: string,
): void {
  s.go(
    new VersusScene(
      s,
      p1,
      p2,
      'ONLINE',
      () => new MatchScene(s, p1, p2, 'online', { link, seed, stage }),
      false,
    ),
  );
}

/* ---------------- Host or join ---------------- */

export class OnlineMenuScene implements Scene {
  private t = 0;
  private sel = 0;
  private readonly items = ['HOST A GAME', 'JOIN A GAME', 'BACK'];

  constructor(private readonly s: Services) {}

  update(m: MenuFrame): void {
    this.t++;
    if (m.any.up || m.any.down) {
      this.sel = (this.sel + (m.any.up ? this.items.length - 1 : 1)) % this.items.length;
      this.s.audio.play('menu_move');
    }
    if (m.any.back || (m.any.confirm && this.sel === 2)) {
      this.s.audio.play('menu_back');
      this.s.go(new MainMenuScene(this.s));
      return;
    }
    if (!m.any.confirm) return;
    this.s.audio.play('menu_select');
    this.s.go(
      this.sel === 0 ? new LobbyScene(this.s, 'host', makeLobbyCode()) : new CodeEntryScene(this.s),
    );
  }

  render(ctx: CanvasRenderingContext2D): void {
    drawBackdrop(ctx, this.t);
    drawText(ctx, 'ONLINE', SCREEN_WIDTH / 2, 50, COLORS.accent, {
      scale: 4,
      align: 'center',
      shadow: '#5a2a00',
    });
    drawPanel(ctx, SCREEN_WIDTH / 2 - 140, 110, 280, 96);
    drawMenu(ctx, this.items, this.sel, SCREEN_WIDTH / 2, 124, this.t, 26);
    drawHint(ctx, 'HOST GIVES YOU A 6-LETTER CODE. YOUR OPPONENT TYPES IT TO JOIN.');
  }
}

/* ---------------- Typing a lobby code ---------------- */

export class CodeEntryScene implements Scene {
  private t = 0;
  private code = '';
  private error = '';
  private readonly onKey = (e: KeyboardEvent): void => {
    if (e.key === 'Backspace') {
      this.code = this.code.slice(0, -1);
      this.error = '';
      e.preventDefault();
      return;
    }
    const c = e.key.toUpperCase();
    if (c.length === 1 && this.code.length < 6) {
      if (CODE_ALPHABET.includes(c)) {
        this.code += c;
        this.error = '';
        this.s.audio.play('menu_move');
      } else if (/[A-Z0-9]/.test(c)) this.error = `${c} IS NOT USED IN CODES`;
    }
  };
  private readonly onPaste = (e: ClipboardEvent): void => {
    const text = (e.clipboardData?.getData('text') ?? '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    this.code = [...text]
      .filter((c) => CODE_ALPHABET.includes(c))
      .join('')
      .slice(0, 6);
  };

  constructor(private readonly s: Services) {}

  enter(): void {
    window.addEventListener('keydown', this.onKey);
    window.addEventListener('paste', this.onPaste);
  }

  exit(): void {
    window.removeEventListener('keydown', this.onKey);
    window.removeEventListener('paste', this.onPaste);
  }

  // Letters also drive the fight controls, so only Enter and Escape count here.
  update(m: MenuFrame): void {
    this.t++;
    if (m.escape) {
      this.s.audio.play('menu_back');
      this.s.go(new OnlineMenuScene(this.s));
      return;
    }
    if (m.start) {
      if (isLobbyCode(this.code)) {
        this.s.audio.play('menu_select');
        this.s.go(new LobbyScene(this.s, 'join', this.code));
      } else this.error = 'CODES HAVE 6 CHARACTERS';
    }
  }

  render(ctx: CanvasRenderingContext2D): void {
    drawBackdrop(ctx, this.t);
    drawText(ctx, 'ENTER THE CODE', SCREEN_WIDTH / 2, 60, COLORS.accent, {
      scale: 3,
      align: 'center',
      shadow: '#5a2a00',
    });
    drawPanel(ctx, SCREEN_WIDTH / 2 - 150, 120, 300, 70);
    for (let i = 0; i < 6; i++) {
      const x = SCREEN_WIDTH / 2 - 125 + i * 44;
      const ch =
        this.code[i] ?? (i === this.code.length && Math.floor(this.t / 20) % 2 === 0 ? '_' : ' ');
      drawText(ctx, ch, x + 10, 134, COLORS.text, { scale: 5 });
      ctx.fillStyle = COLORS.line;
      ctx.fillRect(x, 176, 36, 2);
    }
    if (this.error)
      drawText(ctx, this.error, SCREEN_WIDTH / 2, 210, COLORS.p1, {
        align: 'center',
        shadow: '#000000',
      });
    drawHint(ctx, 'TYPE OR PASTE THE CODE, THEN PRESS ENTER.   ESC TO GO BACK');
  }
}

/* ---------------- Connecting ---------------- */

export class LobbyScene implements Scene {
  private t = 0;
  private pending: Pending | null = null;
  private link: NetLink | null = null;
  private status = '';
  private error = '';
  private unlisten: (() => void) | null = null;
  private done = false;

  constructor(
    private readonly s: Services,
    private readonly mode: 'host' | 'join',
    private code: string,
  ) {}

  enter(): void {
    this.s.audio.music('select');
    this.connect();
  }

  exit(): void {
    this.unlisten?.();
    if (!this.done) {
      this.pending?.cancel();
      this.link?.close();
    }
  }

  private connect(): void {
    this.status = this.mode === 'host' ? 'WAITING FOR YOUR OPPONENT...' : `JOINING ${this.code}...`;
    this.pending = this.mode === 'host' ? hostLobby(this.code) : joinLobby(this.code);
    this.pending.done.then(
      (transport) => {
        const link = new NetLink(transport, this.mode === 'host' ? 0 : 1);
        this.link = link;
        this.status = 'CONNECTED. SAYING HELLO...';
        this.unlisten = link.listen((msg) => this.onMessage(msg));
        link.send({ type: 'hello', version: NET_VERSION });
      },
      (e: unknown) => {
        if (e instanceof NetError && e.kind === 'cancelled') return;
        if (e instanceof NetError && e.kind === 'taken' && this.mode === 'host') {
          this.code = makeLobbyCode();
          this.connect();
          return;
        }
        this.error = e instanceof Error ? e.message.toUpperCase() : 'CONNECTION FAILED';
      },
    );
  }

  private onMessage(msg: NetMessage): void {
    if (msg.type !== 'hello' || !this.link) return;
    if (msg.version !== NET_VERSION) {
      this.error = 'YOU ARE ON DIFFERENT GAME VERSIONS. BOTH RELOAD THE PAGE.';
      this.link.close();
      return;
    }
    this.done = true;
    this.s.audio.play('menu_select');
    this.s.go(new OnlineSelectScene(this.s, this.link));
  }

  update(m: MenuFrame): void {
    this.t++;
    if (this.mode === 'join' && !this.link && !this.error && this.t > JOIN_TIMEOUT_TICKS) {
      this.pending?.cancel();
      this.error = 'NO ANSWER. CHECK THE CODE AND TRY AGAIN.';
    }
    if (m.escape || m.any.back || (this.error && m.any.confirm)) {
      this.s.audio.play('menu_back');
      this.s.go(new OnlineMenuScene(this.s));
    }
  }

  render(ctx: CanvasRenderingContext2D): void {
    drawBackdrop(ctx, this.t);
    const cx = SCREEN_WIDTH / 2;
    if (this.mode === 'host') {
      drawText(ctx, 'YOUR LOBBY CODE', cx, 60, COLORS.muted, {
        scale: 2,
        align: 'center',
        shadow: '#000000',
      });
      drawPanel(ctx, cx - 150, 90, 300, 70);
      drawText(ctx, this.code, cx, 105, COLORS.accent, {
        scale: 6,
        align: 'center',
        shadow: '#5a2a00',
      });
      drawText(ctx, 'SEND IT TO YOUR OPPONENT', cx, 172, COLORS.text, {
        align: 'center',
        shadow: '#000000',
      });
    }
    if (this.error) {
      drawText(ctx, this.error, cx, 220, COLORS.p1, { align: 'center', shadow: '#000000' });
      drawHint(ctx, 'PRESS ENTER OR ESC TO GO BACK');
      return;
    }
    const dots = '.'.repeat(1 + ((this.t >> 4) % 3));
    drawText(ctx, this.status.replace(/\.+$/, dots), cx, 220, COLORS.text, {
      scale: 2,
      align: 'center',
      shadow: '#000000',
    });
    drawHint(ctx, 'ESC TO CANCEL');
  }
}

/* ---------------- Picking fighters online ---------------- */

/**
 * Each player picks on their own machine with their own controls; the other player's cursor
 * mirrors their messages. The host (player 1) starts the match once both are ready.
 */
export class OnlineSelectScene implements Scene {
  private t = 0;
  private readonly roster: FighterDef[] = ROSTER_ORDER.map((id) => FIGHTER_DEFS[id] as FighterDef);
  private readonly cursor: [number, number];
  private readonly locked: [boolean, boolean] = [false, false];
  private unlisten: (() => void) | null = null;
  private started = false;

  constructor(
    private readonly s: Services,
    private readonly link: NetLink,
    start: [string, string] = ['gon', 'killua'],
  ) {
    const at = (id: string, fallback: number): number => {
      const index = this.roster.findIndex((f) => f.id === id);
      return index >= 0 ? index : fallback;
    };
    this.cursor = [at(start[0], 0), at(start[1], Math.min(1, this.roster.length - 1))];
  }

  private get me(): 0 | 1 {
    return this.link.side;
  }

  enter(): void {
    this.s.audio.music('select');
    this.unlisten = this.link.listen((msg) => {
      const them = (1 - this.me) as 0 | 1;
      if (msg.type === 'pick' && msg.index < this.roster.length) {
        if (msg.index !== this.cursor[them]) this.s.audio.play('menu_move');
        this.cursor[them] = msg.index;
        if (msg.locked && !this.locked[them]) this.s.audio.play('menu_select');
        this.locked[them] = msg.locked;
      }
      if (msg.type === 'start' && this.me === 1 && FIGHTER_DEFS[msg.p1] && FIGHTER_DEFS[msg.p2]) {
        this.started = true;
        startMatch(
          this.s,
          this.link,
          msg.p1,
          msg.p2,
          msg.seed,
          STAGES[msg.stage] ? msg.stage : 'heavensArena',
        );
      }
    });
    this.sendPick();
  }

  exit(): void {
    this.unlisten?.();
  }

  private sendPick(): void {
    this.link.send({ type: 'pick', index: this.cursor[this.me], locked: this.locked[this.me] });
  }

  update(m: MenuFrame): void {
    this.t++;
    if (this.started) return;
    if (this.link.closed) {
      if (m.any.confirm || m.any.back) this.s.go(new MainMenuScene(this.s));
      return;
    }
    const p = m.players[0];
    const me = this.me;
    if (p.back || m.escape) {
      if (this.locked[me]) {
        this.locked[me] = false;
        this.sendPick();
        this.s.audio.play('menu_back');
      } else {
        this.link.close();
        this.s.go(new MainMenuScene(this.s));
      }
      return;
    }
    if (!this.locked[me]) {
      const n = this.roster.length;
      const before = this.cursor[me];
      if (p.left) this.cursor[me] = (this.cursor[me] + n - 1) % n;
      if (p.right) this.cursor[me] = (this.cursor[me] + 1) % n;
      if (this.cursor[me] !== before) {
        this.s.audio.play('menu_move');
        this.sendPick();
      }
      if (p.confirm || m.start) {
        this.locked[me] = true;
        this.s.audio.play('menu_select');
        this.sendPick();
      }
    }
    if (me === 0 && this.locked[0] && this.locked[1]) {
      const [p1, p2] = this.cursor.map((i) => (this.roster[i] as FighterDef).id) as [
        string,
        string,
      ];
      const seed = newSeed();
      this.started = true;
      const stage = randomStage();
      this.link.send({ type: 'start', p1, p2, seed, stage });
      startMatch(this.s, this.link, p1, p2, seed, stage);
    }
  }

  render(ctx: CanvasRenderingContext2D): void {
    drawBackdrop(ctx, this.t, 0.65);
    drawText(ctx, 'ONLINE: CHOOSE YOUR HUNTER', SCREEN_WIDTH / 2, 20, COLORS.accent, {
      scale: 2,
      align: 'center',
      shadow: '#5a2a00',
    });
    for (const side of [0, 1] as const) {
      const f = this.roster[this.cursor[side]] as FighterDef;
      const x = side === 0 ? 120 : SCREEN_WIDTH - 120;
      const color = side === 0 ? COLORS.p1 : COLORS.p2;
      drawFighterAnim(
        ctx,
        this.s.sprites,
        SHEETS[f.id],
        this.locked[side] ? 'win' : 'idle',
        this.t,
        x,
        260,
        side === 0 ? 1 : -1,
        3,
      );
      drawText(ctx, f.name, x, 272, color, { scale: 3, align: 'center', shadow: '#000000' });
      const who = side === this.me ? 'YOU' : 'OPPONENT';
      drawText(ctx, this.locked[side] ? `${who}: READY` : who, x, 60, color, {
        align: 'center',
        shadow: '#000000',
      });
    }
    drawText(ctx, `PING ${Math.round(this.link.ping)}MS`, SCREEN_WIDTH / 2, 120, COLORS.muted, {
      align: 'center',
      shadow: '#000000',
    });
    if (this.link.closed) {
      drawText(ctx, 'OPPONENT LEFT', SCREEN_WIDTH / 2, 160, COLORS.p1, {
        scale: 2,
        align: 'center',
        shadow: '#000000',
      });
    }
    drawHint(ctx, 'USE PLAYER 1 CONTROLS: LEFT/RIGHT TO CHOOSE, LIGHT TO PICK, HEAVY TO CHANGE');
  }
}

/* ---------------- After an online match ---------------- */

export class OnlineResultsScene implements Scene {
  private t = 0;
  private sel = 0;
  private readonly items = ['REMATCH', 'LEAVE'];
  private want: [boolean, boolean] = [false, false];
  private unlisten: (() => void) | null = null;
  private started = false;

  constructor(
    private readonly s: Services,
    private readonly link: NetLink,
    private readonly p1: string,
    private readonly p2: string,
    private readonly winner: 0 | 1,
    private readonly wins: [number, number],
  ) {}

  enter(): void {
    this.s.audio.music('victory');
    this.unlisten = this.link.listen((msg) => {
      if (msg.type === 'rematch') this.want[1 - this.link.side] = msg.want;
      if (msg.type === 'start' && this.link.side === 1) {
        this.started = true;
        startMatch(
          this.s,
          this.link,
          msg.p1,
          msg.p2,
          msg.seed,
          STAGES[msg.stage] ? msg.stage : 'heavensArena',
        );
      }
    });
  }

  exit(): void {
    this.unlisten?.();
  }

  update(m: MenuFrame): void {
    this.t++;
    if (this.started) return;
    if (this.link.closed) {
      if (m.any.confirm || m.any.back) this.s.go(new MainMenuScene(this.s));
      return;
    }
    if (m.any.up || m.any.down) {
      this.sel = 1 - this.sel;
      this.s.audio.play('menu_move');
    }
    if (m.any.confirm && this.t > 30) {
      this.s.audio.play('menu_select');
      if (this.sel === 1) {
        this.link.close();
        this.s.go(new MainMenuScene(this.s));
        return;
      }
      this.want[this.link.side] = true;
      this.link.send({ type: 'rematch', want: true });
    }
    if (this.link.side === 0 && this.want[0] && this.want[1]) {
      const seed = newSeed();
      this.started = true;
      const stage = randomStage();
      this.link.send({ type: 'start', p1: this.p1, p2: this.p2, seed, stage });
      startMatch(this.s, this.link, this.p1, this.p2, seed, stage);
    }
  }

  render(ctx: CanvasRenderingContext2D): void {
    drawBackdrop(ctx, this.t, 0.6);
    const id = this.winner === 0 ? this.p1 : this.p2;
    const name = FIGHTER_DEFS[id]?.name ?? id;
    const you = this.winner === this.link.side;
    drawFighterAnim(ctx, this.s.sprites, SHEETS[id], 'win', this.t, 170, 300, 1, 4);
    drawText(ctx, you ? 'YOU WIN!' : 'YOU LOSE', 420, 50, you ? COLORS.accent : COLORS.p1, {
      scale: 4,
      align: 'center',
      shadow: '#000000',
    });
    drawText(ctx, `${name} WINS  ${this.wins[0]} - ${this.wins[1]}`, 420, 96, COLORS.text, {
      scale: 2,
      align: 'center',
      shadow: '#000000',
    });
    drawPanel(ctx, 320, 150, 200, 70);
    drawMenu(ctx, this.items, this.sel, 420, 164, this.t, 26);
    const status = this.link.closed
      ? 'OPPONENT LEFT. PRESS ENTER.'
      : this.want[this.link.side]
        ? this.want[1 - this.link.side]
          ? 'STARTING...'
          : 'WAITING FOR YOUR OPPONENT...'
        : this.want[1 - this.link.side]
          ? 'YOUR OPPONENT WANTS A REMATCH!'
          : '';
    if (status)
      drawText(ctx, status, 420, 240, COLORS.muted, { align: 'center', shadow: '#000000' });
  }
}
