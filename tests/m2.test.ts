import { describe, expect, it } from 'vitest';
import { FIGHTER_DEFS, FIGHTERS, SHEETS } from '../src/data/fighters';
import { STAGES } from '../src/data/stages';
import { DataError, validateFighter, validateSheet } from '../src/data/validate';
import { pickAnim } from '../src/render/animation';
import { cameraX } from '../src/render/matchRenderer';
import { SUPPORTED, textWidth } from '../src/render/pixelFont';
import { MAX_SEPARATION } from '../src/sim/constants';
import { Btn } from '../src/sim/input';
import { px } from '../src/sim/math/fixed';
import { createMatch } from '../src/sim/state';
import { match, run, tap, KH } from './helpers';

const { Left, Right, Special, Light } = Btn;

describe('projectiles', () => {
  it("Gon's Paper travels and hits from range", () => {
    const s = match(200);
    tap(s, Special);
    const seen = run(s, 12).some((e) => e.type === 'projectile');
    expect(seen).toBe(true);
    expect(s.projectiles).toHaveLength(1);
    run(s, 80);
    expect(s.fighters[1].health).toBe(KH - 70);
    expect(s.projectiles).toHaveLength(0);
  });

  it('only one projectile at a time', () => {
    const s = match(400);
    tap(s, Special);
    run(s, 30);
    tap(s, Special);
    run(s, 10);
    expect(s.projectiles).toHaveLength(1);
  });

  it('can be blocked', () => {
    const s = match(120);
    tap(s, Special, 0, 0, Right);
    const events = run(s, 100, 0, Right);
    expect(events.some((e) => e.type === 'block')).toBe(true);
    expect(s.fighters[1].health).toBe(KH);
  });

  it("Killua's yo-yo hits going out and coming back", () => {
    const s = match(50);
    const events = [...tap(s, 0, Special), ...run(s, 60)];
    expect(events.filter((e) => e.type === 'hit' && e.attacker === 1)).toHaveLength(2);
  });

  it('opposing projectiles cancel out', () => {
    const s = match(120);
    s.fighters[1].fighterId = 'gon';
    const events = [...tap(s, Special, Special), ...run(s, 60)];
    expect(events.some((e) => e.type === 'clash')).toBe(true);
    expect(events.some((e) => e.type === 'hit')).toBe(false);
  });
});

describe('per-frame hurtboxes', () => {
  it('attack frames with a reaching limb carry an extra hurtbox', () => {
    const heavy = FIGHTERS.gon!.moves.heavy!;
    const active = heavy.hits[0]!.frames[0];
    expect(heavy.hurt[active]).not.toBeNull();
    expect(heavy.hurt[0]).toBeNull();
  });

  it("an outstretched limb can be hit where the body can't", () => {
    // Killua's heavy reaches far; Gon's jab can catch the arm but not the body.
    const s = match(52);
    tap(s, 0, Btn.Heavy);
    const events = [...tap(s, Light), ...run(s, 12)];
    // Gon's jab reaches 28 px; Killua's body starts 46 px away, so only the arm can be hit.
    expect(events.some((e) => e.type === 'hit' && e.attacker === 0)).toBe(true);

    // Without the swing, the same jab from the same spot misses.
    const still = match(52);
    tap(still, Light);
    run(still, 12);
    expect(still.fighters[1].health).toBe(KH);
  });
});

describe('stages', () => {
  it('a wide stage starts the fighters around its centre', () => {
    const s = createMatch(FIGHTERS.gon!, FIGHTERS.killua!, { stageWidth: 900 });
    expect(s.stage.right).toBe(px(900));
    expect((s.fighters[0].x + s.fighters[1].x) / 2).toBe(px(450));
  });

  it('fighters cannot walk further apart than the screen allows', () => {
    const s = createMatch(FIGHTERS.gon!, FIGHTERS.killua!, { stageWidth: 2000, skipIntro: true });
    run(s, 600, Left, Right);
    expect(s.fighters[1].x - s.fighters[0].x).toBeLessThanOrEqual(MAX_SEPARATION);
  });

  it('the camera follows the fighters and stays inside the stage', () => {
    const s = createMatch(FIGHTERS.gon!, FIGHTERS.killua!, { stageWidth: 900, skipIntro: true });
    expect(cameraX(s, 900)).toBe(450 - 320);
    run(s, 600, Left, Left);
    expect(cameraX(s, 900)).toBe(0);
    expect(STAGES.heavensArena!.width).toBeGreaterThan(640);
  });
});

describe('data validation', () => {
  it('accepts every shipped fighter and sheet', () => {
    for (const d of Object.values(FIGHTER_DEFS)) expect(() => validateFighter(d)).not.toThrow();
    for (const s of Object.values(SHEETS)) expect(() => validateSheet(s)).not.toThrow();
  });

  it('points at the broken field', () => {
    const bad = structuredClone(FIGHTER_DEFS.gon!) as unknown as {
      moves: { lightA: { hits: { frames: number[] }[] } };
    };
    bad.moves.lightA.hits[0]!.frames = [2, 9];
    expect(() => validateFighter(bad, 'gon.json')).toThrow(DataError);
    expect(() => validateFighter(bad, 'gon.json')).toThrow(
      /gon\.json\.moves\.lightA\.hits\[0\]\.frames/,
    );
  });
});

describe('sprite sheets', () => {
  it('every move has one animation frame per move frame', () => {
    for (const d of Object.values(FIGHTER_DEFS)) {
      const sheet = SHEETS[d.id]!;
      for (const [id, m] of Object.entries(d.moves)) {
        expect(sheet.anims[m.anim ?? id]?.frames.length, `${d.id}.${id}`).toBe(m.durations.length);
      }
    }
  });

  it('has every basic animation', () => {
    const basics = [
      'idle',
      'walk',
      'dash',
      'backdash',
      'crouch',
      'jump',
      'guard',
      'guardLow',
      'hit',
      'launched',
      'down',
      'getup',
      'win',
    ];
    for (const sheet of Object.values(SHEETS))
      for (const a of basics) expect(sheet.anims[a], a).toBeDefined();
  });

  it('animations follow the fighter state', () => {
    const s = match(200);
    const d = FIGHTERS.gon!;
    const sheet = SHEETS.gon!;
    expect(pickAnim(s.fighters[0], d, sheet).anim).toBe('idle');
    run(s, 3, Right);
    expect(pickAnim(s.fighters[0], d, sheet).anim).toBe('walk');
    tap(s, Light);
    expect(pickAnim(s.fighters[0], d, sheet)).toMatchObject({ anim: 'lightA' });
  });
});

describe('pixel font', () => {
  it('has letters, digits and common symbols, all 5x7', () => {
    for (const c of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.:-+/()!?%')
      expect(SUPPORTED).toContain(c);
    expect(textWidth('ABC')).toBe(17);
    expect(textWidth('ABC', 2)).toBe(34);
  });
});
