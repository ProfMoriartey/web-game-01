import type { NetMessage, Transport } from './protocol';

/**
 * An open connection to the other player, shared by the online screens: who is player 1,
 * message routing, latency measurement and disconnect handling.
 */
export class NetLink {
  /** Round-trip time in milliseconds (smoothed). */
  ping = 0;
  closed = false;
  private readonly listeners = new Set<(msg: NetMessage) => void>();
  private lastPing = 0;

  constructor(
    private readonly transport: Transport,
    /** 0 = host (player 1), 1 = guest (player 2). */
    readonly side: 0 | 1,
  ) {
    transport.onMessage((msg) => {
      if (msg.type === 'ping') return this.send({ type: 'pong', t: msg.t }, false);
      if (msg.type === 'pong') {
        const rtt = performance.now() - msg.t;
        this.ping = this.ping === 0 ? rtt : this.ping * 0.8 + rtt * 0.2;
        return;
      }
      if (msg.type === 'leave') return this.close();
      for (const l of this.listeners) l(msg);
    });
    transport.onClose(() => {
      this.closed = true;
    });
  }

  send(msg: NetMessage, reliable = true): void {
    if (!this.closed) this.transport.send(msg, reliable);
  }

  /** Subscribes to messages; returns the unsubscribe function. */
  listen(handler: (msg: NetMessage) => void): () => void {
    this.listeners.add(handler);
    return () => this.listeners.delete(handler);
  }

  /** Call every tick: sends a ping twice a second. */
  tick(now: number): void {
    if (now - this.lastPing > 500) {
      this.lastPing = now;
      this.send({ type: 'ping', t: now }, false);
    }
  }

  close(): void {
    if (this.closed) return;
    this.send({ type: 'leave' });
    this.closed = true;
    this.transport.close();
  }
}
