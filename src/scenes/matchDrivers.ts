import type { CpuPlayer } from '../cpu/player';
import { FIGHTERS } from '../data/fighters';
import { LoopbackLink } from '../net/loopback';
import type { NetLink } from '../net/link';
import { RollbackSession } from '../net/rollback';
import { step, type Roster } from '../sim/step';
import type { GameEvent, GameState } from '../sim/types';

/** What advances a match each tick: local play, online rollback, or the local netplay test. */
export interface MatchDriver {
  readonly state: GameState;
  tick(raw: readonly [number, number]): GameEvent[];
  /** Status line shown on screen (ping, rollbacks), or null. */
  status(): string | null;
  /** Problem that ends the match (disconnect, desync), or null. */
  problem(): string | null;
  readonly online: boolean;
  dispose(): void;
}

/** Both players on this machine; player 2 may be the computer. */
export class LocalDriver implements MatchDriver {
  readonly online = false;
  constructor(
    public state: GameState,
    private readonly cpu: CpuPlayer | null = null,
    private readonly roster: Roster = FIGHTERS,
  ) {}
  tick(raw: readonly [number, number]): GameEvent[] {
    const inputs: [number, number] = this.cpu
      ? [raw[0], this.cpu.think(this.state, this.roster)]
      : [raw[0], raw[1]];
    return step(this.state, inputs, this.roster);
  }
  status(): null {
    return null;
  }
  problem(): null {
    return null;
  }
  dispose(): void {}
}

/** Online: this machine controls one side with player 1's controls; rollback hides the lag. */
export class NetDriver implements MatchDriver {
  readonly online = true;
  private readonly session: RollbackSession;
  private readonly unlisten: () => void;
  private warned = false;

  constructor(
    initial: GameState,
    private readonly link: NetLink,
  ) {
    this.session = new RollbackSession(link.side, initial, FIGHTERS, (m, r) => link.send(m, r));
    this.unlisten = link.listen((m) => this.session.receive(m));
  }

  get state(): GameState {
    return this.session.state;
  }

  tick(raw: readonly [number, number]): GameEvent[] {
    this.link.tick(performance.now());
    const events = this.session.tick(raw[0]);
    if (this.session.desync && !this.warned) {
      this.warned = true;
      console.warn('Desync detected', this.session.desync);
    }
    return events;
  }

  status(): string {
    const s = this.session.stats;
    return `PING ${Math.round(this.link.ping)}MS   ROLLBACKS ${s.rollbacks}   DEEPEST ${s.deepestRollback}F`;
  }

  problem(): string | null {
    if (this.link.closed) return 'OPPONENT DISCONNECTED';
    if (this.session.desync) return `DESYNC AT FRAME ${this.session.desync.frame}`;
    return null;
  }

  dispose(): void {
    this.unlisten();
  }
}

/**
 * Developer test: two rollback sessions in one page over a fake laggy network. Player 1's keys
 * drive one side, player 2's the other; the screen shows side 1's view.
 */
export class NetTestDriver implements MatchDriver {
  readonly online = true;
  private readonly link = new LoopbackLink({ latency: 6, jitter: 3, loss: 0.05 });
  private readonly a: RollbackSession;
  private readonly b: RollbackSession;

  constructor(initial: GameState) {
    this.a = new RollbackSession(0, initial, FIGHTERS, (m, r) => this.link.ends[0].send(m, r));
    this.b = new RollbackSession(1, initial, FIGHTERS, (m, r) => this.link.ends[1].send(m, r));
    this.link.ends[0].onMessage((m) => this.a.receive(m));
    this.link.ends[1].onMessage((m) => this.b.receive(m));
  }

  get state(): GameState {
    return this.a.state;
  }

  tick(raw: readonly [number, number]): GameEvent[] {
    const events = this.a.tick(raw[0]);
    this.b.tick(raw[1]);
    this.link.tick();
    return events;
  }

  status(): string {
    const s = this.a.stats;
    return `TEST LINK 100MS +-50 5% LOSS   ROLLBACKS ${s.rollbacks}   DEEPEST ${s.deepestRollback}F   STALLS ${s.stalls}`;
  }

  problem(): string | null {
    const d = this.a.desync ?? this.b.desync;
    return d ? `DESYNC AT FRAME ${d.frame}` : null;
  }

  dispose(): void {}
}
