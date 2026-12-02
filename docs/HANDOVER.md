# Handover

The running record of where the project stands. Update it at the end of every work session: what changed, what's next, what's blocked.

## Current state

- **Phase:** M0 done. The project builds, tests pass, and a fixed 60 Hz loop runs on a scaled 640×360 canvas.
- **Current milestone:** M1, engine core (see `PLAN.md` section 6)
- **Last updated:** 2026-12-02

## Next steps

1. M1: fixed-point math helpers, seeded PRNG and state hashing in `src/sim/math/`.
2. M1: input layer: keyboard and gamepad to a button bitmask, remappable bindings, 6-tick buffer, motion detection.
3. M1: fighter state machine, boxes and collision, two box fighters using the sizes from `PLAN.md` section 5.7.
4. M1: determinism test (same inputs for 10,000 ticks give the same hash).
5. Art (can start now, in parallel): make `gon_ref_sheet` and `killua_ref_sheet` from `ART_PROMPTS.md`. Every other Gon and Killua prompt builds on those two.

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

## Session log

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

1. Music: original tracks, or no music until later?
2. Online testing (M5): where to host a private copy, and whether to pay for a TURN relay.

## Known issues

None yet.
