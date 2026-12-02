# Handover

The running record of where the project stands. Update it at the end of every work session: what changed, what's next, what's blocked.

## Current state

- **Phase:** M1 done. Gon and Killua are playable as coloured boxes on one keyboard: walk, dash, backdash, jump, crouch, block high/low, light chains, heavies, launcher, sweep, specials, knockdown and get-up.
- **Current milestone:** M2, first playable with real sprites (see `PLAN.md` section 6)
- **Last updated:** 2026-12-02

## Next steps

1. Art (blocking M2): make `gon_ref_sheet` and `killua_ref_sheet`, then the rest of the M2 rows in `ART_PROMPTS.md`. Put results in `art/raw/`.
2. M2: sprite atlas loader and frame table format (`[x, y, w, h, anchorX, anchorY, hurtbox]`), drawing fighters from atlases.
3. M2: in-browser frame and hitbox editor (dev only) that writes back into the fighter data files.
4. M2: per-frame hurtbox extensions (stretched limbs), animation playback tied to move frames.
5. M2: Heavens Arena stage, training mode (infinite health, frame data readout).
6. Until the art arrives, M2 code can be built and tested against placeholder sprite sheets.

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

## Session log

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
- No projectiles yet; Jajanken Paper and similar moves need them (M2).
- The stage is the fixed 640 px screen; scrolling camera and wider stages come with the first real stage (M2).
- Hurtboxes are plain rectangles from height and width; per-frame hurtboxes come with sprites (M2).
