/**
 * Frame and hitbox editor (dev only). Open http://localhost:5173/editor.html while `npm run dev`
 * is running. Edits the fighter and sprite sheet JSON files directly through the dev server.
 */
import type { Box, FighterDef, FrameDef, Guard, HitDef, MoveDef, SheetDef } from '../sim/types';

interface Loaded {
  fighter: FighterDef;
  sheet: SheetDef;
}

const $ = <T extends HTMLElement>(id: string): T => document.getElementById(id) as T;
const view = $<HTMLCanvasElement>('view');
const ctx = view.getContext('2d') as CanvasRenderingContext2D;
const panel = $<HTMLElement>('panel');
const fighterSel = $<HTMLSelectElement>('fighter');
const animSel = $<HTMLSelectElement>('anim');
const status = $<HTMLElement>('status');
const zoomInput = $<HTMLInputElement>('zoom');

let data: Loaded | null = null;
let image: HTMLImageElement | null = null;
let animName = 'idle';
let frameIdx = 0;
let playing = false;
let playTick = 0;
let tool: 'none' | 'hit' | 'hurt' = 'none';
let selectedHit = 0;
let dirty = false;
let drag: { x0: number; y0: number; x1: number; y1: number } | null = null;

/* ---------------- Loading and saving ---------------- */

function setStatus(text: string, kind: '' | 'ok' | 'err' = ''): void {
  status.textContent = text;
  status.className = kind;
}

async function loadList(): Promise<void> {
  const ids = (await (await fetch('/__editor/list')).json()) as string[];
  fighterSel.innerHTML = ids.map((id) => `<option value="${id}">${id}</option>`).join('');
  await loadFighter(ids[0] ?? '');
}

async function loadFighter(id: string): Promise<void> {
  if (!id) return;
  const res = await fetch(`/__editor/load?id=${encodeURIComponent(id)}`);
  data = (await res.json()) as Loaded;
  image = new Image();
  image.onload = () => draw();
  image.src = `/${data.sheet.image}?t=${Date.now()}`;
  dirty = false;
  fillAnimList();
  selectAnim(data.sheet.anims.idle ? 'idle' : (Object.keys(data.sheet.anims)[0] ?? ''));
  setStatus(data.sheet.placeholder ? 'Loaded (placeholder art)' : 'Loaded');
}

async function save(): Promise<void> {
  if (!data) return;
  setStatus('Saving…');
  const res = await fetch(`/__editor/save?id=${encodeURIComponent(data.fighter.id)}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  const body = (await res.json()) as { ok?: boolean; error?: string };
  if (body.ok) {
    dirty = false;
    setStatus('Saved', 'ok');
  } else setStatus(`Not saved: ${body.error ?? 'unknown error'}`, 'err');
}

/* ---------------- Selection ---------------- */

/** The move that uses the current animation, if any. */
function currentMove(): [string, MoveDef] | null {
  if (!data) return null;
  const hit = Object.entries(data.fighter.moves).find(([id, m]) => (m.anim ?? id) === animName);
  return hit ?? null;
}

function frames(): FrameDef[] {
  return data?.sheet.anims[animName]?.frames ?? [];
}

function fillAnimList(): void {
  if (!data) return;
  const moveAnims = new Map(
    Object.entries(data.fighter.moves).map(([id, m]) => [m.anim ?? id, `${id} · ${m.name}`]),
  );
  animSel.innerHTML = Object.keys(data.sheet.anims)
    .map(
      (a) => `<option value="${a}">${moveAnims.has(a) ? `★ ${moveAnims.get(a) ?? a}` : a}</option>`,
    )
    .join('');
}

function selectAnim(name: string): void {
  animName = name;
  animSel.value = name;
  frameIdx = 0;
  selectedHit = 0;
  playTick = 0;
  buildPanel();
  draw();
}

function setFrame(i: number): void {
  const n = frames().length;
  if (!n) return;
  frameIdx = ((i % n) + n) % n;
  buildPanel();
  draw();
}

function touch(): void {
  dirty = true;
  setStatus('Unsaved changes');
  draw();
}

/* ---------------- Panel ---------------- */

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  props: Partial<HTMLElementTagNameMap[K]> = {},
  ...kids: (Node | string)[]
): HTMLElementTagNameMap[K] {
  const e = Object.assign(document.createElement(tag), props);
  e.append(...kids);
  return e;
}

function num(
  label: string,
  get: () => number,
  set: (v: number) => void,
  step = 1,
): HTMLLabelElement {
  const input = el('input', { type: 'number', step: String(step), value: String(get()) });
  input.addEventListener('input', () => {
    const v = Number(input.value);
    if (Number.isFinite(v)) {
      set(v);
      touch();
    }
  });
  return el('label', {}, label, input);
}

function boxInputs(prefix: string, get: () => Box | undefined, set: (b: Box) => void): HTMLElement {
  const row = el('div', { className: 'row' });
  (['x', 'y', 'w', 'h'] as const).forEach((k, i) => {
    row.append(
      num(
        `${prefix} ${k}`,
        () => get()?.[i] ?? 0,
        (v) => {
          const b = [...(get() ?? [0, 0, 8, 8])] as Box;
          b[i] = v;
          set(b);
        },
      ),
    );
  });
  return row;
}

function toolButton(label: string, which: 'hit' | 'hurt'): HTMLButtonElement {
  const b = el('button', { textContent: label, className: tool === which ? 'on' : '' });
  b.addEventListener('click', () => {
    tool = tool === which ? 'none' : which;
    buildPanel();
  });
  return b;
}

function frameData(m: MoveDef): string {
  const starts: number[] = [];
  let t = 0;
  for (const d of m.durations) {
    starts.push(t);
    t += d;
  }
  const h = m.hits[0];
  if (!h)
    return `total ${t} ticks (no hitbox${m.projectile ? `, projectile on frame ${m.projectile.atFrame}` : ''})`;
  const s = starts[h.frames[0]] ?? 0;
  const e = h.frames[1] + 1 < starts.length ? (starts[h.frames[1] + 1] ?? t) : t;
  return `startup ${s + 1} · active ${e - s} · recovery ${t - e} · total ${t}`;
}

function buildPanel(): void {
  panel.replaceChildren();
  if (!data) return;
  const list = frames();
  const frame = list[frameIdx];
  $('frameLabel').textContent = `frame ${list.length ? frameIdx + 1 : 0}/${list.length}`;
  if (!frame) return;

  panel.append(
    el(
      'fieldset',
      {},
      el('legend', { textContent: `Frame ${frameIdx + 1}` }),
      el(
        'div',
        { className: 'row' },
        num(
          'anchor x',
          () => frame.ax,
          (v) => (frame.ax = v),
        ),
        num(
          'anchor y',
          () => frame.ay,
          (v) => (frame.ay = v),
        ),
      ),
      el('p', {
        className: 'hint',
        textContent: 'Anchor = the feet. Arrow keys nudge the sprite (Shift = 4 px).',
      }),
      boxInputs(
        'hurt',
        () => frame.hurt,
        (b) => (frame.hurt = b),
      ),
      el(
        'div',
        { className: 'row' },
        toolButton('Draw hurtbox', 'hurt'),
        (() => {
          const b = el('button', { textContent: 'Clear hurtbox' });
          b.addEventListener('click', () => {
            delete frame.hurt;
            buildPanel();
            touch();
          });
          return b;
        })(),
      ),
      el('p', {
        className: 'hint',
        textContent:
          'Extra hurtbox for this frame only (an outstretched limb), on top of the body.',
      }),
    ),
  );

  const found = currentMove();
  if (!found) return;
  const [id, move] = found;
  const fs = el('fieldset', {}, el('legend', { textContent: `Move ${id}` }));
  const nameIn = el('input', { value: move.name });
  nameIn.addEventListener('input', () => {
    move.name = nameIn.value;
    touch();
  });
  fs.append(el('label', {}, 'name', nameIn));

  const durs = el('div', { className: 'row durations' });
  move.durations.forEach((_, i) => {
    durs.append(
      num(
        `f${i + 1}`,
        () => move.durations[i] ?? 1,
        (v) => (move.durations[i] = Math.max(1, Math.round(v))),
      ),
    );
  });
  fs.append(
    el('p', { className: 'hint', textContent: 'Ticks per frame (60 ticks = 1 second):' }),
    durs,
  );
  if (move.durations.length !== list.length) {
    const fix = el('button', { textContent: `Match ${list.length} sprite frames` });
    fix.addEventListener('click', () => {
      move.durations = list.map((_, i) => move.durations[i] ?? 4);
      buildPanel();
      touch();
    });
    fs.append(
      el('p', {
        className: 'hint',
        textContent: `⚠ ${move.durations.length} durations but ${list.length} sprite frames.`,
      }),
      fix,
    );
  }
  fs.append(el('p', { className: 'hint', textContent: frameData(move) }));
  panel.append(fs);

  const hitsFs = el('fieldset', {}, el('legend', { textContent: `Hits (${move.hits.length})` }));
  const pick = el('select');
  move.hits.forEach((_, i) =>
    pick.append(el('option', { value: String(i), textContent: `hit ${i + 1}` })),
  );
  pick.value = String(selectedHit);
  pick.addEventListener('change', () => {
    selectedHit = Number(pick.value);
    buildPanel();
    draw();
  });
  const add = el('button', { textContent: '+ hit' });
  add.addEventListener('click', () => {
    move.hits.push({
      frames: [frameIdx, frameIdx],
      box: [4, 20, 24, 16],
      damage: 30,
      guard: 'mid',
      hitstun: 14,
      blockstun: 9,
      push: 5,
      hitstop: 6,
    });
    selectedHit = move.hits.length - 1;
    buildPanel();
    touch();
  });
  const del = el('button', { textContent: '− hit' });
  del.addEventListener('click', () => {
    move.hits.splice(selectedHit, 1);
    selectedHit = Math.max(0, selectedHit - 1);
    buildPanel();
    touch();
  });
  hitsFs.append(el('div', { className: 'row' }, pick, add, del));

  const hit: HitDef | undefined = move.hits[selectedHit];
  if (hit) {
    const guard = el('select');
    (['high', 'mid', 'low', 'unblockable'] as Guard[]).forEach((g) =>
      guard.append(el('option', { value: g, textContent: g })),
    );
    guard.value = hit.guard;
    guard.addEventListener('change', () => {
      hit.guard = guard.value as Guard;
      touch();
    });
    const kd = el('input', { type: 'checkbox', checked: hit.knockdown === true });
    kd.addEventListener('change', () => {
      if (kd.checked) hit.knockdown = true;
      else delete hit.knockdown;
      touch();
    });
    hitsFs.append(
      el(
        'div',
        { className: 'row' },
        num(
          'from frame',
          () => hit.frames[0] + 1,
          (v) => (hit.frames[0] = Math.max(0, v - 1)),
        ),
        num(
          'to frame',
          () => hit.frames[1] + 1,
          (v) => (hit.frames[1] = Math.max(0, v - 1)),
        ),
      ),
      boxInputs(
        'box',
        () => hit.box,
        (b) => (hit.box = b),
      ),
      el('div', { className: 'row' }, toolButton('Draw hitbox', 'hit')),
      el(
        'div',
        { className: 'row' },
        num(
          'damage',
          () => hit.damage,
          (v) => (hit.damage = v),
        ),
        num(
          'hitstun',
          () => hit.hitstun,
          (v) => (hit.hitstun = v),
        ),
        num(
          'blockstun',
          () => hit.blockstun,
          (v) => (hit.blockstun = v),
        ),
        num(
          'push',
          () => hit.push,
          (v) => (hit.push = v),
        ),
        num(
          'hitstop',
          () => hit.hitstop,
          (v) => (hit.hitstop = v),
        ),
      ),
      el(
        'div',
        { className: 'row' },
        el('label', {}, 'guard', guard),
        el('label', {}, 'knockdown', kd),
        num(
          'launch x',
          () => hit.launch?.[0] ?? 0,
          (v) => (hit.launch = [v, hit.launch?.[1] ?? 0]),
          0.1,
        ),
        num(
          'launch y',
          () => hit.launch?.[1] ?? 0,
          (v) => (hit.launch = [hit.launch?.[0] ?? 0, v]),
          0.1,
        ),
      ),
    );
  }
  panel.append(hitsFs);

  const p = move.projectile;
  if (p) {
    panel.append(
      el(
        'fieldset',
        {},
        el('legend', { textContent: 'Projectile' }),
        el(
          'div',
          { className: 'row' },
          num(
            'on frame',
            () => p.atFrame + 1,
            (v) => (p.atFrame = Math.max(0, v - 1)),
          ),
          num(
            'offset x',
            () => p.offset[0],
            (v) => (p.offset[0] = v),
          ),
          num(
            'offset y',
            () => p.offset[1],
            (v) => (p.offset[1] = v),
          ),
          num(
            'speed',
            () => p.speed[0],
            (v) => (p.speed[0] = v),
            0.1,
          ),
          num(
            'life',
            () => p.life,
            (v) => (p.life = v),
          ),
          num(
            'damage',
            () => p.hit.damage,
            (v) => (p.hit.damage = v),
          ),
        ),
      ),
    );
  }
}

/* ---------------- Drawing ---------------- */

function zoom(): number {
  return Number(zoomInput.value);
}

function origin(): [number, number] {
  return [Math.round(view.width / 2), Math.round(view.height * 0.72)];
}

function toScreen(x: number, y: number): [number, number] {
  const [ox, oy] = origin();
  return [ox + x * zoom(), oy - y * zoom()];
}

function toWorld(sx: number, sy: number): [number, number] {
  const [ox, oy] = origin();
  return [Math.round((sx - ox) / zoom()), Math.round((oy - sy) / zoom())];
}

function rect(b: Box, stroke: string, fill?: string, width = 1): void {
  const [x0, y0] = toScreen(b[0], b[1] + b[3]);
  const w = b[2] * zoom();
  const h = b[3] * zoom();
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fillRect(x0, y0, w, h);
  }
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.strokeRect(x0 + 0.5, y0 + 0.5, w - 1, h - 1);
}

function draw(): void {
  const stage = view.parentElement as HTMLElement;
  if (view.width !== stage.clientWidth || view.height !== stage.clientHeight) {
    view.width = stage.clientWidth;
    view.height = stage.clientHeight;
  }
  ctx.imageSmoothingEnabled = false;
  ctx.fillStyle = '#100e18';
  ctx.fillRect(0, 0, view.width, view.height);
  if (!data) return;
  const z = zoom();
  const [ox, oy] = origin();

  // Grid every 8 px and the ground line.
  ctx.fillStyle = '#1c1930';
  for (let x = ox % (8 * z); x < view.width; x += 8 * z)
    ctx.fillRect(Math.round(x), 0, 1, view.height);
  for (let y = oy % (8 * z); y < view.height; y += 8 * z)
    ctx.fillRect(0, Math.round(y), view.width, 1);
  ctx.fillStyle = '#4b4570';
  ctx.fillRect(0, oy, view.width, 1);

  const frame = frames()[frameIdx];
  if (frame && image?.complete) {
    ctx.drawImage(
      image,
      frame.x,
      frame.y,
      frame.w,
      frame.h,
      ox - frame.ax * z,
      oy - frame.ay * z,
      frame.w * z,
      frame.h * z,
    );
  }

  const found = currentMove();
  const crouch = found?.[1].stance === 'crouch' || animName === 'crouch' || animName === 'guardLow';
  const f = data.fighter;
  rect([-f.width / 2, 0, f.width, crouch ? f.crouchHeight : f.height], 'rgba(80,255,120,0.8)');
  if (frame?.hurt) rect(frame.hurt, 'rgba(80,255,120,1)', 'rgba(80,255,120,0.15)', 2);

  if (found) {
    const [, move] = found;
    move.hits.forEach((h, i) => {
      const active = frameIdx >= h.frames[0] && frameIdx <= h.frames[1];
      const selected = i === selectedHit;
      if (active)
        rect(
          h.box,
          selected ? '#ff4646' : 'rgba(255,70,70,0.8)',
          'rgba(255,70,70,0.3)',
          selected ? 2 : 1,
        );
      else if (selected) rect(h.box, 'rgba(255,200,60,0.5)');
    });
    const p = move.projectile;
    if (p && frameIdx === p.atFrame) {
      const [px, py] = toScreen(p.offset[0], p.offset[1]);
      ctx.fillStyle = '#ffe066';
      ctx.fillRect(px - 6, py, 13, 1);
      ctx.fillRect(px, py - 6, 1, 13);
      rect([p.offset[0] + p.box[0], p.offset[1] + p.box[1], p.box[2], p.box[3]], '#ffe066');
    }
  }

  // Anchor (feet).
  ctx.fillStyle = '#ffff00';
  ctx.fillRect(ox - 5, oy, 11, 1);
  ctx.fillRect(ox, oy - 5, 1, 11);

  if (drag) {
    const b = dragBox(drag);
    rect(b, tool === 'hit' ? '#ff4646' : '#50ff78', undefined, 2);
  }
}

function dragBox(d: { x0: number; y0: number; x1: number; y1: number }): Box {
  const x = Math.min(d.x0, d.x1);
  const y = Math.min(d.y0, d.y1);
  return [x, y, Math.max(1, Math.abs(d.x1 - d.x0)), Math.max(1, Math.abs(d.y1 - d.y0))];
}

/* ---------------- Input ---------------- */

view.addEventListener('mousedown', (e) => {
  if (tool === 'none') return;
  const [x, y] = toWorld(e.offsetX, e.offsetY);
  drag = { x0: x, y0: y, x1: x, y1: y };
});
view.addEventListener('mousemove', (e) => {
  if (!drag) return;
  [drag.x1, drag.y1] = toWorld(e.offsetX, e.offsetY);
  draw();
});
window.addEventListener('mouseup', () => {
  if (!drag) return;
  const b = dragBox(drag);
  drag = null;
  const frame = frames()[frameIdx];
  const move = currentMove()?.[1];
  if (tool === 'hurt' && frame) frame.hurt = b;
  if (tool === 'hit' && move?.hits[selectedHit]) (move.hits[selectedHit] as HitDef).box = b;
  buildPanel();
  touch();
});

window.addEventListener('keydown', (e) => {
  const typing = (e.target as HTMLElement).tagName === 'INPUT';
  if ((e.ctrlKey || e.metaKey) && e.key === 's') {
    e.preventDefault();
    void save();
    return;
  }
  if (typing) return;
  if (e.key === ',') setFrame(frameIdx - 1);
  else if (e.key === '.') setFrame(frameIdx + 1);
  else if (e.key === ' ') {
    e.preventDefault();
    togglePlay();
  } else if (e.key.startsWith('Arrow')) {
    const frame = frames()[frameIdx];
    if (!frame) return;
    e.preventDefault();
    const step = e.shiftKey ? 4 : 1;
    if (e.key === 'ArrowLeft') frame.ax += step;
    if (e.key === 'ArrowRight') frame.ax -= step;
    if (e.key === 'ArrowUp') frame.ay += step;
    if (e.key === 'ArrowDown') frame.ay -= step;
    buildPanel();
    touch();
  }
});

function togglePlay(): void {
  playing = !playing;
  $('play').textContent = playing ? 'Pause' : 'Play';
  playTick = 0;
}

/** Plays the animation at game speed: moves by their durations, loops by fps. */
function tickPlayback(): void {
  if (playing && data) {
    playTick++;
    const move = currentMove()?.[1];
    const n = frames().length;
    if (move && n) {
      const total = move.durations.reduce((a, b) => a + b, 0);
      let t = playTick % total;
      let i = 0;
      while (i < move.durations.length - 1 && t >= (move.durations[i] ?? 1))
        t -= move.durations[i++] ?? 1;
      if (i !== frameIdx) setFrame(i);
    } else if (n) {
      const fps = data.sheet.anims[animName]?.fps ?? 10;
      const i = Math.floor((playTick * fps) / 60) % n;
      if (i !== frameIdx) setFrame(i);
    }
  }
  requestAnimationFrame(tickPlayback);
}

fighterSel.addEventListener('change', () => {
  if (dirty && !confirm('Discard unsaved changes?')) {
    fighterSel.value = data?.fighter.id ?? '';
    return;
  }
  void loadFighter(fighterSel.value);
});
animSel.addEventListener('change', () => selectAnim(animSel.value));
$('prev').addEventListener('click', () => setFrame(frameIdx - 1));
$('next').addEventListener('click', () => setFrame(frameIdx + 1));
$('play').addEventListener('click', togglePlay);
$('save').addEventListener('click', () => void save());
zoomInput.addEventListener('input', draw);
window.addEventListener('resize', draw);
window.addEventListener('beforeunload', (e) => {
  if (dirty) e.preventDefault();
});

void loadList().catch((e: unknown) => setStatus(`Editor needs "npm run dev": ${String(e)}`, 'err'));
requestAnimationFrame(tickPlayback);
