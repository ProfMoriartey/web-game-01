# ComfyUI prompts

ComfyUI versions of the pieces in `ART_PROMPTS.md`. Those prompts are written for chat image models. These are written for a local anime SDXL model in ComfyUI: short tags instead of sentences, **one prompt per frame** instead of a whole strip, and a separate negative prompt.

Names, frame counts and slice options are the same as in `ART_PROMPTS.md`, so every strip still goes through `npm run sprites:slice` and `npm run sprites:pack`.

## Setup

- **Checkpoint:** an Illustrious XL or NoobAI XL based anime model (`.safetensors`). These models know `gon freecss` and `killua zoldyck` by name.
- **Settings:** 832 × 1216 for one standing character (1216 × 832 for lying, dashing or sweeping poses), 25–30 steps, CFG 5–6, sampler `euler_ancestral`, scheduler `normal`. If your checkpoint's page recommends other settings, use those.
- **For frames:** ControlNet OpenPose (SDXL) for the pose, IPAdapter with your approved ref sheet image for consistency, and a background remover (BiRefNet or rembg).

## How to build a prompt

Paste these into the two **CLIP Text Encode** boxes:

```
Positive = QUALITY + CHARACTER + FRAME TAGS + STYLE
Negative = NEGATIVE
```

**QUALITY**
```
masterpiece, best quality, very aesthetic, absurdres,
```

**STYLE** (for fighters; generate on white, then swap in magenta after removing the background)
```
solo, full body, from side, cel shading, dark outline, flat color, anime screencap, 1990s \(style\), simple background, white background
```

**NEGATIVE**
```
worst quality, low quality, lowres, blurry, jpeg artifacts, text, watermark, signature, logo, speech bubble, shadow, drop shadow, gradient background, scenery, multiple views, 2koma, comic, cropped, out of frame, 3d, realistic, photo, extra limbs, extra arms, extra fingers, bad hands, bad anatomy, deformed, mutated
```

Add `multiple views` back to the positive prompt (and take it out of the negative) only for ref sheets.

## Characters

**GON**
```
1boy, gon freecss, hunter x hunter, child, black hair, spiked hair, green-tipped hair, brown eyes, green jacket, green shorts, boots,
```

**KILLUA**
```
1boy, killua zoldyck, hunter x hunter, child, white hair, spiked hair, blue eyes, pale skin, white shirt, layered sleeves, navy long sleeves, purple shorts, sneakers,
```

## Rules for every strip

1. **One frame per generation.** Keep the seed, the checkpoint, every setting and the CHARACTER tags the same. Change only the FRAME TAGS and the OpenPose image.
2. **The pose comes from OpenPose, not from the tags.** Tags like "punching" only help. Draw a skeleton for each frame on the same canvas size, with the feet on the same ground line and the body at the same scale.
3. **Facing right:** models often draw `from side` facing left. If they do, flip the image horizontally. Do it the same way for every frame of a strip.
4. **Background:** remove the background, put the character on solid #FF00FF, and place the frames side by side in equal-width cells. That's the strip `sprites:slice` expects.
5. **Effects** (aura, lightning, motion lines) are hard to keep consistent. Generate the body without them first if they cause problems, and add effects afterwards in Aseprite.

---

## Gon

### gon_ref_sheet
4 images, or one image with `multiple views, reference sheet` added. Standing, neutral expression, arms at sides.
1. `standing, front view, looking at viewer, arms at sides, neutral expression`
2. `standing, from side, profile, facing right, arms at sides`
3. `standing, from behind, back view`
4. `standing, three-quarter view, arms at sides, slight smile`

### gon_idle (6 frames)
Same pose in all six; only the OpenPose shifts slightly (chest and shoulders up 1–2 px on frames 2–4).
- All frames: `fighting stance, clenched hands, fists raised, knees bent, determined, closed mouth, v-shaped eyebrows`

### gon_walk (8 frames)
- All frames: `walking, fighting stance, clenched hands, fists raised, determined`
- The legs come from OpenPose: contact, down, passing, up, then repeat on the other leg.

### gon_dash (6 frames)
- All frames: `running, leaning forward, dashing, motion lines, dust cloud, determined, open mouth`

### gon_jump (5 frames)
1. `squatting, crouching, about to jump, clenched hands`
2. `jumping, legs extended, arms up, dust`
3. `midair, jumping, knees up, tucked legs`
4. `midair, arms spread, looking forward`
5. `falling, midair, legs extended down, arms out`

### gon_crouch (3 frames)
1. `bending knees, lowering, fists raised`
2. `crouching, fists raised`
3. `crouching, squatting, fighting stance, fists raised, determined`

### gon_block (4 frames)
1. `standing, blocking, crossed arms in front of face, forearms raised, gritted teeth`
2. `standing, blocking, crossed arms in front of face, flinching, gritted teeth`
3. `crouching, blocking, arms over head, covering head, gritted teeth`
4. `crouching, blocking, arms over head, flinching, closed eyes`

### gon_hit (4 frames)
1. `getting hit, head tilted back, pained expression, closed eyes, open mouth`
2. `getting hit, hunched over, hand on stomach, pained expression`
3. `getting hit, leaning back, arms flailing, pained expression, open mouth`
4. `crouching, getting hit, flinching, pained expression`

### gon_knockdown (7 frames)
Draw these on 1216 × 832 (wide).
1. `midair, knocked back, falling backwards, arms flailing, pained expression`
2. `falling, midair, horizontal body, head down`
3. `hitting the ground, impact, dust cloud, lying`
4. `lying, on back, closed eyes`
5. `pushing up, on ground, one arm on ground, getting up`
6. `on one knee, kneeling, getting up, determined`
7. `standing, standing up, fists raised, determined`

### gon_light_combo (9 frames)
1. `fighting stance, pulling back arm, jab windup`
2. `punching, jab, outstretched arm, motion lines`
3. `fighting stance, retracting arm`
4. `pulling back arm, twisting torso, windup`
5. `punching, straight punch, outstretched arm, motion lines, shouting`
6. `fighting stance, retracting arm`
7. `raising knee, kick windup`
8. `kicking, front kick, leg up, motion lines, shouting`
9. `lowering leg, fighting stance`

### gon_heavy (10 frames)
1. `fighting stance, pulling back arm, windup, clenched teeth`
2. `pulling back fist, deep stance, twisting torso, clenched teeth`
3. `lunging, punching, outstretched arm, motion lines, shouting`
4. `punching, full extension, impact, motion lines`
5. `retracting arm, recovering`
6. `crouching, squatting, fist down, windup`
7. `jumping, uppercut, arm raised, fist up, motion lines`
8. `midair, uppercut, arm up, fist up, shouting, impact`
9. `midair, arm up, legs tucked`
10. `falling, landing, arms down`

### gon_heavy_forward (6 frames)
1. `fighting stance, pulling back arm`
2. `stepping forward, lunging, leaning forward`
3. `lunging, punching, straight punch, outstretched arm, motion lines, shouting`
4. `punching, full extension, leaning forward, motion lines`
5. `sliding foot, retracting arm`
6. `fighting stance, fists raised`

### gon_crouch_attacks (9 frames)
1. `crouching, pulling back arm`
2. `crouching, punching, low punch, outstretched arm, motion lines`
3. `crouching, punching, full extension`
4. `crouching, retracting arm`
5. `crouching, hand on ground, leg back, windup`
6. `crouching, spinning, sweep kick, leg extended, dust`
7. `low sweep, leg extended along floor, dust, motion lines`
8. `crouching, spinning, leg returning`
9. `crouching, fists raised`

### gon_air_attacks (8 frames)
All midair.
1. `midair, jumping, raising knee`
2. `midair, knee strike, knee up, motion lines, shouting`
3. `midair, knee strike, full extension, impact`
4. `midair, lowering knee`
5. `midair, arms up, clasped hands overhead, windup`
6. `midair, swinging down, clasped hands, motion lines`
7. `midair, hammer blow, arms down, impact, shouting`
8. `midair, arms down, recovering`

### gon_jajanken_rock (10 frames)
1. `crouching, pulling back fist, chanting, open mouth`
2. `crouching, fist back, yellow aura, glowing hand`
3. `crouching, fist back, yellow aura, glowing fist`
4. `crouching, fist back, strong yellow aura, glowing fist, energy`
5. `crouching, fist back, intense yellow aura, glowing fist, energy, clenched teeth`
6. `crouching, fist back, yellow aura, glowing fist, shouting`
7. `lunging forward, punching, glowing fist, yellow aura`
8. `punching, outstretched arm, explosion, yellow aura, impact, motion lines, shouting`
9. `punching, full extension, yellow energy burst, impact`
10. `retracting arm, fading aura, fighting stance`

### gon_jajanken_scissors (8 frames)
1. `fighting stance, hand forward, index and middle fingers extended`
2. `two fingers extended, yellow aura, glowing fingers`
3. `two fingers extended, energy blade, yellow aura, glowing`
4. `arm pulled back, energy blade, yellow aura, windup`
5. `slashing, horizontal swing, energy blade, yellow arc trail, motion lines`
6. `slashing, follow-through, yellow arc trail`
7. `arm extended, fading energy blade`
8. `fighting stance, fading aura`

### gon_jajanken_paper (12 frames)
Frames 1–8 are Gon. Frames 9–12 are the projectile alone (no character: replace the CHARACTER and STYLE tags with `no humans, simple background, white background, energy ball, yellow aura, glowing`).
1. `fighting stance, pulling back open palm`
2. `open palm back, yellow aura, glowing hand`
3. `open palm back, strong yellow aura, glowing hand, energy`
4. `open palm back, intense yellow aura, energy ball forming in palm`
5. `thrusting palm forward, energy ball, yellow aura, shouting`
6. `palm strike, outstretched arm, releasing energy ball, yellow aura, motion lines`
7. `outstretched arm, open palm, fading aura`
8. `retracting arm, fighting stance`
9. `energy ball, yellow aura, glowing, motion lines`
10. `energy ball, yellow aura, glowing, trailing energy`
11. `energy ball, yellow aura, bright glow, motion lines`
12. `energy ball, yellow aura, glowing, trailing energy`

### gon_win (6 frames)
1. `standing, grin, happy, fists at sides`
2. `squatting, about to jump, grin`
3. `jumping, raised fist, arm up, grin, open mouth, happy`
4. `midair, raised fist, grin, closed eyes, happy`
5. `landing, raised fist, grin`
6. `standing, raised fist, arm up, smile, looking at viewer`

### gon_portrait
Use 832 × 1216. Replace STYLE with `solo, upper body, portrait, three-quarter view, cel shading, dark outline, flat color, simple background, white background`.
```
confident, grin, looking at viewer, green collar
```

### gon_face_icon
Use 1024 × 1024 and shrink to 32 × 24. Replace STYLE with `solo, portrait, close-up, face, three-quarter view, cel shading, thick outline, flat color, simple background, white background`.
```
determined, v-shaped eyebrows, closed mouth
```

### gon_hatsu_cutin
Use 1536 × 640. Replace STYLE with `solo, close-up, face focus, cel shading, dark outline, speed lines, dynamic angle, glowing`.
```
clenched hand, fist focus, intense eyes, yellow aura, aura, energy, determined, v-shaped eyebrows
```

---

## Killua

### killua_ref_sheet
4 images, or one image with `multiple views, reference sheet` added. Hands in pockets, neutral.
1. `standing, front view, looking at viewer, hands in pockets, expressionless`
2. `standing, from side, profile, facing right, hands in pockets`
3. `standing, from behind, back view, hands in pockets`
4. `standing, three-quarter view, hands in pockets, slight smile`

### killua_idle (6 frames)
Same pose in all six; only the OpenPose shifts slightly.
- All frames: `fighting stance, crouching, knees bent, claw pose, hand forward, curled fingers, expressionless, half-closed eyes`

### killua_walk (8 frames)
- All frames: `walking, leaning forward, low posture, hands lowered, expressionless`

### killua_dash (6 frames)
- All frames: `running, dashing, leaning forward, horizontal body, afterimage, motion lines, expressionless`

### killua_jump (5 frames)
1. `squatting, crouching, about to jump`
2. `jumping, legs extended, arms back`
3. `midair, front flip, somersault, tucked legs`
4. `midair, upside down, flipping`
5. `falling, midair, legs extended down, arms out`

### killua_crouch (3 frames)
1. `bending knees, lowering, claw pose`
2. `crouching, claw pose`
3. `crouching, squatting, low posture, claw pose, hand forward, curled fingers`

### killua_block (4 frames)
1. `standing, blocking, forearms raised, arms in front of face, frown`
2. `standing, blocking, forearms raised, flinching, frown`
3. `crouching, blocking, arms in front of face, frown`
4. `crouching, blocking, arms in front of face, flinching`

### killua_hit (4 frames)
1. `getting hit, head tilted back, clenched teeth, one eye closed`
2. `getting hit, hunched over, hand on stomach, clenched teeth`
3. `getting hit, leaning back, arms flailing, clenched teeth`
4. `crouching, getting hit, flinching, clenched teeth`

### killua_knockdown (7 frames)
Draw these on 1216 × 832 (wide).
1. `midair, knocked back, falling backwards, arms flailing, clenched teeth`
2. `falling, midair, horizontal body, head down`
3. `hitting the ground, impact, dust cloud, lying`
4. `lying, on back, closed eyes`
5. `kip-up, legs up, hands by head, on back`
6. `kip-up, midair, flipping up`
7. `landing, crouching, claw pose, expressionless`

### killua_light_combo (9 frames)
1. `claw pose, arm pulled back, windup`
2. `swiping, claw swipe, outstretched arm, curled fingers, white motion lines`
3. `follow-through, arm across body`
4. `spinning, turning, arm back`
5. `spinning, backhand strike, outstretched arm, white motion lines`
6. `follow-through, claw pose`
7. `crouching, leg back, windup`
8. `low kick, sweeping kick, leg extended, white motion lines`
9. `crouching, returning leg, claw pose`

### killua_heavy (10 frames)
1. `crouching, arm pulled back, fingers together, hand blade, windup`
2. `lunging, leaning forward, arm back, sharp claws`
3. `thrusting, outstretched arm, hand blade, sharp nails, white motion lines`
4. `thrust, full extension, sharp nails, impact`
5. `retracting arm, claw pose`
6. `crouching, about to jump`
7. `jumping, flip kick, leg up, upside down, white motion lines`
8. `midair, backflip, kicking up, leg extended up, impact`
9. `midair, flipping, legs tucked`
10. `falling, landing, crouching`

### killua_heavy_forward (6 frames)
1. `crouching, claw pose, arm back, low posture`
2. `lunging, leaning forward, arm back`
3. `lunging, claw thrust, outstretched arm, sharp nails, white motion lines`
4. `claw thrust, full extension, leaning forward, white motion lines`
5. `retracting arm, low posture`
6. `crouching, claw pose`

### killua_crouch_attacks (9 frames)
1. `crouching, claw pose, arm back`
2. `crouching, claw swipe, low swipe, outstretched arm, motion lines`
3. `crouching, claw swipe, full extension`
4. `crouching, retracting arm`
5. `crouching, hand on ground, leg back, windup`
6. `crouching, spinning, sweep kick, leg extended, dust`
7. `low sweep, leg extended along floor, dust, motion lines`
8. `crouching, spinning, leg returning`
9. `crouching, claw pose`

### killua_air_attacks (8 frames)
All midair.
1. `midair, arm raised, claw pose, windup`
2. `midair, claw swipe downward, sharp nails, motion lines`
3. `midair, claw swipe, follow-through`
4. `midair, recovering, claw pose`
5. `midair, leg raised high, axe kick windup`
6. `midair, axe kick, heel down, motion lines`
7. `midair, axe kick, leg down, impact`
8. `midair, legs down, recovering`

### killua_lightning_dash (6 frames)
1. `crouching, electricity, blue lightning, sparks, glowing`
2. `crouching, strong electricity, blue lightning, glowing hair`
3. `dashing, horizontal body, electricity, afterimage, blue lightning`
4. `dashing, claw swipe, outstretched arm, electric afterimage, motion lines`
5. `claw swipe, follow-through, electricity`
6. `crouching, claw pose, fading sparks`

### killua_thunder_rise (6 frames)
1. `crouching, electricity, sparks`
2. `jumping, palm up, electricity, blue lightning`
3. `midair, upward palm strike, arm up, blue lightning, electricity, impact`
4. `midair, arm up, crackling lightning, motion lines`
5. `midair, arm up, fading electricity`
6. `falling, arms down`

### killua_thunderbolt (10 frames)
1. `standing, sparks, electricity`
2. `electricity, blue lightning, glowing hair`
3. `strong electricity, blue lightning, glowing body, hair standing up`
4. `squatting, about to jump, electricity, blue lightning`
5. `jumping, arms raised, electricity`
6. `midair, both hands raised overhead, electricity, lightning`
7. `slamming down, both hands down, lightning bolt`
8. `hands on ground, lightning bolt, blue lightning strike, impact`
9. `crouching, hands on ground, fading electricity, sparks`
10. `standing up, fading sparks`

### killua_yoyo (8 frames)
1. `holding yo-yo, arm pulled back, windup`
2. `throwing, arm swinging forward, yo-yo`
3. `throwing, outstretched arm, yo-yo string, motion lines`
4. `outstretched arm, yo-yo string, string extended`
5. `outstretched arm, yo-yo string taut`
6. `pulling back, yo-yo string`
7. `pulling arm back, catching yo-yo`
8. `fighting stance, holding yo-yo`

### killua_yoyo_projectile (4 frames)
No character. Use 1024 × 1024 and replace CHARACTER and STYLE with `no humans, simple background, white background, cel shading, dark outline, flat color`.
1. `yo-yo, steel yo-yo, metal, side view, string`
2. `yo-yo, steel yo-yo, spinning, motion lines, string`
3. `yo-yo, steel yo-yo, side view, string`
4. `yo-yo, steel yo-yo, spinning, motion lines, string`

### killua_godspeed (8 frames)
Add `glowing hair, hair standing up, electricity, blue lightning, aura` to every frame.
1. `fighting stance, crouching, claw pose`
2. `fighting stance, crouching, claw pose, sparks`
3. `fighting stance, crouching, claw pose, crackling electricity`
4. `fighting stance, crouching, claw pose, sparks`
5. `dashing, horizontal body, afterimage`
6. `dashing, electric afterimage, motion lines`
7. `dashing, claw swipe, electric afterimage`
8. `crouching, landing, sparks`

### killua_win (6 frames)
1. `standing, hands in pockets, expressionless`
2. `standing, hands in pockets, looking away`
3. `standing, hands in pockets, turning head, smirk`
4. `standing, hands in pockets, looking at viewer, smirk`
5. `standing, hands in pockets, tongue out, one eye closed`
6. `standing, hands in pockets, tongue out, :p, playful`

### killua_portrait
Use 832 × 1216. Replace STYLE with `solo, upper body, portrait, three-quarter view, cel shading, dark outline, flat color, simple background, white background`.
```
smirk, confident, looking at viewer, sharp eyes, white shirt, navy collar
```

### killua_face_icon
Use 1024 × 1024 and shrink to 32 × 24. Replace STYLE with `solo, portrait, close-up, face, three-quarter view, cel shading, thick outline, flat color, simple background, white background`.
```
expressionless, half-closed eyes, closed mouth
```

### killua_hatsu_cutin
Use 1536 × 640. Replace STYLE with `solo, close-up, face focus, cel shading, dark outline, speed lines, dynamic angle, glowing`.
```
glowing eyes, electricity, blue lightning, crackling hair, glowing hair, intense
```

---

## Stage

### stage_heavens_arena
Use 1824 × 1024 (close to 16:9). Don't use the CHARACTER, STYLE or `multiple views` tags; remove `scenery` from the negative and add `1boy, 1girl, people`.
```
masterpiece, best quality, no humans, scenery, indoors, arena, fighting ring, stone floor, tiled floor, empty ring, audience seats, tiered seating, dark background, spotlights, stage lights, large screens, wide shot, from side, horizon, flat floor, anime screencap, 1990s \(style\), cel shading, flat color
```
Then shrink to the game's background size and clean up the floor line by hand.

---

## Effects and UI

These are better drawn in Aseprite. If you try them in ComfyUI, use `no humans, simple background, white background, cel shading, dark outline, flat color` in place of CHARACTER and STYLE.

### fx_hit_sparks
Make each spark type on its own, then shrink.
- Light: `impact, white star, hit spark, sparkle, burst`
- Heavy: `impact, explosion, orange burst, yellow burst, hit spark, energy`
- Guard: `blue spark, shield, flash, hexagon, burst`

### ui_hud_frame
Best drawn by hand at 640 × 360. As a starting point:
```
no humans, game ui, health bar, frame, gold border, black border, ornate, card design, symmetrical, simple background, white background
```
