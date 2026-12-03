import { hashState } from '../sim/math/hash';
import { cloneState } from '../sim/state';
import { step, type Roster } from '../sim/step';
import type { GameEvent, GameState } from '../sim/types';
import type { NetMessage } from './protocol';

export interface RollbackOptions {
  /** Ticks between pressing a button and it taking effect (hides most lag). */
  delay?: number;
  /** Most frames we run ahead on guessed inputs before waiting for the other player. */
  maxRollback?: number;
  /** Compare game-state hashes every this many frames to catch desyncs. */
  checksumEvery?: number;
}

export interface NetStats {
  rollbacks: number;
  framesResimulated: number;
  deepestRollback: number;
  /** Ticks we waited because the other player fell too far behind. */
  stalls: number;
  /** Ticks we paused to let a slower clock catch up. */
  waits: number;
}

export interface Desync {
  frame: number;
  local: number;
  remote: number;
}

const MAX_INPUTS_PER_MESSAGE = 64;

/**
 * Rollback netcode for two players.
 *
 * Each tick we simulate the next frame right away, guessing the other player's input (they keep
 * doing what they last did). When their real input arrives and differs from the guess, we load
 * the saved state from that frame and re-simulate up to now, so the game stays responsive and
 * both machines end up with exactly the same state.
 */
export class RollbackSession {
  state: GameState;
  /** Next frame to simulate (frames simulated so far). */
  frame = 0;
  readonly stats: NetStats = {
    rollbacks: 0,
    framesResimulated: 0,
    deepestRollback: 0,
    stalls: 0,
    waits: 0,
  };
  desync: Desync | null = null;

  private readonly delay: number;
  private readonly maxRollback: number;
  private readonly checksumEvery: number;
  private readonly remote: 0 | 1;
  /** Inputs by frame for each side; undefined = not known yet. */
  private readonly inputs: [number[], number[]] = [[], []];
  /** Highest frame up to which every remote input is known. */
  private remoteConfirmed: number;
  /** The remote input each frame was simulated with (to spot wrong guesses). */
  private readonly used = new Map<number, number>();
  /** State before each recent frame, for rolling back. */
  private readonly snapshots = new Map<number, GameState>();
  private rollbackFrom = Infinity;
  /** Highest local frame the other player has confirmed receiving. */
  private localAcked = -1;
  private remoteFrame = 0;
  private remoteAdvantage = 0;
  private lastWait = -100;
  private ticks = 0;
  private checkedUpTo = 0;
  private readonly localHashes = new Map<number, number>();
  private readonly remoteHashes = new Map<number, number>();

  constructor(
    readonly local: 0 | 1,
    initial: GameState,
    private readonly roster: Roster,
    private readonly send: (msg: NetMessage, reliable: boolean) => void,
    options: RollbackOptions = {},
  ) {
    this.state = cloneState(initial);
    this.delay = options.delay ?? 2;
    this.maxRollback = options.maxRollback ?? 8;
    this.checksumEvery = options.checksumEvery ?? 30;
    this.remote = (1 - local) as 0 | 1;
    // Nobody can press anything before the input delay has passed.
    for (let f = 0; f < this.delay; f++) {
      this.inputs[0][f] = 0;
      this.inputs[1][f] = 0;
    }
    this.remoteConfirmed = this.delay - 1;
  }

  /**
   * One game tick: record the local buttons, fix any wrong guesses, then simulate a frame unless
   * we must wait. Returns the events of the newly simulated frame (for sound and effects).
   */
  tick(localMask: number): GameEvent[] {
    this.ticks++;
    const target = this.frame + this.delay;
    if (this.inputs[this.local][target] === undefined) this.inputs[this.local][target] = localMask;

    this.rollback();
    this.checksums();

    let events: GameEvent[] = [];
    if (this.frame - (this.remoteConfirmed + 1) >= this.maxRollback) {
      this.stats.stalls++;
    } else if (this.shouldWait()) {
      this.stats.waits++;
      this.lastWait = this.ticks;
    } else {
      events = this.simulate();
    }
    this.sendInputs();
    this.prune();
    return events;
  }

  receive(msg: NetMessage): void {
    if (msg.type === 'input') {
      const mine = this.inputs[this.remote];
      msg.masks.forEach((mask, i) => {
        const f = msg.start + i;
        if (mine[f] !== undefined) return;
        mine[f] = mask;
        if (f < this.frame && this.used.get(f) !== mask)
          this.rollbackFrom = Math.min(this.rollbackFrom, f);
      });
      while (mine[this.remoteConfirmed + 1] !== undefined) this.remoteConfirmed++;
      this.localAcked = Math.max(this.localAcked, msg.ack);
      this.remoteFrame = Math.max(this.remoteFrame, msg.frame);
      this.remoteAdvantage = msg.adv;
    } else if (msg.type === 'checksum') {
      this.remoteHashes.set(msg.frame, msg.hash);
      this.compare(msg.frame);
    }
  }

  /** How many frames our simulation is ahead of the last frame the other player reported. */
  get advantage(): number {
    return this.frame - this.remoteFrame;
  }

  /** Inputs both players have confirmed, for replays and tests. */
  confirmedInputs(): [number, number][] {
    const out: [number, number][] = [];
    for (let f = 0; f <= this.remoteConfirmed && f < this.frame; f++) {
      out.push([this.inputs[0][f] ?? 0, this.inputs[1][f] ?? 0]);
    }
    return out;
  }

  /** Our checksum for a frame, if we made one. */
  checksumAt(frame: number): number | undefined {
    return this.localHashes.get(frame);
  }

  private guess(): number {
    return this.inputs[this.remote][this.remoteConfirmed] ?? 0;
  }

  private simulate(): GameEvent[] {
    const f = this.frame;
    this.snapshots.set(f, cloneState(this.state));
    const remote = this.inputs[this.remote][f] ?? this.guess();
    this.used.set(f, remote);
    const local = this.inputs[this.local][f] ?? 0;
    const events = step(
      this.state,
      this.local === 0 ? [local, remote] : [remote, local],
      this.roster,
    );
    this.frame++;
    return events;
  }

  /** Re-simulates from the first wrong guess with the real inputs. */
  private rollback(): void {
    const from = this.rollbackFrom;
    this.rollbackFrom = Infinity;
    if (from >= this.frame) return;
    const snap = this.snapshots.get(from);
    if (!snap) {
      // Too old to repair: report it rather than carry on silently out of step.
      this.desync ??= { frame: from, local: 0, remote: 0 };
      return;
    }
    const end = this.frame;
    this.state = cloneState(snap);
    this.frame = from;
    while (this.frame < end) this.simulate();
    const depth = end - from;
    this.stats.rollbacks++;
    this.stats.framesResimulated += depth;
    this.stats.deepestRollback = Math.max(this.stats.deepestRollback, depth);
  }

  /**
   * Clocks drift: if we keep running further ahead of the other player than they are of us,
   * skip a tick now and then so neither side has to roll back much more than the other.
   */
  private shouldWait(): boolean {
    const gap = (this.advantage - this.remoteAdvantage) / 2;
    return gap >= 1 && this.ticks - this.lastWait > 3;
  }

  /** Hash states that can no longer change (every input before them is known) and share them. */
  private checksums(): void {
    const settled = Math.min(this.frame, this.remoteConfirmed + 1);
    let f = this.checkedUpTo + this.checksumEvery;
    for (; f <= settled; f += this.checksumEvery) {
      const st = f === this.frame ? this.state : this.snapshots.get(f);
      if (!st) continue;
      const hash = hashState(st);
      this.localHashes.set(f, hash);
      this.send({ type: 'checksum', frame: f, hash }, true);
      this.compare(f);
      this.checkedUpTo = f;
    }
  }

  private compare(frame: number): void {
    const local = this.localHashes.get(frame);
    const remote = this.remoteHashes.get(frame);
    if (local !== undefined && remote !== undefined && local !== remote && !this.desync) {
      this.desync = { frame, local, remote };
    }
  }

  /** Sends every local input the other player hasn't confirmed yet (covers lost packets). */
  private sendInputs(): void {
    const mine = this.inputs[this.local];
    const start = Math.max(this.delay, this.localAcked + 1, mine.length - MAX_INPUTS_PER_MESSAGE);
    const masks: number[] = [];
    for (let f = start; f < mine.length; f++) masks.push(mine[f] ?? 0);
    if (!masks.length) return;
    this.send(
      {
        type: 'input',
        start,
        masks,
        ack: this.remoteConfirmed,
        frame: this.frame,
        adv: this.advantage,
      },
      false,
    );
  }

  private prune(): void {
    const keep = Math.min(this.remoteConfirmed + 1, this.frame) - 1;
    for (const f of this.snapshots.keys()) if (f < keep) this.snapshots.delete(f);
    for (const f of this.used.keys()) if (f < keep) this.used.delete(f);
  }
}
