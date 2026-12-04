# Project plan

Game name: **hunter-px-hunter**.

A 2D one-on-one fighting game set in the Hunter x Hunter world, played in the browser. Pixel art faithful to the 2011 anime, Street Fighter style mechanics, local versus, and online play with rollback netcode.

This is a private, non-commercial project. It will not be published or monetised.

---

## 1. Goals

1. A fighter that feels tight and responsive at 60 frames per second, in any modern browser.
2. Characters and moves faithful to the anime, built around a Nen system.
3. Every fighter defined as data, so adding one never needs engine changes.
4. Local versus first, then online versus with rollback netcode.

Out of scope for now: accounts, ranked play, tournaments, replays, mobile touch controls.

## 2. Reference game

We studied a browser fighter with the gameplay we want (a 640×360 canvas, DS-style pixel art, 6 buttons, rollback netcode). We match its **design and numbers**, but every line of code and every piece of art in this repo is our own. Nothing is copied from it.

Reference values to start tuning from:

| Area | Reference value |
| --- | --- |
| Internal resolution | 640 × 360, nearest-neighbour scaling |
| Tick rate | Fixed 60 ticks per second |
| Fighter height | About 60–80 px for most; giants up to about 120 px |
| Health | 880–1,250 (median about 1,000) |
| Walk speed | 1.0–2.1 px per tick |
| Dash | About 4.6 px per tick |
| Jump | vx about 2.3, vy about 7.2, gravity about 0.36 |
| Hitstop | 4–24 ticks |
| Combo damage scaling | Each hit after the first is 12% weaker, floor 30% |
| Guard gauge | 100 points; max ultimates break guard |
| Meter | 0–200 (2 bars); ultimate costs 100, max ultimate 200 |
| Rounds | Best of 3 |
| Online | 2 ticks input delay, up to 8 ticks rollback, checksums |

## 3. Stack

| Layer | Choice | Why |
| --- | --- | --- |
| Language | TypeScript (strict) | Type-safe move data and engine code |
| Build and dev server | Vite | Fast reload, simple static build |
| Package manager | npm | Default with Node, nothing extra to install |
| Runtime | Node 20 or newer (for tooling only) | Vite and Vitest need it |
| Rendering | Canvas 2D, 640×360, `imageSmoothingEnabled = false` | Pixel-perfect, no engine overhead |
| Simulation | Own engine, fixed 60 Hz step, integer fixed-point math (256 units per pixel) | Required for rollback: both players must compute identical results |
| Randomness in the simulation | Seeded integer PRNG stored in game state | `Math.random` would break rollback |
| Audio | Web Audio API, `.ogg` files | Low latency, one context |
| Music and sound | Original chiptune and sound effects, composed as note data and synthesized by `scripts/make-audio.ts` (`npm run audio`), encoded with ffmpeg to `.ogg` plus `.mp3` for browsers without Ogg | No licensing issues; easy to tweak and re-render |
| Input | Keyboard + Gamepad API, packed into a button bitmask per tick | Same input shape offline and online |
| Online | WebRTC data channels via PeerJS; own signalling server and coturn TURN relay on the home server | Peer-to-peer, no game server needed; relay only as fallback |
| Tests | Vitest | Determinism, frame data and input buffer tests |
| Lint and format | ESLint + Prettier | Consistent code |
| Art tools | An image model (prompts in `ART_PROMPTS.md`), our own slice and pack scripts (`scripts/`), Aseprite for touch-ups | See section 7 |
| Data | Fighters and sprite sheets as JSON in `src/data/`, validated on load | Editable by the in-browser editor |
| Hosting (private) | `npm run preview` locally, or a private static host later | The game is a static site |

No game framework (Phaser, Pixi and so on). Their physics and timing are not deterministic, and a fighter needs full control over every tick.

## 4. Architecture

```
Input (keyboard, gamepads)
   │  button bitmask per player per tick
   ▼
Input source ── local: read devices
             └─ online: RollbackSession (predict, rewind, resimulate) ◄──► PeerJS / WebRTC
   │
   ▼
Simulation  step(state, inputs) -> state      (pure, deterministic, fixed-point)
   │   reads: fighter data (stats, moves, frame data)
   ▼
Renderer    draw(state)                       (canvas, sprites, stage, HUD, effects)
Audio       plays sound events emitted by step()
```

Rules that keep this working:

1. `step()` is a pure function of `(state, inputs)`. No clock, no DOM, no network, no `Math.random`, no floats in stored state.
2. State is plain data that can be cloned cheaply (for rollback snapshots) and hashed (for desync checks).
3. The renderer only reads state; it never changes it.
4. Sound and visual effects come out of `step()` as events, so a rollback does not replay a sound twice.

### Planned folders

```
src/
  main.ts              boot, canvas setup, scaling
  app/                 fixed-step loop, scene manager
  input/               keyboard, gamepad, bindings, input buffer
  sim/                 game state, step(), fighter state machine, hit detection, rounds
  sim/math/            fixed-point helpers, seeded PRNG, hashing
  data/fighters/       one file per fighter (stats, animations, moves)
  data/stages/         stage definitions
  render/              sprites, atlas drawing, stage, HUD, effects, debug boxes
  audio/               sound loading and playback
  net/                 rollback session, PeerJS transport, lobby codes
  scenes/              title, menus, character select, versus, match, results
  tools/               in-browser frame and hitbox editor (dev only)
public/
  sprites/             atlases (PNG) and frame tables (JSON)
  stages/  audio/  ui/
docs/
  PLAN.md  HANDOVER.md  ART_PROMPTS.md
tests/
```

## 5. Game systems spec

### 5.1 Controls

| Button | Player 1 | Player 2 | Role |
| --- | --- | --- | --- |
| Directions | W A S D | Arrow keys | Walk, jump, crouch; hold back to block |
| Light (L) | C | J | Fast pokes, chain into each other |
| Heavy (H) | V | K | Slower hits; direction picks the version |
| Special (S) | B | L | Signature moves; direction picks 1 of 5 |
| Grab (G) | F | U | Throw; beats blocking up close |
| Hatsu (U) | G | I | Ultimate, costs 1 stock |
| Max Hatsu (M) | H | O | Max ultimate, costs 2 stocks |

Gamepads work by default. Every key can be remapped. Quarter-circle motions (↓↘→) work as an alternative to plain directions for specials. Inputs are buffered for 6 ticks.

### 5.2 Move slots (every fighter fills these)

- Standing: `lightA → lightB → lightC`, `lightUp`, `heavy`, `heavyFwd`, `heavyBack`, `heavyUp`
- Crouching: `crouchLight` (low), `crouchHeavy` (low, knockdown)
- Air: `airLight`, `airHeavy`, `airSpecial`
- Specials: `specialN`, `specialF`, `specialB`, `specialU`, `specialD`
- Nen: `ko`, `hatsu`, `maxHatsu`
- Throws: `grab`, `grabBack`

### 5.3 Move data format

```ts
specialF: {
  name: 'Jajanken: Rock',
  kind: 'special',            // normal | special | hatsu | throw
  stance: 'stand',            // stand | crouch | air
  anim: 'rock',
  durations: [6, 4, 3, 3, 4, 8, 10], // ticks per animation frame
  motion: [[1, 3.0, 0]],      // [frame, vx, vy]
  hits: [{
    frames: [3, 4],           // active animation frames
    box: [10, 20, 40, 30],    // x, y, w, h relative to the fighter
    damage: 110, guard: 'mid', hitstun: 24, blockstun: 16,
    push: 20, hitstop: 12, knockdown: true, launch: [3, 4], spark: 'impact', shake: 4,
  }],
  chain: [],                  // moves this can cancel into
  cancelable: true,
  invuln: [0, 2],             // invincible frames
  cost: 0,                    // aura cost
  fx: [[3, 'fx_rock_burst', 40, 30]],
  sfx: 'heavyHit',
}
```

Frame data falls out of `durations`: startup is the ticks before the first active frame, active is the hit's `frames`, recovery is the rest.

### 5.4 Core rules

- **Chains:** normals cancel into the moves listed in `chain`; normals cancel into specials; specials cancel into Hatsu.
- **Damage scaling:** `max(30, 100 − 12 × (hit − 1))` percent.
- **Guard:** high, mid, low. Lows must be blocked crouching, air attacks standing. 100-point guard gauge; at 0 the fighter is guard-crushed and dizzy.
- **Juggles:** `launch` puts the target in the air; a juggle counter adds extra gravity each hit to stop infinites.
- **Throws:** unblockable, short range, can be teched with Grab inside a 7-tick window. Back throw swaps sides.
- **Knockdown and wake-up:** fixed get-up time with brief invincibility.
- **Rounds:** 99-second timer, best of 3, red recoverable health shown behind real health.

### 5.5 Nen system (our twist)

| Mechanic | Input | Effect |
| --- | --- | --- |
| Aura bar | Passive | 0–300 (3 stocks of 100). Hitting gains half the damage dealt, getting hit a third; blocking gains a little |
| Ren | Hold Special + Grab | Charges 2 aura per tick; the fighter can't act and can be hit or thrown |
| Ko | Heavy + Special, needs 1 stock | Spends every full stock; damage × stocks spent; breaks guard if blocked. Afterwards Zetsu for 120 ticks: no aura gain, +25% damage taken |
| Ken | Hold Heavy + Grab | Full guard from any direction (highs, lows, cross-ups) with half the guard loss; drains 1 aura per tick; throws still work |
| Hatsu | Hatsu button, 1 stock | Character ultimate with cut-in and a 50-tick screen freeze |
| Max Hatsu | Max Hatsu button, 2 stocks | Stronger ultimate (70-tick freeze), every hit breaks guard |

Chords: pressing the second button up to 3 ticks after the first still counts (the single-button move that started is cancelled). Normals and specials that connect can cancel into Ko, Hatsu or Max Hatsu. Ken was planned as back + Grab, but that is the back throw, so it moved to Heavy + Grab.

Nen types shape each fighter's style: Enhancer = rushdown with armor, Transmuter = mix-ups and status effects, Emitter = zoning, Conjurer = setups and summons, Manipulator = traps and control, Specialist = rule-breakers.

### 5.6 Roster

Character select shows four rows of six: Hunters, the Phantom Troupe (two rows), then the Chimera Ants (with Hisoka and Kalluto, the Troupe's later members, at the start of that row).

| # | Fighter | Nen type | Archetype | Signature mechanic |
| --- | --- | --- | --- | --- |
| 1 | Gon | Enhancer | Rushdown | Jajanken: Rock, Scissors, Paper |
| 2 | Killua | Transmuter | Speed, mix-up | Godspeed state, electric stun |
| 3 | Kurapika | Conjurer / Specialist | All-rounder | Chains; Emperor Time drains health |
| 4 | Leorio | Emitter | Zoner | Warp punch at the opponent's position |
| 5 | Hisoka | Transmuter | Trap and control | Bungee Gum tag, then pull |
| 6 | Chrollo | Specialist | Copycat | Skill Hunter: borrow the opponent's last special |
| 7 | Uvogin | Enhancer | Grappler | Big Bang Impact, armored heavies |
| 8 | Netero | Enhancer | Veteran | Hyakushiki Kannon |
| 9 | Bisky | Transmuter | Small powerhouse | Cookie-chan heals; True Form armored power-up |
| 10 | Nobunaga | Enhancer | Swordsman | Long reach; En: Iai Stance counter |
| 11 | Feitan | Transmuter | Speed, counter | Pain Packer counter; Rising Sun |
| 12 | Machi | Transmuter | Control | Nen thread tag and pull; Nen Stitch heals |
| 13 | Phinks | Enhancer | Brawler | Arm Spin power-up before Ripper Cyclotron |
| 14 | Shalnark | Manipulator | Control | Antenna tag and pull; Auto Pilot armored power-up |
| 15 | Franklin | Emitter | Giant zoner | Double Machine Gun multi-hit bullets, armored heavies |
| 16 | Shizuku | Conjurer | Mid-range | Blinky pulls opponents in |
| 17 | Pakunoda | Specialist | Zoner | Revolver and Memory Bomb bullets |
| 18 | Bonolenov | Conjurer | Power-up | Battle Cantabile power-up; Jupiter |
| 19 | Kortopi | Conjurer | Copycat | Gallery Fake: copies the opponent's last special |
| 20 | Kalluto | Manipulator | Zoner | Paper confetti that floats and lands on the opponent |
| 21 | Neferpitou | Specialist | Speed | Pounce; Doctor Blythe heals; Terpsichora armored power-up |
| 22 | Shaiapouf | Manipulator | Counter, zoner | Spiritual Message counter; Beelzebub swarm |
| 23 | Youpi | Transmuter | Giant grappler | Armored heavies; Rage armored power-up |
| 24 | Meruem | Specialist | Boss, all-rounder | Tail reach; Aura Synthesis power-up; Arcade's final boss |

### 5.7 Fighter sizes

Every fighter has their own body size, following the anime. Height and build set the sprite size **and** the gameplay boxes: a taller fighter is easier to hit with high attacks, a wider one is easier to hit and pushes harder, a short one ducks under some attacks.

Sizes are in game pixels at 640×360. The reference game sits at about 60 px for an average adult and about 80–120 px for giants, so we use the same scale.

| Fighter | Height | Crouch height | Body width | Build |
| --- | --- | --- | --- | --- |
| Gon | 50 | 34 | 12 | Short, compact (12-year-old) |
| Killua | 51 | 34 | 11 | Short, slim (12-year-old) |
| Netero | 54 | 38 | 13 | Short, wiry old man |
| Kurapika | 62 | 42 | 11 | Average height, slim |
| Chrollo | 65 | 44 | 12 | Average height, lean |
| Hisoka | 72 | 48 | 13 | Tall, lean |
| Leorio | 73 | 49 | 14 | Tall, average build |
| Uvogin | 96 | 64 | 26 | Giant, very broad |
| Kortopi | 42 | 28 | 14 | Very short, round |
| Kalluto | 47 | 31 | 10 | Short, slim child |
| Bisky | 48 | 32 | 11 | Short, small (child-like form) |
| Feitan | 50 | 34 | 11 | Short, slim |
| Machi | 54 | 36 | 11 | Short, slim |
| Shizuku | 55 | 37 | 11 | Short, slim |
| Neferpitou | 60 | 40 | 11 | Average, slim and agile |
| Shalnark | 63 | 42 | 12 | Average, slim |
| Bonolenov | 64 | 43 | 14 | Average, sturdy |
| Meruem | 64 | 43 | 13 | Average, lean but powerful |
| Nobunaga | 65 | 44 | 12 | Average, lean |
| Pakunoda | 66 | 44 | 12 | Tall, slim |
| Phinks | 67 | 45 | 14 | Tall, athletic |
| Shaiapouf | 68 | 46 | 12 | Tall, slender |
| Franklin | 92 | 62 | 28 | Giant, very broad |
| Youpi | 98 | 66 | 30 | Giant, very broad and heavy |

- **Height** is standing height from the feet to the top of the head. It sets the standing hurtbox and how tall the sprite is drawn.
- **Crouch height** is the crouching hurtbox height.
- **Body width** is the pushbox width: how much space the fighter takes up and how close the opponent can get.
- Attack hitboxes and per-frame hurtboxes are set per move in the editor, so long limbs and big weapons can reach farther than the body width.
- New fighters get a row here before their art is made.

Later: Knuckle, Morel, Illumi.

How the signature mechanics work in data:

| Fighter | Mechanic | Data field |
| --- | --- | --- |
| Kurapika | Emperor Time: 600 ticks of +25% damage, losing 1 health every 6 ticks | `install` on Hatsu |
| Leorio | Warp punch appears on the opponent's position after a short delay | `projectile.atTarget` |
| Hisoka | Bungee Gum tags on contact; Bungee Pull (back + Special) drags a tagged opponent in, reeling | `hit.tag`, `pull` |
| Chrollo | Skill Hunter (Special) performs the opponent's last special; without one, a plain strike | `steal` |
| Uvogin | Super armor on heavies and specials: hits hurt but don't interrupt; guard-breaking hits go through | `armor` |
| Netero | Fastest startup in the cast and a long-range Kannon Palm | frame data |
| Nobunaga, Feitan, Shaiapouf | Counter stance (down + Special): a hit landing in its window does no damage and is answered at once with a strong strike. Throws beat it; a whiff is punishable | `counter`, `followUp` |
| Machi, Neferpitou, Bisky | Healing Hatsu: restores health (up to full) for one stock; Meruem's Aura Synthesis heals a little too | `heal` |
| Shalnark, Neferpitou, Youpi, Bisky | Armored power-up: while it lasts, hits hurt but don't interrupt (not while already reeling); guard-breaking hits go through | `install.armor` |
| Phinks, Bonolenov | Power-up on down + Special: a slow wind-up that raises damage for a while | `install` on `specialD` |
| Machi, Shalnark | Tag with a thread or antenna, then pull (back + Special), like Hisoka | `hit.tag`, `pull` |
| Shizuku | Blinky's suction pulls the opponent in instead of pushing them away | negative `push` |
| Kortopi | Gallery Fake copies the opponent's last special, like Chrollo | `steal` |
| Franklin, Pakunoda, Kalluto | Multi-hit bullets and paper; Kalluto's and Machi's Max Hatsu land on the opponent | `projectile.hits`, `atTarget` |

### 5.8 Stages

1. Heavens Arena ring (first stage)
2. Hunter Exam: Trick Tower rooftop
3. York New City night
4. Whale Island shore
5. East Gorteau palace courtyard
6. Phantom Troupe hideout (ruined building, Yorknew)
7. Meteor City
8. Greed Island grasslands
9. Chimera Ant nest in the NGL jungle

Stage width about 560 px of fighting space, scrolling camera clamped to the stage.

## 6. Milestones

Each milestone ends with a playable build and a `HANDOVER.md` update.

### M0: Project setup (done)
- [x] Vite + TypeScript project, strict mode, ESLint, Prettier, Vitest
- [x] Canvas 640×360 scaled to the window, smoothing off
- [x] Fixed-step loop (accumulator at 1000/60 ms) with a debug FPS and tick counter
- **Done when:** `npm run dev` shows a scaled canvas ticking at 60 Hz, and `npm test` passes.

### M1: Engine core (done)
- [x] Fixed-point math, seeded PRNG, state hashing
- [x] Input: keyboard and gamepad to bitmask, remappable bindings, 6-tick buffer, motion detection
- [x] Fighter state machine: idle, walk, dash, backdash, jump, crouch, block, hitstun, blockstun, knockdown, get-up
- [x] Hitbox and hurtbox collision, pushboxes, facing, screen edges
- [x] Two box fighters with placeholder data, debug box overlay
- [x] Determinism test: the same inputs for 10,000 ticks give the same hash
- **Done when:** two coloured boxes can walk, jump, block and hit each other locally.

### M2: First playable (Gon vs Killua) (code done, waiting on art)
- [x] Sprite atlas loader and frame table format (`src/data/sprites/<id>.json` + `public/sprites/<id>.png`)
- [x] Animation playback tied to fighter states and move frames
- [x] Per-frame hurtboxes (an outstretched limb can be hit)
- [x] Projectiles (Gon's Jajanken Paper, Killua's returning yo-yo), one at a time, clashes
- [x] Wider stages with a camera that follows the fighters; fighters can't walk off-screen apart
- [x] Placeholder Heavens Arena stage (drawn in code until the art exists)
- [x] Training mode: health refill, damage, combo count, frame advantage
- [x] Crisp pixel font for all game text
- [x] Fighter data in JSON, checked by a validator on load
- [x] Art tools: placeholder sprite script, strip slicer (magenta removal, scaling, ground line), atlas packer that swaps art in one animation at a time
- [x] In-browser frame and hitbox editor (dev only), saving into the JSON files
- [ ] Real Gon and Killua sprites from `ART_PROMPTS.md`
- [ ] Real Heavens Arena background art
- **Done when:** Gon vs Killua is playable on one keyboard with real sprites.

### M3: Feel and match flow (done)
- [x] Hitstop, screen shake, hit sparks, sound effects
- [x] Music: original chiptune tracks (title, character select, Heavens Arena, victory), composed as note data by `scripts/make-audio.ts` and exported to `.ogg` and `.mp3`
- [x] Combo counter, damage scaling, guard gauge (guard crush and dizzy), juggle limits
- [x] Throws, back throws and throw techs (Grab button; Grab again within 7 ticks breaks it)
- [x] Rounds, 99-second timer, KO, double KO, time over, draws, best of 3, victory poses
- [x] HUD: health with red recent-damage trail, guard gauge, timer, round wins, announcements
- [x] Title screen, main menu, controls screen, character select, versus screen, pause menu, results
- **Done when:** a full best-of-3 local match runs from title to results. Verified in a browser.

### M4: Nen system (done)
- [x] Aura bar with 3 stocks; aura gain from hitting, getting hit and blocking
- [x] Ren (charge), Ko (all stocks, guard break, then Zetsu), Ken (aura full guard)
- [x] Hatsu and Max Hatsu with cut-ins and screen freeze: Gon (Jajanken Rock, Jajanken Barrage), Killua (Narukami projectile, Godspeed: Whirlwind)
- [x] Chord inputs with a 3-tick window; cancels from normals and specials into Ko and Hatsu
- [x] HUD aura gauges, Zetsu and Ken labels, aura glow, new sounds
- **Done when:** both fighters have working Hatsu and Max Hatsu, and Ko or Ken changes how a match plays.

### M5: Online versus (done; needs the home server set up to play across the internet)
- [x] Rollback session: snapshots, prediction, resimulation, 2-tick delay, 8-tick max, clock-drift waits
- [x] PeerJS transport with 6-character lobby codes; reliable and unordered channels; resent inputs survive packet loss
- [x] Checksums every 30 ticks, desync detection, rematch handshake, disconnect handling
- [x] Simulated latency and packet loss for tests, plus an in-game Netplay Test mode (dev builds)
- [x] Online menu, code entry, lobby, online character select, online results
- [x] Home server setup: Docker Compose with Caddy (HTTPS), PeerJS server and coturn (TURN); `docs/HOSTING.md`
- **Done when:** two browsers on different networks play a full match without desyncs. Verified locally between two browsers over WebRTC and under simulated lag; the cross-internet test waits for the home server.

### M6: Starter roster and content (done; real art pending)
- [x] Kurapika, Leorio, Hisoka, Chrollo, Uvogin, Netero with full move lists, Ko, Hatsu and Max Hatsu
- [x] Engine features for their signatures: super armor (Uvogin), attacks that appear at the opponent (Leorio), tag-and-pull (Hisoka), timed power-ups that drain health (Kurapika's Emperor Time), stealing the opponent's last special (Chrollo)
- [x] 4 more stages: Trick Tower, York New City, Whale Island, East Gorteau Palace (placeholder painters), stage select
- [x] CPU opponent with 5 levels (Easy, Normal, Hard, Expert, Hunter); Versus CPU mode
- [x] Arcade mode: 7 CPU fights of rising difficulty on random stages, Netero as the final boss, continues, ending screen
- [x] Music: a theme per stage (5 battle themes in total); new sound effects
- [x] Art prompts for all six fighters and four stages in `ART_PROMPTS.md`
- **Done when:** all 8 fighters and 5 stages are playable offline and online.

### M7: Polish (done)
- [x] Options menu: music and effects volume, sound on/off, screen shake, match length (best of 1, 3 or 5), saved in the browser
- [x] Controls screen with key remapping for both players, reset to defaults
- [x] Frame data tables for every move (`docs/FRAME_DATA.md`, `npm run frame-data`)
- [x] Balance pass with a CPU round robin (`docs/BALANCE.md`, `npm run balance`): reach of tall fighters' normals, Uvogin's armor and health, Leorio's warp punch speed, health and damage for the weaker kits
- [x] Performance check: about 0.02 ms simulation and 0.6 ms drawing per frame (budget 16.7 ms); 2.2 MB build

### M8: Phantom Troupe, Chimera Ants and Bisky (done; real art pending)
- [x] 16 new fighters: Bisky; Nobunaga, Feitan, Machi, Phinks, Shalnark, Franklin, Shizuku, Pakunoda, Bonolenov, Kortopi, Kalluto; Neferpitou, Shaiapouf, Youpi, Meruem (24 in all)
- [x] New mechanics: counter stances, healing Hatsu, armored power-ups, pulling hits
- [x] CPU uses counters, power-ups and heals
- [x] Character select as a 6×4 grid of portrait cards
- [x] Arcade: seven random opponents, then Meruem (Netero if you play Meruem)
- [x] Four new stages with music: Troupe hideout, Meteor City, Greed Island, NGL ant nest
- [x] Art prompts for every new fighter and stage (`ART_PROMPTS.md`, milestone M8)
- [x] Balance round robin across all 24

### Next

1. Real art for all fighters and stages (owner, from `ART_PROMPTS.md`), then a look-and-feel pass with it.
2. Online test across the internet on the home server; tune input delay if needed.
3. Balance from real matches.
4. More fighters if wanted (Knuckle, Morel, Illumi).

## 7. Art pipeline

1. **Prompt:** every art piece has an entry in `docs/ART_PROMPTS.md` with a unique name and a ready-to-use prompt.
2. **Make it:** paste the prompt into an image model. Character frames come out large, side view, on a flat magenta (#FF00FF) background.
3. **Clean it:** in Aseprite, downscale with nearest-neighbour to the target size, remove the background, fix stray pixels, lock to the character's palette.
4. **Pack it:** free-tex-packer packs the frames into `public/sprites/<fighter>.png` plus a JSON frame table.
5. **Wire it:** set anchors and hitboxes in the in-browser editor (`/editor.html`); it saves into the fighter's data file.

The exact commands are in `art/README.md`. Steps 3–4 are done by `npm run sprites:slice` (removes the magenta background, scales the fighter to their height, sets the ground line) and `npm run sprites:pack` (builds the atlas; animations without new art keep their placeholder frames). Aseprite is only needed for touch-ups.
6. **Track it:** mark the piece as done in `ART_PROMPTS.md`.

Targets: each fighter's height and width from section 5.7, a 24-colour palette per fighter, side view facing right (the engine mirrors for the left side). All fighters are drawn at the same pixel scale, so size differences between them stay true to the anime.

## 8. Conventions

- Fighter ids, file names and art names use lower_snake_case (`gon`, `gon_idle_01`, `stage_heavens_arena`).
- One fighter per file in `src/data/fighters/`.
- Every gameplay number lives in data, never inline in the engine.
- Any change to `src/sim/` must keep the determinism test passing.
- `HANDOVER.md` is updated at the end of every work session.

## 9. Open questions

1. Online testing (M5): where to host a private copy so two people on different networks can connect, and whether to pay for a TURN relay (needed when one player is behind a strict router).
