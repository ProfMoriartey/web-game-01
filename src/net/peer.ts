import type { DataConnection, Peer as PeerType } from 'peerjs';
import { netConfig, PEER_PREFIX } from './config';
import { parseMessage, type NetMessage, type Transport } from './protocol';

/** Two data channels to the other player: one reliable, one fast (unordered, may drop). */
class PeerTransport implements Transport {
  private readonly handlers: ((m: NetMessage) => void)[] = [];
  private readonly closers: (() => void)[] = [];
  private closed = false;

  constructor(
    private readonly peer: PeerType,
    private readonly reliable: DataConnection,
    private readonly fast: DataConnection,
  ) {
    for (const c of [reliable, fast]) {
      c.on('data', (data) => {
        const msg = parseMessage(data);
        if (msg) for (const h of this.handlers) h(msg);
      });
      c.on('close', () => this.shutdown());
      c.on('error', () => this.shutdown());
    }
    peer.on('disconnected', () => {
      // Losing the signalling server doesn't break an open game; the data channels stay up.
    });
  }

  send(msg: NetMessage, reliable: boolean): void {
    if (this.closed) return;
    const conn = reliable || !this.fast.open ? this.reliable : this.fast;
    if (conn.open) void conn.send(msg);
  }

  onMessage(handler: (msg: NetMessage) => void): void {
    this.handlers.push(handler);
  }

  onClose(handler: () => void): void {
    this.closers.push(handler);
  }

  close(): void {
    this.shutdown();
  }

  private shutdown(): void {
    if (this.closed) return;
    this.closed = true;
    try {
      this.reliable.close();
      this.fast.close();
      this.peer.destroy();
    } catch {
      // Already gone.
    }
    for (const h of this.closers) h();
  }
}

export class NetError extends Error {
  constructor(
    message: string,
    readonly kind: 'taken' | 'not-found' | 'network' | 'unsupported' | 'cancelled',
  ) {
    super(message);
  }
}

async function makePeer(id?: string): Promise<PeerType> {
  if (typeof RTCPeerConnection === 'undefined') {
    throw new NetError('This browser does not support online play', 'unsupported');
  }
  const { Peer } = await import('peerjs');
  const cfg = netConfig();
  const options = {
    host: cfg.host,
    port: cfg.port,
    path: cfg.path,
    secure: cfg.secure,
    config: { iceServers: cfg.iceServers },
    debug: 0,
  };
  const peer = id ? new Peer(id, options) : new Peer(options);
  await new Promise<void>((resolve, reject) => {
    peer.once('open', () => resolve());
    peer.once('error', (e: { type?: string }) => {
      peer.destroy();
      if (e.type === 'unavailable-id')
        reject(new NetError('That lobby code is already in use', 'taken'));
      else reject(new NetError('Could not reach the matchmaking server', 'network'));
    });
  });
  return peer;
}

function opened(conn: DataConnection): Promise<void> {
  return new Promise((resolve, reject) => {
    if (conn.open) return resolve();
    conn.once('open', () => resolve());
    conn.once('error', () => reject(new NetError('Connection failed', 'network')));
  });
}

/** A cancellable connection attempt. */
export interface Pending {
  done: Promise<Transport>;
  cancel(): void;
}

/** Opens a lobby under `code` and waits for one opponent. */
export function hostLobby(code: string): Pending {
  let peer: PeerType | null = null;
  let cancelled = false;
  const done = (async () => {
    peer = await makePeer(PEER_PREFIX + code);
    if (cancelled) throw new NetError('Cancelled', 'cancelled');
    const p = peer;
    return new Promise<Transport>((resolve) => {
      const conns = new Map<string, DataConnection>();
      p.on('connection', (conn) => {
        conns.set(conn.label, conn);
        void opened(conn).then(() => {
          const rel = conns.get('reliable');
          const fast = conns.get('fast');
          if (rel?.open && fast?.open) resolve(new PeerTransport(p, rel, fast));
        });
      });
    });
  })();
  return {
    done,
    cancel: () => {
      cancelled = true;
      peer?.destroy();
    },
  };
}

/** Joins the lobby with this code. */
export function joinLobby(code: string): Pending {
  let peer: PeerType | null = null;
  const done = (async () => {
    peer = await makePeer();
    const p = peer;
    const target = PEER_PREFIX + code;
    const notFound = new Promise<never>((_, reject) => {
      p.on('error', (e: { type?: string }) => {
        reject(
          new NetError(
            e.type === 'peer-unavailable' ? 'No lobby with that code' : 'Connection failed',
            e.type === 'peer-unavailable' ? 'not-found' : 'network',
          ),
        );
      });
    });
    const rel = p.connect(target, { label: 'reliable', reliable: true, serialization: 'json' });
    const fast = p.connect(target, { label: 'fast', reliable: false, serialization: 'json' });
    await Promise.race([Promise.all([opened(rel), opened(fast)]), notFound]);
    return new PeerTransport(p, rel, fast) as Transport;
  })();
  return { done, cancel: () => peer?.destroy() };
}
