# hunter-px-hunter

A 2D browser fighting game set in the Hunter x Hunter world: pixel art faithful to the 2011 anime, Street Fighter style combat with a Nen system, local versus and online play with rollback netcode.

Private, non-commercial fan project. Hunter x Hunter belongs to Yoshihiro Togashi and Shueisha; this project is not affiliated with them.

## Docs

- [Plan](docs/PLAN.md): goals, stack, architecture, game systems, milestones
- [Handover](docs/HANDOVER.md): current state, next steps, decisions, session log
- [Art prompts](docs/ART_PROMPTS.md): every art piece with its prompt and status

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

Gamepads work too (1st pad is player 1). In the dev build, <kbd>`</kbd> toggles debug (boxes, states, frame data, FPS) and <kbd>0</kbd> resets the match.

## Status

M1 (engine core) done: two box fighters, Gon and Killua, are playable locally. Next: M2, first playable with real sprites.
