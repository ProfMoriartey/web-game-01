import { px } from '../sim/math/fixed';
import type { Fighter, FighterState, SheetDef } from '../sim/types';
import { loopFrame } from './sprites';

export interface AnimPick {
  anim: string;
  frame: number;
}

const FAST = px(1);

/** Which animation and frame shows a fighter's current state. */
export function pickAnim(f: FighterState, d: Fighter, sheet: SheetDef): AnimPick {
  const has = (name: string): boolean => (sheet.anims[name]?.frames.length ?? 0) > 0;
  const loop = (name: string, reverse = false): AnimPick => {
    const anim = sheet.anims[name];
    return { anim: name, frame: anim ? loopFrame(anim, f.modeT, reverse) : 0 };
  };
  const nth = (name: string, i: number): AnimPick => {
    const n = sheet.anims[name]?.frames.length ?? 1;
    return { anim: name, frame: Math.max(0, Math.min(n - 1, i)) };
  };
  const progress = (name: string, t: number, total: number): AnimPick => {
    const n = sheet.anims[name]?.frames.length ?? 1;
    return nth(name, Math.floor((t * n) / Math.max(1, total)));
  };

  let pick: AnimPick;
  switch (f.mode) {
    case 'move': {
      const move = f.moveId ? d.moves[f.moveId] : undefined;
      pick = move ? nth(move.anim, f.frame) : loop('idle');
      break;
    }
    case 'walk':
      pick = loop('walk', f.vx * f.facing < 0);
      break;
    case 'dash':
      pick = loop('dash');
      break;
    case 'backdash':
      pick = progress('backdash', f.modeT, 20);
      break;
    case 'crouch':
      pick = nth('crouch', 0);
      break;
    case 'jumpSquat':
    case 'landing':
      pick = nth('jump', 0);
      break;
    case 'air':
      pick = nth('jump', f.vy > FAST ? 1 : f.vy > -FAST ? 2 : 3);
      break;
    case 'blockstun':
      pick = f.crouching ? nth('guardLow', 0) : nth('guard', f.modeT < 3 ? 0 : 1);
      break;
    case 'hitstun':
      pick = nth('hit', f.modeT < 4 ? 0 : 1);
      break;
    case 'launched':
      pick = nth('launched', f.vy > FAST ? 0 : f.vy > -FAST ? 1 : 2);
      break;
    case 'knockdown':
    case 'ko':
      pick = nth('down', 0);
      break;
    case 'getup':
      pick = progress('getup', f.modeT, 18);
      break;
    case 'throwing': {
      const move = f.moveId ? d.moves[f.moveId] : undefined;
      const n = move ? (sheet.anims[move.anim]?.frames.length ?? 1) : 1;
      // Hold the reaching frame, then the follow-through near the end of the hold.
      pick = move ? nth(move.anim, Math.min(n - 1, f.modeT < 20 ? 2 : 3)) : loop('idle');
      break;
    }
    case 'thrown':
      pick = nth('thrown', 0);
      break;
    case 'dizzy':
      pick = loop('dizzy');
      break;
    case 'win':
      pick = loop('win');
      break;
    case 'ren':
      pick = loop('ren');
      break;
    case 'ken':
      pick = nth('ken', 0);
      break;
    default:
      pick = loop('idle');
  }
  return has(pick.anim) ? pick : { anim: 'idle', frame: 0 };
}
