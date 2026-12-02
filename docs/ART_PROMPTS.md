# Art prompts

Every art piece in the game has an entry here: a unique name, where it is used, its status, and a prompt ready to paste into an image model.

## How to use

1. Copy the whole prompt of the piece you need.
2. For characters, also attach 2–3 screenshots of that character from the 2011 anime as reference images. That keeps the look exact.
3. Generate a few times and keep the most faithful result.
4. Clean it up as described in `PLAN.md` section 7: remove the magenta background, then downscale with nearest-neighbour until the character's standing height matches the size table below, and fix stray pixels.
5. Save it under the piece's name (for example `gon_idle.png`) in `art/raw/`, and change its status below to **done**.

## Shared rules (already written into every prompt)

- Style: 2D pixel art sprite in the style of Nintendo DS anime fighting games, faithful to the 2011 Hunter x Hunter anime character designs, clean dark outlines, cel shading with 2–3 tones per colour, limited palette.
- Fighters: full body, side view facing right, flat pure magenta (#FF00FF) background, no shadows on the ground, no text, no border.
- Animation strips: frames in one horizontal row, evenly spaced, same scale and same ground line in every frame.

## Character sizes

Every fighter is downscaled to their own height from `PLAN.md` section 5.7, so the cast keeps its anime proportions side by side. Measure the standing idle pose from the feet to the top of the head (hair included).

| Fighter | Standing height in game | Build |
| --- | --- | --- |
| Gon | 50 px | Short, compact |
| Killua | 51 px | Short, slim |
| Netero | 54 px | Short, wiry |
| Kurapika | 62 px | Average, slim |
| Chrollo | 65 px | Average, lean |
| Hisoka | 72 px | Tall, lean |
| Leorio | 73 px | Tall, average |
| Uvogin | 96 px | Giant, very broad |

Prompts mention each character's build so the image model draws the right proportions; the exact pixel height is set when downscaling.

## Status

| Name | Used for | Milestone | Status |
| --- | --- | --- | --- |
| gon_ref_sheet | Gon model sheet, reference for all Gon art | M2 | todo |
| gon_idle | Gon idle loop | M2 | todo |
| gon_walk | Gon walk loop | M2 | todo |
| gon_dash | Gon forward dash | M2 | todo |
| gon_jump | Gon jump arc | M2 | todo |
| gon_crouch | Gon crouch | M2 | todo |
| gon_block | Gon standing and crouching block | M2 | todo |
| gon_hit | Gon hit reactions | M2 | todo |
| gon_knockdown | Gon knockdown and get-up | M2 | todo |
| gon_light_combo | Gon light punches and kick | M2 | todo |
| gon_heavy | Gon heavy attacks | M2 | todo |
| gon_jajanken_rock | Gon special: Rock | M2 | todo |
| gon_jajanken_scissors | Gon special: Scissors | M2 | todo |
| gon_jajanken_paper | Gon special: Paper | M2 | todo |
| gon_win | Gon victory pose | M3 | todo |
| gon_portrait | Gon character select portrait | M3 | todo |
| gon_face_icon | Gon health bar icon | M3 | todo |
| gon_hatsu_cutin | Gon ultimate cut-in | M4 | todo |
| killua_ref_sheet | Killua model sheet, reference for all Killua art | M2 | todo |
| killua_idle | Killua idle loop | M2 | todo |
| killua_walk | Killua walk loop | M2 | todo |
| killua_dash | Killua forward dash | M2 | todo |
| killua_jump | Killua jump arc | M2 | todo |
| killua_crouch | Killua crouch | M2 | todo |
| killua_block | Killua standing and crouching block | M2 | todo |
| killua_hit | Killua hit reactions | M2 | todo |
| killua_knockdown | Killua knockdown and get-up | M2 | todo |
| killua_light_combo | Killua light attacks | M2 | todo |
| killua_heavy | Killua heavy attacks | M2 | todo |
| killua_thunderbolt | Killua special: Thunderbolt | M2 | todo |
| killua_yoyo | Killua special: yo-yo strike | M2 | todo |
| killua_godspeed | Killua Godspeed state and dash | M4 | todo |
| killua_win | Killua victory pose | M3 | todo |
| killua_portrait | Killua character select portrait | M3 | todo |
| killua_face_icon | Killua health bar icon | M3 | todo |
| killua_hatsu_cutin | Killua ultimate cut-in | M4 | todo |
| stage_heavens_arena | First stage background | M2 | todo |
| fx_hit_sparks | Shared hit spark effects | M3 | todo |
| ui_hud_frame | Health and aura bar frame | M3 | todo |

---

## Gon

### gon_ref_sheet
```
Pixel art character model sheet of Gon Freecss from the 2011 Hunter x Hunter anime, exactly matching the anime design: 12-year-old boy, spiky black hair swept upward with dark green tips, large brown eyes, his signature green outfit with green shorts and boots as in the anime. Show four views in one row: front, right side, back, three-quarter. Neutral standing pose. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading with 2-3 tones per colour, limited palette. Flat pure magenta (#FF00FF) background, no text, no shadows.
```

### gon_idle
```
Pixel art sprite animation strip of Gon Freecss from the 2011 Hunter x Hunter anime, exactly matching the anime design. 6 frames in one horizontal row: fighting idle stance, side view facing right, fists raised, knees slightly bent, gentle breathing bounce across the frames, determined expression. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line in every frame. Flat pure magenta (#FF00FF) background, no text, no shadows.
```

### gon_walk
```
Pixel art sprite animation strip of Gon Freecss from the 2011 Hunter x Hunter anime, exactly matching the anime design. 8 frames in one horizontal row: walking forward in fighting stance, side view facing right, a full looping walk cycle with guard up. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line in every frame. Flat pure magenta (#FF00FF) background, no text, no shadows.
```

### gon_dash
```
Pixel art sprite animation strip of Gon Freecss from the 2011 Hunter x Hunter anime, exactly matching the anime design. 6 frames in one horizontal row: fast forward dash, side view facing right, body leaning low and forward, energetic sprint, small dust puffs at the feet. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### gon_jump
```
Pixel art sprite animation strip of Gon Freecss from the 2011 Hunter x Hunter anime, exactly matching the anime design. 5 frames in one horizontal row: crouch before jump, leaving the ground, rising with knees tucked, peak of the jump, falling and landing. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale in every frame. Flat pure magenta (#FF00FF) background, no text, no shadows.
```

### gon_crouch
```
Pixel art sprite animation strip of Gon Freecss from the 2011 Hunter x Hunter anime, exactly matching the anime design. 3 frames in one horizontal row: going from standing into a low crouch, then holding a low crouching fighting stance, side view facing right, fists up. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### gon_block
```
Pixel art sprite sheet of Gon Freecss from the 2011 Hunter x Hunter anime, exactly matching the anime design. 4 frames in one horizontal row: two frames of a standing block with both forearms crossed in front of the face, two frames of a crouching block with arms covering the head. Side view facing right, bracing expression. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### gon_hit
```
Pixel art sprite sheet of Gon Freecss from the 2011 Hunter x Hunter anime, exactly matching the anime design. 4 frames in one horizontal row: light hit recoil to the head, light hit recoil to the body, heavy hit recoil leaning far back, crouching hit recoil. Side view facing right, pained expression. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### gon_knockdown
```
Pixel art sprite animation strip of Gon Freecss from the 2011 Hunter x Hunter anime, exactly matching the anime design. 7 frames in one horizontal row: launched backward through the air, falling, hitting the ground, lying on his back, pushing up, kneeling, standing back up. Side view, head toward the left. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### gon_light_combo
```
Pixel art sprite animation strip of Gon Freecss from the 2011 Hunter x Hunter anime, exactly matching the anime design. 9 frames in one horizontal row: a quick left jab (3 frames), a right straight punch (3 frames), a rising front kick (3 frames). Side view facing right, fast motion lines on the striking limb. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### gon_heavy
```
Pixel art sprite animation strip of Gon Freecss from the 2011 Hunter x Hunter anime, exactly matching the anime design. 10 frames in one horizontal row: a powerful wind-up and lunging straight punch (5 frames), then a jumping uppercut that launches upward (5 frames). Side view facing right, strong motion lines and impact flash on the fist. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### gon_jajanken_rock
```
Pixel art sprite animation strip of Gon Freecss from the 2011 Hunter x Hunter anime, exactly matching the anime design, performing Jajanken Rock. 10 frames in one horizontal row: crouching low and drawing back his right fist while chanting, golden-yellow Nen aura gathering into the fist and glowing brighter each frame, then an explosive forward punch with a huge burst of yellow aura on impact. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### gon_jajanken_scissors
```
Pixel art sprite animation strip of Gon Freecss from the 2011 Hunter x Hunter anime, exactly matching the anime design, performing Jajanken Scissors. 8 frames in one horizontal row: forming two extended fingers, a glowing yellow Nen blade extending from the fingers, then a wide horizontal slash with a bright arc trail. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### gon_jajanken_paper
```
Pixel art sprite animation strip of Gon Freecss from the 2011 Hunter x Hunter anime, exactly matching the anime design, performing Jajanken Paper. 8 frames in one horizontal row: open palm pulled back, aura gathering in the palm, then thrusting the palm forward and releasing a glowing yellow Nen ball. On the far right of the row, separately, 4 frames of the yellow aura ball projectile flying right. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Flat pure magenta (#FF00FF) background, no text.
```

### gon_win
```
Pixel art sprite animation strip of Gon Freecss from the 2011 Hunter x Hunter anime, exactly matching the anime design. 6 frames in one horizontal row: a cheerful victory pose, grinning wide and raising a fist in the air with a small jump. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### gon_portrait
```
Pixel art bust portrait of Gon Freecss from the 2011 Hunter x Hunter anime, exactly matching the anime design: spiky black hair with dark green tips, big brown eyes, confident grin, green collar visible. Head and shoulders, three-quarter view facing right, for a fighting game character select screen. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Portrait aspect ratio 2:3. Flat pure magenta (#FF00FF) background, no text.
```

### gon_face_icon
```
Tiny pixel art face icon of Gon Freecss from the 2011 Hunter x Hunter anime, exactly matching the anime design, for a fighting game health bar. Face only, three-quarter view facing right, determined expression, very readable at 32 by 24 pixels. Clean dark outlines, limited palette. Flat pure magenta (#FF00FF) background, no text.
```

### gon_hatsu_cutin
```
Dramatic anime fighting game ultimate cut-in banner, pixel art, of Gon Freecss from the 2011 Hunter x Hunter anime, exactly matching the anime design: close-up of his face and clenched fist, intense eyes, golden-yellow Nen aura blazing around him, speed lines in the background. Wide banner, aspect ratio 13:5. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading. No text.
```

---

## Killua

### killua_ref_sheet
```
Pixel art character model sheet of Killua Zoldyck from the 2011 Hunter x Hunter anime, exactly matching the anime design: 12-year-old boy, spiky silver-white hair, blue eyes, pale skin, loose white t-shirt over a dark navy long-sleeve shirt, dark purple shorts and sneakers, as in the anime's Hunter Exam arc. Show four views in one row: front, right side, back, three-quarter. Neutral standing pose, hands in pockets. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading with 2-3 tones per colour, limited palette. Flat pure magenta (#FF00FF) background, no text, no shadows.
```

### killua_idle
```
Pixel art sprite animation strip of Killua Zoldyck from the 2011 Hunter x Hunter anime, exactly matching the anime design. 6 frames in one horizontal row: relaxed assassin fighting stance, side view facing right, knees bent low, one hand forward with fingers curved like claws, light bounce across the frames, calm cold expression. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line in every frame. Flat pure magenta (#FF00FF) background, no text, no shadows.
```

### killua_walk
```
Pixel art sprite animation strip of Killua Zoldyck from the 2011 Hunter x Hunter anime, exactly matching the anime design. 8 frames in one horizontal row: silent assassin walk forward, side view facing right, low posture, a full looping walk cycle. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line in every frame. Flat pure magenta (#FF00FF) background, no text, no shadows.
```

### killua_dash
```
Pixel art sprite animation strip of Killua Zoldyck from the 2011 Hunter x Hunter anime, exactly matching the anime design. 6 frames in one horizontal row: extremely fast forward dash, side view facing right, body almost parallel to the ground, faint afterimages trailing behind him. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### killua_jump
```
Pixel art sprite animation strip of Killua Zoldyck from the 2011 Hunter x Hunter anime, exactly matching the anime design. 5 frames in one horizontal row: crouch before jump, leaving the ground, light agile rise with a front flip, peak of the jump, falling and landing. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale in every frame. Flat pure magenta (#FF00FF) background, no text, no shadows.
```

### killua_crouch
```
Pixel art sprite animation strip of Killua Zoldyck from the 2011 Hunter x Hunter anime, exactly matching the anime design. 3 frames in one horizontal row: going from standing into a very low crouch, then holding a low crouching stance with one clawed hand forward. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### killua_block
```
Pixel art sprite sheet of Killua Zoldyck from the 2011 Hunter x Hunter anime, exactly matching the anime design. 4 frames in one horizontal row: two frames of a standing block with forearms raised, two frames of a crouching block. Side view facing right, focused expression. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### killua_hit
```
Pixel art sprite sheet of Killua Zoldyck from the 2011 Hunter x Hunter anime, exactly matching the anime design. 4 frames in one horizontal row: light hit recoil to the head, light hit recoil to the body, heavy hit recoil leaning far back, crouching hit recoil. Side view facing right, gritted teeth. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### killua_knockdown
```
Pixel art sprite animation strip of Killua Zoldyck from the 2011 Hunter x Hunter anime, exactly matching the anime design. 7 frames in one horizontal row: launched backward through the air, falling, hitting the ground, lying on his back, then a quick kip-up back onto his feet in three frames. Side view, head toward the left. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### killua_light_combo
```
Pixel art sprite animation strip of Killua Zoldyck from the 2011 Hunter x Hunter anime, exactly matching the anime design. 9 frames in one horizontal row: a fast claw swipe (3 frames), a spinning backhand (3 frames), a low sweeping kick (3 frames). Side view facing right, sharp white motion streaks. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### killua_heavy
```
Pixel art sprite animation strip of Killua Zoldyck from the 2011 Hunter x Hunter anime, exactly matching the anime design. 10 frames in one horizontal row: an assassin hand-blade thrust with fingers extended into sharp claws (5 frames), then a rising flip kick that launches upward (5 frames). Side view facing right, strong motion lines. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### killua_thunderbolt
```
Pixel art sprite animation strip of Killua Zoldyck from the 2011 Hunter x Hunter anime, exactly matching the anime design, using his Thunderbolt Nen ability. 10 frames in one horizontal row: crackling blue-white electricity building around his body and hair, then leaping and slamming down with both hands as a bolt of blue lightning strikes the ground in front of him. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### killua_yoyo
```
Pixel art sprite animation strip of Killua Zoldyck from the 2011 Hunter x Hunter anime, exactly matching the anime design, throwing his heavy steel yo-yos. 8 frames in one horizontal row: winding back, flinging a yo-yo forward on its string far to the right, the yo-yo at full extension, pulling it back. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### killua_godspeed
```
Pixel art sprite animation strip of Killua Zoldyck from the 2011 Hunter x Hunter anime, exactly matching the anime design, in Godspeed form. 8 frames in one horizontal row: hair standing up and glowing, body wrapped in crackling blue-white lightning (4 looping idle frames), then a blur-fast lightning dash with electric afterimages (4 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### killua_win
```
Pixel art sprite animation strip of Killua Zoldyck from the 2011 Hunter x Hunter anime, exactly matching the anime design. 6 frames in one horizontal row: a cool victory pose, hands in pockets, turning his head with a small smirk, then sticking out his tongue playfully. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### killua_portrait
```
Pixel art bust portrait of Killua Zoldyck from the 2011 Hunter x Hunter anime, exactly matching the anime design: spiky silver-white hair, sharp blue eyes, slight confident smirk, white shirt collar over navy. Head and shoulders, three-quarter view facing right, for a fighting game character select screen. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Portrait aspect ratio 2:3. Flat pure magenta (#FF00FF) background, no text.
```

### killua_face_icon
```
Tiny pixel art face icon of Killua Zoldyck from the 2011 Hunter x Hunter anime, exactly matching the anime design, for a fighting game health bar. Face only, three-quarter view facing right, cool expression, very readable at 32 by 24 pixels. Clean dark outlines, limited palette. Flat pure magenta (#FF00FF) background, no text.
```

### killua_hatsu_cutin
```
Dramatic anime fighting game ultimate cut-in banner, pixel art, of Killua Zoldyck from the 2011 Hunter x Hunter anime, exactly matching the anime design: close-up of his face with glowing eyes, hair crackling with blue-white lightning, electricity arcing across the frame, speed lines. Wide banner, aspect ratio 13:5. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading. No text.
```

---

## Stages

### stage_heavens_arena
```
Pixel art 2D fighting game stage background of a Heavens Arena fighting floor from the 2011 Hunter x Hunter anime, exactly matching the anime's look: a square stone-tiled fighting ring in a huge indoor arena, tiered audience seating rising into the dark around it, bright overhead spotlights, large screens on the walls. Side-on view with a flat floor running across the bottom fifth of the image, empty ring, no fighters. Wide format 16:9, designed to scroll horizontally. Nintendo DS anime fighting game pixel art style, clean outlines, limited palette. No text.
```

---

## Effects and UI

### fx_hit_sparks
```
Pixel art sprite sheet of fighting game hit spark effects, 2011 Hunter x Hunter anime style. Three rows, 5 frames each: row 1 small white impact star for light hits, row 2 large yellow-orange burst for heavy hits, row 3 blue guard spark shaped like a shield flash for blocked hits. Each spark expands and fades across its frames. Nintendo DS anime fighting game pixel art style, clean outlines. Flat pure magenta (#FF00FF) background, no text.
```

### ui_hud_frame
```
Pixel art fighting game HUD frame for the top of a 640 by 360 screen, inspired by the Hunter license card design from the 2011 Hunter x Hunter anime: two mirrored health bar frames meeting at a central round timer box, a small square slot at each outer end for a character face icon, and a thinner aura meter frame under each health bar with 3 segments. Bars drawn empty. Clean dark outlines, gold and black palette. Flat pure magenta (#FF00FF) background, no text, no numbers.
```

## Adding a new piece

Copy an entry of the same kind, change the name, the character description and the action, and add a row to the status table.
