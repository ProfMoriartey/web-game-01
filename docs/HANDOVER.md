# Handover

The running record of where the project stands. Update it at the end of every work session: what changed, what's next, what's blocked.

## Current state

- **Phase:** Planning complete. No code yet.
- **Current milestone:** M0, project setup (see `PLAN.md` section 6)
- **Last updated:** 2026-12-02

## Next steps

1. M0: create the Vite + TypeScript project with ESLint, Prettier and Vitest.
2. M0: 640×360 canvas scaled to the window, smoothing off.
3. M0: fixed-step loop at 60 ticks per second with a debug FPS and tick counter.
4. Art (can start now, in parallel): make `gon_ref_sheet` and `killua_ref_sheet` from `ART_PROMPTS.md`. Every other Gon and Killua prompt builds on those two.

## Decisions

| Date | Decision | Why |
| --- | --- | --- |
| 2026-12-02 | Own engine in TypeScript + Vite + Canvas 2D, no game framework | Rollback needs a deterministic simulation we fully control |
| 2026-12-02 | Fixed 60 Hz tick, integer fixed-point state (256 units per pixel) | Identical results on both players' machines |
| 2026-12-02 | 640×360 internal resolution, about 72 px fighters | DS-style pixel look |
| 2026-12-02 | 6 buttons: Light, Heavy, Special, Grab, Hatsu, Max Hatsu | One shared scheme for every fighter |
| 2026-12-02 | Nen system: 3-stock aura bar, Ren, Ko, Ken, Zetsu, Hatsu | Our own identity on top of a standard fighter |
| 2026-12-02 | Starter roster: Gon, Killua, Kurapika, Leorio, Hisoka, Chrollo, Uvogin, Netero | Covers all six Nen types and the main archetypes |
| 2026-12-02 | Art from image model prompts in `ART_PROMPTS.md`, cleaned in Aseprite | Faithful to the 2011 anime, consistent pipeline |
| 2026-12-02 | Reference game studied for design and numbers only; no code or art copied | All code and art in this repo is our own |
| 2026-12-02 | Private and non-commercial | Not published, never monetised |

## Session log

### 2026-12-02: Planning
- Studied the reference browser fighter: architecture, combat rules, move data format, netcode settings.
- Wrote `PLAN.md`: goals, stack, architecture, systems spec, Nen system, roster, stages, milestones M0–M7, art pipeline, conventions.
- Wrote `ART_PROMPTS.md`: shared style rules and prompts for all M2–M4 art for Gon, Killua, the Heavens Arena stage, hit sparks and the HUD frame.
- Started this handover file.

## Open questions

1. Final game name and logo.
2. Fighter height: about 72 px (DS-like), or larger?
3. Music: original tracks, or silent until later?

## Known issues

None yet.
