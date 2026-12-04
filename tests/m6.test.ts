import { describe, expect, it } from 'vitest';
import { CPU_LEVELS, CpuPlayer } from '../src/cpu/player';
import { FIGHTER_DEFS, FIGHTERS, ROSTER_ORDER, SHEETS } from '../src/data/fighters';
import { STAGE_ORDER, STAGES } from '../src/data/stages';
import { px } from '../src/sim/math/fixed';
import { Btn } from '../src/sim/input';
import { createMatch } from '../src/sim/state';
import { step } from '../src/sim/step';
import type { GameEvent, GameState, MoveId } from '../src/sim/types';
import { roster, run, tap } from './helpers';

const { Right, Light, Heavy, Special, Hatsu } = Btn;

/** A fight between any two fighters, a set distance apart. */
function vs(a: string, b: string, distance = 40): GameState {
  const s = createMatch(FIGHTERS[a]!, FIGHTERS[b]!, { skipIntro: true });
  s.fighters[0].x = px(320 - distance / 2);
  s.fighters[1].x = px(320 + distance / 2);
  return s;
}

const hitsBy = (events: GameEvent[], side: 0 | 1): number[] =>
  events.flatMap((e) => (e.type === 'hit' && e.attacker === side ? [e.damage] : []));

describe('roster', () => {
  it('has all 24 fighters, each valid with a matching sprite sheet', () => {
    expect(ROSTER_ORDER).toHaveLength(24);
    expect(new Set(ROSTER_ORDER).size).toBe(24);
    for (const id of ROSTER_ORDER) {
      expect(FIGHTERS[id], id).toBeDefined();
      expect(SHEETS[id], id).toBeDefined();
    }
  });

  it('sizes follow the plan: Uvogin is the giant, Netero the smallest adult', () => {
    expect(FIGHTER_DEFS.uvogin!.height).toBe(96);
    expect(FIGHTER_DEFS.uvogin!.width).toBe(26);
    expect(FIGHTER_DEFS.netero!.height).toBe(54);
  });

  it('every move of every fighter runs to the end without trouble', () => {
    for (const id of ROSTER_ORDER) {
      for (const moveId of Object.keys(FIGHTER_DEFS[id]!.moves) as MoveId[]) {
        if (moveId.startsWith('air')) continue;
        const s = vs(id, 'gon', 60);
        s.fighters[0].aura = 300;
        const f = s.fighters[0];
        const move = FIGHTERS[id]!.moves[moveId]!;
        f.mode = 'move';
        f.moveId = moveId;
        f.moveT = 0;
        expect(() => run(s, move.totalTicks + 120), `${id}.${moveId}`).not.toThrow();
      }
    }
  });
});

describe('Uvogin: super armor', () => {
  it('a jab during his charging heavy hurts him but does not stop it', () => {
    const s = vs('uvogin', 'gon', 36);
    const events = [...tap(s, Right | Heavy, Light), ...run(s, 40)];
    expect(events.some((e) => e.type === 'armor' && e.side === 0)).toBe(true);
    expect(hitsBy(events, 0).length).toBeGreaterThan(0);
    expect(s.fighters[0].health).toBeLessThan(FIGHTERS.uvogin!.health);
  });

  it('guard-breaking hits go through armor', () => {
    // Gon's Ko lands while Uvogin's heavy is still in its armored frames.
    const s = vs('uvogin', 'gon', 50);
    s.fighters[1].aura = 100;
    const events = [...tap(s, 0, Heavy | Special), ...run(s, 9), ...tap(s, Heavy), ...run(s, 40)];
    expect(events.some((e) => e.type === 'armor')).toBe(false);
    expect(events.some((e) => e.type === 'hit' && e.attacker === 1)).toBe(true);
  });
});

describe('Leorio: warp punch', () => {
  it('lands on the opponent from across the screen', () => {
    const s = vs('leorio', 'gon', 300);
    const events = [...tap(s, Special), ...run(s, 50)];
    expect(hitsBy(events, 0)).toEqual([
      FIGHTER_DEFS.leorio!.moves.specialN!.projectile!.hit.damage,
    ]);
  });

  it('can be blocked', () => {
    const s = vs('leorio', 'gon', 300);
    const events = [...tap(s, Special, 0, 0, Right), ...run(s, 50, 0, Right)];
    expect(events.some((e) => e.type === 'block' && e.attacker === 0)).toBe(true);
  });
});

describe('Hisoka: Bungee Gum', () => {
  it('tags on contact, then the pull drags the opponent in, reeling', () => {
    const s = vs('hisoka', 'killua', 140);
    const e1 = [...tap(s, Special), ...run(s, 60)];
    expect(e1.some((e) => e.type === 'tagged' && e.side === 1)).toBe(true);
    expect(s.fighters[1].tag).toBeGreaterThan(0);
    const gap = s.fighters[1].x - s.fighters[0].x;
    const e2 = tap(s, Btn.Left | Special);
    expect(e2.some((e) => e.type === 'pull')).toBe(true);
    run(s, 12);
    expect(s.fighters[1].x - s.fighters[0].x).toBeLessThan(gap - px(40));
    expect(s.fighters[1].mode).toBe('hitstun');
    expect(s.fighters[1].tag).toBe(0);
  });

  it('the pull does nothing without a tag', () => {
    const s = vs('hisoka', 'killua', 140);
    const events = [...tap(s, Btn.Left | Special), ...run(s, 20)];
    expect(events.some((e) => e.type === 'pull')).toBe(false);
  });
});

describe('Kurapika: Emperor Time', () => {
  it('boosts damage and drains health while it lasts', () => {
    const s = vs('kurapika', 'gon', 20);
    s.fighters[0].aura = 100;
    tap(s, Hatsu);
    run(s, 120);
    expect(s.fighters[0].install).toBeGreaterThan(0);
    expect(s.fighters[0].health).toBeLessThan(FIGHTER_DEFS.kurapika!.health);
    s.fighters[0].x = s.fighters[1].x - px(20);
    const events = [...tap(s, Light), ...run(s, 10)];
    expect(hitsBy(events, 0)).toEqual([
      Math.floor((FIGHTER_DEFS.kurapika!.moves.lightA!.hits[0]!.damage * 125) / 100),
    ]);
  });
});

describe('Chrollo: Skill Hunter', () => {
  it("uses the opponent's last special, projectile included", () => {
    const s = vs('chrollo', 'gon', 200);
    run(s, 2, 0, 0);
    tap(s, 0, Special);
    run(s, 160);
    expect(s.fighters[1].lastSpecial).toBe('specialN');
    const events = [...tap(s, Special), ...run(s, 100)];
    expect(events.find((e) => e.type === 'steal')).toMatchObject({
      moveId: 'specialN',
      from: 'gon',
    });
    expect(events.some((e) => e.type === 'projectile' && e.owner === 0)).toBe(true);
    expect(hitsBy(events, 0)).toEqual([70]);
    expect(s.fighters[0].borrow).toBe('');
  });

  it('without anything to steal it does its own strike', () => {
    const s = vs('chrollo', 'gon', 30);
    const events = [...tap(s, Special), ...run(s, 30)];
    expect(events.some((e) => e.type === 'steal')).toBe(false);
    expect(hitsBy(events, 0)).toEqual([60]);
  });
});

describe('Netero: fast hands', () => {
  it('Kannon Palm reaches far and comes out fast', () => {
    const palm = FIGHTERS.netero!.moves.specialN!;
    expect(palm.frameStarts[2]! + 1).toBeLessThanOrEqual(8);
    const s = vs('netero', 'gon', 70);
    const events = [...tap(s, Special), ...run(s, 20)];
    expect(hitsBy(events, 0)).toEqual([70]);
  });
});

describe('stages', () => {
  it('nine stages with music and widths that fit the camera', () => {
    expect(STAGE_ORDER).toHaveLength(9);
    for (const id of STAGE_ORDER) {
      expect(STAGES[id]!.width).toBeGreaterThanOrEqual(640);
      expect(STAGES[id]!.music).toBeTruthy();
    }
  });
});

describe('CPU opponent', () => {
  function cpuMatch(a: string, b: string, la: number, lb: number, seed: number): GameState {
    const s = createMatch(FIGHTERS[a]!, FIGHTERS[b]!, { seed });
    const p1 = new CpuPlayer(0, CPU_LEVELS[la]!, seed);
    const p2 = new CpuPlayer(1, CPU_LEVELS[lb]!, seed * 7 + 1);
    for (let i = 0; i < 60 * 60 * 6 && s.round.phase !== 'matchEnd'; i++) {
      step(s, [p1.think(s, roster), p2.think(s, roster)], roster);
    }
    return s;
  }

  it('fights: deals damage and finishes matches', () => {
    const s = cpuMatch('gon', 'killua', 2, 2, 3);
    expect(s.round.phase).toBe('matchEnd');
  });

  it('every fighter can be played by the CPU without errors', () => {
    for (const id of ROSTER_ORDER) expect(() => cpuMatch(id, 'gon', 3, 1, 9), id).not.toThrow();
  });

  it('harder levels beat easier ones most of the time', () => {
    let wins = 0;
    for (let seed = 1; seed <= 6; seed++) {
      const s = cpuMatch('gon', 'gon', 4, 0, seed);
      if (s.round.matchWinner === 0) wins++;
    }
    expect(wins).toBeGreaterThanOrEqual(5);
  });

  it('chooses to block an incoming attack more often at higher levels', () => {
    const blockRate = (level: number): number => {
      const cpu = new CpuPlayer(1, CPU_LEVELS[level]!, 5);
      let blocked = 0;
      for (let i = 0; i < 300; i++) {
        // A fresh jab each trial (a new attack to decide about), the CPU standing still.
        const s = vs('gon', 'killua', 24);
        s.simTick = i * 100;
        const g = s.fighters[0];
        g.mode = 'move';
        g.moveId = 'lightA';
        g.moveT = 4;
        g.modeT = 4 + i;
        const mask = cpu.think(s, roster);
        if (mask & Btn.Right) blocked++;
      }
      return blocked / 300;
    };
    expect(blockRate(4)).toBeGreaterThan(0.75);
    expect(blockRate(0)).toBeLessThan(0.3);
  });
});
