# hunter-px-hunter

A 2D browser fighting game set in the Hunter x Hunter world: pixel art faithful to the 2011 anime, Street Fighter style combat with a Nen system, local versus and online play with rollback netcode.

Private, non-commercial fan project. Hunter x Hunter belongs to Yoshihiro Togashi and Shueisha; this project is not affiliated with them.

## Docs

- [Plan](docs/PLAN.md): goals, stack, architecture, game systems, milestones
- [Handover](docs/HANDOVER.md): current state, next steps, decisions, session log
- [Art prompts](docs/ART_PROMPTS.md): every art piece with its prompt and status
- [Hosting](docs/HOSTING.md): running the game and online play on a home server
- [Frame data](docs/FRAME_DATA.md): startup, active, recovery and advantage for every move
- [Balance](docs/BALANCE.md): CPU round-robin win rates

## Running it

Needs Node 20 or newer.

```bash
npm install
npm run dev        # dev server at http://localhost:5173
npm test           # unit tests
npm run lint       # lint
npm run build      # type-check and build into dist/
```

### Controls

| Action                                      | Player 1                  | Player 2   |
| ------------------------------------------- | ------------------------- | ---------- |
| Move, jump, crouch, block (hold back)       | W A S D                   | Arrow keys |
| Light / Heavy / Special                     | C / V / B                 | J / K / L  |
| Grab / Hatsu / Max Hatsu (later milestones) | F / G / H                 | U / I / O  |
| Dash / backdash                             | Double-tap forward / back | Same       |

Gamepads work too (1st pad is player 1). <kbd>Enter</kbd> or <kbd>Esc</kbd> pauses a match, <kbd>M</kbd> mutes. Keys can be changed in **Options → Controls**. In menus, Light or <kbd>Enter</kbd> selects and Heavy or <kbd>Esc</kbd> goes back. Training mode (from the main menu) refills health and shows damage, combo and frame advantage. In the dev build, <kbd>`</kbd> toggles debug (boxes, states, frame data, FPS).

### Tools (dev only)

- **Frame and hitbox editor:** run `npm run dev`, open `http://localhost:5173/editor.html`. Step through any animation, drag out hitboxes and hurtboxes, set frame timing, damage and stun, and save straight into `src/data/`.
- **Art pipeline:** `npm run sprites:slice`, `npm run sprites:pack`, `npm run sprites:placeholder`. See `art/README.md`.
- **Online play locally:** `npm run peer:local` in one terminal, `npm run dev:online` in another, then host and join from two browser windows.
- **Frame data and balance:** `npm run frame-data` rewrites `docs/FRAME_DATA.md`; `npm run balance` plays every matchup CPU against CPU and rewrites `docs/BALANCE.md`.
- **Music and sound effects:** `npm run audio` re-renders everything in `public/audio/` from the note data in `scripts/make-audio.ts` (needs ffmpeg).

## Status

Eight milestones done: 24 fighters (Hunters, the Phantom Troupe, the Chimera Ant King and his royal guards), 9 stages, Arcade, Versus, Versus CPU (5 levels), Online, Training and Options. All art is still script-drawn placeholders until the real sprites are made from `docs/ART_PROMPTS.md`.
