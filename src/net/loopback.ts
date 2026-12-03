import { nextRandom } from '../sim/math/prng';
import { parseMessage, type NetMessage, type Transport } from './protocol';

export interface LinkOptions {
  /** One-way delay in ticks. */
  latency: number;
  /** Extra random delay, 0 to this many ticks (unreliable messages only reorder). */
  jitter?: number;
  /** Chance (0-1) an unreliable message is lost. */
  loss?: number;
  seed?: number;
}

interface Packet {
  at: number;
  to: 0 | 1;
  data: unknown;
}

/**
 * A fake network between two endpoints, run by ticks instead of real time: used by tests and
 * the local netplay test mode to check rollback under lag, jitter and packet loss.
 */
export class LoopbackLink {
  readonly ends: [Transport, Transport];
  private now = 0;
  private queue: Packet[] = [];
  private seed: number;
  private readonly lastReliable: [number, number] = [0, 0];
  private readonly handlers: [((m: NetMessage) => void)[], ((m: NetMessage) => void)[]] = [[], []];
  private readonly closers: [(() => void)[], (() => void)[]] = [[], []];
  private closed = false;

  constructor(private readonly opts: LinkOptions) {
    this.seed = opts.seed ?? 7;
    this.ends = [this.end(0), this.end(1)];
  }

  private rand(): number {
    const r = nextRandom(this.seed);
    this.seed = r.seed;
    return r.value / 0x100000000;
  }

  private end(side: 0 | 1): Transport {
    const to = (1 - side) as 0 | 1;
    return {
      send: (msg, reliable) => {
        if (this.closed) return;
        if (!reliable && this.rand() < (this.opts.loss ?? 0)) return;
        let at =
          this.now + this.opts.latency + Math.floor(this.rand() * ((this.opts.jitter ?? 0) + 1));
        if (reliable) {
          at = Math.max(at, this.lastReliable[to]);
          this.lastReliable[to] = at;
        }
        this.queue.push({ at, to, data: JSON.parse(JSON.stringify(msg)) as unknown });
      },
      onMessage: (h) => this.handlers[side].push(h),
      onClose: (h) => this.closers[side].push(h),
      close: () => {
        this.closed = true;
        for (const h of [...this.closers[0], ...this.closers[1]]) h();
      },
    };
  }

  /** Advances the fake clock one tick and delivers everything due. */
  tick(): void {
    this.now++;
    const due = this.queue.filter((p) => p.at <= this.now);
    this.queue = this.queue.filter((p) => p.at > this.now);
    for (const p of due) {
      const msg = parseMessage(p.data);
      if (msg) for (const h of this.handlers[p.to]) h(msg);
    }
  }
}
