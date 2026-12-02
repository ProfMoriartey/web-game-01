# Handover

The running record of where the project stands. Update it at the end of every work session: what changed, what's next, what's blocked.

## Current state

- **Phase:** M2 code done. Gon vs Killua plays with script-drawn placeholder sprites on a scrolling placeholder Heavens Arena, with projectiles, per-frame hurtboxes, training mode and a frame/hitbox editor. Only the real art is missing.
- **Current milestone:** M2 art (owner) in parallel with M3 code, feel and match flow (see `PLAN.md` section 6)
- **Last updated:** 2026-12-02

## Next steps

1. Art (owner): make the M2 strips in `ART_PROMPTS.md`, starting with `gon_ref_sheet` / `killua_ref_sheet`, then `gon_idle`. Follow `art/README.md` to slice and pack; each strip can go in on its own.
2. M3: screen shake, better hit sparks, sound effects and the music pipeline (original chiptune rendered to `.ogg`).
3. M3: throws and throw techs (Grab button), guard gauge, rounds with a 99-second timer, KO and win screens.
4. M3: title screen, menus, character select and versus screen.
5. Before M5: decide hosting and TURN for online tests.

## Decisions

| Date | Decision | Why |
| --- | --- | --- |
| 2026-12-02 | Own engine in TypeScript + Vite + Canvas 2D, no game framework | Rollback needs a deterministic simulation we fully control |
| 2026-12-02 | Fixed 60 Hz tick, integer fixed-point state (256 units per pixel) | Identical results on both players' machines |
| 2026-12-02 | 640×360 internal resolution | DS-style pixel look |
| 2026-12-02 | 6 buttons: Light, Heavy, Special, Grab, Hatsu, Max Hatsu | One shared scheme for every fighter |
| 2026-12-02 | Nen system: 3-stock aura bar, Ren, Ko, Ken, Zetsu, Hatsu | Our own identity on top of a standard fighter |
| 2026-12-02 | Starter roster: Gon, Killua, Kurapika, Leorio, Hisoka, Chrollo, Uvogin, Netero | Covers all six Nen types and the main archetypes |
| 2026-12-02 | Art from image model prompts in `ART_PROMPTS.md`, cleaned in Aseprite | Faithful to the 2011 anime, consistent pipeline |
| 2026-12-02 | Reference game studied for design and numbers only; no code or art copied | All code and art in this repo is our own |
| 2026-12-02 | Private and non-commercial | Not published, never monetised |
| 2026-12-02 | Game name: hunter-px-hunter | Chosen by the owner |
| 2026-12-02 | Per-fighter height and width, same pixel scale as the reference (about 50–96 px) | Keeps anime proportions; size changes hurtboxes and pushboxes too |
| 2026-12-02 | Whole-number canvas scaling when the window is at least 640×360 | Every game pixel the same size on screen |
| 2026-12-02 | After a stall longer than 5 ticks, drop the backlog instead of fast-forwarding | No sudden burst of game time after a tab switch |
| 2026-12-02 | Music: original chiptune composed in code and rendered to `.ogg` (M3) | Owner approved; no licensing issues |
| 2026-12-02 | `step(state, inputs, roster)` mutates state in place and returns events; rollback clones first | Fast, and snapshots are a plain `structuredClone` |
| 2026-12-02 | Input buffer counts only ticks outside hitstop | Presses during hitstop always come out after it |
| 2026-12-02 | Key presses are latched until the next tick reads them | A tap shorter than 16 ms is never lost |
| 2026-12-02 | Blocking: hold away from the attacker; lows need crouch, air attacks need standing | Standard fighter rules |
| 2026-12-02 | Damage scaling `max(30, 100 - 12 × hits so far)` %, juggle gravity +0.03 px per juggle hit | Matches the reference; stops infinites |
| 2026-12-02 | Any air hit, launcher or knockdown hit sends the target airborne; landing = knockdown | Simple, readable juggle rules |
| 2026-12-02 | Bitmap 5×7 pixel font for all in-game text | Browser text is anti-aliased and looks blurry when the canvas is scaled up |
| 2026-12-02 | Fighter data and sprite sheets in JSON, validated on load | The editor can save them; mistakes show the exact field |
| 2026-12-02 | Move frame i = animation frame i; timing comes from the move's durations | One source of truth for what you see and what hits |
| 2026-12-02 | Extra hurtboxes live per sprite frame in the sheet | Limbs can be hit where they are drawn |
| 2026-12-02 | One projectile per fighter at a time; opposing projectiles cancel | Standard; keeps zoning in check |
| 2026-12-02 | Heavens Arena is 900 px wide; fighters at most 560 px apart; camera follows their midpoint | Room to move, both fighters always on screen |
| 2026-12-02 | Own PNG encode/decode, no image dependencies | Art scripts run with plain Node |
| 2026-12-02 | Raw image-model output (`art/raw/`) is not committed; game-size frames (`art/frames/`) are | Raw strips are large |

## Session log

### 2026-12-02: M2 first playable (code)
- Pixel font (`src/render/pixelFont.ts`) replaces all browser text: sharp at any scale.
- Fighter data moved to `src/data/fighters/*.json`; `src/data/validate.ts` checks fighters and sheets on load with field-level messages.
- Sprite sheets (`src/data/sprites/*.json` + `public/sprites/*.png`), `SpriteBank` loader, `pickAnim` maps states and move frames to animation frames, mirrored drawing for facing left.
- Simulation: projectiles (spawn frame, offset, speed, deceleration, life, multi-hit with re-hit delay, blockable, clash), per-frame hurtboxes from the sheet, stage width in state, max separation 560 px.
- Gon: Jajanken Paper projectile (`specialN`). Killua: yo-yo that goes out and returns (`specialN`, hits up to twice).
- Placeholder Heavens Arena: parallax spotlights, crowd, screens, barrier wall, tiled ring; camera follows the fighters' midpoint.
- Training mode (key 9): health refills when a combo ends; damage, combo and frame advantage readout.
- Scripts: `make-placeholder-sprites.ts` (mannequin art whose attacks reach exactly to their hitboxes), `slice-strip.ts`, `pack-sprites.ts`; shared PNG and packing helpers in `scripts/lib/`.
- Editor (`editor.html`, `src/editor/main.ts`) with dev-server save endpoints in `vite.config.ts`; checked in a browser by drawing and saving a hitbox.
- Tests: 78 passing (projectiles, clash, limb hurtboxes, stages and camera, validator, sheet consistency, animation mapping, font). Bugs found by tests and fixed: projectile clash used pixel sizes in fixed-point space; yo-yo pushed the target out of reach of its return.

### 2026-12-02: M1 engine core
- Simulation in `src/sim/`: fixed-point helpers (256 units per pixel), seeded PRNG, FNV-1a state hash, plain-data `GameState`.
- `step()` (`src/sim/step.ts`): hitstop, input recording, facing, control, physics, pushbox separation, corner pushback transfer, simultaneous hit detection (trades), timers. Modes: idle, walk, crouch, dash, backdash, jumpSquat, air, landing, move, hitstun, blockstun, launched, knockdown, getup, ko.
- Input (`src/sim/input.ts`): 10-bit button mask, numpad directions relative to facing, 6-tick buffer, double-tap dash, quarter-circle motions.
- Devices (`src/input/`): default keys for both players, remappable bindings saved in `localStorage`, gamepad support (standard mapping, D-pad and stick).
- Data (`src/data/fighters/`): Gon and Killua as box fighters with real sizes and 12 placeholder moves each; compiled to fixed-point at startup.
- Renderer and match scene: boxes, active hitboxes, hit flash, block tint, sparks, health bars, combo counter, debug panel with state and frame data (startup/active/recovery).
- Temporary: a KO resets the match after 2 seconds (rounds come in M3).
- Tests: 62 passing, including a 10,000-tick determinism check, a snapshot-restore-replay (rollback) check, and an all-integers state check. Lint, type-check, format and build clean.
- Browser check: walked both fighters together, blocked a jab, landed a heavy; found and fixed lost short taps (now latched), and moved the FPS readout off the health bar.

### 2026-12-02: M0 project setup
- Vite 8 + TypeScript 6 (strict) project; ESLint 10 with typescript-eslint, Prettier, Vitest.
- ESLint blocks `Math.random`, `Date.now` and `performance.now` inside `src/sim/`, to protect determinism.
- `FixedStepClock` (`src/app/fixedStep.ts`): accumulator at 1000/60 ms, at most 5 ticks per frame, small tolerance for float rounding.
- `GameLoop` (`src/app/loop.ts`): runs `update` per tick and `render` per frame on `requestAnimationFrame`, resets the clock when the tab becomes visible.
- `setupScreen` / `fitScreen` (`src/render/screen.ts`): 640×360 canvas, smoothing off, whole-number scaling.
- Debug readout (FPS, TPS, tick), toggled with the backquote key; on by default in dev.
- Placeholder test scene: a box moving 3 px per tick.
- 16 tests pass (clock at 30–240 Hz displays, catch-up cap, reset, scaling, rate counter). Lint, type-check, format and build all clean.
- Checked in a headless browser: FPS 60, TPS 60, 180 ticks after 3 seconds, canvas shown at 2× (1280×720), no console errors.
- Added fighter sizes (`PLAN.md` section 5.7, `ART_PROMPTS.md`), the game name, and run instructions in the README.

### 2026-12-02: Planning
- Studied the reference browser fighter: architecture, combat rules, move data format, netcode settings.
- Wrote `PLAN.md`: goals, stack, architecture, systems spec, Nen system, roster, stages, milestones M0–M7, art pipeline, conventions.
- Wrote `ART_PROMPTS.md`: shared style rules and prompts for all M2–M4 art for Gon, Killua, the Heavens Arena stage, hit sparks and the HUD frame.
- Started this handover file.

## Open questions

1. Online testing (M5): where to host a private copy, and whether to pay for a TURN relay.

## Known issues

- Grab, Hatsu and Max Hatsu buttons are read but do nothing yet (throws in M3, Nen in M4).
- All sprites are script-drawn placeholders until the art arrives.
- Frame advantage for projectiles hit from far away reads large (it measures recovery, not distance); fine for now.
- The editor can't add or remove sprite frames; that happens through the slice and pack scripts.
