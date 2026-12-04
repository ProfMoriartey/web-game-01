import { TECH_TICKS as TECH_WINDOW } from '../sim/constants';
import type { Box, FighterDef, HitDef, MoveDef, SheetDef } from '../sim/types';

/**
 * Checks fighter and sprite sheet files when they load, with messages that point at the
 * exact field. Catches mistakes from hand edits and the editor before they reach the game.
 */
export class DataError extends Error {}

type Obj = Record<string, unknown>;

function fail(path: string, msg: string): never {
  throw new DataError(`${path}: ${msg}`);
}
function obj(v: unknown, path: string): Obj {
  if (!v || typeof v !== 'object' || Array.isArray(v)) fail(path, 'expected an object');
  return v as Obj;
}
function num(v: unknown, path: string, min = -Infinity): number {
  if (typeof v !== 'number' || !Number.isFinite(v)) fail(path, 'expected a number');
  if (v < min) fail(path, `must be at least ${min}`);
  return v;
}
function int(v: unknown, path: string, min = -Infinity): number {
  const n = num(v, path, min);
  if (!Number.isInteger(n)) fail(path, 'expected a whole number');
  return n;
}
function str(v: unknown, path: string): string {
  if (typeof v !== 'string' || !v) fail(path, 'expected text');
  return v;
}
function tuple(v: unknown, n: number, path: string): number[] {
  if (!Array.isArray(v) || v.length !== n) fail(path, `expected ${n} numbers`);
  return v.map((x, i) => num(x, `${path}[${i}]`));
}
function box(v: unknown, path: string): Box {
  const b = tuple(v, 4, path);
  if ((b[2] as number) <= 0 || (b[3] as number) <= 0)
    fail(path, 'width and height must be positive');
  return b as Box;
}
function oneOf<T extends string>(v: unknown, options: readonly T[], path: string): T {
  if (!options.includes(v as T)) fail(path, `expected one of ${options.join(', ')}`);
  return v as T;
}

const GUARDS = ['high', 'mid', 'low', 'unblockable'] as const;
const KINDS = ['normal', 'special', 'hatsu', 'throw'] as const;
const STANCES = ['stand', 'crouch', 'air'] as const;
const MOVE_IDS = [
  'lightA',
  'lightB',
  'lightC',
  'lightUp',
  'heavy',
  'heavyFwd',
  'heavyBack',
  'heavyUp',
  'crouchLight',
  'crouchHeavy',
  'airLight',
  'airHeavy',
  'airSpecial',
  'specialN',
  'specialF',
  'specialB',
  'specialU',
  'specialD',
  'grab',
  'grabBack',
  'ko',
  'hatsu',
  'maxHatsu',
] as const;

function hitFields(h: Obj, path: string): void {
  int(h.damage, `${path}.damage`, 0);
  oneOf(h.guard, GUARDS, `${path}.guard`);
  for (const k of ['hitstun', 'blockstun', 'hitstop'] as const) int(h[k], `${path}.${k}`, 0);
  // Negative push pulls the target in (Shizuku's Blinky).
  num(h.push, `${path}.push`);
  if (h.tag !== undefined) int(h.tag, `${path}.tag`, 1);
  if (h.guardBreak !== undefined && typeof h.guardBreak !== 'boolean')
    fail(`${path}.guardBreak`, 'expected true or false');
  if (h.launch !== undefined) tuple(h.launch, 2, `${path}.launch`);
}

function validateMove(m: Obj, path: string): void {
  str(m.name, `${path}.name`);
  oneOf(m.kind, KINDS, `${path}.kind`);
  oneOf(m.stance, STANCES, `${path}.stance`);
  if (!Array.isArray(m.durations) || m.durations.length === 0)
    fail(`${path}.durations`, 'expected a list of frame lengths');
  m.durations.forEach((d, i) => int(d, `${path}.durations[${i}]`, 1));
  const frames = m.durations.length;
  if (!Array.isArray(m.hits)) fail(`${path}.hits`, 'expected a list');
  (m.hits as unknown[]).forEach((hv, i) => {
    const p = `${path}.hits[${i}]`;
    const h = obj(hv, p);
    const [a, b] = tuple(h.frames, 2, `${p}.frames`) as [number, number];
    if (a < 0 || b < a || b >= frames) fail(`${p}.frames`, `must be within frames 0-${frames - 1}`);
    box(h.box, `${p}.box`);
    hitFields(h, p);
  });
  if (m.chain !== undefined) {
    if (!Array.isArray(m.chain)) fail(`${path}.chain`, 'expected a list of move ids');
    m.chain.forEach((c, i) => oneOf(c, MOVE_IDS, `${path}.chain[${i}]`));
  }
  if (m.motion !== undefined) {
    if (!Array.isArray(m.motion)) fail(`${path}.motion`, 'expected a list');
    m.motion.forEach((mv, i) => tuple(mv, 3, `${path}.motion[${i}]`));
  }
  if (m.invuln !== undefined) tuple(m.invuln, 2, `${path}.invuln`);
  if (m.armor !== undefined) {
    const [a, b] = tuple(m.armor, 2, `${path}.armor`) as [number, number];
    if (a < 0 || b < a || b >= frames)
      fail(`${path}.armor`, `must be within frames 0-${frames - 1}`);
  }
  if (m.install !== undefined) {
    const i = obj(m.install, `${path}.install`);
    int(i.ticks, `${path}.install.ticks`, 1);
    int(i.damage, `${path}.install.damage`, 1);
    int(i.drain, `${path}.install.drain`, 0);
    if (i.armor !== undefined && typeof i.armor !== 'boolean')
      fail(`${path}.install.armor`, 'expected true or false');
  }
  if (m.counter !== undefined) {
    const c = obj(m.counter, `${path}.counter`);
    const [a, b] = tuple(c.frames, 2, `${path}.counter.frames`) as [number, number];
    if (a < 0 || b < a || b >= frames)
      fail(`${path}.counter.frames`, `must be within frames 0-${frames - 1}`);
    oneOf(c.into, MOVE_IDS, `${path}.counter.into`);
  }
  if (m.followUp !== undefined && typeof m.followUp !== 'boolean')
    fail(`${path}.followUp`, 'expected true or false');
  if (m.heal !== undefined) int(m.heal, `${path}.heal`, 1);
  if (m.pull !== undefined) num(m.pull, `${path}.pull`, 0.5);
  if (m.steal !== undefined && typeof m.steal !== 'boolean')
    fail(`${path}.steal`, 'expected true or false');
  if (m.cost !== undefined) int(m.cost, `${path}.cost`, 0);
  if (m.superFreeze !== undefined) int(m.superFreeze, `${path}.superFreeze`, 0);
  if (m.spendAll !== undefined && typeof m.spendAll !== 'boolean')
    fail(`${path}.spendAll`, 'expected true or false');
  if (m.spendAll && m.cost)
    fail(`${path}.cost`, 'a spendAll move pays with every stock; leave cost out');
  if (m.grab !== undefined) {
    const g = obj(m.grab, `${path}.grab`);
    int(g.damage, `${path}.grab.damage`, 0);
    int(g.hold, `${path}.grab.hold`, TECH_WINDOW + 1);
    tuple(g.launch, 2, `${path}.grab.launch`);
    if (g.swap !== undefined && typeof g.swap !== 'boolean')
      fail(`${path}.grab.swap`, 'expected true or false');
  }
  if (m.projectile !== undefined) {
    const p = obj(m.projectile, `${path}.projectile`);
    const at = int(p.atFrame, `${path}.projectile.atFrame`, 0);
    if (at >= frames) fail(`${path}.projectile.atFrame`, `must be within frames 0-${frames - 1}`);
    tuple(p.offset, 2, `${path}.projectile.offset`);
    tuple(p.speed, 2, `${path}.projectile.speed`);
    if (p.atTarget !== undefined && typeof p.atTarget !== 'boolean')
      fail(`${path}.projectile.atTarget`, 'expected true or false');
    if (p.accel !== undefined) tuple(p.accel, 2, `${path}.projectile.accel`);
    int(p.life, `${path}.projectile.life`, 1);
    box(p.box, `${path}.projectile.box`);
    hitFields(obj(p.hit, `${path}.projectile.hit`), `${path}.projectile.hit`);
  }
}

export function validateFighter(data: unknown, file = 'fighter'): FighterDef {
  const d = obj(data, file);
  str(d.id, `${file}.id`);
  str(d.name, `${file}.name`);
  str(d.color, `${file}.color`);
  for (const k of ['health', 'height', 'crouchHeight', 'width'] as const)
    num(d[k], `${file}.${k}`, 1);
  for (const k of ['walk', 'back', 'dash', 'gravity'] as const) num(d[k], `${file}.${k}`, 0);
  tuple(d.backdash, 2, `${file}.backdash`);
  tuple(d.jump, 2, `${file}.jump`);
  const moves = obj(d.moves, `${file}.moves`);
  for (const [id, m] of Object.entries(moves)) {
    oneOf(id, MOVE_IDS, `${file}.moves`);
    validateMove(obj(m, `${file}.moves.${id}`), `${file}.moves.${id}`);
    const into = (m as { counter?: { into?: string } }).counter?.into;
    if (into && !(into in moves))
      fail(`${file}.moves.${id}.counter.into`, `no move called ${into} in this fighter`);
  }
  return d as unknown as FighterDef;
}

export function validateSheet(data: unknown, file = 'sheet'): SheetDef {
  const s = obj(data, file);
  str(s.image, `${file}.image`);
  const anims = obj(s.anims, `${file}.anims`);
  for (const [name, av] of Object.entries(anims)) {
    const a = obj(av, `${file}.anims.${name}`);
    if (!Array.isArray(a.frames)) fail(`${file}.anims.${name}.frames`, 'expected a list');
    a.frames.forEach((fv, i) => {
      const p = `${file}.anims.${name}.frames[${i}]`;
      const f = obj(fv, p);
      for (const k of ['x', 'y', 'w', 'h', 'ax', 'ay'] as const) int(f[k], `${p}.${k}`);
      if (f.hurt !== undefined) box(f.hurt, `${p}.hurt`);
    });
  }
  return s as unknown as SheetDef;
}

/** Re-exported for the editor, which builds moves and hits field by field. */
export type { HitDef, MoveDef };
