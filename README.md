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

Press <kbd>`</kbd> in game to toggle the debug readout (FPS, ticks per second, tick count).

## Status

M0 (project setup) done. Next: M1, engine core.
