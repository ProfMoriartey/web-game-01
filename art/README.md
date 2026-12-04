# Art workspace

| Folder                         | What goes here                                                 | In git?                            |
| ------------------------------ | -------------------------------------------------------------- | ---------------------------------- |
| `art/raw/`                     | Images straight from the image model (large strips on magenta) | No (too big); keep your own backup |
| `art/frames/<fighter>/<anim>/` | Game-size frames `01.png`, `02.png` … plus `anim.json`         | Yes                                |

## From a prompt to the game

1. Pick a piece in `docs/ART_PROMPTS.md` (or `docs/COMFYUI_PROMPTS.md` for ComfyUI, which makes one image per frame and joins them), make it with the image model, save it as `art/raw/<name>.png` (e.g. `art/raw/gon_idle.png`).
2. Cut, clean and shrink the strip into frames:
   ```bash
   npm run sprites:slice -- art/raw/gon_idle.png gon idle --frames 6 --fps 6 --loop
   ```
   The first strip you slice for a fighter sets their scale from their height (`PLAN.md` section 5.7) and saves it in `art/frames/<fighter>/scale.json`; later strips reuse it so the fighter stays the same size. Use `--projectile` for thrown objects (anchor at the centre).
3. Optional: touch up the frames in Aseprite (stray pixels, palette). Keep each frame's canvas size.
4. Pack them into the game atlas:
   ```bash
   npm run sprites:pack -- gon
   ```
   Animations without new art keep their placeholder frames, so you can replace art one animation at a time.
5. Run `npm run dev`, open `http://localhost:5173/editor.html`, check anchors, frame timing and hitboxes, and save.

Animation names a fighter needs: `idle`, `walk`, `dash`, `backdash`, `crouch`, `jump` (4 frames: squat, rising, peak, falling), `guard`, `guardLow`, `hit` (2), `launched` (3: rising, peak, falling), `down`, `getup`, `win`, one per move (named after the move id, e.g. `heavy`, `specialF`, with one frame per move frame), and one per projectile (`<moveId>_projectile`).
