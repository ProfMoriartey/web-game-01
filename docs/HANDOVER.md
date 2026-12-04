# Handover

The running record of where the project stands. Update it at the end of every work session: what changed, what's next, what's blocked.

## Current state

- **Phase:** M8 done. The game is feature-complete with placeholder art: 24 fighters (Hunters, the whole Phantom Troupe, the Chimera Ant King and his royal guards, Bisky), 9 stages, Arcade, Versus, Versus CPU, Online, Training, Options with key remapping.
- **Current focus:** real art (owner), the cross-internet online test, then the "Next" list in `PLAN.md`
- **Last updated:** 2026-12-04

## Next steps

1. Owner: make the art from `ART_PROMPTS.md` (reference sheets first, then idle and walk per fighter); slice and pack with `art/README.md`.
2. Owner: set up the home server (`docs/HOSTING.md`) and play one online match across the internet; report ping, rollbacks, any desync.
3. Once real sprites are in: check anchors and hitboxes in the editor, then a look-and-feel pass (hit sparks, cut-ins, stage art).
4. Balance from real matches; `npm run balance` after every data change to catch big swings.
5. More fighters if the owner wants them (Knuckle, Morel, Illumi).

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
| 2026-12-03 | Round flow lives in the simulation (phases intro, fight, ko, timeover, matchEnd) | Both players must agree on it online |
| 2026-12-03 | Inputs are ignored outside the fight phase | No moving during intros or after a KO |
| 2026-12-03 | Throws: separate throwing/thrown states, hold 30 ticks, tech by pressing Grab within 7 ticks; simultaneous grabs tech | Readable, standard throw game |
| 2026-12-03 | Throws can't catch airborne fighters or fighters in hit/block stun | Standard; blockstun stays safe from throws |
| 2026-12-03 | Guard gauge 100, blocked hit costs max(3, damage/6), refills 1/tick after 90 ticks; empty = 90-tick dizzy | Stops endless blocking |
| 2026-12-03 | Time over: higher share of max health wins; equal = draw, nobody scores | Fair across fighters with different health |
| 2026-12-03 | Music and sound effects composed and synthesized by a script, shipped as `.ogg` + `.mp3` | Original, tiny, re-renderable |
| 2026-12-03 | Scene manager reads devices once per tick and gives scenes both menu presses and raw buttons | One read, no lost taps |
| 2026-12-03 | Nen inputs are two-button chords: Ko = Heavy + Special, Ren = Special + Grab, Ken = Heavy + Grab | Ken's planned back + Grab was already the back throw |
| 2026-12-03 | A chord's second button may come up to 3 ticks late and cancels the move the first started | Players never press two buttons on the exact same frame |
| 2026-12-03 | Ken is an aura-powered full guard (any direction, half guard loss) that throws still beat | Gives aura a defensive use with a clear counter |
| 2026-12-03 | Ko spends all full stocks and multiplies damage by them; Zetsu after: no aura gain, +25% damage taken, 120 ticks | High risk, high reward |
| 2026-12-03 | Hatsu screen freeze runs like hitstop (inputs still buffer, clock stops) | Deterministic and fair online |
| 2026-12-03 | Aura gain: half of damage dealt, a third of damage taken; blocking gives a quarter and a sixth | Losing players build meter for comebacks |
| 2026-12-03 | Host on the owner's home server: Caddy (HTTPS) + PeerJS server + coturn, via Docker Compose | Free, private, own relay instead of a paid one |
| 2026-12-03 | TURN refuses to relay into private IP ranges and has bandwidth quotas | Its password ships with the game; protects the home network |
| 2026-12-03 | Online: host is player 1, guest player 2; each plays with their Player 1 controls | Same controls on every machine |
| 2026-12-03 | Inputs go over an unordered, unreliable channel, each message repeating every unconfirmed input | Lost packets cost nothing; no head-of-line blocking |
| 2026-12-03 | Online the match can't pause; the menu only offers to leave while the game runs on | Pausing would freeze the other player |
| 2026-12-03 | The host picks the match seed and sends it with the fighters | Both machines start from identical state |
| 2026-12-03 | PeerJS is loaded only when going online | Keeps the main download small |
| 2026-12-03 | Signature mechanics are generic data fields (armor, atTarget, tag/pull, install, steal) | New fighters reuse them without engine changes |
| 2026-12-03 | Chrollo's stolen move runs with the opponent's move data (`borrow`), projectiles remember whose move made them | Exact copy of the move, deterministic online |
| 2026-12-03 | CPU runs outside the simulation with its own seeded random numbers; levels change reaction, blocking, aggression, combos, anti-air, throw breaks and Nen use | Offline only, easy to tune |
| 2026-12-03 | Arcade: every other fighter once, Netero last (Uvogin for Netero players), levels rising to Hunter | A clear climb with a boss |
| 2026-12-03 | Online matches use a random stage picked by the host (protocol version 2) | Variety without another lobby step |
| 2026-12-03 | Match length option applies offline only; online stays best of 3 | Both machines must agree without another handshake |
| 2026-12-03 | Tall fighters' normals keep 40% of their extra size as extra reach | Full scaling gave Uvogin nearly double Gon's reach (96% CPU win rate) |
| 2026-12-03 | Balance checked with a CPU round robin at Expert; target: nobody far outside 30–70% | A cheap, repeatable guard against big outliers until real players weigh in |
| 2026-12-03 | No performance work needed (0.6 ms of a 16.7 ms frame) | Measured on the busiest stage with the biggest fighter |
| 2026-12-04 | Roster grows to 24: the whole Phantom Troupe (Hisoka and Kalluto both in), Meruem and his three royal guards, Bisky | Owner's request |
| 2026-12-04 | New generic mechanics: counter stances (`counter` + `followUp`), healing (`heal`), armored power-ups (`install.armor`), pulling hits (negative `push`) | Gives the new cast distinct kits without per-fighter engine code |
| 2026-12-04 | Counter stances catch every hit except throws and unblockables; the answer can't be stolen | Throws stay the answer to a stance; keeps Skill Hunter simple |
| 2026-12-04 | Arcade is now 7 random opponents, then Meruem (Netero for Meruem players) | 23 fights in a row would be too long |
| 2026-12-04 | Character select is a 6×4 grid of head-and-shoulders cards | 24 full-body cards don't fit at 640×360 |

## Session log

### 2026-12-04: M8, Phantom Troupe, Chimera Ants and Bisky
- 16 new fighters, built from the shared move template with their own signature moves, sizes and colours: Bisky; Nobunaga, Feitan, Machi, Phinks, Shalnark, Franklin, Shizuku, Pakunoda, Bonolenov, Kortopi, Kalluto; Neferpitou, Shaiapouf, Youpi, Meruem. Placeholder sprites for all.
- Engine: counter stances, healing, armored power-ups, pulling hits; validator checks the new fields (a counter must name an existing move).
- CPU: sometimes answers an attack with a counter stance, winds up power-ups from far away, heals when hurt and far away, and no longer wastes a healing Hatsu in combos.
- Character select is a 6×4 grid; Arcade is 8 fights ending with Meruem.
- Four new stages with their own music: Troupe hideout, Meteor City, Greed Island, NGL ant nest. All 9 stages verified to paint every pixel.
- `ART_PROMPTS.md`: 471 new prompts (16 fighters, 4 stages), milestone M8. `npm run frame-data` now reads the roster from the fighter index.
- Balance, 2208 CPU matches: first run had Youpi at 90% and Feitan, Pakunoda, Kortopi under 22%; after tuning the spread is 30–69% (Uvogin top, Machi bottom). 10 new tests (165 in all).

### 2026-12-04: Stage trail fix
- Fixed fighters leaving a trail on York New and the Palace: both stages left a strip of screen unpainted (rows 240–262 and 200–210), so old frames showed through. The stage painter now clears the whole screen first, and both skies reach down to the wall behind them.

### 2026-12-03: M7 polish
- Options screen (music, effects, sound, screen shake, match length) and Controls screen with live key remapping for both players and reset; saved in the browser. Main menu: Arcade, Versus, Vs CPU, Online, Training, Options.
- `scripts/frame-data.ts` → `docs/FRAME_DATA.md` (startup, active, recovery, damage, guard, on hit, on block for every move).
- `scripts/balance.sim.ts` (`npm run balance`) → `docs/BALANCE.md`. First run: Uvogin 96%, Leorio 80%, Killua 16%. Changes: tall fighters' normal reach, Uvogin armor only on charging moves and less health and damage, Leorio's warp punch slower and weaker, health and damage buffs for Killua, Kurapika, Chrollo and Hisoka, shorter Bungee Pull recovery. CPU fixes: sees warp attacks as threats, only throws projectiles that can reach, uses Bungee Pull. Final: 25–65%.
- Performance: 0.02 ms simulation and 0.6 ms drawing per frame; 2.2 MB build.
- Tests: 155 passing; tests now read fighter health from data instead of fixed numbers.

### 2026-12-03: M6 starter roster and content
- Six new fighters in `src/data/fighters/*.json` (written with a scaling builder, then tuned): Kurapika, Leorio, Hisoka, Chrollo, Uvogin, Netero; roster loads every fighter file automatically in `ROSTER_ORDER`.
- Engine: super armor, target-position projectiles, tags and pulls, installs with health drain, move stealing with merged fighter data, projectiles that remember their source fighter.
- Stages: Trick Tower, York New City, Whale Island, East Gorteau Palace (placeholder painters with parallax); stage select screen; 4 new battle themes and 3 new sounds.
- CPU (`src/cpu/player.ts`): 5 levels; Versus CPU mode; Arcade with ladder, continues and an ending screen; main menu now Arcade, Versus, Vs CPU, Online, Training, Controls, Sound.
- Character select shows all 8 in one row and scales big fighters to fit; versus and results screens too.
- Art prompts for the six fighters (about 28 pieces each) and four stages.
- Tests: 150 passing, including each signature mechanic, every move of every fighter, CPU matches for every fighter, harder levels beating easier ones, block decisions by level, arcade ladder rules. Fixed: the CPU finished queued actions before blocking; easy CPUs retreated (and so blocked) too often.
- Browser: Versus CPU on York New City, all stages, the arcade ladder; no errors.

### 2026-12-03: M5 online versus
- `src/net/rollback.ts`: rollback session (prediction, snapshots, resimulation, stalls past 8 frames, clock-drift waits, checksums every 30 frames, desync detection).
- `src/net/protocol.ts`: message types and validation of everything received from the other player.
- `src/net/loopback.ts`: fake network with latency, jitter and loss (tests and Netplay Test mode).
- `src/net/peer.ts`, `link.ts`, `config.ts`: PeerJS transport (reliable + fast channels), ping, lobby codes, server settings from `VITE_*` variables.
- Scenes: Online menu, code entry (typing and paste), lobby (host code, join with timeout, version check), online character select, online results with rematch; match scene now runs through drivers (local, online, netplay test); online menu doesn't pause.
- Hosting: `deploy/` (Docker Compose, Caddyfile, turnserver.conf, `.env.example`), root `.env.example`, `docs/HOSTING.md`; scripts `peer:local` and `dev:online`.
- Tests: 129 passing, including two sessions staying in sync for 3,000 ticks with lag, jitter and 10% loss, matching an offline replay, stalls, high lag, desync detection, clock alignment, hostile messages and lobby codes.
- Browser: two separate browsers hosted, joined by code, picked fighters and fought over WebRTC with a local signalling server; identical states, no errors. Netplay Test with 100 ms ± 50 ms and 5% loss: 11 rollbacks, deepest 6 frames, no desync.
- Fixed during testing: the ONLINE menu item edit hadn't applied (found by the browser test).

### 2026-12-03: M4 Nen system
- Simulation: aura (0–300), stock events, Ren and Ken modes, Ko (`spendAll`) with Zetsu, guard-breaking hits (`guardBreak`), Hatsu screen freeze (`superFreeze`), aura costs (`cost`), chord detection with a 3-tick window, cancels into Ko and Hatsu.
- Data: Ko, Hatsu and Max Hatsu for Gon (Ko: Rock, Jajanken Rock, Jajanken Barrage) and Killua (Ko: Lightning Palm, Narukami, Godspeed: Whirlwind); aura colours; validator rules for the new fields.
- Presentation: aura glow during Ren, Ken and Nen moves; cut-in banner; aura gauges with stock counts; Zetsu and Ken labels; four new sounds (aura, stock, hatsu, ko strike); controls screen lists the Nen inputs.
- Training keeps aura full (except while Ken drains it).
- Tests: 120 passing. Fixed: chords pressed after a special didn't cancel it; Narukami flew through the target before its third hit.

### 2026-12-03: M3 feel and match flow
- Simulation: round state and rules in `GameState`; intro, fight, KO, double KO, time over, draw, best of 3, match end; victory pose mode; training rules (no clock, health never below 1).
- Throws (`grab`, `grabBack` moves with a `grab` block in data): throwing/thrown modes, tech window, simultaneous-grab tech, back throw swaps sides.
- Guard gauge with guard crush into a dizzy state; refill after a pause.
- New events for sound: swing, grabbed, throw, tech, guardCrush, roundStart, fight, timeover, roundEnd, matchEnd.
- Audio: `scripts/make-audio.ts` (4 songs, 20 effects), `src/audio/audio.ts` (unlocks on first input, panning, music crossfade, mute and volumes saved).
- Scenes: scene manager with fades; title, main menu, controls, character select (two cursors; training picks a dummy), versus, match (HUD, announcements, pause, shake, red damage trail), results (rematch, character select, main menu).
- Tests: 102 passing, including rounds, time over, draws, throws, techs, back throws, guard crush and menu input.
- Browser walkthrough from title to results; fixed a covered head in the placeholder victory pose, the red trail not draining after a KO, and card label overlap.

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

None right now.

## Known issues

- All sprites and stages are script-drawn placeholders until the art arrives.
- Chrollo shows his own special animation while using a stolen move (the stolen move's sprite isn't in his sheet).
- Balance is only checked CPU against CPU; Machi, Pakunoda, Shalnark and Feitan are the weakest in the CPU's hands, Uvogin and Gon the strongest.
- Character descriptions in the M8 prompts are kept to features that are sure; attach anime screenshots as references (step 2 of the prompt guide), especially for the Chimera Ants.
- Frame advantage for projectiles hit from far away reads large (it measures recovery, not distance); fine for now.
- Some older Safari versions can't play Ogg; the game falls back to `.mp3`, which may add a tiny gap at the music loop point.
- Gamepad buttons can't be remapped yet (only keyboard keys can, in Options → Controls).
- Online play hasn't been tested across the internet yet (needs the home server).
- Online, sounds from a frame that gets rolled back have already played; rare and harmless.
- Docker images in `deploy/docker-compose.yml` use their latest tags; pin versions once the setup works.
- The editor can't add or remove sprite frames; that happens through the slice and pack scripts.
