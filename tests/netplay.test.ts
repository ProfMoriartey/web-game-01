import { describe, expect, it } from 'vitest';
import { FIGHTERS } from '../src/data/fighters';
import { LoopbackLink, type LinkOptions } from '../src/net/loopback';
import { parseMessage } from '../src/net/protocol';
import { RollbackSession } from '../src/net/rollback';
import { ALL_BUTTONS } from '../src/sim/input';
import { hashState } from '../src/sim/math/hash';
import { nextRandom } from '../src/sim/math/prng';
import { createMatch } from '../src/sim/state';
import { step } from '../src/sim/step';
import { roster } from './helpers';

/** A player who holds random buttons for a few ticks at a time. */
function player(seed: number): () => number {
  let s = seed;
  let held = 0;
  return () => {
    const r = nextRandom(s);
    s = r.seed;
    if (r.value % 6 === 0) held = (r.value >>> 4) & ALL_BUTTONS;
    return held;
  };
}

function setup(link: LinkOptions, delay = 2) {
  const net = new LoopbackLink(link);
  const start = createMatch(FIGHTERS.gon!, FIGHTERS.killua!, { skipIntro: true, roundSeconds: 0 });
  const a = new RollbackSession(0, start, roster, (m, r) => net.ends[0].send(m, r), { delay });
  const b = new RollbackSession(1, start, roster, (m, r) => net.ends[1].send(m, r), { delay });
  net.ends[0].onMessage((m) => a.receive(m));
  net.ends[1].onMessage((m) => b.receive(m));
  return { net, a, b, start };
}

function play(ticks: number, link: LinkOptions) {
  const env = setup(link);
  const pa = player(11);
  const pb = player(22);
  for (let i = 0; i < ticks; i++) {
    env.a.tick(pa());
    env.b.tick(pb());
    env.net.tick();
  }
  return env;
}

/** Replays confirmed inputs offline and returns the state hash before `frame`. */
function offlineHash(env: ReturnType<typeof setup>, frame: number): number {
  const s = structuredClone(env.start);
  for (const pair of env.a.confirmedInputs().slice(0, frame)) step(s, pair, roster);
  return hashState(s);
}

describe('rollback netcode', () => {
  it('stays in sync with lag, jitter and 10% packet loss', () => {
    const env = play(3000, { latency: 5, jitter: 3, loss: 0.1 });
    expect(env.a.desync).toBeNull();
    expect(env.b.desync).toBeNull();
    expect(env.a.stats.rollbacks).toBeGreaterThan(50);
    expect(env.a.frame).toBeGreaterThan(2500);
    // Both sides agree on every shared checksum...
    let shared = 0;
    for (let f = 30; f < 2400; f += 30) {
      const ha = env.a.checksumAt(f);
      const hb = env.b.checksumAt(f);
      if (ha !== undefined && hb !== undefined) {
        expect(hb).toBe(ha);
        shared++;
      }
    }
    expect(shared).toBeGreaterThan(60);
    // ...and match a plain offline run of the same inputs.
    expect(env.a.checksumAt(2100)).toBe(offlineHash(env, 2100));
  });

  it('never rolls back without lag', () => {
    const env = play(600, { latency: 0 });
    expect(env.a.stats.rollbacks).toBe(0);
    expect(env.a.desync).toBeNull();
  });

  it('waits instead of running too far ahead of a silent opponent', () => {
    const env = setup({ latency: 1 });
    for (let i = 0; i < 100; i++) {
      env.a.tick(0);
      env.net.tick();
    }
    expect(env.a.frame).toBeLessThanOrEqual(2 + 8);
    expect(env.a.stats.stalls).toBeGreaterThan(80);
  });

  it('copes with very high lag by stalling, still in sync', () => {
    const env = play(1500, { latency: 14, jitter: 4, loss: 0.05 });
    expect(env.a.desync).toBeNull();
    expect(env.b.desync).toBeNull();
    expect(env.a.stats.stalls).toBeGreaterThan(0);
    expect(env.a.checksumAt(900)).toBe(offlineHash(env, 900));
  });

  it('notices when the two games stop matching', () => {
    const env = setup({ latency: 2 });
    const pa = player(5);
    const pb = player(6);
    for (let i = 0; i < 400; i++) {
      if (i === 200) env.b.state.fighters[0].health -= 1;
      env.a.tick(pa());
      env.b.tick(pb());
      env.net.tick();
    }
    expect(env.a.desync ?? env.b.desync).not.toBeNull();
  });

  it('both clocks stay close together', () => {
    const env = play(2000, { latency: 4, jitter: 2 });
    expect(Math.abs(env.a.frame - env.b.frame)).toBeLessThan(6);
  });
});

describe('messages from the other player', () => {
  it('accepts valid messages', () => {
    expect(
      parseMessage({ type: 'input', start: 5, masks: [1, 2], ack: 3, frame: 9, adv: 1 }),
    ).not.toBeNull();
    expect(
      parseMessage({ type: 'start', p1: 'gon', p2: 'killua', seed: 42, stage: 'yorknew' }),
    ).not.toBeNull();
  });

  it('drops malformed or hostile ones', () => {
    expect(parseMessage(null)).toBeNull();
    expect(parseMessage({ type: 'nope' })).toBeNull();
    expect(
      parseMessage({ type: 'input', start: 5, masks: [99999], ack: 3, frame: 9, adv: 1 }),
    ).toBeNull();
    expect(
      parseMessage({ type: 'input', start: -1, masks: [], ack: 3, frame: 9, adv: 1 }),
    ).toBeNull();
    expect(
      parseMessage({
        type: 'input',
        start: 0,
        masks: new Array(500).fill(0),
        ack: 0,
        frame: 0,
        adv: 0,
      }),
    ).toBeNull();
    expect(
      parseMessage({ type: 'start', p1: '../x', p2: 'killua', seed: 1, stage: 'yorknew' }),
    ).toBeNull();
    expect(parseMessage({ type: 'checksum', frame: 30, hash: 1.5 })).toBeNull();
  });
});

describe('lobby codes', async () => {
  const { isLobbyCode, makeLobbyCode, CODE_ALPHABET } = await import('../src/net/config');
  it('are 6 characters without look-alikes', () => {
    for (let i = 0; i < 200; i++) {
      const c = makeLobbyCode();
      expect(isLobbyCode(c)).toBe(true);
      expect([...c].every((x) => CODE_ALPHABET.includes(x))).toBe(true);
    }
    expect(CODE_ALPHABET).not.toMatch(/[01OIL]/);
    expect(isLobbyCode('ABC12O')).toBe(false);
    expect(isLobbyCode('ABC')).toBe(false);
  });
});
