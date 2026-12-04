import { ALL_BUTTONS } from '../sim/input';

/** Bump when online play changes in a way older builds can't follow. */
export const NET_VERSION = 3;

export type NetMessage =
  | { type: 'hello'; version: number }
  /** Inputs for frames start, start+1, ... plus what the sender has received and where it is. */
  | { type: 'input'; start: number; masks: number[]; ack: number; frame: number; adv: number }
  | { type: 'checksum'; frame: number; hash: number }
  | { type: 'pick'; index: number; locked: boolean }
  | { type: 'start'; p1: string; p2: string; seed: number; stage: string }
  | { type: 'ping'; t: number }
  | { type: 'pong'; t: number }
  | { type: 'rematch'; want: boolean }
  | { type: 'leave' };

const int = (v: unknown, min: number, max: number): v is number =>
  typeof v === 'number' && Number.isInteger(v) && v >= min && v <= max;
const id = (v: unknown): v is string => typeof v === 'string' && /^[a-zA-Z0-9_]{1,32}$/.test(v);
const MAX_FRAME = 2 ** 31 - 1;

/**
 * Checks a message from the other player before using it. Anything malformed is dropped,
 * so a broken or hostile peer can't crash the game or feed it bad values.
 */
export function parseMessage(raw: unknown): NetMessage | null {
  if (!raw || typeof raw !== 'object') return null;
  const m = raw as Record<string, unknown>;
  switch (m.type) {
    case 'hello':
      return int(m.version, 0, 1000) ? { type: 'hello', version: m.version } : null;
    case 'input': {
      const masks = m.masks;
      if (!int(m.start, 0, MAX_FRAME) || !int(m.ack, -1, MAX_FRAME) || !int(m.frame, 0, MAX_FRAME))
        return null;
      if (!int(m.adv, -MAX_FRAME, MAX_FRAME) || !Array.isArray(masks) || masks.length > 128)
        return null;
      if (!masks.every((x) => int(x, 0, ALL_BUTTONS))) return null;
      return {
        type: 'input',
        start: m.start,
        masks: masks as number[],
        ack: m.ack,
        frame: m.frame,
        adv: m.adv,
      };
    }
    case 'checksum':
      return int(m.frame, 0, MAX_FRAME) && int(m.hash, 0, 0xffffffff)
        ? { type: 'checksum', frame: m.frame, hash: m.hash }
        : null;
    case 'pick':
      return int(m.index, 0, 255) && typeof m.locked === 'boolean'
        ? { type: 'pick', index: m.index, locked: m.locked }
        : null;
    case 'start':
      return id(m.p1) && id(m.p2) && id(m.stage) && int(m.seed, 0, 0xffffffff)
        ? { type: 'start', p1: m.p1, p2: m.p2, seed: m.seed, stage: m.stage }
        : null;
    case 'ping':
    case 'pong':
      return typeof m.t === 'number' && Number.isFinite(m.t) ? { type: m.type, t: m.t } : null;
    case 'rematch':
      return typeof m.want === 'boolean' ? { type: 'rematch', want: m.want } : null;
    case 'leave':
      return { type: 'leave' };
    default:
      return null;
  }
}

/** A two-way message channel to the other player. */
export interface Transport {
  /** `reliable` messages arrive once and in order; others may be lost or reordered (inputs). */
  send(msg: NetMessage, reliable: boolean): void;
  onMessage(handler: (msg: NetMessage) => void): void;
  onClose(handler: () => void): void;
  close(): void;
}
