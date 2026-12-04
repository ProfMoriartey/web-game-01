# ComfyUI art prompts

The same art pieces as `ART_PROMPTS.md`, rewritten for ComfyUI with an anime SDXL checkpoint. Piece names and frame counts are unchanged, so the **Strips to animations** table and the **Status** table in `ART_PROMPTS.md` still apply.

## What changed and why

| `ART_PROMPTS.md` (chat image models) | This file (ComfyUI) |
| --- | --- |
| Long English sentences | Comma-separated booru tags, which anime checkpoints are trained on |
| One picture holding a whole strip of 6–10 frames | One picture per frame, joined into a strip afterwards. SDXL cannot keep frame count, size and spacing right in one picture |
| "Flat magenta (#FF00FF) background" | Plain grey background, removed in ComfyUI. Magenta is added when the frames are joined. Image models do not understand colour codes |
| Move names such as "Order Stamp" or "Jajanken" | The move described by what it looks like. The checkpoint does not know the move names |
| Negative wishes in the prompt ("no text, no shadows") | A separate negative prompt |
| Aura colour as a hex code | Aura colour as words (for example "lavender purple aura") |

## Setup

**Checkpoint.** These prompts are written for Illustrious-XL based checkpoints (such as NoobAI-XL or WAI-Illustrious) and also work with Animagine XL 4. For a Pony checkpoint, replace the first five quality tags with `score_9, score_8_up, score_7_up, source_anime`.

**Sampler (KSampler).** 25–30 steps, CFG 5–6, sampler `euler_ancestral` or `dpmpp_2m` with scheduler `karras`. Add a **CLIP Set Last Layer** node at -2 for Illustrious and Pony checkpoints.

**Size.** Every entry gives its size. All fighter frames are 1024×1024 so that standing, crouching, lying and lunging poses all fit on the same canvas.

**Custom nodes** (install with ComfyUI Manager):

- A background-removal node (for example a BiRefNet or RMBG node). Needed for every piece except stages.
- IPAdapter Plus. Keeps a character looking the same from frame to frame.
- ControlNet with the `comfyui_controlnet_aux` preprocessors (OpenPose). Keeps every frame at the same size and ground line.
- Optional: a tag autocomplete node (for example in ComfyUI-Custom-Scripts) to check how your checkpoint spells each character's name.

## Making one strip

1. Find the piece below. Set the Empty Latent Image to the size it lists.
2. Paste the piece's prompt into the positive CLIP Text Encode, then add a comma and the line for frame 1 (without the `1:`).
3. Paste the negative prompt the entry names (listed after this guide).
4. Fix the seed (set `control_after_generate` to `fixed`). Keep the same seed for every frame of the piece.
5. Run the image through the background-removal node, then a **Save Image** node with `filename_prefix` set to the piece name, for example `gon_idle`. ComfyUI saves `gon_idle_00001_.png`, `gon_idle_00002_.png` …
6. Swap the frame line for the next one and run again, until every frame is done. Delete rejected tries so only one file per frame is left, in order.
7. The fighter must face right. If a frame faces left, mirror it (an Image Flip node or any image editor).
8. Join the frames into one strip on magenta (needs ImageMagick):
   ```bash
   magick ComfyUI/output/gon_idle_*.png -background "#FF00FF" -alpha remove +append art/raw/gon_idle.png
   ```
9. Slice and pack exactly as before: the command for each strip is in the **Strips to animations** table in `ART_PROMPTS.md`, and the full steps are in `art/README.md`.

Single pictures (reference sheets, portraits, face icons, cut-ins, stages) skip steps 6 to 8. Portraits, icons and cut-ins still need the background removed. Stages keep theirs.

## Keeping frames consistent

This is the hard part with ComfyUI. The slicer sets a fighter's size from the first frame of the first strip you slice, then reuses that scale, and it puts the feet of every frame on the lowest foot in the strip. So in every frame the character must be drawn at the same size with the feet on the same line.

- **Make the reference sheet first** (`<fighter>_ref_sheet`). Feed it to IPAdapter (weight about 0.6–0.8) for all of that fighter's other pieces. Same face, clothes and colours every time.
- **Use an OpenPose ControlNet** (strength about 0.7–0.9) with one pose skeleton per frame, all drawn at the same size with the feet on the same line. This gives the most even strips. Pose skeletons can be made from screenshots, from a 3D pose tool, or by posing the skeleton in an OpenPose editor node.
- **Small changes** (idle breathing, win loops, aura flicker): make frame 1, then make the other frames with img2img from frame 1 at denoise 0.35–0.45. The entries that need this say so.
- **Character LoRA.** If your checkpoint draws a character badly from tags alone, add a LoRA for that character (strength 0.6–0.9).
- If a frame still comes out bigger or smaller, scale it in an image editor so the head is the same size as in the other frames before joining.

## Tags

- Character names are written booru-style (for example `gon freecss`, `chrollo lucilfer`). If your checkpoint spells a name differently, use its spelling: the autocomplete node shows it. If it does not know the character at all, the appearance tags after the name still describe them.
- Tags written with brackets and a number, such as `(from side:1.2)`, are weighted. Raise a weight to 1.3 if the model ignores that tag, lower it if the picture breaks.
- Do not add `pixel art` to fighter prompts. The slicer shrinks the frames to game size, and that turns clean cel-shaded art into crisp sprites. For stages or portraits with a stronger pixel look, add `pixel art` together with a pixel-art LoRA, and shrink with nearest-neighbour scaling.
- Colours close to pure magenta are erased by the slicer. Keep pink and purple tags such as "red hair", "pink dress" and "purple kimono", and never use "magenta" in a fighter prompt.

## Negative prompts

Paste one of these into the negative CLIP Text Encode. Each entry says which one it needs; fighter frames use **sprite**.

**sprite**

```
lowres, worst quality, bad quality, low quality, displeasing, very displeasing, jpeg artifacts, blurry, bad anatomy, bad hands, extra digits, fewer digits, extra arms, extra legs, missing limbs, deformed, cropped, out of frame, feet out of frame, multiple views, 2koma, comic, split screen, border, frame, text, watermark, signature, logo, speech bubble, gradient background, detailed background, scenery, floor, shadow, drop shadow, 3d, realistic, photorealistic, chibi, nsfw
```

**sheet**

```
lowres, worst quality, bad quality, low quality, displeasing, very displeasing, jpeg artifacts, blurry, bad anatomy, bad hands, extra digits, fewer digits, extra arms, extra legs, missing limbs, deformed, cropped, out of frame, feet out of frame, comic, border, frame, text, watermark, signature, logo, speech bubble, gradient background, detailed background, scenery, floor, shadow, drop shadow, 3d, realistic, photorealistic, chibi, nsfw
```

**portrait**

```
lowres, worst quality, bad quality, low quality, displeasing, very displeasing, jpeg artifacts, blurry, bad anatomy, bad hands, extra digits, fewer digits, deformed, multiple views, border, frame, text, watermark, signature, logo, speech bubble, 3d, realistic, photorealistic, chibi, nsfw
```

**effect**

```
lowres, worst quality, bad quality, low quality, jpeg artifacts, blurry, 1boy, 1girl, person, human, character, face, hands, multiple views, border, frame, text, watermark, signature, logo, detailed background, scenery, 3d, realistic
```

**stage**

```
lowres, worst quality, bad quality, low quality, displeasing, jpeg artifacts, blurry, 1boy, 1girl, person, people, crowd, character, text, watermark, signature, logo, border, frame, 3d, realistic, photorealistic, fisheye, tilted horizon, dutch angle
```

---

## Gon

Character tags used in every Gon prompt:

```
gon freecss, hunter x hunter, 1boy, male child, black hair, spiky hair, dark green hair tips, brown eyes, green jacket, short sleeves, green shorts, boots, short, compact build
```

Aura colour: **golden yellow**.

### gon_ref_sheet

Single image · 1344×768 · use the **sheet** negative

Make this first. Use it as the IPAdapter reference image for every other piece of this character.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, gon freecss, hunter x hunter, 1boy, male child, black hair, spiky hair, dark green hair tips, brown eyes, green jacket, short sleeves, green shorts, boots, short, compact build, character sheet, reference sheet, multiple views, (front view, side view, back view, three-quarter view:1.1), standing, neutral pose, full body, same character, simple background, white background
```

### gon_idle

6 frames · 1024×1024 each · join into `art/raw/gon_idle.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, gon freecss, hunter x hunter, 1boy, male child, black hair, spiky hair, dark green hair tips, brown eyes, green jacket, short sleeves, green shorts, boots, short, compact build, fighting stance, fists raised, knees slightly bent, determined expression, standing, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: neutral
2: breathing in, shoulders rising slightly
3: shoulders raised
4: breathing out
5: shoulders lowering
6: settling back
```

### gon_walk

8 frames · 1024×1024 each · join into `art/raw/gon_walk.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, gon freecss, hunter x hunter, 1boy, male child, black hair, spiky hair, dark green hair tips, brown eyes, green jacket, short sleeves, green shorts, boots, short, compact build, walking forward, fighting stance, guard up, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: walk cycle, right foot forward, contact
2: walk cycle, weight down on right foot
3: walk cycle, legs passing
4: walk cycle, rising on right foot
5: walk cycle, left foot forward, contact
6: walk cycle, weight down on left foot
7: walk cycle, legs passing
8: walk cycle, rising on left foot
```

### gon_dash

6 frames · 1024×1024 each · join into `art/raw/gon_dash.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, gon freecss, hunter x hunter, 1boy, male child, black hair, spiky hair, dark green hair tips, brown eyes, green jacket, short sleeves, green shorts, boots, short, compact build, running, dashing forward, leaning forward, motion lines, speed lines, small dust puffs at the feet, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: run cycle, right foot pushing off
2: run cycle, both feet off the ground
3: run cycle, left foot landing
4: run cycle, left foot pushing off
5: run cycle, both feet off the ground
6: run cycle, right foot landing
```

### gon_jump

5 frames · 1024×1024 each · join into `art/raw/gon_jump.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, gon freecss, hunter x hunter, 1boy, male child, black hair, spiky hair, dark green hair tips, brown eyes, green jacket, short sleeves, green shorts, boots, short, compact build, jumping, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching, about to jump
2: leaving the ground, legs extending
3: rising, knees tucked, midair
4: peak of the jump, midair
5: falling, legs extended toward the ground, midair
```

### gon_crouch

3 frames · 1024×1024 each · join into `art/raw/gon_crouch.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, gon freecss, hunter x hunter, 1boy, male child, black hair, spiky hair, dark green hair tips, brown eyes, green jacket, short sleeves, green shorts, boots, short, compact build, crouching, fighting stance, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: standing, starting to crouch
2: half crouch, knees bending
3: squatting, low crouching fighting stance, guard up
```

### gon_block

4 frames · 1024×1024 each · join into `art/raw/gon_block.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, gon freecss, hunter x hunter, 1boy, male child, black hair, spiky hair, dark green hair tips, brown eyes, green jacket, short sleeves, green shorts, boots, short, compact build, guarding, blocking, bracing, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: standing, forearms crossed in front of face
2: standing, forearms crossed in front of face, leaning back slightly
3: crouching, arms covering head
4: crouching, arms covering head, leaning back slightly
```

### gon_hit

4 frames · 1024×1024 each · join into `art/raw/gon_hit.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, gon freecss, hunter x hunter, 1boy, male child, black hair, spiky hair, dark green hair tips, brown eyes, green jacket, short sleeves, green shorts, boots, short, compact build, getting hit, pained expression, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: head snapping back, hit in the face
2: hunched over, hit in the stomach
3: staggering, leaning far back, heavy hit
4: crouching, flinching
```

### gon_knockdown

7 frames · 1024×1024 each · join into `art/raw/gon_knockdown.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, gon freecss, hunter x hunter, 1boy, male child, black hair, spiky hair, dark green hair tips, brown eyes, green jacket, short sleeves, green shorts, boots, short, compact build, knocked down, pained expression, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: launched backward, midair, body arched
2: falling backward, midair, head toward the left
3: hitting the ground, bouncing, impact dust
4: lying on back, on the ground, head toward the left
5: pushing up from the ground
6: kneeling on one knee
7: standing up
```

### gon_light_combo

9 frames · 1024×1024 each · join into `art/raw/gon_light_combo.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, gon freecss, hunter x hunter, 1boy, male child, black hair, spiky hair, dark green hair tips, brown eyes, green jacket, short sleeves, green shorts, boots, short, compact build, attacking, fighting, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: quick left jab, punching, wind-up
2: quick left jab, punching, motion lines, impact
3: recovering, returning to fighting stance
4: right straight punch, punching, wind-up
5: right straight punch, punching, motion lines, impact
6: recovering, returning to fighting stance
7: rising front kick, kicking, wind-up
8: rising front kick, kicking, motion lines, impact
9: recovering, returning to fighting stance
```

### gon_heavy

10 frames · 1024×1024 each · join into `art/raw/gon_heavy.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, gon freecss, hunter x hunter, 1boy, male child, black hair, spiky hair, dark green hair tips, brown eyes, green jacket, short sleeves, green shorts, boots, short, compact build, attacking, fighting, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: anticipation, leaning back
2: lunging straight punch, punching, impact flash on fist, big wind-up
3: lunging straight punch, punching, impact flash on fist, motion lines, impact flash
4: lunging straight punch, punching, impact flash on fist, follow-through
5: recovering, returning to fighting stance
6: crouching, ready to spring up
7: jumping uppercut, uppercut, rising, fist raised high, starting to rise
8: jumping uppercut, uppercut, rising, fist raised high, midair, rising, motion lines
9: peak of the jump, midair
10: falling, midair
```

### gon_jajanken_rock

10 frames · 1024×1024 each · join into `art/raw/gon_jajanken_rock.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, gon freecss, hunter x hunter, 1boy, male child, black hair, spiky hair, dark green hair tips, brown eyes, green jacket, short sleeves, green shorts, boots, short, compact build, jajanken rock, golden yellow aura, glowing fist, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching low, right fist drawn back, shouting, faint yellow glow on fist
2: crouching low, right fist drawn back, chanting, yellow aura gathering in fist
3: crouching low, fist pulled back, aura growing brighter
4: crouching, fist pulled back, bright glowing fist, aura swirling
5: deep crouch, blinding glowing fist, aura sparks
6: launching forward, fist starting to swing
7: explosive forward punch, arm fully extended, huge burst of yellow aura
8: punch impact, large yellow aura explosion at fist
9: follow-through, aura fading, arm still extended
10: recovering to fighting stance, faint aura wisps
```

### gon_jajanken_scissors

8 frames · 1024×1024 each · join into `art/raw/gon_jajanken_scissors.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, gon freecss, hunter x hunter, 1boy, male child, black hair, spiky hair, dark green hair tips, brown eyes, green jacket, short sleeves, green shorts, boots, short, compact build, jajanken scissors, golden yellow aura, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: raising hand, two fingers extended, scissors hand sign
2: two fingers extended, yellow aura gathering on fingers
3: glowing yellow energy blade extending from two fingers
4: arm drawn back across body, glowing energy blade
5: wide horizontal slash, bright arc trail
6: slash follow-through, glowing arc trail
7: energy blade fading
8: recovering to fighting stance
```

### gon_jajanken_paper

12 frames · 1024×1024 each · join into `art/raw/gon_jajanken_paper.png`

Frames 1–8 are Gon. Frames 9–12 are the aura ball alone: make them with the second prompt and the **effect** negative.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, gon freecss, hunter x hunter, 1boy, male child, black hair, spiky hair, dark green hair tips, brown eyes, green jacket, short sleeves, green shorts, boots, short, compact build, jajanken paper, golden yellow aura, open palm, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: open palm pulled back
2: open palm pulled back, yellow aura gathering in palm
3: glowing ball of aura forming in palm
4: bright aura ball in palm, leaning back
5: thrusting palm forward
6: palm fully extended, releasing glowing yellow aura ball
7: aura ball leaving the palm, arm extended
8: recovering to fighting stance
```

Frames 9–12, the projectile:

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, no humans, visual effect, game sprite, glowing golden yellow aura ball, energy ball, flying right, short energy trail, centered, simple background, (grey background:1.2)
```

```
9: small trail
10: long trail
11: ball pulsing
12: ball with sparks
```

### gon_heavy_forward

6 frames · 1024×1024 each · join into `art/raw/gon_heavy_forward.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, gon freecss, hunter x hunter, 1boy, male child, black hair, spiky hair, dark green hair tips, brown eyes, green jacket, short sleeves, green shorts, boots, short, compact build, attacking, lunging forward, long reach, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: anticipation, leaning back
2: stepping lunge, straight right punch, leaning forward, wind-up
3: stepping lunge, straight right punch, leaning forward, stepping in
4: stepping lunge, straight right punch, leaning forward, motion lines, impact flash
5: stepping lunge, straight right punch, leaning forward, follow-through
6: recovering, returning to fighting stance
```

### gon_crouch_attacks

9 frames · 1024×1024 each · join into `art/raw/gon_crouch_attacks.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, gon freecss, hunter x hunter, 1boy, male child, black hair, spiky hair, dark green hair tips, brown eyes, green jacket, short sleeves, green shorts, boots, short, compact build, crouching, attacking, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching, low punch, wind-up
2: crouching, low punch, motion lines, impact
3: crouching, low punch, follow-through
4: recovering, returning to fighting stance
5: anticipation, leaning back
6: leg sweep, sweeping kick, crouching, spinning, leg extended along the floor, dust, big wind-up
7: leg sweep, sweeping kick, crouching, spinning, leg extended along the floor, dust, motion lines, impact flash
8: leg sweep, sweeping kick, crouching, spinning, leg extended along the floor, dust, follow-through
9: recovering, returning to fighting stance
```

### gon_air_attacks

8 frames · 1024×1024 each · join into `art/raw/gon_air_attacks.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, gon freecss, hunter x hunter, 1boy, male child, black hair, spiky hair, dark green hair tips, brown eyes, green jacket, short sleeves, green shorts, boots, short, compact build, midair, jumping, attacking, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: midair, jumping knee strike, knee raised, wind-up
2: midair, jumping knee strike, knee raised, motion lines, impact
3: midair, jumping knee strike, knee raised, follow-through
4: recovering, returning to fighting stance, midair
5: midair, two-handed overhead hammer blow, double axe handle, swinging down, wind-up
6: midair, two-handed overhead hammer blow, double axe handle, swinging down, motion lines, impact
7: midair, two-handed overhead hammer blow, double axe handle, swinging down, follow-through
8: recovering, returning to fighting stance, midair
```

### gon_rising_rock

6 frames · 1024×1024 each · join into `art/raw/gon_rising_rock.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, gon freecss, hunter x hunter, 1boy, male child, black hair, spiky hair, dark green hair tips, brown eyes, green jacket, short sleeves, green shorts, boots, short, compact build, jumping uppercut, golden yellow aura, glowing fist, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching low, fist glowing yellow
2: springing upward, fist rising
3: jumping uppercut, fist raised high, yellow aura trail, midair
4: peak of jump, arm straight up, bright aura burst
5: starting to fall, aura fading, midair
6: falling, arms lowering, midair
```

### gon_grab

6 frames · 1024×1024 each · join into `art/raw/gon_grab.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, gon freecss, hunter x hunter, 1boy, male child, black hair, spiky hair, dark green hair tips, brown eyes, green jacket, short sleeves, green shorts, boots, short, compact build, grabbing, throwing, solo, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: reaching forward with both hands
2: hands clenched forward, gripping
3: pulling in, leaning back
4: lifting, twisting the body
5: throwing forward with both arms, big swing
6: follow-through, arms extended forward
```

### gon_dizzy

4 frames · 1024×1024 each · join into `art/raw/gon_dizzy.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, gon freecss, hunter x hunter, 1boy, male child, black hair, spiky hair, dark green hair tips, brown eyes, green jacket, short sleeves, green shorts, boots, short, compact build, dizzy, dazed, @_@, swirly eyes, wobbly legs, arms hanging, small stars circling head, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: swaying left
2: swaying upright
3: swaying right
4: swaying upright
```

### gon_ren

4 frames · 1024×1024 each · join into `art/raw/gon_ren.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, gon freecss, hunter x hunter, 1boy, male child, black hair, spiky hair, dark green hair tips, brown eyes, green jacket, short sleeves, green shorts, boots, short, compact build, golden yellow aura, glowing aura, aura around body, power up, shouting, wide stance, fists clenched, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: small aura flaring up
2: aura growing
3: large aura
4: huge aura pulsing
```

### gon_ken

2 frames · 1024×1024 each · join into `art/raw/gon_ken.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, gon freecss, hunter x hunter, 1boy, male child, black hair, spiky hair, dark green hair tips, brown eyes, green jacket, short sleeves, green shorts, boots, short, compact build, thin golden yellow aura covering whole body, glowing outline, guarding, arms crossed in front, calm expression, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: steady aura
2: aura flickering slightly
```

### gon_ko

6 frames · 1024×1024 each · join into `art/raw/gon_ko.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, gon freecss, hunter x hunter, 1boy, male child, black hair, spiky hair, dark green hair tips, brown eyes, green jacket, short sleeves, green shorts, boots, short, compact build, golden yellow aura, ko, focused aura in fist, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: standing, gathering aura into right fist
2: all aura concentrated in fist, rest of body without aura
3: long step forward, fist drawn back
4: devastating straight punch, arm extended
5: blinding yellow flash at fist, impact lines
6: follow-through, aura fading
```

### gon_hatsu

7 frames · 1024×1024 each · join into `art/raw/gon_hatsu.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, gon freecss, hunter x hunter, 1boy, male child, black hair, spiky hair, dark green hair tips, brown eyes, green jacket, short sleeves, green shorts, boots, short, compact build, jajanken rock, full power, golden yellow aura, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: fist raised high, chanting, shouting
2: golden aura exploding around body, fist raised
3: crouching, fist drawn back, blazing aura
4: lunging forward, fist swinging
5: lunging punch, arm extended, huge burst of yellow aura
6: impact lines, aura explosion at fist
7: follow-through, aura fading
```

### gon_max_hatsu

10 frames · 1024×1024 each · join into `art/raw/gon_max_hatsu.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, gon freecss, hunter x hunter, 1boy, male child, black hair, spiky hair, dark green hair tips, brown eyes, green jacket, short sleeves, green shorts, boots, short, compact build, jajanken rock barrage, blazing golden yellow aura, wild aura, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: blazing aura, fist drawn back
2: fast punch, arm extended, yellow aura
3: pulling back, aura flaring
4: second fast punch, arm extended
5: pulling back, crouching, fist glowing brightly
6: fist raised high, aura exploding
7: leaping forward, giant glowing fist
8: enormous rock punch, arm extended, massive yellow aura explosion
9: huge explosion of aura, impact lines
10: follow-through, aura fading
```

### gon_win

6 frames · 1024×1024 each · join into `art/raw/gon_win.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, gon freecss, hunter x hunter, 1boy, male child, black hair, spiky hair, dark green hair tips, brown eyes, green jacket, short sleeves, green shorts, boots, short, compact build, victory pose, wide grin, fist raised in the air, small jump, grin, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: starting the victory pose
2: moving into the victory pose
3: victory pose
4: victory pose, held
5: victory pose, small movement
6: victory pose, held
```

### gon_portrait

Single image · 832×1216 (crop to 2:3) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, gon freecss, hunter x hunter, 1boy, male child, black hair, spiky hair, dark green hair tips, brown eyes, green jacket, short sleeves, green shorts, boots, short, compact build, upper body, portrait, head and shoulders, three-quarter view, turned to the right, looking at viewer, confident expression, simple background, (grey background:1.2)
```

### gon_face_icon

Single image · 1024×1024 (shrink to 32×24) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, gon freecss, hunter x hunter, 1boy, male child, black hair, spiky hair, dark green hair tips, brown eyes, green jacket, short sleeves, green shorts, boots, short, compact build, face, close-up, portrait, head only, three-quarter view, turned to the right, determined expression, bold simple shapes, simple background, (grey background:1.2)
```

### gon_hatsu_cutin

Single image · 1536×640 (crop to 13:5) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, gon freecss, hunter x hunter, 1boy, male child, black hair, spiky hair, dark green hair tips, brown eyes, green jacket, short sleeves, green shorts, boots, short, compact build, close-up, face focus, intense eyes, shouting, clenched fist, golden yellow aura, blazing aura, speed lines, dramatic lighting, dynamic angle, emphasis lines, wide shot banner
```

---

## Killua

Character tags used in every Killua prompt:

```
killua zoldyck, hunter x hunter, 1boy, male child, white hair, spiky hair, blue eyes, pale skin, white t-shirt, layered sleeves, navy long sleeves, purple shorts, sneakers, short, slim
```

Aura colour: **blue-white electric**.

### killua_ref_sheet

Single image · 1344×768 · use the **sheet** negative

Make this first. Use it as the IPAdapter reference image for every other piece of this character.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, killua zoldyck, hunter x hunter, 1boy, male child, white hair, spiky hair, blue eyes, pale skin, white t-shirt, layered sleeves, navy long sleeves, purple shorts, sneakers, short, slim, character sheet, reference sheet, multiple views, (front view, side view, back view, three-quarter view:1.1), standing, neutral pose, full body, same character, simple background, white background
```

### killua_idle

6 frames · 1024×1024 each · join into `art/raw/killua_idle.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, killua zoldyck, hunter x hunter, 1boy, male child, white hair, spiky hair, blue eyes, pale skin, white t-shirt, layered sleeves, navy long sleeves, purple shorts, sneakers, short, slim, assassin stance, low crouch, knees bent, one hand forward, fingers curved like claws, calm cold expression, standing, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: neutral
2: breathing in, shoulders rising slightly
3: shoulders raised
4: breathing out
5: shoulders lowering
6: settling back
```

### killua_walk

8 frames · 1024×1024 each · join into `art/raw/killua_walk.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, killua zoldyck, hunter x hunter, 1boy, male child, white hair, spiky hair, blue eyes, pale skin, white t-shirt, layered sleeves, navy long sleeves, purple shorts, sneakers, short, slim, walking forward, fighting stance, guard up, low posture, silent walk, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: walk cycle, right foot forward, contact
2: walk cycle, weight down on right foot
3: walk cycle, legs passing
4: walk cycle, rising on right foot
5: walk cycle, left foot forward, contact
6: walk cycle, weight down on left foot
7: walk cycle, legs passing
8: walk cycle, rising on left foot
```

### killua_dash

6 frames · 1024×1024 each · join into `art/raw/killua_dash.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, killua zoldyck, hunter x hunter, 1boy, male child, white hair, spiky hair, blue eyes, pale skin, white t-shirt, layered sleeves, navy long sleeves, purple shorts, sneakers, short, slim, running, dashing forward, leaning forward, motion lines, speed lines, body almost parallel to the ground, afterimages, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: run cycle, right foot pushing off
2: run cycle, both feet off the ground
3: run cycle, left foot landing
4: run cycle, left foot pushing off
5: run cycle, both feet off the ground
6: run cycle, right foot landing
```

### killua_jump

5 frames · 1024×1024 each · join into `art/raw/killua_jump.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, killua zoldyck, hunter x hunter, 1boy, male child, white hair, spiky hair, blue eyes, pale skin, white t-shirt, layered sleeves, navy long sleeves, purple shorts, sneakers, short, slim, jumping, front flip, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching, about to jump
2: leaving the ground, legs extending
3: rising, knees tucked, midair
4: peak of the jump, midair
5: falling, legs extended toward the ground, midair
```

### killua_crouch

3 frames · 1024×1024 each · join into `art/raw/killua_crouch.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, killua zoldyck, hunter x hunter, 1boy, male child, white hair, spiky hair, blue eyes, pale skin, white t-shirt, layered sleeves, navy long sleeves, purple shorts, sneakers, short, slim, crouching, fighting stance, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: standing, starting to crouch
2: half crouch, knees bending
3: squatting, low crouching fighting stance, guard up
```

### killua_block

4 frames · 1024×1024 each · join into `art/raw/killua_block.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, killua zoldyck, hunter x hunter, 1boy, male child, white hair, spiky hair, blue eyes, pale skin, white t-shirt, layered sleeves, navy long sleeves, purple shorts, sneakers, short, slim, guarding, blocking, bracing, forearms raised, focused expression, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: standing, forearms crossed in front of face
2: standing, forearms crossed in front of face, leaning back slightly
3: crouching, arms covering head
4: crouching, arms covering head, leaning back slightly
```

### killua_hit

4 frames · 1024×1024 each · join into `art/raw/killua_hit.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, killua zoldyck, hunter x hunter, 1boy, male child, white hair, spiky hair, blue eyes, pale skin, white t-shirt, layered sleeves, navy long sleeves, purple shorts, sneakers, short, slim, getting hit, pained expression, motion lines, gritted teeth, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: head snapping back, hit in the face
2: hunched over, hit in the stomach
3: staggering, leaning far back, heavy hit
4: crouching, flinching
```

### killua_knockdown

7 frames · 1024×1024 each · join into `art/raw/killua_knockdown.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, killua zoldyck, hunter x hunter, 1boy, male child, white hair, spiky hair, blue eyes, pale skin, white t-shirt, layered sleeves, navy long sleeves, purple shorts, sneakers, short, slim, knocked down, pained expression, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: launched backward, midair, body arched
2: falling backward, midair, head toward the left
3: hitting the ground, bouncing, impact dust
4: lying on back, on the ground, head toward the left
5: kip-up, legs swinging up
6: kip-up, springing off the hands
7: landing on feet
```

### killua_light_combo

9 frames · 1024×1024 each · join into `art/raw/killua_light_combo.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, killua zoldyck, hunter x hunter, 1boy, male child, white hair, spiky hair, blue eyes, pale skin, white t-shirt, layered sleeves, navy long sleeves, purple shorts, sneakers, short, slim, attacking, fighting, motion lines, white motion streaks, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: fast claw swipe, clawed hand, slashing, wind-up
2: fast claw swipe, clawed hand, slashing, motion lines, impact
3: recovering, returning to fighting stance
4: spinning backhand strike, wind-up
5: spinning backhand strike, motion lines, impact
6: recovering, returning to fighting stance
7: low sweeping kick, wind-up
8: low sweeping kick, motion lines, impact
9: recovering, returning to fighting stance
```

### killua_heavy

10 frames · 1024×1024 each · join into `art/raw/killua_heavy.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, killua zoldyck, hunter x hunter, 1boy, male child, white hair, spiky hair, blue eyes, pale skin, white t-shirt, layered sleeves, navy long sleeves, purple shorts, sneakers, short, slim, attacking, fighting, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: anticipation, leaning back
2: hand-blade thrust, fingers extended into sharp claws, lunging, big wind-up
3: hand-blade thrust, fingers extended into sharp claws, lunging, motion lines, impact flash
4: hand-blade thrust, fingers extended into sharp claws, lunging, follow-through
5: recovering, returning to fighting stance
6: crouching, ready to spring up
7: rising flip kick, backflip, kicking upward, starting to rise
8: rising flip kick, backflip, kicking upward, midair, rising, motion lines
9: peak of the jump, midair
10: falling, midair
```

### killua_thunderbolt

10 frames · 1024×1024 each · join into `art/raw/killua_thunderbolt.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, killua zoldyck, hunter x hunter, 1boy, male child, white hair, spiky hair, blue eyes, pale skin, white t-shirt, layered sleeves, navy long sleeves, purple shorts, sneakers, short, slim, blue-white electricity, lightning, electric aura, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: standing, small sparks around body
2: electricity crackling around body and hair
3: crouching, electricity building, hair glowing
4: crouching, bright crackling lightning
5: leaping upward, both hands raised, lightning
6: midair, both hands raised overhead
7: slamming down with both hands
8: blue lightning bolt striking the ground in front
9: lightning bolt fading, sparks on ground
10: recovering to stance, faint sparks
```

### killua_yoyo

8 frames · 1024×1024 each · join into `art/raw/killua_yoyo.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, killua zoldyck, hunter x hunter, 1boy, male child, white hair, spiky hair, blue eyes, pale skin, white t-shirt, layered sleeves, navy long sleeves, purple shorts, sneakers, short, slim, steel yo-yo, string, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: winding back, holding yo-yo
2: arm swung back, yo-yo behind
3: flinging yo-yo forward, arm extended
4: yo-yo flying forward on string
5: yo-yo at full extension, string taut
6: yo-yo at full extension, arm extended
7: pulling yo-yo back
8: catching yo-yo, recovering
```

### killua_heavy_forward

6 frames · 1024×1024 each · join into `art/raw/killua_heavy_forward.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, killua zoldyck, hunter x hunter, 1boy, male child, white hair, spiky hair, blue eyes, pale skin, white t-shirt, layered sleeves, navy long sleeves, purple shorts, sneakers, short, slim, attacking, lunging forward, long reach, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: anticipation, leaning back
2: sudden lunge, clawed hand thrust, low assassin posture, wind-up
3: sudden lunge, clawed hand thrust, low assassin posture, stepping in
4: sudden lunge, clawed hand thrust, low assassin posture, motion lines, impact flash
5: sudden lunge, clawed hand thrust, low assassin posture, follow-through
6: recovering, returning to fighting stance
```

### killua_crouch_attacks

9 frames · 1024×1024 each · join into `art/raw/killua_crouch_attacks.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, killua zoldyck, hunter x hunter, 1boy, male child, white hair, spiky hair, blue eyes, pale skin, white t-shirt, layered sleeves, navy long sleeves, purple shorts, sneakers, short, slim, crouching, attacking, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching, low claw swipe, wind-up
2: crouching, low claw swipe, motion lines, impact
3: crouching, low claw swipe, follow-through
4: recovering, returning to fighting stance
5: anticipation, leaning back
6: low sweeping kick along the floor, crouching, leg extended, big wind-up
7: low sweeping kick along the floor, crouching, leg extended, motion lines, impact flash
8: low sweeping kick along the floor, crouching, leg extended, follow-through
9: recovering, returning to fighting stance
```

### killua_air_attacks

8 frames · 1024×1024 each · join into `art/raw/killua_air_attacks.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, killua zoldyck, hunter x hunter, 1boy, male child, white hair, spiky hair, blue eyes, pale skin, white t-shirt, layered sleeves, navy long sleeves, purple shorts, sneakers, short, slim, midair, jumping, attacking, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: midair, downward claw swipe, wind-up
2: midair, downward claw swipe, motion lines, impact
3: midair, downward claw swipe, follow-through
4: recovering, returning to fighting stance, midair
5: midair, falling axe kick, heel coming down, wind-up
6: midair, falling axe kick, heel coming down, motion lines, impact
7: midair, falling axe kick, heel coming down, follow-through
8: recovering, returning to fighting stance, midair
```

### killua_lightning_dash

6 frames · 1024×1024 each · join into `art/raw/killua_lightning_dash.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, killua zoldyck, hunter x hunter, 1boy, male child, white hair, spiky hair, blue eyes, pale skin, white t-shirt, layered sleeves, navy long sleeves, purple shorts, sneakers, short, slim, blue-white electricity, lightning, afterimage, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching, electricity sparking on body
2: crouching, sparks intensify
3: blur-fast dash forward, electric afterimages
4: claw strike, clawed hand forward, lightning
5: follow-through, afterimages fading
6: recovering to stance
```

### killua_thunder_rise

6 frames · 1024×1024 each · join into `art/raw/killua_thunder_rise.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, killua zoldyck, hunter x hunter, 1boy, male child, white hair, spiky hair, blue eyes, pale skin, white t-shirt, layered sleeves, navy long sleeves, purple shorts, sneakers, short, slim, blue-white electricity, lightning, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching, sparks
2: leaping straight up, palm rising
3: upward palm strike, crackling lightning, midair
4: peak of jump, palm up, lightning burst
5: starting to fall, midair
6: falling, sparks fading, midair
```

### killua_yoyo_projectile

4 frames · 1024×1024 each · join into `art/raw/killua_yoyo_projectile.png` · use the **effect** negative

The effect alone, flying right and looping. Keep it the same size in every frame.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, no humans, visual effect, game sprite, steel yo-yo, spinning, from side, short taut string trailing to the left, centered, simple background, (grey background:1.2)
```

Frames:

```
1: yo-yo seen from the side
2: yo-yo rotated a quarter turn
3: yo-yo rotated half a turn
4: yo-yo rotated three quarters
```

### killua_godspeed

8 frames · 1024×1024 each · join into `art/raw/killua_godspeed.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, killua zoldyck, hunter x hunter, 1boy, male child, white hair, spiky hair, blue eyes, pale skin, white t-shirt, layered sleeves, navy long sleeves, purple shorts, sneakers, short, slim, godspeed, hair standing up, glowing hair, body wrapped in blue-white lightning, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: standing, crackling lightning around body
2: standing, lightning flickering, hair glowing
3: standing, lightning crackling brightly
4: standing, lightning flickering
5: crouching, ready to dash
6: blur-fast dash, electric afterimages
7: blur-fast dash, long lightning trail
8: stopping, sparks scattering
```

### killua_grab

6 frames · 1024×1024 each · join into `art/raw/killua_grab.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, killua zoldyck, hunter x hunter, 1boy, male child, white hair, spiky hair, blue eyes, pale skin, white t-shirt, layered sleeves, navy long sleeves, purple shorts, sneakers, short, slim, grabbing, throwing, solo, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: reaching forward with both hands
2: hands clenched forward, gripping
3: pulling in, leaning back
4: lifting, twisting the body
5: throwing forward with both arms, big swing
6: follow-through, arms extended forward
```

### killua_dizzy

4 frames · 1024×1024 each · join into `art/raw/killua_dizzy.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, killua zoldyck, hunter x hunter, 1boy, male child, white hair, spiky hair, blue eyes, pale skin, white t-shirt, layered sleeves, navy long sleeves, purple shorts, sneakers, short, slim, dizzy, dazed, @_@, swirly eyes, wobbly legs, arms hanging, small static sparks circling head, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: swaying left
2: swaying upright
3: swaying right
4: swaying upright
```

### killua_ren

4 frames · 1024×1024 each · join into `art/raw/killua_ren.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, killua zoldyck, hunter x hunter, 1boy, male child, white hair, spiky hair, blue eyes, pale skin, white t-shirt, layered sleeves, navy long sleeves, purple shorts, sneakers, short, slim, blue-white electric aura, glowing aura, aura around body, power up, shouting, wide stance, fists clenched, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: small aura flaring up
2: aura growing
3: large aura
4: huge aura pulsing
```

### killua_ken

2 frames · 1024×1024 each · join into `art/raw/killua_ken.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, killua zoldyck, hunter x hunter, 1boy, male child, white hair, spiky hair, blue eyes, pale skin, white t-shirt, layered sleeves, navy long sleeves, purple shorts, sneakers, short, slim, thin blue-white electric aura covering whole body, glowing outline, guarding, arms crossed in front, calm expression, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: steady aura
2: aura flickering slightly
```

### killua_ko

6 frames · 1024×1024 each · join into `art/raw/killua_ko.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, killua zoldyck, hunter x hunter, 1boy, male child, white hair, spiky hair, blue eyes, pale skin, white t-shirt, layered sleeves, navy long sleeves, purple shorts, sneakers, short, slim, blue-white lightning, ko, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: drawing all aura into one palm
2: palm crackling with concentrated lightning
3: sudden lunge forward
4: palm strike, arm extended
5: palm strike exploding with blue-white lightning
6: follow-through, sparks fading
```

### killua_hatsu

7 frames · 1024×1024 each · join into `art/raw/killua_hatsu.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, killua zoldyck, hunter x hunter, 1boy, male child, white hair, spiky hair, blue eyes, pale skin, white t-shirt, layered sleeves, navy long sleeves, purple shorts, sneakers, short, slim, narukami, blue-white lightning, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: raising both hands, electricity gathering
2: hands raised, electricity growing
3: drawing hands back, crackling lightning
4: thrusting palms forward
5: firing jagged lightning bolt from hands
6: lightning bolt leaving hands
7: bolt fading, recovering
```

### killua_max_hatsu

10 frames · 1024×1024 each · join into `art/raw/killua_max_hatsu.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, killua zoldyck, hunter x hunter, 1boy, male child, white hair, spiky hair, blue eyes, pale skin, white t-shirt, layered sleeves, navy long sleeves, purple shorts, sneakers, short, slim, godspeed whirlwind, hair standing up, glowing hair, body wrapped in lightning, afterimages, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: standing, lightning around body, hair glowing
2: crouching, lightning intensifying
3: blur-fast strike, electric afterimages
4: blur-fast claw strike
5: blur-fast strike, multiple afterimages
6: blur-fast strike, lightning trails
7: leaping, leg raised, lightning
8: huge lightning-charged kick, leg extended
9: kick impact, lightning explosion
10: landing, sparks scattering
```

### killua_win

6 frames · 1024×1024 each · join into `art/raw/killua_win.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, killua zoldyck, hunter x hunter, 1boy, male child, white hair, spiky hair, blue eyes, pale skin, white t-shirt, layered sleeves, navy long sleeves, purple shorts, sneakers, short, slim, hands in pockets, smirk, head turned, tongue out, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: starting the victory pose
2: moving into the victory pose
3: victory pose
4: victory pose, held
5: victory pose, small movement
6: victory pose, held
```

### killua_portrait

Single image · 832×1216 (crop to 2:3) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, killua zoldyck, hunter x hunter, 1boy, male child, white hair, spiky hair, blue eyes, pale skin, white t-shirt, layered sleeves, navy long sleeves, purple shorts, sneakers, short, slim, upper body, portrait, head and shoulders, three-quarter view, turned to the right, looking at viewer, confident expression, simple background, (grey background:1.2)
```

### killua_face_icon

Single image · 1024×1024 (shrink to 32×24) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, killua zoldyck, hunter x hunter, 1boy, male child, white hair, spiky hair, blue eyes, pale skin, white t-shirt, layered sleeves, navy long sleeves, purple shorts, sneakers, short, slim, face, close-up, portrait, head only, three-quarter view, turned to the right, determined expression, bold simple shapes, simple background, (grey background:1.2)
```

### killua_hatsu_cutin

Single image · 1536×640 (crop to 13:5) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, killua zoldyck, hunter x hunter, 1boy, male child, white hair, spiky hair, blue eyes, pale skin, white t-shirt, layered sleeves, navy long sleeves, purple shorts, sneakers, short, slim, close-up, face focus, intense eyes, shouting, glowing eyes, lightning, electricity arcing, blue-white electric aura, blazing aura, speed lines, dramatic lighting, dynamic angle, emphasis lines, wide shot banner
```

---

## Kurapika

Character tags used in every Kurapika prompt:

```
kurapika, hunter x hunter, 1boy, blonde hair, short hair, bob cut, grey eyes, blue tabard, gold trim, long white tunic, chain, chains hanging from right hand fingers, slim, average height
```

Aura colour: **lavender purple**.

### kurapika_ref_sheet

Single image · 1344×768 · use the **sheet** negative

Make this first. Use it as the IPAdapter reference image for every other piece of this character.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kurapika, hunter x hunter, 1boy, blonde hair, short hair, bob cut, grey eyes, blue tabard, gold trim, long white tunic, chain, chains hanging from right hand fingers, slim, average height, character sheet, reference sheet, multiple views, (front view, side view, back view, three-quarter view:1.1), standing, neutral pose, full body, same character, simple background, white background
```

### kurapika_idle

6 frames · 1024×1024 each · join into `art/raw/kurapika_idle.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kurapika, hunter x hunter, 1boy, blonde hair, short hair, bob cut, grey eyes, blue tabard, gold trim, long white tunic, chain, chains hanging from right hand fingers, slim, average height, side stance, right hand raised, chains dangling from fingers, calm serious expression, standing, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: neutral
2: breathing in, shoulders rising slightly
3: shoulders raised
4: breathing out
5: shoulders lowering
6: settling back
```

### kurapika_walk

8 frames · 1024×1024 each · join into `art/raw/kurapika_walk.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kurapika, hunter x hunter, 1boy, blonde hair, short hair, bob cut, grey eyes, blue tabard, gold trim, long white tunic, chain, chains hanging from right hand fingers, slim, average height, walking forward, fighting stance, guard up, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: walk cycle, right foot forward, contact
2: walk cycle, weight down on right foot
3: walk cycle, legs passing
4: walk cycle, rising on right foot
5: walk cycle, left foot forward, contact
6: walk cycle, weight down on left foot
7: walk cycle, legs passing
8: walk cycle, rising on left foot
```

### kurapika_dash

6 frames · 1024×1024 each · join into `art/raw/kurapika_dash.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kurapika, hunter x hunter, 1boy, blonde hair, short hair, bob cut, grey eyes, blue tabard, gold trim, long white tunic, chain, chains hanging from right hand fingers, slim, average height, running, dashing forward, leaning forward, motion lines, speed lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: run cycle, right foot pushing off
2: run cycle, both feet off the ground
3: run cycle, left foot landing
4: run cycle, left foot pushing off
5: run cycle, both feet off the ground
6: run cycle, right foot landing
```

### kurapika_jump

5 frames · 1024×1024 each · join into `art/raw/kurapika_jump.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kurapika, hunter x hunter, 1boy, blonde hair, short hair, bob cut, grey eyes, blue tabard, gold trim, long white tunic, chain, chains hanging from right hand fingers, slim, average height, jumping, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching, about to jump
2: leaving the ground, legs extending
3: rising, knees tucked, midair
4: peak of the jump, midair
5: falling, legs extended toward the ground, midair
```

### kurapika_crouch

3 frames · 1024×1024 each · join into `art/raw/kurapika_crouch.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kurapika, hunter x hunter, 1boy, blonde hair, short hair, bob cut, grey eyes, blue tabard, gold trim, long white tunic, chain, chains hanging from right hand fingers, slim, average height, crouching, fighting stance, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: standing, starting to crouch
2: half crouch, knees bending
3: squatting, low crouching fighting stance, guard up
```

### kurapika_block

4 frames · 1024×1024 each · join into `art/raw/kurapika_block.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kurapika, hunter x hunter, 1boy, blonde hair, short hair, bob cut, grey eyes, blue tabard, gold trim, long white tunic, chain, chains hanging from right hand fingers, slim, average height, guarding, blocking, bracing, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: standing, forearms crossed in front of face
2: standing, forearms crossed in front of face, leaning back slightly
3: crouching, arms covering head
4: crouching, arms covering head, leaning back slightly
```

### kurapika_hit

4 frames · 1024×1024 each · join into `art/raw/kurapika_hit.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kurapika, hunter x hunter, 1boy, blonde hair, short hair, bob cut, grey eyes, blue tabard, gold trim, long white tunic, chain, chains hanging from right hand fingers, slim, average height, getting hit, pained expression, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: head snapping back, hit in the face
2: hunched over, hit in the stomach
3: staggering, leaning far back, heavy hit
4: crouching, flinching
```

### kurapika_knockdown

7 frames · 1024×1024 each · join into `art/raw/kurapika_knockdown.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kurapika, hunter x hunter, 1boy, blonde hair, short hair, bob cut, grey eyes, blue tabard, gold trim, long white tunic, chain, chains hanging from right hand fingers, slim, average height, knocked down, pained expression, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: launched backward, midair, body arched
2: falling backward, midair, head toward the left
3: hitting the ground, bouncing, impact dust
4: lying on back, on the ground, head toward the left
5: pushing up from the ground
6: kneeling on one knee
7: standing up
```

### kurapika_light_combo

9 frames · 1024×1024 each · join into `art/raw/kurapika_light_combo.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kurapika, hunter x hunter, 1boy, blonde hair, short hair, bob cut, grey eyes, blue tabard, gold trim, long white tunic, chain, chains hanging from right hand fingers, slim, average height, attacking, fighting, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: jab with chain-wrapped fist, wind-up
2: jab with chain-wrapped fist, motion lines, impact
3: recovering, returning to fighting stance
4: whipping chain forward, chain snap, wind-up
5: whipping chain forward, chain snap, motion lines, impact
6: recovering, returning to fighting stance
7: spinning kick, wind-up
8: spinning kick, motion lines, impact
9: recovering, returning to fighting stance
```

### kurapika_heavy

10 frames · 1024×1024 each · join into `art/raw/kurapika_heavy.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kurapika, hunter x hunter, 1boy, blonde hair, short hair, bob cut, grey eyes, blue tabard, gold trim, long white tunic, chain, chains hanging from right hand fingers, slim, average height, attacking, fighting, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: anticipation, leaning back
2: swinging chain overhead, chain lash, big wind-up
3: swinging chain overhead, chain lash, motion lines, impact flash
4: swinging chain overhead, chain lash, follow-through
5: recovering, returning to fighting stance
6: crouching, ready to spring up
7: rising chain whip, swinging chain upward, jumping, starting to rise
8: rising chain whip, swinging chain upward, jumping, midair, rising, motion lines
9: peak of the jump, midair
10: falling, midair
```

### kurapika_heavy_forward

6 frames · 1024×1024 each · join into `art/raw/kurapika_heavy_forward.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kurapika, hunter x hunter, 1boy, blonde hair, short hair, bob cut, grey eyes, blue tabard, gold trim, long white tunic, chain, chains hanging from right hand fingers, slim, average height, attacking, lunging forward, long reach, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: anticipation, leaning back
2: stepping forward, sweeping chain horizontally, long reach, wind-up
3: stepping forward, sweeping chain horizontally, long reach, stepping in
4: stepping forward, sweeping chain horizontally, long reach, motion lines, impact flash
5: stepping forward, sweeping chain horizontally, long reach, follow-through
6: recovering, returning to fighting stance
```

### kurapika_crouch_attacks

9 frames · 1024×1024 each · join into `art/raw/kurapika_crouch_attacks.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kurapika, hunter x hunter, 1boy, blonde hair, short hair, bob cut, grey eyes, blue tabard, gold trim, long white tunic, chain, chains hanging from right hand fingers, slim, average height, crouching, attacking, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching, low chain whip, wind-up
2: crouching, low chain whip, motion lines, impact
3: crouching, low chain whip, follow-through
4: recovering, returning to fighting stance
5: anticipation, leaning back
6: crouching, chain sweeping along the floor, big wind-up
7: crouching, chain sweeping along the floor, motion lines, impact flash
8: crouching, chain sweeping along the floor, follow-through
9: recovering, returning to fighting stance
```

### kurapika_air_attacks

8 frames · 1024×1024 each · join into `art/raw/kurapika_air_attacks.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kurapika, hunter x hunter, 1boy, blonde hair, short hair, bob cut, grey eyes, blue tabard, gold trim, long white tunic, chain, chains hanging from right hand fingers, slim, average height, midair, jumping, attacking, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: midair, flying kick, wind-up
2: midair, flying kick, motion lines, impact
3: midair, flying kick, follow-through
4: recovering, returning to fighting stance, midair
5: midair, slamming chain downward, wind-up
6: midair, slamming chain downward, motion lines, impact
7: midair, slamming chain downward, follow-through
8: recovering, returning to fighting stance, midair
```

### kurapika_dowsing_chain

5 frames · 1024×1024 each · join into `art/raw/kurapika_dowsing_chain.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kurapika, hunter x hunter, 1boy, blonde hair, short hair, bob cut, grey eyes, blue tabard, gold trim, long white tunic, chain, chains hanging from right hand fingers, slim, average height, dowsing chain, chain with pendulum weight, glowing chain, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: chain dangling from fingers, weight swinging
2: arm drawn back, chain swinging
3: flinging chain forward, arm extended
4: chain and pendulum weight flying forward
5: chain at full extension, recovering
```

### kurapika_dowsing_chain_projectile

4 frames · 1024×1024 each · join into `art/raw/kurapika_dowsing_chain_projectile.png` · use the **effect** negative

The effect alone, flying right and looping. Keep it the same size in every frame.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, no humans, visual effect, game sprite, dowsing chain, pendulum weight on chain, glowing, flying right, lavender aura, centered, simple background, (grey background:1.2)
```

Frames:

```
1: pendulum weight at the front, chain trailing left
2: pendulum weight swinging slightly up
3: pendulum weight level, chain wavy
4: pendulum weight swinging slightly down
```

### kurapika_chain_strike

5 frames · 1024×1024 each · join into `art/raw/kurapika_chain_strike.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kurapika, hunter x hunter, 1boy, blonde hair, short hair, bob cut, grey eyes, blue tabard, gold trim, long white tunic, chain, chains hanging from right hand fingers, slim, average height, chain whip, chain, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: drawing chain back
2: lunging forward
3: whipping chain forward, motion lines
4: chain fully extended, impact
5: pulling chain back, recovering
```

### kurapika_holy_chain_rise

5 frames · 1024×1024 each · join into `art/raw/kurapika_holy_chain_rise.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kurapika, hunter x hunter, 1boy, blonde hair, short hair, bob cut, grey eyes, blue tabard, gold trim, long white tunic, chain, chains hanging from right hand fingers, slim, average height, holy chain, glowing chain, lavender purple aura, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching, chain glowing
2: jumping upward, chain swinging up
3: rising, chain whirling overhead, midair
4: peak of jump, glowing chain arc
5: falling, chain trailing, midair
```

### kurapika_grab

6 frames · 1024×1024 each · join into `art/raw/kurapika_grab.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kurapika, hunter x hunter, 1boy, blonde hair, short hair, bob cut, grey eyes, blue tabard, gold trim, long white tunic, chain, chains hanging from right hand fingers, slim, average height, grabbing, throwing, solo, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: reaching forward with both hands
2: hands clenched forward, gripping
3: pulling in, leaning back
4: lifting, twisting the body
5: throwing forward with both arms, big swing
6: follow-through, arms extended forward
```

### kurapika_dizzy

4 frames · 1024×1024 each · join into `art/raw/kurapika_dizzy.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kurapika, hunter x hunter, 1boy, blonde hair, short hair, bob cut, grey eyes, blue tabard, gold trim, long white tunic, chain, chains hanging from right hand fingers, slim, average height, dizzy, dazed, @_@, swirly eyes, wobbly legs, arms hanging, small stars circling head, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: swaying left
2: swaying upright
3: swaying right
4: swaying upright
```

### kurapika_ren

4 frames · 1024×1024 each · join into `art/raw/kurapika_ren.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kurapika, hunter x hunter, 1boy, blonde hair, short hair, bob cut, grey eyes, blue tabard, gold trim, long white tunic, chain, chains hanging from right hand fingers, slim, average height, lavender purple aura, glowing aura, aura around body, power up, shouting, wide stance, fists clenched, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: small aura flaring up
2: aura growing
3: large aura
4: huge aura pulsing
```

### kurapika_ken

2 frames · 1024×1024 each · join into `art/raw/kurapika_ken.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kurapika, hunter x hunter, 1boy, blonde hair, short hair, bob cut, grey eyes, blue tabard, gold trim, long white tunic, chain, chains hanging from right hand fingers, slim, average height, thin lavender purple aura covering whole body, glowing outline, guarding, arms crossed in front, calm expression, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: steady aura
2: aura flickering slightly
```

### kurapika_ko

6 frames · 1024×1024 each · join into `art/raw/kurapika_ko.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kurapika, hunter x hunter, 1boy, blonde hair, short hair, bob cut, grey eyes, blue tabard, gold trim, long white tunic, chain, chains hanging from right hand fingers, slim, average height, chain hammer, lavender purple aura, ko, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: wrapping chain around fist, gathering aura
2: fist wrapped in glowing chain, bright aura
3: stepping forward, fist drawn back
4: devastating punch, chain-wrapped fist
5: blinding flash at fist, impact lines
6: follow-through, aura fading
```

### kurapika_hatsu

4 frames · 1024×1024 each · join into `art/raw/kurapika_hatsu.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kurapika, hunter x hunter, 1boy, blonde hair, short hair, bob cut, grey eyes, blue tabard, gold trim, long white tunic, chain, chains hanging from right hand fingers, slim, average height, emperor time, red eyes, glowing scarlet eyes, lavender purple aura, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: head lowered, eyes closed
2: eyes opening, scarlet glowing eyes
3: aura flaring around body, chains glowing
4: intense glare, aura blazing
```

### kurapika_max_hatsu

8 frames · 1024×1024 each · join into `art/raw/kurapika_max_hatsu.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kurapika, hunter x hunter, 1boy, blonde hair, short hair, bob cut, grey eyes, blue tabard, gold trim, long white tunic, chain, chains hanging from right hand fingers, slim, average height, chain jail, glowing chains, lavender purple aura, huge aura, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: raising right hand, chains glowing
2: aura flaring, chains rising
3: flinging chains forward
4: chains flying forward in a spiral
5: chains wrapping and binding in front
6: pulling chains taut, both hands
7: chain jail closing, bright flash
8: recovering, chains returning
```

### kurapika_win

6 frames · 1024×1024 each · join into `art/raw/kurapika_win.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kurapika, hunter x hunter, 1boy, blonde hair, short hair, bob cut, grey eyes, blue tabard, gold trim, long white tunic, chain, chains hanging from right hand fingers, slim, average height, standing calmly, eyes closed, chain held up in right hand, tabard flowing, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: starting the victory pose
2: moving into the victory pose
3: victory pose
4: victory pose, held
5: victory pose, small movement
6: victory pose, held
```

### kurapika_portrait

Single image · 832×1216 (crop to 2:3) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kurapika, hunter x hunter, 1boy, blonde hair, short hair, bob cut, grey eyes, blue tabard, gold trim, long white tunic, chain, chains hanging from right hand fingers, slim, average height, upper body, portrait, head and shoulders, three-quarter view, turned to the right, looking at viewer, confident expression, simple background, (grey background:1.2)
```

### kurapika_face_icon

Single image · 1024×1024 (shrink to 32×24) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kurapika, hunter x hunter, 1boy, blonde hair, short hair, bob cut, grey eyes, blue tabard, gold trim, long white tunic, chain, chains hanging from right hand fingers, slim, average height, face, close-up, portrait, head only, three-quarter view, turned to the right, determined expression, bold simple shapes, simple background, (grey background:1.2)
```

### kurapika_hatsu_cutin

Single image · 1536×640 (crop to 13:5) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kurapika, hunter x hunter, 1boy, blonde hair, short hair, bob cut, grey eyes, blue tabard, gold trim, long white tunic, chain, chains hanging from right hand fingers, slim, average height, close-up, face focus, intense eyes, shouting, lavender purple aura, blazing aura, speed lines, dramatic lighting, dynamic angle, emphasis lines, wide shot banner
```

---

## Leorio

Character tags used in every Leorio prompt:

```
leorio paradinight, hunter x hunter, 1boy, tall, black hair, short hair, spiky hair, round eyewear, tinted eyewear, dark blue suit, loose necktie, holding briefcase, average build
```

Aura colour: **mint green**.

### leorio_ref_sheet

Single image · 1344×768 · use the **sheet** negative

Make this first. Use it as the IPAdapter reference image for every other piece of this character.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, leorio paradinight, hunter x hunter, 1boy, tall, black hair, short hair, spiky hair, round eyewear, tinted eyewear, dark blue suit, loose necktie, holding briefcase, average build, character sheet, reference sheet, multiple views, (front view, side view, back view, three-quarter view:1.1), standing, neutral pose, full body, same character, simple background, white background
```

### leorio_idle

6 frames · 1024×1024 each · join into `art/raw/leorio_idle.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, leorio paradinight, hunter x hunter, 1boy, tall, black hair, short hair, spiky hair, round eyewear, tinted eyewear, dark blue suit, loose necktie, holding briefcase, average build, boxing stance, one fist up, briefcase in other hand, confident grin, standing, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: neutral
2: breathing in, shoulders rising slightly
3: shoulders raised
4: breathing out
5: shoulders lowering
6: settling back
```

### leorio_walk

8 frames · 1024×1024 each · join into `art/raw/leorio_walk.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, leorio paradinight, hunter x hunter, 1boy, tall, black hair, short hair, spiky hair, round eyewear, tinted eyewear, dark blue suit, loose necktie, holding briefcase, average build, walking forward, fighting stance, guard up, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: walk cycle, right foot forward, contact
2: walk cycle, weight down on right foot
3: walk cycle, legs passing
4: walk cycle, rising on right foot
5: walk cycle, left foot forward, contact
6: walk cycle, weight down on left foot
7: walk cycle, legs passing
8: walk cycle, rising on left foot
```

### leorio_dash

6 frames · 1024×1024 each · join into `art/raw/leorio_dash.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, leorio paradinight, hunter x hunter, 1boy, tall, black hair, short hair, spiky hair, round eyewear, tinted eyewear, dark blue suit, loose necktie, holding briefcase, average build, running, dashing forward, leaning forward, motion lines, speed lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: run cycle, right foot pushing off
2: run cycle, both feet off the ground
3: run cycle, left foot landing
4: run cycle, left foot pushing off
5: run cycle, both feet off the ground
6: run cycle, right foot landing
```

### leorio_jump

5 frames · 1024×1024 each · join into `art/raw/leorio_jump.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, leorio paradinight, hunter x hunter, 1boy, tall, black hair, short hair, spiky hair, round eyewear, tinted eyewear, dark blue suit, loose necktie, holding briefcase, average build, jumping, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching, about to jump
2: leaving the ground, legs extending
3: rising, knees tucked, midair
4: peak of the jump, midair
5: falling, legs extended toward the ground, midair
```

### leorio_crouch

3 frames · 1024×1024 each · join into `art/raw/leorio_crouch.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, leorio paradinight, hunter x hunter, 1boy, tall, black hair, short hair, spiky hair, round eyewear, tinted eyewear, dark blue suit, loose necktie, holding briefcase, average build, crouching, fighting stance, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: standing, starting to crouch
2: half crouch, knees bending
3: squatting, low crouching fighting stance, guard up
```

### leorio_block

4 frames · 1024×1024 each · join into `art/raw/leorio_block.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, leorio paradinight, hunter x hunter, 1boy, tall, black hair, short hair, spiky hair, round eyewear, tinted eyewear, dark blue suit, loose necktie, holding briefcase, average build, guarding, blocking, bracing, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: standing, forearms crossed in front of face
2: standing, forearms crossed in front of face, leaning back slightly
3: crouching, arms covering head
4: crouching, arms covering head, leaning back slightly
```

### leorio_hit

4 frames · 1024×1024 each · join into `art/raw/leorio_hit.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, leorio paradinight, hunter x hunter, 1boy, tall, black hair, short hair, spiky hair, round eyewear, tinted eyewear, dark blue suit, loose necktie, holding briefcase, average build, getting hit, pained expression, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: head snapping back, hit in the face
2: hunched over, hit in the stomach
3: staggering, leaning far back, heavy hit
4: crouching, flinching
```

### leorio_knockdown

7 frames · 1024×1024 each · join into `art/raw/leorio_knockdown.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, leorio paradinight, hunter x hunter, 1boy, tall, black hair, short hair, spiky hair, round eyewear, tinted eyewear, dark blue suit, loose necktie, holding briefcase, average build, knocked down, pained expression, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: launched backward, midair, body arched
2: falling backward, midair, head toward the left
3: hitting the ground, bouncing, impact dust
4: lying on back, on the ground, head toward the left
5: pushing up from the ground
6: kneeling on one knee
7: standing up
```

### leorio_light_combo

9 frames · 1024×1024 each · join into `art/raw/leorio_light_combo.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, leorio paradinight, hunter x hunter, 1boy, tall, black hair, short hair, spiky hair, round eyewear, tinted eyewear, dark blue suit, loose necktie, holding briefcase, average build, attacking, fighting, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: jab, punching, wind-up
2: jab, punching, motion lines, impact
3: recovering, returning to fighting stance
4: hook punch, wind-up
5: hook punch, motion lines, impact
6: recovering, returning to fighting stance
7: front kick, kicking, wind-up
8: front kick, kicking, motion lines, impact
9: recovering, returning to fighting stance
```

### leorio_heavy

10 frames · 1024×1024 each · join into `art/raw/leorio_heavy.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, leorio paradinight, hunter x hunter, 1boy, tall, black hair, short hair, spiky hair, round eyewear, tinted eyewear, dark blue suit, loose necktie, holding briefcase, average build, attacking, fighting, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: anticipation, leaning back
2: swinging briefcase, briefcase swing, big wind-up
3: swinging briefcase, briefcase swing, motion lines, impact flash
4: swinging briefcase, briefcase swing, follow-through
5: recovering, returning to fighting stance
6: crouching, ready to spring up
7: uppercut, rising, fist raised high, starting to rise
8: uppercut, rising, fist raised high, midair, rising, motion lines
9: peak of the jump, midair
10: falling, midair
```

### leorio_heavy_forward

6 frames · 1024×1024 each · join into `art/raw/leorio_heavy_forward.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, leorio paradinight, hunter x hunter, 1boy, tall, black hair, short hair, spiky hair, round eyewear, tinted eyewear, dark blue suit, loose necktie, holding briefcase, average build, attacking, lunging forward, long reach, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: anticipation, leaning back
2: stepping forward, hook punch, long reach, wind-up
3: stepping forward, hook punch, long reach, stepping in
4: stepping forward, hook punch, long reach, motion lines, impact flash
5: stepping forward, hook punch, long reach, follow-through
6: recovering, returning to fighting stance
```

### leorio_crouch_attacks

9 frames · 1024×1024 each · join into `art/raw/leorio_crouch_attacks.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, leorio paradinight, hunter x hunter, 1boy, tall, black hair, short hair, spiky hair, round eyewear, tinted eyewear, dark blue suit, loose necktie, holding briefcase, average build, crouching, attacking, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching, low jab, wind-up
2: crouching, low jab, motion lines, impact
3: crouching, low jab, follow-through
4: recovering, returning to fighting stance
5: anticipation, leaning back
6: leg sweep, crouching, leg extended along the floor, big wind-up
7: leg sweep, crouching, leg extended along the floor, motion lines, impact flash
8: leg sweep, crouching, leg extended along the floor, follow-through
9: recovering, returning to fighting stance
```

### leorio_air_attacks

8 frames · 1024×1024 each · join into `art/raw/leorio_air_attacks.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, leorio paradinight, hunter x hunter, 1boy, tall, black hair, short hair, spiky hair, round eyewear, tinted eyewear, dark blue suit, loose necktie, holding briefcase, average build, midair, jumping, attacking, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: midair, knee strike, wind-up
2: midair, knee strike, motion lines, impact
3: midair, knee strike, follow-through
4: recovering, returning to fighting stance, midair
5: midair, slamming briefcase downward, wind-up
6: midair, slamming briefcase downward, motion lines, impact
7: midair, slamming briefcase downward, follow-through
8: recovering, returning to fighting stance, midair
```

### leorio_warp_punch

5 frames · 1024×1024 each · join into `art/raw/leorio_warp_punch.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, leorio paradinight, hunter x hunter, 1boy, tall, black hair, short hair, spiky hair, round eyewear, tinted eyewear, dark blue suit, loose necktie, holding briefcase, average build, warp punch, mint green aura, aura portal, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: drawing fist back, aura gathering
2: punching into a glowing portal in front of him
3: fist inside portal, green aura burst
4: aura fist shooting out of portal forward
5: pulling arm back, recovering
```

### leorio_warp_punch_projectile

4 frames · 1024×1024 each · join into `art/raw/leorio_warp_punch_projectile.png` · use the **effect** negative

The effect alone, flying right and looping. Keep it the same size in every frame.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, no humans, visual effect, game sprite, glowing mint green aura fist, flying right, energy trail, centered, simple background, (grey background:1.2)
```

Frames:

```
1: aura fist with short trail
2: aura fist with long trail
3: aura fist pulsing
4: aura fist with sparks
```

### leorio_briefcase_rush

5 frames · 1024×1024 each · join into `art/raw/leorio_briefcase_rush.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, leorio paradinight, hunter x hunter, 1boy, tall, black hair, short hair, spiky hair, round eyewear, tinted eyewear, dark blue suit, loose necktie, holding briefcase, average build, swinging briefcase, charging, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: holding briefcase back
2: running forward
3: swinging briefcase forward
4: briefcase impact, motion lines
5: recovering
```

### leorio_doctor_uppercut

5 frames · 1024×1024 each · join into `art/raw/leorio_doctor_uppercut.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, leorio paradinight, hunter x hunter, 1boy, tall, black hair, short hair, spiky hair, round eyewear, tinted eyewear, dark blue suit, loose necktie, holding briefcase, average build, uppercut, mint green aura, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching, fist low
2: rising uppercut
3: fist raised high, jumping, midair
4: peak of jump
5: falling, midair
```

### leorio_grab

6 frames · 1024×1024 each · join into `art/raw/leorio_grab.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, leorio paradinight, hunter x hunter, 1boy, tall, black hair, short hair, spiky hair, round eyewear, tinted eyewear, dark blue suit, loose necktie, holding briefcase, average build, grabbing, throwing, solo, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: reaching forward with both hands
2: hands clenched forward, gripping
3: pulling in, leaning back
4: lifting, twisting the body
5: throwing forward with both arms, big swing
6: follow-through, arms extended forward
```

### leorio_dizzy

4 frames · 1024×1024 each · join into `art/raw/leorio_dizzy.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, leorio paradinight, hunter x hunter, 1boy, tall, black hair, short hair, spiky hair, round eyewear, tinted eyewear, dark blue suit, loose necktie, holding briefcase, average build, dizzy, dazed, @_@, swirly eyes, wobbly legs, arms hanging, small stars circling head, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: swaying left
2: swaying upright
3: swaying right
4: swaying upright
```

### leorio_ren

4 frames · 1024×1024 each · join into `art/raw/leorio_ren.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, leorio paradinight, hunter x hunter, 1boy, tall, black hair, short hair, spiky hair, round eyewear, tinted eyewear, dark blue suit, loose necktie, holding briefcase, average build, mint green aura, glowing aura, aura around body, power up, shouting, wide stance, fists clenched, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: small aura flaring up
2: aura growing
3: large aura
4: huge aura pulsing
```

### leorio_ken

2 frames · 1024×1024 each · join into `art/raw/leorio_ken.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, leorio paradinight, hunter x hunter, 1boy, tall, black hair, short hair, spiky hair, round eyewear, tinted eyewear, dark blue suit, loose necktie, holding briefcase, average build, thin mint green aura covering whole body, glowing outline, guarding, arms crossed in front, calm expression, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: steady aura
2: aura flickering slightly
```

### leorio_ko

6 frames · 1024×1024 each · join into `art/raw/leorio_ko.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, leorio paradinight, hunter x hunter, 1boy, tall, black hair, short hair, spiky hair, round eyewear, tinted eyewear, dark blue suit, loose necktie, holding briefcase, average build, warp smash, mint green aura, ko, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: gathering aura into fist
2: fist glowing brightly
3: punching the ground, aura burst
4: giant aura fist erupting forward
5: blinding flash
6: recovering
```

### leorio_hatsu

5 frames · 1024×1024 each · join into `art/raw/leorio_hatsu.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, leorio paradinight, hunter x hunter, 1boy, tall, black hair, short hair, spiky hair, round eyewear, tinted eyewear, dark blue suit, loose necktie, holding briefcase, average build, warp barrage, mint green aura, aura portals, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: drawing fist back
2: punch into portal
3: second punch into portal
4: third punch, multiple portals
5: recovering
```

### leorio_max_hatsu

7 frames · 1024×1024 each · join into `art/raw/leorio_max_hatsu.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, leorio paradinight, hunter x hunter, 1boy, tall, black hair, short hair, spiky hair, round eyewear, tinted eyewear, dark blue suit, loose necktie, holding briefcase, average build, doctor's fury, huge mint green aura, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: shouting, aura flaring
2: fist raised high
3: punching the ground
4: giant portal opening
5: huge aura fist erupting forward
6: impact explosion
7: recovering
```

### leorio_win

6 frames · 1024×1024 each · join into `art/raw/leorio_win.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, leorio paradinight, hunter x hunter, 1boy, tall, black hair, short hair, spiky hair, round eyewear, tinted eyewear, dark blue suit, loose necktie, holding briefcase, average build, thumbs up, adjusting glasses, briefcase over shoulder, confident grin, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: starting the victory pose
2: moving into the victory pose
3: victory pose
4: victory pose, held
5: victory pose, small movement
6: victory pose, held
```

### leorio_portrait

Single image · 832×1216 (crop to 2:3) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, leorio paradinight, hunter x hunter, 1boy, tall, black hair, short hair, spiky hair, round eyewear, tinted eyewear, dark blue suit, loose necktie, holding briefcase, average build, upper body, portrait, head and shoulders, three-quarter view, turned to the right, looking at viewer, confident expression, simple background, (grey background:1.2)
```

### leorio_face_icon

Single image · 1024×1024 (shrink to 32×24) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, leorio paradinight, hunter x hunter, 1boy, tall, black hair, short hair, spiky hair, round eyewear, tinted eyewear, dark blue suit, loose necktie, holding briefcase, average build, face, close-up, portrait, head only, three-quarter view, turned to the right, determined expression, bold simple shapes, simple background, (grey background:1.2)
```

### leorio_hatsu_cutin

Single image · 1536×640 (crop to 13:5) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, leorio paradinight, hunter x hunter, 1boy, tall, black hair, short hair, spiky hair, round eyewear, tinted eyewear, dark blue suit, loose necktie, holding briefcase, average build, close-up, face focus, intense eyes, shouting, mint green aura, blazing aura, speed lines, dramatic lighting, dynamic angle, emphasis lines, wide shot banner
```

---

## Hisoka

Character tags used in every Hisoka prompt:

```
hisoka morow, hunter x hunter, 1boy, tall, red hair, slicked up hair, golden eyes, star facial mark, teardrop facial mark, jester top, card suit symbols, purple pants, holding playing card, lean
```

Aura colour: **pink**. Hisoka's hair is close to magenta. The prompts ask for **red hair** so the slicer does not key it out; if parts of his hair still vanish after slicing, shift the hue toward red in an editor.

### hisoka_ref_sheet

Single image · 1344×768 · use the **sheet** negative

Make this first. Use it as the IPAdapter reference image for every other piece of this character.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, hisoka morow, hunter x hunter, 1boy, tall, red hair, slicked up hair, golden eyes, star facial mark, teardrop facial mark, jester top, card suit symbols, purple pants, holding playing card, lean, character sheet, reference sheet, multiple views, (front view, side view, back view, three-quarter view:1.1), standing, neutral pose, full body, same character, simple background, white background
```

### hisoka_idle

6 frames · 1024×1024 each · join into `art/raw/hisoka_idle.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, hisoka morow, hunter x hunter, 1boy, tall, red hair, slicked up hair, golden eyes, star facial mark, teardrop facial mark, jester top, card suit symbols, purple pants, holding playing card, lean, relaxed stance, slouching, playing card between fingers, creepy smile, standing, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: neutral
2: breathing in, shoulders rising slightly
3: shoulders raised
4: breathing out
5: shoulders lowering
6: settling back
```

### hisoka_walk

8 frames · 1024×1024 each · join into `art/raw/hisoka_walk.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, hisoka morow, hunter x hunter, 1boy, tall, red hair, slicked up hair, golden eyes, star facial mark, teardrop facial mark, jester top, card suit symbols, purple pants, holding playing card, lean, walking forward, fighting stance, guard up, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: walk cycle, right foot forward, contact
2: walk cycle, weight down on right foot
3: walk cycle, legs passing
4: walk cycle, rising on right foot
5: walk cycle, left foot forward, contact
6: walk cycle, weight down on left foot
7: walk cycle, legs passing
8: walk cycle, rising on left foot
```

### hisoka_dash

6 frames · 1024×1024 each · join into `art/raw/hisoka_dash.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, hisoka morow, hunter x hunter, 1boy, tall, red hair, slicked up hair, golden eyes, star facial mark, teardrop facial mark, jester top, card suit symbols, purple pants, holding playing card, lean, running, dashing forward, leaning forward, motion lines, speed lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: run cycle, right foot pushing off
2: run cycle, both feet off the ground
3: run cycle, left foot landing
4: run cycle, left foot pushing off
5: run cycle, both feet off the ground
6: run cycle, right foot landing
```

### hisoka_jump

5 frames · 1024×1024 each · join into `art/raw/hisoka_jump.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, hisoka morow, hunter x hunter, 1boy, tall, red hair, slicked up hair, golden eyes, star facial mark, teardrop facial mark, jester top, card suit symbols, purple pants, holding playing card, lean, jumping, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching, about to jump
2: leaving the ground, legs extending
3: rising, knees tucked, midair
4: peak of the jump, midair
5: falling, legs extended toward the ground, midair
```

### hisoka_crouch

3 frames · 1024×1024 each · join into `art/raw/hisoka_crouch.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, hisoka morow, hunter x hunter, 1boy, tall, red hair, slicked up hair, golden eyes, star facial mark, teardrop facial mark, jester top, card suit symbols, purple pants, holding playing card, lean, crouching, fighting stance, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: standing, starting to crouch
2: half crouch, knees bending
3: squatting, low crouching fighting stance, guard up
```

### hisoka_block

4 frames · 1024×1024 each · join into `art/raw/hisoka_block.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, hisoka morow, hunter x hunter, 1boy, tall, red hair, slicked up hair, golden eyes, star facial mark, teardrop facial mark, jester top, card suit symbols, purple pants, holding playing card, lean, guarding, blocking, bracing, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: standing, forearms crossed in front of face
2: standing, forearms crossed in front of face, leaning back slightly
3: crouching, arms covering head
4: crouching, arms covering head, leaning back slightly
```

### hisoka_hit

4 frames · 1024×1024 each · join into `art/raw/hisoka_hit.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, hisoka morow, hunter x hunter, 1boy, tall, red hair, slicked up hair, golden eyes, star facial mark, teardrop facial mark, jester top, card suit symbols, purple pants, holding playing card, lean, getting hit, pained expression, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: head snapping back, hit in the face
2: hunched over, hit in the stomach
3: staggering, leaning far back, heavy hit
4: crouching, flinching
```

### hisoka_knockdown

7 frames · 1024×1024 each · join into `art/raw/hisoka_knockdown.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, hisoka morow, hunter x hunter, 1boy, tall, red hair, slicked up hair, golden eyes, star facial mark, teardrop facial mark, jester top, card suit symbols, purple pants, holding playing card, lean, knocked down, pained expression, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: launched backward, midair, body arched
2: falling backward, midair, head toward the left
3: hitting the ground, bouncing, impact dust
4: lying on back, on the ground, head toward the left
5: pushing up from the ground
6: kneeling on one knee
7: standing up
```

### hisoka_light_combo

9 frames · 1024×1024 each · join into `art/raw/hisoka_light_combo.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, hisoka morow, hunter x hunter, 1boy, tall, red hair, slicked up hair, golden eyes, star facial mark, teardrop facial mark, jester top, card suit symbols, purple pants, holding playing card, lean, attacking, fighting, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: flicking playing card, wind-up
2: flicking playing card, motion lines, impact
3: recovering, returning to fighting stance
4: backhand slap, wind-up
5: backhand slap, motion lines, impact
6: recovering, returning to fighting stance
7: spin kick, wind-up
8: spin kick, motion lines, impact
9: recovering, returning to fighting stance
```

### hisoka_heavy

10 frames · 1024×1024 each · join into `art/raw/hisoka_heavy.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, hisoka morow, hunter x hunter, 1boy, tall, red hair, slicked up hair, golden eyes, star facial mark, teardrop facial mark, jester top, card suit symbols, purple pants, holding playing card, lean, attacking, fighting, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: anticipation, leaning back
2: slashing with playing card, big wind-up
3: slashing with playing card, motion lines, impact flash
4: slashing with playing card, follow-through
5: recovering, returning to fighting stance
6: crouching, ready to spring up
7: rising slash with playing card, jumping upward, starting to rise
8: rising slash with playing card, jumping upward, midair, rising, motion lines
9: peak of the jump, midair
10: falling, midair
```

### hisoka_heavy_forward

6 frames · 1024×1024 each · join into `art/raw/hisoka_heavy_forward.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, hisoka morow, hunter x hunter, 1boy, tall, red hair, slicked up hair, golden eyes, star facial mark, teardrop facial mark, jester top, card suit symbols, purple pants, holding playing card, lean, attacking, lunging forward, long reach, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: anticipation, leaning back
2: lunging slash with playing card, long reach, wind-up
3: lunging slash with playing card, long reach, stepping in
4: lunging slash with playing card, long reach, motion lines, impact flash
5: lunging slash with playing card, long reach, follow-through
6: recovering, returning to fighting stance
```

### hisoka_crouch_attacks

9 frames · 1024×1024 each · join into `art/raw/hisoka_crouch_attacks.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, hisoka morow, hunter x hunter, 1boy, tall, red hair, slicked up hair, golden eyes, star facial mark, teardrop facial mark, jester top, card suit symbols, purple pants, holding playing card, lean, crouching, attacking, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching, low slash with playing card, wind-up
2: crouching, low slash with playing card, motion lines, impact
3: crouching, low slash with playing card, follow-through
4: recovering, returning to fighting stance
5: anticipation, leaning back
6: sweeping kick, crouching, leg extended along the floor, big wind-up
7: sweeping kick, crouching, leg extended along the floor, motion lines, impact flash
8: sweeping kick, crouching, leg extended along the floor, follow-through
9: recovering, returning to fighting stance
```

### hisoka_air_attacks

8 frames · 1024×1024 each · join into `art/raw/hisoka_air_attacks.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, hisoka morow, hunter x hunter, 1boy, tall, red hair, slicked up hair, golden eyes, star facial mark, teardrop facial mark, jester top, card suit symbols, purple pants, holding playing card, lean, midair, jumping, attacking, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: midair, slashing with playing card, wind-up
2: midair, slashing with playing card, motion lines, impact
3: midair, slashing with playing card, follow-through
4: recovering, returning to fighting stance, midair
5: midair, diving kick, kicking downward, wind-up
6: midair, diving kick, kicking downward, motion lines, impact
7: midair, diving kick, kicking downward, follow-through
8: recovering, returning to fighting stance, midair
```

### hisoka_bungee_gum

4 frames · 1024×1024 each · join into `art/raw/hisoka_bungee_gum.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, hisoka morow, hunter x hunter, 1boy, tall, red hair, slicked up hair, golden eyes, star facial mark, teardrop facial mark, jester top, card suit symbols, purple pants, holding playing card, lean, bungee gum, pink stretchy aura, sticky aura strand, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: raising finger, pink aura on fingertip
2: flicking finger forward
3: stretchy pink aura strand shooting forward
4: strand extended, smiling
```

### hisoka_bungee_gum_projectile

4 frames · 1024×1024 each · join into `art/raw/hisoka_bungee_gum_projectile.png` · use the **effect** negative

The effect alone, flying right and looping. Keep it the same size in every frame.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, no humans, visual effect, game sprite, pink stretchy aura blob, sticky aura, flying right, gum strand, centered, simple background, (grey background:1.2)
```

Frames:

```
1: aura blob with short strand
2: aura blob stretching
3: aura blob squashing
4: aura blob wobbling
```

### hisoka_card_toss

4 frames · 1024×1024 each · join into `art/raw/hisoka_card_toss.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, hisoka morow, hunter x hunter, 1boy, tall, red hair, slicked up hair, golden eyes, star facial mark, teardrop facial mark, jester top, card suit symbols, purple pants, holding playing card, lean, throwing playing card, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: card between fingers, arm drawn back
2: arm swinging
3: flicking card forward, card leaving hand
4: follow-through, smirk
```

### hisoka_card_toss_projectile

4 frames · 1024×1024 each · join into `art/raw/hisoka_card_toss_projectile.png` · use the **effect** negative

The effect alone, flying right and looping. Keep it the same size in every frame.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, no humans, visual effect, game sprite, spinning playing card, flying right, pink aura glow, motion streak, centered, simple background, (grey background:1.2)
```

Frames:

```
1: card face on
2: card rotated
3: card edge on
4: card rotated back
```

### hisoka_bungee_pull

4 frames · 1024×1024 each · join into `art/raw/hisoka_bungee_pull.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, hisoka morow, hunter x hunter, 1boy, tall, red hair, slicked up hair, golden eyes, star facial mark, teardrop facial mark, jester top, card suit symbols, purple pants, holding playing card, lean, bungee gum, pink aura strand, pulling, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: arm extended, strand taut
2: yanking arm back
3: pulling strand, leaning back
4: strand snapping back, grin
```

### hisoka_rising_card

5 frames · 1024×1024 each · join into `art/raw/hisoka_rising_card.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, hisoka morow, hunter x hunter, 1boy, tall, red hair, slicked up hair, golden eyes, star facial mark, teardrop facial mark, jester top, card suit symbols, purple pants, holding playing card, lean, rising slash, playing card, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching, card in hand
2: jumping, slashing upward
3: rising, card arc trail, midair
4: peak of jump
5: falling, midair
```

### hisoka_grab

6 frames · 1024×1024 each · join into `art/raw/hisoka_grab.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, hisoka morow, hunter x hunter, 1boy, tall, red hair, slicked up hair, golden eyes, star facial mark, teardrop facial mark, jester top, card suit symbols, purple pants, holding playing card, lean, grabbing, throwing, solo, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: reaching forward with both hands
2: hands clenched forward, gripping
3: pulling in, leaning back
4: lifting, twisting the body
5: throwing forward with both arms, big swing
6: follow-through, arms extended forward
```

### hisoka_dizzy

4 frames · 1024×1024 each · join into `art/raw/hisoka_dizzy.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, hisoka morow, hunter x hunter, 1boy, tall, red hair, slicked up hair, golden eyes, star facial mark, teardrop facial mark, jester top, card suit symbols, purple pants, holding playing card, lean, dizzy, dazed, @_@, swirly eyes, wobbly legs, arms hanging, small stars circling head, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: swaying left
2: swaying upright
3: swaying right
4: swaying upright
```

### hisoka_ren

4 frames · 1024×1024 each · join into `art/raw/hisoka_ren.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, hisoka morow, hunter x hunter, 1boy, tall, red hair, slicked up hair, golden eyes, star facial mark, teardrop facial mark, jester top, card suit symbols, purple pants, holding playing card, lean, pink aura, glowing aura, aura around body, power up, shouting, wide stance, fists clenched, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: small aura flaring up
2: aura growing
3: large aura
4: huge aura pulsing
```

### hisoka_ken

2 frames · 1024×1024 each · join into `art/raw/hisoka_ken.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, hisoka morow, hunter x hunter, 1boy, tall, red hair, slicked up hair, golden eyes, star facial mark, teardrop facial mark, jester top, card suit symbols, purple pants, holding playing card, lean, thin pink aura covering whole body, glowing outline, guarding, arms crossed in front, calm expression, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: steady aura
2: aura flickering slightly
```

### hisoka_ko

6 frames · 1024×1024 each · join into `art/raw/hisoka_ko.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, hisoka morow, hunter x hunter, 1boy, tall, red hair, slicked up hair, golden eyes, star facial mark, teardrop facial mark, jester top, card suit symbols, purple pants, holding playing card, lean, texture surprise, pink aura, ko, creepy grin, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: gathering pink aura into hand
2: hand glowing, creepy grin
3: stepping forward
4: devastating palm strike
5: blinding pink flash
6: recovering
```

### hisoka_hatsu

6 frames · 1024×1024 each · join into `art/raw/hisoka_hatsu.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, hisoka morow, hunter x hunter, 1boy, tall, red hair, slicked up hair, golden eyes, star facial mark, teardrop facial mark, jester top, card suit symbols, purple pants, holding playing card, lean, bungee gum snap, pink aura strand, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: aura strand from fingertip
2: strand stretching forward
3: strand at full stretch
4: yanking strand back
5: strand snapping back with force
6: licking lips, recovering
```

### hisoka_max_hatsu

10 frames · 1024×1024 each · join into `art/raw/hisoka_max_hatsu.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, hisoka morow, hunter x hunter, 1boy, tall, red hair, slicked up hair, golden eyes, star facial mark, teardrop facial mark, jester top, card suit symbols, purple pants, holding playing card, lean, bungee barrage, pink aura strands, playing cards, huge aura, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: fanning cards, aura flaring
2: throwing cards
3: aura strands attached to cards
4: cards flying on strands
5: pulling strands, cards returning
6: throwing more cards
7: cards swirling
8: yanking all strands
9: cards slamming, impact
10: creepy grin, recovering
```

### hisoka_win

6 frames · 1024×1024 each · join into `art/raw/hisoka_win.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, hisoka morow, hunter x hunter, 1boy, tall, red hair, slicked up hair, golden eyes, star facial mark, teardrop facial mark, jester top, card suit symbols, purple pants, holding playing card, lean, fan of playing cards in hand, hand on hip, smug smile, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: starting the victory pose
2: moving into the victory pose
3: victory pose
4: victory pose, held
5: victory pose, small movement
6: victory pose, held
```

### hisoka_portrait

Single image · 832×1216 (crop to 2:3) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, hisoka morow, hunter x hunter, 1boy, tall, red hair, slicked up hair, golden eyes, star facial mark, teardrop facial mark, jester top, card suit symbols, purple pants, holding playing card, lean, upper body, portrait, head and shoulders, three-quarter view, turned to the right, looking at viewer, confident expression, simple background, (grey background:1.2)
```

### hisoka_face_icon

Single image · 1024×1024 (shrink to 32×24) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, hisoka morow, hunter x hunter, 1boy, tall, red hair, slicked up hair, golden eyes, star facial mark, teardrop facial mark, jester top, card suit symbols, purple pants, holding playing card, lean, face, close-up, portrait, head only, three-quarter view, turned to the right, determined expression, bold simple shapes, simple background, (grey background:1.2)
```

### hisoka_hatsu_cutin

Single image · 1536×640 (crop to 13:5) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, hisoka morow, hunter x hunter, 1boy, tall, red hair, slicked up hair, golden eyes, star facial mark, teardrop facial mark, jester top, card suit symbols, purple pants, holding playing card, lean, close-up, face focus, intense eyes, shouting, pink aura, blazing aura, speed lines, dramatic lighting, dynamic angle, emphasis lines, wide shot banner
```

---

## Chrollo

Character tags used in every Chrollo prompt:

```
chrollo lucilfer, hunter x hunter, 1boy, black hair, slicked back hair, cross tattoo, forehead tattoo, black coat, long coat, white fur collar, fur-trimmed coat, holding book, lean, average height
```

Aura colour: **pale periwinkle blue**.

### chrollo_ref_sheet

Single image · 1344×768 · use the **sheet** negative

Make this first. Use it as the IPAdapter reference image for every other piece of this character.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, chrollo lucilfer, hunter x hunter, 1boy, black hair, slicked back hair, cross tattoo, forehead tattoo, black coat, long coat, white fur collar, fur-trimmed coat, holding book, lean, average height, character sheet, reference sheet, multiple views, (front view, side view, back view, three-quarter view:1.1), standing, neutral pose, full body, same character, simple background, white background
```

### chrollo_idle

6 frames · 1024×1024 each · join into `art/raw/chrollo_idle.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, chrollo lucilfer, hunter x hunter, 1boy, black hair, slicked back hair, cross tattoo, forehead tattoo, black coat, long coat, white fur collar, fur-trimmed coat, holding book, lean, average height, calm stance, holding open book in one hand, other hand relaxed, cold expression, standing, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: neutral
2: breathing in, shoulders rising slightly
3: shoulders raised
4: breathing out
5: shoulders lowering
6: settling back
```

### chrollo_walk

8 frames · 1024×1024 each · join into `art/raw/chrollo_walk.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, chrollo lucilfer, hunter x hunter, 1boy, black hair, slicked back hair, cross tattoo, forehead tattoo, black coat, long coat, white fur collar, fur-trimmed coat, holding book, lean, average height, walking forward, fighting stance, guard up, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: walk cycle, right foot forward, contact
2: walk cycle, weight down on right foot
3: walk cycle, legs passing
4: walk cycle, rising on right foot
5: walk cycle, left foot forward, contact
6: walk cycle, weight down on left foot
7: walk cycle, legs passing
8: walk cycle, rising on left foot
```

### chrollo_dash

6 frames · 1024×1024 each · join into `art/raw/chrollo_dash.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, chrollo lucilfer, hunter x hunter, 1boy, black hair, slicked back hair, cross tattoo, forehead tattoo, black coat, long coat, white fur collar, fur-trimmed coat, holding book, lean, average height, running, dashing forward, leaning forward, motion lines, speed lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: run cycle, right foot pushing off
2: run cycle, both feet off the ground
3: run cycle, left foot landing
4: run cycle, left foot pushing off
5: run cycle, both feet off the ground
6: run cycle, right foot landing
```

### chrollo_jump

5 frames · 1024×1024 each · join into `art/raw/chrollo_jump.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, chrollo lucilfer, hunter x hunter, 1boy, black hair, slicked back hair, cross tattoo, forehead tattoo, black coat, long coat, white fur collar, fur-trimmed coat, holding book, lean, average height, jumping, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching, about to jump
2: leaving the ground, legs extending
3: rising, knees tucked, midair
4: peak of the jump, midair
5: falling, legs extended toward the ground, midair
```

### chrollo_crouch

3 frames · 1024×1024 each · join into `art/raw/chrollo_crouch.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, chrollo lucilfer, hunter x hunter, 1boy, black hair, slicked back hair, cross tattoo, forehead tattoo, black coat, long coat, white fur collar, fur-trimmed coat, holding book, lean, average height, crouching, fighting stance, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: standing, starting to crouch
2: half crouch, knees bending
3: squatting, low crouching fighting stance, guard up
```

### chrollo_block

4 frames · 1024×1024 each · join into `art/raw/chrollo_block.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, chrollo lucilfer, hunter x hunter, 1boy, black hair, slicked back hair, cross tattoo, forehead tattoo, black coat, long coat, white fur collar, fur-trimmed coat, holding book, lean, average height, guarding, blocking, bracing, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: standing, forearms crossed in front of face
2: standing, forearms crossed in front of face, leaning back slightly
3: crouching, arms covering head
4: crouching, arms covering head, leaning back slightly
```

### chrollo_hit

4 frames · 1024×1024 each · join into `art/raw/chrollo_hit.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, chrollo lucilfer, hunter x hunter, 1boy, black hair, slicked back hair, cross tattoo, forehead tattoo, black coat, long coat, white fur collar, fur-trimmed coat, holding book, lean, average height, getting hit, pained expression, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: head snapping back, hit in the face
2: hunched over, hit in the stomach
3: staggering, leaning far back, heavy hit
4: crouching, flinching
```

### chrollo_knockdown

7 frames · 1024×1024 each · join into `art/raw/chrollo_knockdown.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, chrollo lucilfer, hunter x hunter, 1boy, black hair, slicked back hair, cross tattoo, forehead tattoo, black coat, long coat, white fur collar, fur-trimmed coat, holding book, lean, average height, knocked down, pained expression, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: launched backward, midair, body arched
2: falling backward, midair, head toward the left
3: hitting the ground, bouncing, impact dust
4: lying on back, on the ground, head toward the left
5: pushing up from the ground
6: kneeling on one knee
7: standing up
```

### chrollo_light_combo

9 frames · 1024×1024 each · join into `art/raw/chrollo_light_combo.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, chrollo lucilfer, hunter x hunter, 1boy, black hair, slicked back hair, cross tattoo, forehead tattoo, black coat, long coat, white fur collar, fur-trimmed coat, holding book, lean, average height, attacking, fighting, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: quick jab, wind-up
2: quick jab, motion lines, impact
3: recovering, returning to fighting stance
4: elbow strike, wind-up
5: elbow strike, motion lines, impact
6: recovering, returning to fighting stance
7: roundhouse kick, wind-up
8: roundhouse kick, motion lines, impact
9: recovering, returning to fighting stance
```

### chrollo_heavy

10 frames · 1024×1024 each · join into `art/raw/chrollo_heavy.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, chrollo lucilfer, hunter x hunter, 1boy, black hair, slicked back hair, cross tattoo, forehead tattoo, black coat, long coat, white fur collar, fur-trimmed coat, holding book, lean, average height, attacking, fighting, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: anticipation, leaning back
2: slashing with knife, benz knife, curved dagger, big wind-up
3: slashing with knife, benz knife, curved dagger, motion lines, impact flash
4: slashing with knife, benz knife, curved dagger, follow-through
5: recovering, returning to fighting stance
6: crouching, ready to spring up
7: rising knee strike, jumping, starting to rise
8: rising knee strike, jumping, midair, rising, motion lines
9: peak of the jump, midair
10: falling, midair
```

### chrollo_heavy_forward

6 frames · 1024×1024 each · join into `art/raw/chrollo_heavy_forward.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, chrollo lucilfer, hunter x hunter, 1boy, black hair, slicked back hair, cross tattoo, forehead tattoo, black coat, long coat, white fur collar, fur-trimmed coat, holding book, lean, average height, attacking, lunging forward, long reach, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: anticipation, leaning back
2: stepping lunge, knife thrust, holding dagger, long reach, wind-up
3: stepping lunge, knife thrust, holding dagger, long reach, stepping in
4: stepping lunge, knife thrust, holding dagger, long reach, motion lines, impact flash
5: stepping lunge, knife thrust, holding dagger, long reach, follow-through
6: recovering, returning to fighting stance
```

### chrollo_crouch_attacks

9 frames · 1024×1024 each · join into `art/raw/chrollo_crouch_attacks.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, chrollo lucilfer, hunter x hunter, 1boy, black hair, slicked back hair, cross tattoo, forehead tattoo, black coat, long coat, white fur collar, fur-trimmed coat, holding book, lean, average height, crouching, attacking, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching, low kick, wind-up
2: crouching, low kick, motion lines, impact
3: crouching, low kick, follow-through
4: recovering, returning to fighting stance
5: anticipation, leaning back
6: leg sweep, crouching, leg extended along the floor, big wind-up
7: leg sweep, crouching, leg extended along the floor, motion lines, impact flash
8: leg sweep, crouching, leg extended along the floor, follow-through
9: recovering, returning to fighting stance
```

### chrollo_air_attacks

8 frames · 1024×1024 each · join into `art/raw/chrollo_air_attacks.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, chrollo lucilfer, hunter x hunter, 1boy, black hair, slicked back hair, cross tattoo, forehead tattoo, black coat, long coat, white fur collar, fur-trimmed coat, holding book, lean, average height, midair, jumping, attacking, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: midair, knee strike, wind-up
2: midair, knee strike, motion lines, impact
3: midair, knee strike, follow-through
4: recovering, returning to fighting stance, midair
5: midair, axe kick, heel coming down, wind-up
6: midair, axe kick, heel coming down, motion lines, impact
7: midair, axe kick, heel coming down, follow-through
8: recovering, returning to fighting stance, midair
```

### chrollo_skill_hunter

5 frames · 1024×1024 each · join into `art/raw/chrollo_skill_hunter.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, chrollo lucilfer, hunter x hunter, 1boy, black hair, slicked back hair, cross tattoo, forehead tattoo, black coat, long coat, white fur collar, fur-trimmed coat, holding book, lean, average height, skill hunter, bandit's secret, glowing book, open book, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: holding closed book
2: book opening, pages glowing
3: pages flipping, aura around book
4: hand raised, stolen ability glowing
5: closing book
```

### chrollo_knife_rush

5 frames · 1024×1024 each · join into `art/raw/chrollo_knife_rush.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, chrollo lucilfer, hunter x hunter, 1boy, black hair, slicked back hair, cross tattoo, forehead tattoo, black coat, long coat, white fur collar, fur-trimmed coat, holding book, lean, average height, benz knife, curved dagger, dashing, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: drawing knife
2: dashing forward
3: slashing with knife
4: second slash
5: recovering
```

### chrollo_rising_knife

5 frames · 1024×1024 each · join into `art/raw/chrollo_rising_knife.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, chrollo lucilfer, hunter x hunter, 1boy, black hair, slicked back hair, cross tattoo, forehead tattoo, black coat, long coat, white fur collar, fur-trimmed coat, holding book, lean, average height, benz knife, rising slash, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching, knife low
2: jumping, slashing upward
3: rising, knife arc trail, midair
4: peak of jump
5: falling, midair
```

### chrollo_grab

6 frames · 1024×1024 each · join into `art/raw/chrollo_grab.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, chrollo lucilfer, hunter x hunter, 1boy, black hair, slicked back hair, cross tattoo, forehead tattoo, black coat, long coat, white fur collar, fur-trimmed coat, holding book, lean, average height, grabbing, throwing, solo, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: reaching forward with both hands
2: hands clenched forward, gripping
3: pulling in, leaning back
4: lifting, twisting the body
5: throwing forward with both arms, big swing
6: follow-through, arms extended forward
```

### chrollo_dizzy

4 frames · 1024×1024 each · join into `art/raw/chrollo_dizzy.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, chrollo lucilfer, hunter x hunter, 1boy, black hair, slicked back hair, cross tattoo, forehead tattoo, black coat, long coat, white fur collar, fur-trimmed coat, holding book, lean, average height, dizzy, dazed, @_@, swirly eyes, wobbly legs, arms hanging, small stars circling head, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: swaying left
2: swaying upright
3: swaying right
4: swaying upright
```

### chrollo_ren

4 frames · 1024×1024 each · join into `art/raw/chrollo_ren.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, chrollo lucilfer, hunter x hunter, 1boy, black hair, slicked back hair, cross tattoo, forehead tattoo, black coat, long coat, white fur collar, fur-trimmed coat, holding book, lean, average height, pale periwinkle blue aura, glowing aura, aura around body, power up, shouting, wide stance, fists clenched, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: small aura flaring up
2: aura growing
3: large aura
4: huge aura pulsing
```

### chrollo_ken

2 frames · 1024×1024 each · join into `art/raw/chrollo_ken.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, chrollo lucilfer, hunter x hunter, 1boy, black hair, slicked back hair, cross tattoo, forehead tattoo, black coat, long coat, white fur collar, fur-trimmed coat, holding book, lean, average height, thin pale periwinkle blue aura covering whole body, glowing outline, guarding, arms crossed in front, calm expression, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: steady aura
2: aura flickering slightly
```

### chrollo_ko

6 frames · 1024×1024 each · join into `art/raw/chrollo_ko.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, chrollo lucilfer, hunter x hunter, 1boy, black hair, slicked back hair, cross tattoo, forehead tattoo, black coat, long coat, white fur collar, fur-trimmed coat, holding book, lean, average height, order stamp, pale periwinkle aura, ko, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: gathering aura into palm
2: palm glowing with stamp mark
3: stepping forward
4: palm strike, stamping
5: blinding flash
6: recovering
```

### chrollo_hatsu

6 frames · 1024×1024 each · join into `art/raw/chrollo_hatsu.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, chrollo lucilfer, hunter x hunter, 1boy, black hair, slicked back hair, cross tattoo, forehead tattoo, black coat, long coat, white fur collar, fur-trimmed coat, holding book, lean, average height, order stamp, open book, glowing book, sun and moon marks, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: open book floating in hand
2: palm glowing with sun mark
3: stepping forward
4: pressing palm forward, stamping
5: glowing stamp mark left in the air
6: closing book
```

### chrollo_max_hatsu

7 frames · 1024×1024 each · join into `art/raw/chrollo_max_hatsu.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, chrollo lucilfer, hunter x hunter, 1boy, black hair, slicked back hair, cross tattoo, forehead tattoo, black coat, long coat, white fur collar, fur-trimmed coat, holding book, lean, average height, sun and moon, open book, glowing sun mark, glowing moon mark, huge aura, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: open book, pages glowing
2: both palms glowing
3: stepping forward
4: pressing both palms forward
5: glowing sun and moon marks in the air
6: huge explosion
7: closing book, calm
```

### chrollo_win

6 frames · 1024×1024 each · join into `art/raw/chrollo_win.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, chrollo lucilfer, hunter x hunter, 1boy, black hair, slicked back hair, cross tattoo, forehead tattoo, black coat, long coat, white fur collar, fur-trimmed coat, holding book, lean, average height, closing the book, cold calm expression, coat flowing, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: starting the victory pose
2: moving into the victory pose
3: victory pose
4: victory pose, held
5: victory pose, small movement
6: victory pose, held
```

### chrollo_portrait

Single image · 832×1216 (crop to 2:3) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, chrollo lucilfer, hunter x hunter, 1boy, black hair, slicked back hair, cross tattoo, forehead tattoo, black coat, long coat, white fur collar, fur-trimmed coat, holding book, lean, average height, upper body, portrait, head and shoulders, three-quarter view, turned to the right, looking at viewer, confident expression, simple background, (grey background:1.2)
```

### chrollo_face_icon

Single image · 1024×1024 (shrink to 32×24) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, chrollo lucilfer, hunter x hunter, 1boy, black hair, slicked back hair, cross tattoo, forehead tattoo, black coat, long coat, white fur collar, fur-trimmed coat, holding book, lean, average height, face, close-up, portrait, head only, three-quarter view, turned to the right, determined expression, bold simple shapes, simple background, (grey background:1.2)
```

### chrollo_hatsu_cutin

Single image · 1536×640 (crop to 13:5) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, chrollo lucilfer, hunter x hunter, 1boy, black hair, slicked back hair, cross tattoo, forehead tattoo, black coat, long coat, white fur collar, fur-trimmed coat, holding book, lean, average height, close-up, face focus, intense eyes, shouting, pale periwinkle blue aura, blazing aura, speed lines, dramatic lighting, dynamic angle, emphasis lines, wide shot banner
```

---

## Uvogin

Character tags used in every Uvogin prompt:

```
uvogin, hunter x hunter, 1boy, giant, very tall, muscular male, very broad shoulders, brown hair, long hair, wild hair, fur clothing, bare arms, heavy build
```

Aura colour: **orange**.

### uvogin_ref_sheet

Single image · 1344×768 · use the **sheet** negative

Make this first. Use it as the IPAdapter reference image for every other piece of this character.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, uvogin, hunter x hunter, 1boy, giant, very tall, muscular male, very broad shoulders, brown hair, long hair, wild hair, fur clothing, bare arms, heavy build, character sheet, reference sheet, multiple views, (front view, side view, back view, three-quarter view:1.1), standing, neutral pose, full body, same character, simple background, white background
```

### uvogin_idle

6 frames · 1024×1024 each · join into `art/raw/uvogin_idle.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, uvogin, hunter x hunter, 1boy, giant, very tall, muscular male, very broad shoulders, brown hair, long hair, wild hair, fur clothing, bare arms, heavy build, wide stance, huge fists clenched, hunched forward, wild grin, standing, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: neutral
2: breathing in, shoulders rising slightly
3: shoulders raised
4: breathing out
5: shoulders lowering
6: settling back
```

### uvogin_walk

8 frames · 1024×1024 each · join into `art/raw/uvogin_walk.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, uvogin, hunter x hunter, 1boy, giant, very tall, muscular male, very broad shoulders, brown hair, long hair, wild hair, fur clothing, bare arms, heavy build, walking forward, fighting stance, guard up, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: walk cycle, right foot forward, contact
2: walk cycle, weight down on right foot
3: walk cycle, legs passing
4: walk cycle, rising on right foot
5: walk cycle, left foot forward, contact
6: walk cycle, weight down on left foot
7: walk cycle, legs passing
8: walk cycle, rising on left foot
```

### uvogin_dash

6 frames · 1024×1024 each · join into `art/raw/uvogin_dash.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, uvogin, hunter x hunter, 1boy, giant, very tall, muscular male, very broad shoulders, brown hair, long hair, wild hair, fur clothing, bare arms, heavy build, running, dashing forward, leaning forward, motion lines, speed lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: run cycle, right foot pushing off
2: run cycle, both feet off the ground
3: run cycle, left foot landing
4: run cycle, left foot pushing off
5: run cycle, both feet off the ground
6: run cycle, right foot landing
```

### uvogin_jump

5 frames · 1024×1024 each · join into `art/raw/uvogin_jump.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, uvogin, hunter x hunter, 1boy, giant, very tall, muscular male, very broad shoulders, brown hair, long hair, wild hair, fur clothing, bare arms, heavy build, jumping, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching, about to jump
2: leaving the ground, legs extending
3: rising, knees tucked, midair
4: peak of the jump, midair
5: falling, legs extended toward the ground, midair
```

### uvogin_crouch

3 frames · 1024×1024 each · join into `art/raw/uvogin_crouch.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, uvogin, hunter x hunter, 1boy, giant, very tall, muscular male, very broad shoulders, brown hair, long hair, wild hair, fur clothing, bare arms, heavy build, crouching, fighting stance, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: standing, starting to crouch
2: half crouch, knees bending
3: squatting, low crouching fighting stance, guard up
```

### uvogin_block

4 frames · 1024×1024 each · join into `art/raw/uvogin_block.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, uvogin, hunter x hunter, 1boy, giant, very tall, muscular male, very broad shoulders, brown hair, long hair, wild hair, fur clothing, bare arms, heavy build, guarding, blocking, bracing, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: standing, forearms crossed in front of face
2: standing, forearms crossed in front of face, leaning back slightly
3: crouching, arms covering head
4: crouching, arms covering head, leaning back slightly
```

### uvogin_hit

4 frames · 1024×1024 each · join into `art/raw/uvogin_hit.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, uvogin, hunter x hunter, 1boy, giant, very tall, muscular male, very broad shoulders, brown hair, long hair, wild hair, fur clothing, bare arms, heavy build, getting hit, pained expression, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: head snapping back, hit in the face
2: hunched over, hit in the stomach
3: staggering, leaning far back, heavy hit
4: crouching, flinching
```

### uvogin_knockdown

7 frames · 1024×1024 each · join into `art/raw/uvogin_knockdown.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, uvogin, hunter x hunter, 1boy, giant, very tall, muscular male, very broad shoulders, brown hair, long hair, wild hair, fur clothing, bare arms, heavy build, knocked down, pained expression, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: launched backward, midair, body arched
2: falling backward, midair, head toward the left
3: hitting the ground, bouncing, impact dust
4: lying on back, on the ground, head toward the left
5: pushing up from the ground
6: kneeling on one knee
7: standing up
```

### uvogin_light_combo

9 frames · 1024×1024 each · join into `art/raw/uvogin_light_combo.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, uvogin, hunter x hunter, 1boy, giant, very tall, muscular male, very broad shoulders, brown hair, long hair, wild hair, fur clothing, bare arms, heavy build, attacking, fighting, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: hammer jab, punching, wind-up
2: hammer jab, punching, motion lines, impact
3: recovering, returning to fighting stance
4: backfist, wind-up
5: backfist, motion lines, impact
6: recovering, returning to fighting stance
7: stomp kick, stomping, wind-up
8: stomp kick, stomping, motion lines, impact
9: recovering, returning to fighting stance
```

### uvogin_heavy

10 frames · 1024×1024 each · join into `art/raw/uvogin_heavy.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, uvogin, hunter x hunter, 1boy, giant, very tall, muscular male, very broad shoulders, brown hair, long hair, wild hair, fur clothing, bare arms, heavy build, attacking, fighting, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: anticipation, leaning back
2: huge punch, punching, big wind-up
3: huge punch, punching, motion lines, impact flash
4: huge punch, punching, follow-through
5: recovering, returning to fighting stance
6: crouching, ready to spring up
7: massive uppercut, rising, fist raised high, starting to rise
8: massive uppercut, rising, fist raised high, midair, rising, motion lines
9: peak of the jump, midair
10: falling, midair
```

### uvogin_heavy_forward

6 frames · 1024×1024 each · join into `art/raw/uvogin_heavy_forward.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, uvogin, hunter x hunter, 1boy, giant, very tall, muscular male, very broad shoulders, brown hair, long hair, wild hair, fur clothing, bare arms, heavy build, attacking, lunging forward, long reach, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: anticipation, leaning back
2: charging forward, punching, long reach, wind-up
3: charging forward, punching, long reach, stepping in
4: charging forward, punching, long reach, motion lines, impact flash
5: charging forward, punching, long reach, follow-through
6: recovering, returning to fighting stance
```

### uvogin_crouch_attacks

9 frames · 1024×1024 each · join into `art/raw/uvogin_crouch_attacks.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, uvogin, hunter x hunter, 1boy, giant, very tall, muscular male, very broad shoulders, brown hair, long hair, wild hair, fur clothing, bare arms, heavy build, crouching, attacking, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching, low punch, wind-up
2: crouching, low punch, motion lines, impact
3: crouching, low punch, follow-through
4: recovering, returning to fighting stance
5: anticipation, leaning back
6: ground pound, both fists slamming the floor, crouching, debris, big wind-up
7: ground pound, both fists slamming the floor, crouching, debris, motion lines, impact flash
8: ground pound, both fists slamming the floor, crouching, debris, follow-through
9: recovering, returning to fighting stance
```

### uvogin_air_attacks

8 frames · 1024×1024 each · join into `art/raw/uvogin_air_attacks.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, uvogin, hunter x hunter, 1boy, giant, very tall, muscular male, very broad shoulders, brown hair, long hair, wild hair, fur clothing, bare arms, heavy build, midair, jumping, attacking, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: midair, elbow drop, wind-up
2: midair, elbow drop, motion lines, impact
3: midair, elbow drop, follow-through
4: recovering, returning to fighting stance, midair
5: midair, body slam, falling heavily, wind-up
6: midair, body slam, falling heavily, motion lines, impact
7: midair, body slam, falling heavily, follow-through
8: recovering, returning to fighting stance, midair
```

### uvogin_roar

4 frames · 1024×1024 each · join into `art/raw/uvogin_roar.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, uvogin, hunter x hunter, 1boy, giant, very tall, muscular male, very broad shoulders, brown hair, long hair, wild hair, fur clothing, bare arms, heavy build, roaring, shockwave, shouting, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: drawing breath, chest swelling
2: head thrown back, roaring
3: roaring, shockwave rings
4: roar ending
```

### uvogin_bull_charge

5 frames · 1024×1024 each · join into `art/raw/uvogin_bull_charge.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, uvogin, hunter x hunter, 1boy, giant, very tall, muscular male, very broad shoulders, brown hair, long hair, wild hair, fur clothing, bare arms, heavy build, shoulder charge, charging, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: lowering shoulder
2: charging forward
3: shoulder tackle, dust
4: impact
5: recovering
```

### uvogin_rock_breaker

5 frames · 1024×1024 each · join into `art/raw/uvogin_rock_breaker.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, uvogin, hunter x hunter, 1boy, giant, very tall, muscular male, very broad shoulders, brown hair, long hair, wild hair, fur clothing, bare arms, heavy build, punching the ground, rocks, debris, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: fist raised high
2: swinging fist down
3: fist hitting the ground
4: rocks bursting up
5: recovering
```

### uvogin_grab

6 frames · 1024×1024 each · join into `art/raw/uvogin_grab.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, uvogin, hunter x hunter, 1boy, giant, very tall, muscular male, very broad shoulders, brown hair, long hair, wild hair, fur clothing, bare arms, heavy build, grabbing, throwing, solo, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: reaching forward with both hands
2: hands clenched forward, gripping
3: pulling in, leaning back
4: lifting, twisting the body
5: throwing forward with both arms, big swing
6: follow-through, arms extended forward
```

### uvogin_dizzy

4 frames · 1024×1024 each · join into `art/raw/uvogin_dizzy.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, uvogin, hunter x hunter, 1boy, giant, very tall, muscular male, very broad shoulders, brown hair, long hair, wild hair, fur clothing, bare arms, heavy build, dizzy, dazed, @_@, swirly eyes, wobbly legs, arms hanging, small stars circling head, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: swaying left
2: swaying upright
3: swaying right
4: swaying upright
```

### uvogin_ren

4 frames · 1024×1024 each · join into `art/raw/uvogin_ren.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, uvogin, hunter x hunter, 1boy, giant, very tall, muscular male, very broad shoulders, brown hair, long hair, wild hair, fur clothing, bare arms, heavy build, orange aura, glowing aura, aura around body, power up, shouting, wide stance, fists clenched, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: small aura flaring up
2: aura growing
3: large aura
4: huge aura pulsing
```

### uvogin_ken

2 frames · 1024×1024 each · join into `art/raw/uvogin_ken.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, uvogin, hunter x hunter, 1boy, giant, very tall, muscular male, very broad shoulders, brown hair, long hair, wild hair, fur clothing, bare arms, heavy build, thin orange aura covering whole body, glowing outline, guarding, arms crossed in front, calm expression, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: steady aura
2: aura flickering slightly
```

### uvogin_ko

6 frames · 1024×1024 each · join into `art/raw/uvogin_ko.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, uvogin, hunter x hunter, 1boy, giant, very tall, muscular male, very broad shoulders, brown hair, long hair, wild hair, fur clothing, bare arms, heavy build, big bang, orange aura, ko, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: gathering aura into fist
2: fist glowing intensely
3: stepping forward
4: devastating punch
5: blinding flash, explosion
6: recovering
```

### uvogin_hatsu

7 frames · 1024×1024 each · join into `art/raw/uvogin_hatsu.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, uvogin, hunter x hunter, 1boy, giant, very tall, muscular male, very broad shoulders, brown hair, long hair, wild hair, fur clothing, bare arms, heavy build, big bang impact, orange aura, explosion, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: raising fist, aura gathering
2: fist glowing intensely
3: leaping forward
4: giant punch
5: huge explosion at fist
6: crater, debris
7: recovering
```

### uvogin_max_hatsu

7 frames · 1024×1024 each · join into `art/raw/uvogin_max_hatsu.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, uvogin, hunter x hunter, 1boy, giant, very tall, muscular male, very broad shoulders, brown hair, long hair, wild hair, fur clothing, bare arms, heavy build, big bang impact full power, huge orange aura, giant explosion, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: roaring, aura blazing
2: fist raised high
3: leaping
4: massive punch
5: enormous explosion
6: shockwave, debris
7: recovering
```

### uvogin_win

6 frames · 1024×1024 each · join into `art/raw/uvogin_win.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, uvogin, hunter x hunter, 1boy, giant, very tall, muscular male, very broad shoulders, brown hair, long hair, wild hair, fur clothing, bare arms, heavy build, flexing both arms, roaring triumphantly, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: starting the victory pose
2: moving into the victory pose
3: victory pose
4: victory pose, held
5: victory pose, small movement
6: victory pose, held
```

### uvogin_portrait

Single image · 832×1216 (crop to 2:3) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, uvogin, hunter x hunter, 1boy, giant, very tall, muscular male, very broad shoulders, brown hair, long hair, wild hair, fur clothing, bare arms, heavy build, upper body, portrait, head and shoulders, three-quarter view, turned to the right, looking at viewer, confident expression, simple background, (grey background:1.2)
```

### uvogin_face_icon

Single image · 1024×1024 (shrink to 32×24) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, uvogin, hunter x hunter, 1boy, giant, very tall, muscular male, very broad shoulders, brown hair, long hair, wild hair, fur clothing, bare arms, heavy build, face, close-up, portrait, head only, three-quarter view, turned to the right, determined expression, bold simple shapes, simple background, (grey background:1.2)
```

### uvogin_hatsu_cutin

Single image · 1536×640 (crop to 13:5) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, uvogin, hunter x hunter, 1boy, giant, very tall, muscular male, very broad shoulders, brown hair, long hair, wild hair, fur clothing, bare arms, heavy build, close-up, face focus, intense eyes, shouting, orange aura, blazing aura, speed lines, dramatic lighting, dynamic angle, emphasis lines, wide shot banner
```

---

## Netero

Character tags used in every Netero prompt:

```
isaac netero, hunter x hunter, 1boy, old man, short, bald, small topknot, long white beard, white shirt, black kanji on shirt, loose pants, sandals, wiry
```

Aura colour: **pale gold**.

### netero_ref_sheet

Single image · 1344×768 · use the **sheet** negative

Make this first. Use it as the IPAdapter reference image for every other piece of this character.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, isaac netero, hunter x hunter, 1boy, old man, short, bald, small topknot, long white beard, white shirt, black kanji on shirt, loose pants, sandals, wiry, character sheet, reference sheet, multiple views, (front view, side view, back view, three-quarter view:1.1), standing, neutral pose, full body, same character, simple background, white background
```

### netero_idle

6 frames · 1024×1024 each · join into `art/raw/netero_idle.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, isaac netero, hunter x hunter, 1boy, old man, short, bald, small topknot, long white beard, white shirt, black kanji on shirt, loose pants, sandals, wiry, martial arts stance, one hand raised in prayer, calm expression, standing, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: neutral
2: breathing in, shoulders rising slightly
3: shoulders raised
4: breathing out
5: shoulders lowering
6: settling back
```

### netero_walk

8 frames · 1024×1024 each · join into `art/raw/netero_walk.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, isaac netero, hunter x hunter, 1boy, old man, short, bald, small topknot, long white beard, white shirt, black kanji on shirt, loose pants, sandals, wiry, walking forward, fighting stance, guard up, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: walk cycle, right foot forward, contact
2: walk cycle, weight down on right foot
3: walk cycle, legs passing
4: walk cycle, rising on right foot
5: walk cycle, left foot forward, contact
6: walk cycle, weight down on left foot
7: walk cycle, legs passing
8: walk cycle, rising on left foot
```

### netero_dash

6 frames · 1024×1024 each · join into `art/raw/netero_dash.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, isaac netero, hunter x hunter, 1boy, old man, short, bald, small topknot, long white beard, white shirt, black kanji on shirt, loose pants, sandals, wiry, running, dashing forward, leaning forward, motion lines, speed lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: run cycle, right foot pushing off
2: run cycle, both feet off the ground
3: run cycle, left foot landing
4: run cycle, left foot pushing off
5: run cycle, both feet off the ground
6: run cycle, right foot landing
```

### netero_jump

5 frames · 1024×1024 each · join into `art/raw/netero_jump.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, isaac netero, hunter x hunter, 1boy, old man, short, bald, small topknot, long white beard, white shirt, black kanji on shirt, loose pants, sandals, wiry, jumping, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching, about to jump
2: leaving the ground, legs extending
3: rising, knees tucked, midair
4: peak of the jump, midair
5: falling, legs extended toward the ground, midair
```

### netero_crouch

3 frames · 1024×1024 each · join into `art/raw/netero_crouch.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, isaac netero, hunter x hunter, 1boy, old man, short, bald, small topknot, long white beard, white shirt, black kanji on shirt, loose pants, sandals, wiry, crouching, fighting stance, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: standing, starting to crouch
2: half crouch, knees bending
3: squatting, low crouching fighting stance, guard up
```

### netero_block

4 frames · 1024×1024 each · join into `art/raw/netero_block.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, isaac netero, hunter x hunter, 1boy, old man, short, bald, small topknot, long white beard, white shirt, black kanji on shirt, loose pants, sandals, wiry, guarding, blocking, bracing, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: standing, forearms crossed in front of face
2: standing, forearms crossed in front of face, leaning back slightly
3: crouching, arms covering head
4: crouching, arms covering head, leaning back slightly
```

### netero_hit

4 frames · 1024×1024 each · join into `art/raw/netero_hit.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, isaac netero, hunter x hunter, 1boy, old man, short, bald, small topknot, long white beard, white shirt, black kanji on shirt, loose pants, sandals, wiry, getting hit, pained expression, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: head snapping back, hit in the face
2: hunched over, hit in the stomach
3: staggering, leaning far back, heavy hit
4: crouching, flinching
```

### netero_knockdown

7 frames · 1024×1024 each · join into `art/raw/netero_knockdown.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, isaac netero, hunter x hunter, 1boy, old man, short, bald, small topknot, long white beard, white shirt, black kanji on shirt, loose pants, sandals, wiry, knocked down, pained expression, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: launched backward, midair, body arched
2: falling backward, midair, head toward the left
3: hitting the ground, bouncing, impact dust
4: lying on back, on the ground, head toward the left
5: pushing up from the ground
6: kneeling on one knee
7: standing up
```

### netero_light_combo

9 frames · 1024×1024 each · join into `art/raw/netero_light_combo.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, isaac netero, hunter x hunter, 1boy, old man, short, bald, small topknot, long white beard, white shirt, black kanji on shirt, loose pants, sandals, wiry, attacking, fighting, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: quick palm tap, palm strike, wind-up
2: quick palm tap, palm strike, motion lines, impact
3: recovering, returning to fighting stance
4: palm strike, open palm thrust, wind-up
5: palm strike, open palm thrust, motion lines, impact
6: recovering, returning to fighting stance
7: kick, kicking, wind-up
8: kick, kicking, motion lines, impact
9: recovering, returning to fighting stance
```

### netero_heavy

10 frames · 1024×1024 each · join into `art/raw/netero_heavy.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, isaac netero, hunter x hunter, 1boy, old man, short, bald, small topknot, long white beard, white shirt, black kanji on shirt, loose pants, sandals, wiry, attacking, fighting, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: anticipation, leaning back
2: rapid palm strike, blurred hands, big wind-up
3: rapid palm strike, blurred hands, motion lines, impact flash
4: rapid palm strike, blurred hands, follow-through
5: recovering, returning to fighting stance
6: crouching, ready to spring up
7: rising palm strike, jumping, palm upward, starting to rise
8: rising palm strike, jumping, palm upward, midair, rising, motion lines
9: peak of the jump, midair
10: falling, midair
```

### netero_heavy_forward

6 frames · 1024×1024 each · join into `art/raw/netero_heavy_forward.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, isaac netero, hunter x hunter, 1boy, old man, short, bald, small topknot, long white beard, white shirt, black kanji on shirt, loose pants, sandals, wiry, attacking, lunging forward, long reach, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: anticipation, leaning back
2: gliding forward, palm strike, long reach, wind-up
3: gliding forward, palm strike, long reach, stepping in
4: gliding forward, palm strike, long reach, motion lines, impact flash
5: gliding forward, palm strike, long reach, follow-through
6: recovering, returning to fighting stance
```

### netero_crouch_attacks

9 frames · 1024×1024 each · join into `art/raw/netero_crouch_attacks.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, isaac netero, hunter x hunter, 1boy, old man, short, bald, small topknot, long white beard, white shirt, black kanji on shirt, loose pants, sandals, wiry, crouching, attacking, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching, low palm strike, wind-up
2: crouching, low palm strike, motion lines, impact
3: crouching, low palm strike, follow-through
4: recovering, returning to fighting stance
5: anticipation, leaning back
6: crouching, sweeping palm along the floor, big wind-up
7: crouching, sweeping palm along the floor, motion lines, impact flash
8: crouching, sweeping palm along the floor, follow-through
9: recovering, returning to fighting stance
```

### netero_air_attacks

8 frames · 1024×1024 each · join into `art/raw/netero_air_attacks.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, isaac netero, hunter x hunter, 1boy, old man, short, bald, small topknot, long white beard, white shirt, black kanji on shirt, loose pants, sandals, wiry, midair, jumping, attacking, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: midair, palm strike, wind-up
2: midair, palm strike, motion lines, impact
3: midair, palm strike, follow-through
4: recovering, returning to fighting stance, midair
5: midair, palm strike downward, falling, wind-up
6: midair, palm strike downward, falling, motion lines, impact
7: midair, palm strike downward, falling, follow-through
8: recovering, returning to fighting stance, midair
```

### netero_kannon_palm

5 frames · 1024×1024 each · join into `art/raw/netero_kannon_palm.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, isaac netero, hunter x hunter, 1boy, old man, short, bald, small topknot, long white beard, white shirt, black kanji on shirt, loose pants, sandals, wiry, hyakushiki kannon, giant golden buddha statue behind him, giant palm, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: praying, palms together
2: golden statue appearing behind him
3: giant golden palm striking forward
4: palm impact
5: statue fading
```

### netero_ninety_nine_hands

7 frames · 1024×1024 each · join into `art/raw/netero_ninety_nine_hands.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, isaac netero, hunter x hunter, 1boy, old man, short, bald, small topknot, long white beard, white shirt, black kanji on shirt, loose pants, sandals, wiry, hyakushiki kannon, giant golden buddha statue, many arms, giant palms, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: praying
2: statue appearing behind him
3: giant palm strike
4: many giant palms striking
5: barrage of golden palms
6: final palm strike
7: statue fading
```

### netero_rising_kannon

5 frames · 1024×1024 each · join into `art/raw/netero_rising_kannon.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, isaac netero, hunter x hunter, 1boy, old man, short, bald, small topknot, long white beard, white shirt, black kanji on shirt, loose pants, sandals, wiry, hyakushiki kannon, giant golden palm rising upward, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: praying, crouching
2: giant palm rising
3: palm striking upward
4: peak
5: fading
```

### netero_grab

6 frames · 1024×1024 each · join into `art/raw/netero_grab.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, isaac netero, hunter x hunter, 1boy, old man, short, bald, small topknot, long white beard, white shirt, black kanji on shirt, loose pants, sandals, wiry, grabbing, throwing, solo, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: reaching forward with both hands
2: hands clenched forward, gripping
3: pulling in, leaning back
4: lifting, twisting the body
5: throwing forward with both arms, big swing
6: follow-through, arms extended forward
```

### netero_dizzy

4 frames · 1024×1024 each · join into `art/raw/netero_dizzy.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, isaac netero, hunter x hunter, 1boy, old man, short, bald, small topknot, long white beard, white shirt, black kanji on shirt, loose pants, sandals, wiry, dizzy, dazed, @_@, swirly eyes, wobbly legs, arms hanging, small stars circling head, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: swaying left
2: swaying upright
3: swaying right
4: swaying upright
```

### netero_ren

4 frames · 1024×1024 each · join into `art/raw/netero_ren.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, isaac netero, hunter x hunter, 1boy, old man, short, bald, small topknot, long white beard, white shirt, black kanji on shirt, loose pants, sandals, wiry, pale gold aura, glowing aura, aura around body, power up, shouting, wide stance, fists clenched, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: small aura flaring up
2: aura growing
3: large aura
4: huge aura pulsing
```

### netero_ken

2 frames · 1024×1024 each · join into `art/raw/netero_ken.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, isaac netero, hunter x hunter, 1boy, old man, short, bald, small topknot, long white beard, white shirt, black kanji on shirt, loose pants, sandals, wiry, thin pale gold aura covering whole body, glowing outline, guarding, arms crossed in front, calm expression, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: steady aura
2: aura flickering slightly
```

### netero_ko

6 frames · 1024×1024 each · join into `art/raw/netero_ko.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, isaac netero, hunter x hunter, 1boy, old man, short, bald, small topknot, long white beard, white shirt, black kanji on shirt, loose pants, sandals, wiry, first hand, pale gold aura, ko, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: praying
2: aura gathering
3: statue appearing behind him
4: giant palm strike
5: blinding flash
6: recovering
```

### netero_hatsu

5 frames · 1024×1024 each · join into `art/raw/netero_hatsu.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, isaac netero, hunter x hunter, 1boy, old man, short, bald, small topknot, long white beard, white shirt, black kanji on shirt, loose pants, sandals, wiry, hyakushiki kannon, first hand, giant golden buddha statue, dramatic aura, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: praying, eyes closed
2: statue appearing behind him
3: giant palm drawn back
4: giant palm striking forward
5: impact, statue fading
```

### netero_max_hatsu

8 frames · 1024×1024 each · join into `art/raw/netero_max_hatsu.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, isaac netero, hunter x hunter, 1boy, old man, short, bald, small topknot, long white beard, white shirt, black kanji on shirt, loose pants, sandals, wiry, zero hand, giant golden buddha statue, blinding golden light, huge aura, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: praying
2: statue appearing
3: statue hands closing in
4: statue embracing
5: statue mouth opening
6: giant beam of golden light
7: blinding flash
8: fading
```

### netero_win

6 frames · 1024×1024 each · join into `art/raw/netero_win.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, isaac netero, hunter x hunter, 1boy, old man, short, bald, small topknot, long white beard, white shirt, black kanji on shirt, loose pants, sandals, wiry, palms pressed together in prayer, bowing, calm smile, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: starting the victory pose
2: moving into the victory pose
3: victory pose
4: victory pose, held
5: victory pose, small movement
6: victory pose, held
```

### netero_portrait

Single image · 832×1216 (crop to 2:3) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, isaac netero, hunter x hunter, 1boy, old man, short, bald, small topknot, long white beard, white shirt, black kanji on shirt, loose pants, sandals, wiry, upper body, portrait, head and shoulders, three-quarter view, turned to the right, looking at viewer, confident expression, simple background, (grey background:1.2)
```

### netero_face_icon

Single image · 1024×1024 (shrink to 32×24) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, isaac netero, hunter x hunter, 1boy, old man, short, bald, small topknot, long white beard, white shirt, black kanji on shirt, loose pants, sandals, wiry, face, close-up, portrait, head only, three-quarter view, turned to the right, determined expression, bold simple shapes, simple background, (grey background:1.2)
```

### netero_hatsu_cutin

Single image · 1536×640 (crop to 13:5) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, isaac netero, hunter x hunter, 1boy, old man, short, bald, small topknot, long white beard, white shirt, black kanji on shirt, loose pants, sandals, wiry, close-up, face focus, intense eyes, shouting, pale gold aura, blazing aura, speed lines, dramatic lighting, dynamic angle, emphasis lines, wide shot banner
```

---

## Nobunaga

Character tags used in every Nobunaga prompt:

```
nobunaga hazama, hunter x hunter, 1boy, black hair, topknot, stubble, grey kimono, hakama, sandals, katana, sheathed sword at hip, lean, average height
```

Aura colour: **pale blue**.

### nobunaga_ref_sheet

Single image · 1344×768 · use the **sheet** negative

Make this first. Use it as the IPAdapter reference image for every other piece of this character.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, nobunaga hazama, hunter x hunter, 1boy, black hair, topknot, stubble, grey kimono, hakama, sandals, katana, sheathed sword at hip, lean, average height, character sheet, reference sheet, multiple views, (front view, side view, back view, three-quarter view:1.1), standing, neutral pose, full body, same character, simple background, white background
```

### nobunaga_idle

6 frames · 1024×1024 each · join into `art/raw/nobunaga_idle.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, nobunaga hazama, hunter x hunter, 1boy, black hair, topknot, stubble, grey kimono, hakama, sandals, katana, sheathed sword at hip, lean, average height, iai stance, crouched, hand on katana hilt, sword sheathed, standing, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: neutral
2: breathing in, shoulders rising slightly
3: shoulders raised
4: breathing out
5: shoulders lowering
6: settling back
```

### nobunaga_walk

8 frames · 1024×1024 each · join into `art/raw/nobunaga_walk.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, nobunaga hazama, hunter x hunter, 1boy, black hair, topknot, stubble, grey kimono, hakama, sandals, katana, sheathed sword at hip, lean, average height, walking forward, fighting stance, guard up, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: walk cycle, right foot forward, contact
2: walk cycle, weight down on right foot
3: walk cycle, legs passing
4: walk cycle, rising on right foot
5: walk cycle, left foot forward, contact
6: walk cycle, weight down on left foot
7: walk cycle, legs passing
8: walk cycle, rising on left foot
```

### nobunaga_dash

6 frames · 1024×1024 each · join into `art/raw/nobunaga_dash.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, nobunaga hazama, hunter x hunter, 1boy, black hair, topknot, stubble, grey kimono, hakama, sandals, katana, sheathed sword at hip, lean, average height, running, dashing forward, leaning forward, motion lines, speed lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: run cycle, right foot pushing off
2: run cycle, both feet off the ground
3: run cycle, left foot landing
4: run cycle, left foot pushing off
5: run cycle, both feet off the ground
6: run cycle, right foot landing
```

### nobunaga_jump

5 frames · 1024×1024 each · join into `art/raw/nobunaga_jump.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, nobunaga hazama, hunter x hunter, 1boy, black hair, topknot, stubble, grey kimono, hakama, sandals, katana, sheathed sword at hip, lean, average height, jumping, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching, about to jump
2: leaving the ground, legs extending
3: rising, knees tucked, midair
4: peak of the jump, midair
5: falling, legs extended toward the ground, midair
```

### nobunaga_crouch

3 frames · 1024×1024 each · join into `art/raw/nobunaga_crouch.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, nobunaga hazama, hunter x hunter, 1boy, black hair, topknot, stubble, grey kimono, hakama, sandals, katana, sheathed sword at hip, lean, average height, crouching, fighting stance, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: standing, starting to crouch
2: half crouch, knees bending
3: squatting, low crouching fighting stance, guard up
```

### nobunaga_block

4 frames · 1024×1024 each · join into `art/raw/nobunaga_block.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, nobunaga hazama, hunter x hunter, 1boy, black hair, topknot, stubble, grey kimono, hakama, sandals, katana, sheathed sword at hip, lean, average height, guarding, blocking, bracing, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: standing, forearms crossed in front of face
2: standing, forearms crossed in front of face, leaning back slightly
3: crouching, arms covering head
4: crouching, arms covering head, leaning back slightly
```

### nobunaga_hit

4 frames · 1024×1024 each · join into `art/raw/nobunaga_hit.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, nobunaga hazama, hunter x hunter, 1boy, black hair, topknot, stubble, grey kimono, hakama, sandals, katana, sheathed sword at hip, lean, average height, getting hit, pained expression, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: head snapping back, hit in the face
2: hunched over, hit in the stomach
3: staggering, leaning far back, heavy hit
4: crouching, flinching
```

### nobunaga_knockdown

7 frames · 1024×1024 each · join into `art/raw/nobunaga_knockdown.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, nobunaga hazama, hunter x hunter, 1boy, black hair, topknot, stubble, grey kimono, hakama, sandals, katana, sheathed sword at hip, lean, average height, knocked down, pained expression, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: launched backward, midair, body arched
2: falling backward, midair, head toward the left
3: hitting the ground, bouncing, impact dust
4: lying on back, on the ground, head toward the left
5: pushing up from the ground
6: kneeling on one knee
7: standing up
```

### nobunaga_light_combo

9 frames · 1024×1024 each · join into `art/raw/nobunaga_light_combo.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, nobunaga hazama, hunter x hunter, 1boy, black hair, topknot, stubble, grey kimono, hakama, sandals, katana, sheathed sword at hip, lean, average height, attacking, fighting, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: jab with katana pommel, wind-up
2: jab with katana pommel, motion lines, impact
3: recovering, returning to fighting stance
4: quick katana slash, wind-up
5: quick katana slash, motion lines, impact
6: recovering, returning to fighting stance
7: wide sweeping katana slash, wind-up
8: wide sweeping katana slash, motion lines, impact
9: recovering, returning to fighting stance
```

### nobunaga_heavy

10 frames · 1024×1024 each · join into `art/raw/nobunaga_heavy.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, nobunaga hazama, hunter x hunter, 1boy, black hair, topknot, stubble, grey kimono, hakama, sandals, katana, sheathed sword at hip, lean, average height, attacking, fighting, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: anticipation, leaning back
2: overhead katana slash, sword raised, big wind-up
3: overhead katana slash, sword raised, motion lines, impact flash
4: overhead katana slash, sword raised, follow-through
5: recovering, returning to fighting stance
6: crouching, ready to spring up
7: rising katana slash, jumping, sword swinging upward, starting to rise
8: rising katana slash, jumping, sword swinging upward, midair, rising, motion lines
9: peak of the jump, midair
10: falling, midair
```

### nobunaga_heavy_forward

6 frames · 1024×1024 each · join into `art/raw/nobunaga_heavy_forward.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, nobunaga hazama, hunter x hunter, 1boy, black hair, topknot, stubble, grey kimono, hakama, sandals, katana, sheathed sword at hip, lean, average height, attacking, lunging forward, long reach, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: anticipation, leaning back
2: stepping forward, katana thrust, long reach, wind-up
3: stepping forward, katana thrust, long reach, stepping in
4: stepping forward, katana thrust, long reach, motion lines, impact flash
5: stepping forward, katana thrust, long reach, follow-through
6: recovering, returning to fighting stance
```

### nobunaga_crouch_attacks

9 frames · 1024×1024 each · join into `art/raw/nobunaga_crouch_attacks.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, nobunaga hazama, hunter x hunter, 1boy, black hair, topknot, stubble, grey kimono, hakama, sandals, katana, sheathed sword at hip, lean, average height, crouching, attacking, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching, low katana slash, wind-up
2: crouching, low katana slash, motion lines, impact
3: crouching, low katana slash, follow-through
4: recovering, returning to fighting stance
5: anticipation, leaning back
6: crouching, katana slash along the floor, big wind-up
7: crouching, katana slash along the floor, motion lines, impact flash
8: crouching, katana slash along the floor, follow-through
9: recovering, returning to fighting stance
```

### nobunaga_air_attacks

8 frames · 1024×1024 each · join into `art/raw/nobunaga_air_attacks.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, nobunaga hazama, hunter x hunter, 1boy, black hair, topknot, stubble, grey kimono, hakama, sandals, katana, sheathed sword at hip, lean, average height, midair, jumping, attacking, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: midair, katana slash, wind-up
2: midair, katana slash, motion lines, impact
3: midair, katana slash, follow-through
4: recovering, returning to fighting stance, midair
5: midair, falling katana slash, slashing downward, wind-up
6: midair, falling katana slash, slashing downward, motion lines, impact
7: midair, falling katana slash, slashing downward, follow-through
8: recovering, returning to fighting stance, midair
```

### nobunaga_iai_draw

5 frames · 1024×1024 each · join into `art/raw/nobunaga_iai_draw.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, nobunaga hazama, hunter x hunter, 1boy, black hair, topknot, stubble, grey kimono, hakama, sandals, katana, sheathed sword at hip, lean, average height, iaido, quick draw, katana, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouched, hand on hilt
2: drawing katana
3: blur-fast horizontal slash
4: slash follow-through
5: sheathing katana
```

### nobunaga_lunging_cut

5 frames · 1024×1024 each · join into `art/raw/nobunaga_lunging_cut.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, nobunaga hazama, hunter x hunter, 1boy, black hair, topknot, stubble, grey kimono, hakama, sandals, katana, sheathed sword at hip, lean, average height, lunging slash, katana, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouched, hand on hilt
2: lunging forward
3: slashing
4: follow-through
5: recovering
```

### nobunaga_iai_flash

5 frames · 1024×1024 each · join into `art/raw/nobunaga_iai_flash.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, nobunaga hazama, hunter x hunter, 1boy, black hair, topknot, stubble, grey kimono, hakama, sandals, katana, sheathed sword at hip, lean, average height, iaido, katana, flash slash, motion blur, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouched, hand on hilt
2: blur slash
3: bright slash arc
4: follow-through
5: sheathing katana
```

### nobunaga_rising_draw

5 frames · 1024×1024 each · join into `art/raw/nobunaga_rising_draw.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, nobunaga hazama, hunter x hunter, 1boy, black hair, topknot, stubble, grey kimono, hakama, sandals, katana, sheathed sword at hip, lean, average height, iaido, rising slash, katana, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouched, hand on hilt
2: drawing katana upward, jumping
3: rising slash, midair
4: peak
5: falling, midair
```

### nobunaga_en_iai_stance

4 frames · 1024×1024 each · join into `art/raw/nobunaga_en_iai_stance.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, nobunaga hazama, hunter x hunter, 1boy, black hair, topknot, stubble, grey kimono, hakama, sandals, katana, sheathed sword at hip, lean, average height, en, aura circle on the floor, pale blue aura, iai stance, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouched, hand on hilt
2: aura circle forming around him
3: aura circle wide
4: aura circle pulsing
```

### nobunaga_grab

6 frames · 1024×1024 each · join into `art/raw/nobunaga_grab.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, nobunaga hazama, hunter x hunter, 1boy, black hair, topknot, stubble, grey kimono, hakama, sandals, katana, sheathed sword at hip, lean, average height, grabbing, throwing, solo, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: reaching forward with both hands
2: hands clenched forward, gripping
3: pulling in, leaning back
4: lifting, twisting the body
5: throwing forward with both arms, big swing
6: follow-through, arms extended forward
```

### nobunaga_dizzy

4 frames · 1024×1024 each · join into `art/raw/nobunaga_dizzy.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, nobunaga hazama, hunter x hunter, 1boy, black hair, topknot, stubble, grey kimono, hakama, sandals, katana, sheathed sword at hip, lean, average height, dizzy, dazed, @_@, swirly eyes, wobbly legs, arms hanging, small stars circling head, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: swaying left
2: swaying upright
3: swaying right
4: swaying upright
```

### nobunaga_ren

4 frames · 1024×1024 each · join into `art/raw/nobunaga_ren.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, nobunaga hazama, hunter x hunter, 1boy, black hair, topknot, stubble, grey kimono, hakama, sandals, katana, sheathed sword at hip, lean, average height, pale blue aura, glowing aura, aura around body, power up, shouting, wide stance, fists clenched, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: small aura flaring up
2: aura growing
3: large aura
4: huge aura pulsing
```

### nobunaga_ken

2 frames · 1024×1024 each · join into `art/raw/nobunaga_ken.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, nobunaga hazama, hunter x hunter, 1boy, black hair, topknot, stubble, grey kimono, hakama, sandals, katana, sheathed sword at hip, lean, average height, thin pale blue aura covering whole body, glowing outline, guarding, arms crossed in front, calm expression, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: steady aura
2: aura flickering slightly
```

### nobunaga_ko

6 frames · 1024×1024 each · join into `art/raw/nobunaga_ko.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, nobunaga hazama, hunter x hunter, 1boy, black hair, topknot, stubble, grey kimono, hakama, sandals, katana, sheathed sword at hip, lean, average height, single cut, pale blue aura, ko, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouched, hand on hilt, gathering aura
2: katana glowing
3: stepping forward
4: devastating slash
5: blinding flash
6: sheathing katana
```

### nobunaga_hatsu

5 frames · 1024×1024 each · join into `art/raw/nobunaga_hatsu.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, nobunaga hazama, hunter x hunter, 1boy, black hair, topknot, stubble, grey kimono, hakama, sandals, katana, sheathed sword at hip, lean, average height, en, ten-foot circle, aura circle, pale blue aura, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouched, hand on hilt
2: aura circle spreading
3: aura circle wide
4: drawing slash
5: sheathing
```

### nobunaga_max_hatsu

9 frames · 1024×1024 each · join into `art/raw/nobunaga_max_hatsu.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, nobunaga hazama, hunter x hunter, 1boy, black hair, topknot, stubble, grey kimono, hakama, sandals, katana, sheathed sword at hip, lean, average height, thousand cuts, katana, many slash arcs, huge pale blue aura, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouched, hand on hilt
2: drawing
3: slash
4: slash, multiple arcs
5: slash, afterimages
6: slash, many arcs
7: final slash
8: slashes flashing
9: sheathing katana
```

### nobunaga_win

6 frames · 1024×1024 each · join into `art/raw/nobunaga_win.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, nobunaga hazama, hunter x hunter, 1boy, black hair, topknot, stubble, grey kimono, hakama, sandals, katana, sheathed sword at hip, lean, average height, katana resting on shoulder, smirk, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: starting the victory pose
2: moving into the victory pose
3: victory pose
4: victory pose, held
5: victory pose, small movement
6: victory pose, held
```

### nobunaga_portrait

Single image · 832×1216 (crop to 2:3) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, nobunaga hazama, hunter x hunter, 1boy, black hair, topknot, stubble, grey kimono, hakama, sandals, katana, sheathed sword at hip, lean, average height, upper body, portrait, head and shoulders, three-quarter view, turned to the right, looking at viewer, confident expression, simple background, (grey background:1.2)
```

### nobunaga_face_icon

Single image · 1024×1024 (shrink to 32×24) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, nobunaga hazama, hunter x hunter, 1boy, black hair, topknot, stubble, grey kimono, hakama, sandals, katana, sheathed sword at hip, lean, average height, face, close-up, portrait, head only, three-quarter view, turned to the right, determined expression, bold simple shapes, simple background, (grey background:1.2)
```

### nobunaga_hatsu_cutin

Single image · 1536×640 (crop to 13:5) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, nobunaga hazama, hunter x hunter, 1boy, black hair, topknot, stubble, grey kimono, hakama, sandals, katana, sheathed sword at hip, lean, average height, close-up, face focus, intense eyes, shouting, pale blue aura, blazing aura, speed lines, dramatic lighting, dynamic angle, emphasis lines, wide shot banner
```

---

## Feitan

Character tags used in every Feitan prompt:

```
feitan portor, hunter x hunter, 1boy, short, black hair, narrow eyes, high collar, covered mouth, skull print, black coat, long coat, holding umbrella, slim
```

Aura colour: **red-orange**.

### feitan_ref_sheet

Single image · 1344×768 · use the **sheet** negative

Make this first. Use it as the IPAdapter reference image for every other piece of this character.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, feitan portor, hunter x hunter, 1boy, short, black hair, narrow eyes, high collar, covered mouth, skull print, black coat, long coat, holding umbrella, slim, character sheet, reference sheet, multiple views, (front view, side view, back view, three-quarter view:1.1), standing, neutral pose, full body, same character, simple background, white background
```

### feitan_idle

6 frames · 1024×1024 each · join into `art/raw/feitan_idle.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, feitan portor, hunter x hunter, 1boy, short, black hair, narrow eyes, high collar, covered mouth, skull print, black coat, long coat, holding umbrella, slim, hunched stance, umbrella held low, cold glare, standing, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: neutral
2: breathing in, shoulders rising slightly
3: shoulders raised
4: breathing out
5: shoulders lowering
6: settling back
```

### feitan_walk

8 frames · 1024×1024 each · join into `art/raw/feitan_walk.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, feitan portor, hunter x hunter, 1boy, short, black hair, narrow eyes, high collar, covered mouth, skull print, black coat, long coat, holding umbrella, slim, walking forward, fighting stance, guard up, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: walk cycle, right foot forward, contact
2: walk cycle, weight down on right foot
3: walk cycle, legs passing
4: walk cycle, rising on right foot
5: walk cycle, left foot forward, contact
6: walk cycle, weight down on left foot
7: walk cycle, legs passing
8: walk cycle, rising on left foot
```

### feitan_dash

6 frames · 1024×1024 each · join into `art/raw/feitan_dash.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, feitan portor, hunter x hunter, 1boy, short, black hair, narrow eyes, high collar, covered mouth, skull print, black coat, long coat, holding umbrella, slim, running, dashing forward, leaning forward, motion lines, speed lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: run cycle, right foot pushing off
2: run cycle, both feet off the ground
3: run cycle, left foot landing
4: run cycle, left foot pushing off
5: run cycle, both feet off the ground
6: run cycle, right foot landing
```

### feitan_jump

5 frames · 1024×1024 each · join into `art/raw/feitan_jump.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, feitan portor, hunter x hunter, 1boy, short, black hair, narrow eyes, high collar, covered mouth, skull print, black coat, long coat, holding umbrella, slim, jumping, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching, about to jump
2: leaving the ground, legs extending
3: rising, knees tucked, midair
4: peak of the jump, midair
5: falling, legs extended toward the ground, midair
```

### feitan_crouch

3 frames · 1024×1024 each · join into `art/raw/feitan_crouch.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, feitan portor, hunter x hunter, 1boy, short, black hair, narrow eyes, high collar, covered mouth, skull print, black coat, long coat, holding umbrella, slim, crouching, fighting stance, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: standing, starting to crouch
2: half crouch, knees bending
3: squatting, low crouching fighting stance, guard up
```

### feitan_block

4 frames · 1024×1024 each · join into `art/raw/feitan_block.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, feitan portor, hunter x hunter, 1boy, short, black hair, narrow eyes, high collar, covered mouth, skull print, black coat, long coat, holding umbrella, slim, guarding, blocking, bracing, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: standing, forearms crossed in front of face
2: standing, forearms crossed in front of face, leaning back slightly
3: crouching, arms covering head
4: crouching, arms covering head, leaning back slightly
```

### feitan_hit

4 frames · 1024×1024 each · join into `art/raw/feitan_hit.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, feitan portor, hunter x hunter, 1boy, short, black hair, narrow eyes, high collar, covered mouth, skull print, black coat, long coat, holding umbrella, slim, getting hit, pained expression, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: head snapping back, hit in the face
2: hunched over, hit in the stomach
3: staggering, leaning far back, heavy hit
4: crouching, flinching
```

### feitan_knockdown

7 frames · 1024×1024 each · join into `art/raw/feitan_knockdown.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, feitan portor, hunter x hunter, 1boy, short, black hair, narrow eyes, high collar, covered mouth, skull print, black coat, long coat, holding umbrella, slim, knocked down, pained expression, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: launched backward, midair, body arched
2: falling backward, midair, head toward the left
3: hitting the ground, bouncing, impact dust
4: lying on back, on the ground, head toward the left
5: pushing up from the ground
6: kneeling on one knee
7: standing up
```

### feitan_light_combo

9 frames · 1024×1024 each · join into `art/raw/feitan_light_combo.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, feitan portor, hunter x hunter, 1boy, short, black hair, narrow eyes, high collar, covered mouth, skull print, black coat, long coat, holding umbrella, slim, attacking, fighting, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: quick jab, wind-up
2: quick jab, motion lines, impact
3: recovering, returning to fighting stance
4: flicking hidden blade from umbrella, wind-up
5: flicking hidden blade from umbrella, motion lines, impact
6: recovering, returning to fighting stance
7: spinning kick, wind-up
8: spinning kick, motion lines, impact
9: recovering, returning to fighting stance
```

### feitan_heavy

10 frames · 1024×1024 each · join into `art/raw/feitan_heavy.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, feitan portor, hunter x hunter, 1boy, short, black hair, narrow eyes, high collar, covered mouth, skull print, black coat, long coat, holding umbrella, slim, attacking, fighting, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: anticipation, leaning back
2: stabbing with umbrella blade, big wind-up
3: stabbing with umbrella blade, motion lines, impact flash
4: stabbing with umbrella blade, follow-through
5: recovering, returning to fighting stance
6: crouching, ready to spring up
7: rising slash with umbrella blade, jumping, starting to rise
8: rising slash with umbrella blade, jumping, midair, rising, motion lines
9: peak of the jump, midair
10: falling, midair
```

### feitan_heavy_forward

6 frames · 1024×1024 each · join into `art/raw/feitan_heavy_forward.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, feitan portor, hunter x hunter, 1boy, short, black hair, narrow eyes, high collar, covered mouth, skull print, black coat, long coat, holding umbrella, slim, attacking, lunging forward, long reach, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: anticipation, leaning back
2: lunging stab with umbrella, long reach, wind-up
3: lunging stab with umbrella, long reach, stepping in
4: lunging stab with umbrella, long reach, motion lines, impact flash
5: lunging stab with umbrella, long reach, follow-through
6: recovering, returning to fighting stance
```

### feitan_crouch_attacks

9 frames · 1024×1024 each · join into `art/raw/feitan_crouch_attacks.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, feitan portor, hunter x hunter, 1boy, short, black hair, narrow eyes, high collar, covered mouth, skull print, black coat, long coat, holding umbrella, slim, crouching, attacking, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching, low slash, wind-up
2: crouching, low slash, motion lines, impact
3: crouching, low slash, follow-through
4: recovering, returning to fighting stance
5: anticipation, leaning back
6: crouching, blurred sweeping kick along the floor, big wind-up
7: crouching, blurred sweeping kick along the floor, motion lines, impact flash
8: crouching, blurred sweeping kick along the floor, follow-through
9: recovering, returning to fighting stance
```

### feitan_air_attacks

8 frames · 1024×1024 each · join into `art/raw/feitan_air_attacks.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, feitan portor, hunter x hunter, 1boy, short, black hair, narrow eyes, high collar, covered mouth, skull print, black coat, long coat, holding umbrella, slim, midair, jumping, attacking, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: midair, knee strike, wind-up
2: midair, knee strike, motion lines, impact
3: midair, knee strike, follow-through
4: recovering, returning to fighting stance, midair
5: midair, diving stab with umbrella blade, falling, wind-up
6: midair, diving stab with umbrella blade, falling, motion lines, impact
7: midair, diving stab with umbrella blade, falling, follow-through
8: recovering, returning to fighting stance, midair
```

### feitan_umbrella_gun

4 frames · 1024×1024 each · join into `art/raw/feitan_umbrella_gun.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, feitan portor, hunter x hunter, 1boy, short, black hair, narrow eyes, high collar, covered mouth, skull print, black coat, long coat, holding umbrella, slim, umbrella gun, firing, muzzle flash, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: pointing umbrella forward
2: firing from umbrella tip, muzzle flash
3: firing again
4: lowering umbrella
```

### feitan_umbrella_gun_projectile

4 frames · 1024×1024 each · join into `art/raw/feitan_umbrella_gun_projectile.png` · use the **effect** negative

The effect alone, flying right and looping. Keep it the same size in every frame.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, no humans, visual effect, game sprite, bullet, flying right, motion streak, red-orange glow, centered, simple background, (grey background:1.2)
```

Frames:

```
1: bullet with short streak
2: bullet with long streak
3: bullet flickering
4: bullet with sparks
```

### feitan_shadow_step

5 frames · 1024×1024 each · join into `art/raw/feitan_shadow_step.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, feitan portor, hunter x hunter, 1boy, short, black hair, narrow eyes, high collar, covered mouth, skull print, black coat, long coat, holding umbrella, slim, afterimage, motion blur, vanishing, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching
2: blurring
3: vanishing, afterimage
4: reappearing
5: landing
```

### feitan_pain_packer_payback

5 frames · 1024×1024 each · join into `art/raw/feitan_pain_packer_payback.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, feitan portor, hunter x hunter, 1boy, short, black hair, narrow eyes, high collar, covered mouth, skull print, black coat, long coat, holding umbrella, slim, pain packer, counterattack, red-orange aura, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: guarding, aura flaring
2: absorbing, aura burning
3: counter slash
4: slash follow-through
5: recovering
```

### feitan_rising_blade

5 frames · 1024×1024 each · join into `art/raw/feitan_rising_blade.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, feitan portor, hunter x hunter, 1boy, short, black hair, narrow eyes, high collar, covered mouth, skull print, black coat, long coat, holding umbrella, slim, umbrella blade, rising slash, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching
2: jumping, slashing upward
3: rising, blade arc, midair
4: peak
5: falling, midair
```

### feitan_pain_packer

4 frames · 1024×1024 each · join into `art/raw/feitan_pain_packer.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, feitan portor, hunter x hunter, 1boy, short, black hair, narrow eyes, high collar, covered mouth, skull print, black coat, long coat, holding umbrella, slim, pain packer, red-orange aura, armor of aura, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: arms crossed, aura flaring
2: aura forming armor
3: armored, aura blazing
4: armored, glaring
```

### feitan_grab

6 frames · 1024×1024 each · join into `art/raw/feitan_grab.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, feitan portor, hunter x hunter, 1boy, short, black hair, narrow eyes, high collar, covered mouth, skull print, black coat, long coat, holding umbrella, slim, grabbing, throwing, solo, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: reaching forward with both hands
2: hands clenched forward, gripping
3: pulling in, leaning back
4: lifting, twisting the body
5: throwing forward with both arms, big swing
6: follow-through, arms extended forward
```

### feitan_dizzy

4 frames · 1024×1024 each · join into `art/raw/feitan_dizzy.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, feitan portor, hunter x hunter, 1boy, short, black hair, narrow eyes, high collar, covered mouth, skull print, black coat, long coat, holding umbrella, slim, dizzy, dazed, @_@, swirly eyes, wobbly legs, arms hanging, small stars circling head, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: swaying left
2: swaying upright
3: swaying right
4: swaying upright
```

### feitan_ren

4 frames · 1024×1024 each · join into `art/raw/feitan_ren.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, feitan portor, hunter x hunter, 1boy, short, black hair, narrow eyes, high collar, covered mouth, skull print, black coat, long coat, holding umbrella, slim, red-orange aura, glowing aura, aura around body, power up, shouting, wide stance, fists clenched, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: small aura flaring up
2: aura growing
3: large aura
4: huge aura pulsing
```

### feitan_ken

2 frames · 1024×1024 each · join into `art/raw/feitan_ken.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, feitan portor, hunter x hunter, 1boy, short, black hair, narrow eyes, high collar, covered mouth, skull print, black coat, long coat, holding umbrella, slim, thin red-orange aura covering whole body, glowing outline, guarding, arms crossed in front, calm expression, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: steady aura
2: aura flickering slightly
```

### feitan_ko

6 frames · 1024×1024 each · join into `art/raw/feitan_ko.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, feitan portor, hunter x hunter, 1boy, short, black hair, narrow eyes, high collar, covered mouth, skull print, black coat, long coat, holding umbrella, slim, blade rush, red-orange aura, ko, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: gathering aura into blade
2: blade glowing
3: lunging
4: devastating stab
5: blinding flash
6: recovering
```

### feitan_hatsu

4 frames · 1024×1024 each · join into `art/raw/feitan_hatsu.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, feitan portor, hunter x hunter, 1boy, short, black hair, narrow eyes, high collar, covered mouth, skull print, black coat, long coat, holding umbrella, slim, umbrella barrage, firing, muzzle flashes, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: pointing umbrella
2: firing rapidly
3: firing barrage
4: lowering umbrella
```

### feitan_max_hatsu

7 frames · 1024×1024 each · join into `art/raw/feitan_max_hatsu.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, feitan portor, hunter x hunter, 1boy, short, black hair, narrow eyes, high collar, covered mouth, skull print, black coat, long coat, holding umbrella, slim, pain packer rising sun, armor of aura, small blazing sun overhead, heat waves, huge red-orange aura, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: arms crossed, aura flaring
2: aura armor forming
3: raising arm
4: small sun forming overhead
5: blazing sun, heat waves
6: huge explosion of heat
7: fading
```

### feitan_win

6 frames · 1024×1024 each · join into `art/raw/feitan_win.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, feitan portor, hunter x hunter, 1boy, short, black hair, narrow eyes, high collar, covered mouth, skull print, black coat, long coat, holding umbrella, slim, umbrella opened over shoulder, cold stare, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: starting the victory pose
2: moving into the victory pose
3: victory pose
4: victory pose, held
5: victory pose, small movement
6: victory pose, held
```

### feitan_portrait

Single image · 832×1216 (crop to 2:3) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, feitan portor, hunter x hunter, 1boy, short, black hair, narrow eyes, high collar, covered mouth, skull print, black coat, long coat, holding umbrella, slim, upper body, portrait, head and shoulders, three-quarter view, turned to the right, looking at viewer, confident expression, simple background, (grey background:1.2)
```

### feitan_face_icon

Single image · 1024×1024 (shrink to 32×24) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, feitan portor, hunter x hunter, 1boy, short, black hair, narrow eyes, high collar, covered mouth, skull print, black coat, long coat, holding umbrella, slim, face, close-up, portrait, head only, three-quarter view, turned to the right, determined expression, bold simple shapes, simple background, (grey background:1.2)
```

### feitan_hatsu_cutin

Single image · 1536×640 (crop to 13:5) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, feitan portor, hunter x hunter, 1boy, short, black hair, narrow eyes, high collar, covered mouth, skull print, black coat, long coat, holding umbrella, slim, close-up, face focus, intense eyes, shouting, red-orange aura, blazing aura, speed lines, dramatic lighting, dynamic angle, emphasis lines, wide shot banner
```

---

## Machi

Character tags used in every Machi prompt:

```
machi komacine, hunter x hunter, 1girl, pink hair, high ponytail, stern expression, dark ninja outfit, wrapped top, sash, fitted pants, glowing threads, nen threads from fingertips, short, slim
```

Aura colour: **soft pink**. Machi's pink hair is safe for the magenta key, but avoid tags like "magenta hair" or "hot pink hair".

### machi_ref_sheet

Single image · 1344×768 · use the **sheet** negative

Make this first. Use it as the IPAdapter reference image for every other piece of this character.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, machi komacine, hunter x hunter, 1girl, pink hair, high ponytail, stern expression, dark ninja outfit, wrapped top, sash, fitted pants, glowing threads, nen threads from fingertips, short, slim, character sheet, reference sheet, multiple views, (front view, side view, back view, three-quarter view:1.1), standing, neutral pose, full body, same character, simple background, white background
```

### machi_idle

6 frames · 1024×1024 each · join into `art/raw/machi_idle.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, machi komacine, hunter x hunter, 1girl, pink hair, high ponytail, stern expression, dark ninja outfit, wrapped top, sash, fitted pants, glowing threads, nen threads from fingertips, short, slim, hands raised, glowing threads stretched between fingers, stern expression, standing, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: neutral
2: breathing in, shoulders rising slightly
3: shoulders raised
4: breathing out
5: shoulders lowering
6: settling back
```

### machi_walk

8 frames · 1024×1024 each · join into `art/raw/machi_walk.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, machi komacine, hunter x hunter, 1girl, pink hair, high ponytail, stern expression, dark ninja outfit, wrapped top, sash, fitted pants, glowing threads, nen threads from fingertips, short, slim, walking forward, fighting stance, guard up, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: walk cycle, right foot forward, contact
2: walk cycle, weight down on right foot
3: walk cycle, legs passing
4: walk cycle, rising on right foot
5: walk cycle, left foot forward, contact
6: walk cycle, weight down on left foot
7: walk cycle, legs passing
8: walk cycle, rising on left foot
```

### machi_dash

6 frames · 1024×1024 each · join into `art/raw/machi_dash.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, machi komacine, hunter x hunter, 1girl, pink hair, high ponytail, stern expression, dark ninja outfit, wrapped top, sash, fitted pants, glowing threads, nen threads from fingertips, short, slim, running, dashing forward, leaning forward, motion lines, speed lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: run cycle, right foot pushing off
2: run cycle, both feet off the ground
3: run cycle, left foot landing
4: run cycle, left foot pushing off
5: run cycle, both feet off the ground
6: run cycle, right foot landing
```

### machi_jump

5 frames · 1024×1024 each · join into `art/raw/machi_jump.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, machi komacine, hunter x hunter, 1girl, pink hair, high ponytail, stern expression, dark ninja outfit, wrapped top, sash, fitted pants, glowing threads, nen threads from fingertips, short, slim, jumping, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching, about to jump
2: leaving the ground, legs extending
3: rising, knees tucked, midair
4: peak of the jump, midair
5: falling, legs extended toward the ground, midair
```

### machi_crouch

3 frames · 1024×1024 each · join into `art/raw/machi_crouch.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, machi komacine, hunter x hunter, 1girl, pink hair, high ponytail, stern expression, dark ninja outfit, wrapped top, sash, fitted pants, glowing threads, nen threads from fingertips, short, slim, crouching, fighting stance, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: standing, starting to crouch
2: half crouch, knees bending
3: squatting, low crouching fighting stance, guard up
```

### machi_block

4 frames · 1024×1024 each · join into `art/raw/machi_block.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, machi komacine, hunter x hunter, 1girl, pink hair, high ponytail, stern expression, dark ninja outfit, wrapped top, sash, fitted pants, glowing threads, nen threads from fingertips, short, slim, guarding, blocking, bracing, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: standing, forearms crossed in front of face
2: standing, forearms crossed in front of face, leaning back slightly
3: crouching, arms covering head
4: crouching, arms covering head, leaning back slightly
```

### machi_hit

4 frames · 1024×1024 each · join into `art/raw/machi_hit.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, machi komacine, hunter x hunter, 1girl, pink hair, high ponytail, stern expression, dark ninja outfit, wrapped top, sash, fitted pants, glowing threads, nen threads from fingertips, short, slim, getting hit, pained expression, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: head snapping back, hit in the face
2: hunched over, hit in the stomach
3: staggering, leaning far back, heavy hit
4: crouching, flinching
```

### machi_knockdown

7 frames · 1024×1024 each · join into `art/raw/machi_knockdown.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, machi komacine, hunter x hunter, 1girl, pink hair, high ponytail, stern expression, dark ninja outfit, wrapped top, sash, fitted pants, glowing threads, nen threads from fingertips, short, slim, knocked down, pained expression, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: launched backward, midair, body arched
2: falling backward, midair, head toward the left
3: hitting the ground, bouncing, impact dust
4: lying on back, on the ground, head toward the left
5: pushing up from the ground
6: kneeling on one knee
7: standing up
```

### machi_light_combo

9 frames · 1024×1024 each · join into `art/raw/machi_light_combo.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, machi komacine, hunter x hunter, 1girl, pink hair, high ponytail, stern expression, dark ninja outfit, wrapped top, sash, fitted pants, glowing threads, nen threads from fingertips, short, slim, attacking, fighting, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: jab, wind-up
2: jab, motion lines, impact
3: recovering, returning to fighting stance
4: palm strike, wind-up
5: palm strike, motion lines, impact
6: recovering, returning to fighting stance
7: high kick, wind-up
8: high kick, motion lines, impact
9: recovering, returning to fighting stance
```

### machi_heavy

10 frames · 1024×1024 each · join into `art/raw/machi_heavy.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, machi komacine, hunter x hunter, 1girl, pink hair, high ponytail, stern expression, dark ninja outfit, wrapped top, sash, fitted pants, glowing threads, nen threads from fingertips, short, slim, attacking, fighting, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: anticipation, leaning back
2: whipping glowing thread, big wind-up
3: whipping glowing thread, motion lines, impact flash
4: whipping glowing thread, follow-through
5: recovering, returning to fighting stance
6: crouching, ready to spring up
7: rising kick, jumping, kicking upward, starting to rise
8: rising kick, jumping, kicking upward, midair, rising, motion lines
9: peak of the jump, midair
10: falling, midair
```

### machi_heavy_forward

6 frames · 1024×1024 each · join into `art/raw/machi_heavy_forward.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, machi komacine, hunter x hunter, 1girl, pink hair, high ponytail, stern expression, dark ninja outfit, wrapped top, sash, fitted pants, glowing threads, nen threads from fingertips, short, slim, attacking, lunging forward, long reach, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: anticipation, leaning back
2: stepping forward, kick, long reach, wind-up
3: stepping forward, kick, long reach, stepping in
4: stepping forward, kick, long reach, motion lines, impact flash
5: stepping forward, kick, long reach, follow-through
6: recovering, returning to fighting stance
```

### machi_crouch_attacks

9 frames · 1024×1024 each · join into `art/raw/machi_crouch_attacks.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, machi komacine, hunter x hunter, 1girl, pink hair, high ponytail, stern expression, dark ninja outfit, wrapped top, sash, fitted pants, glowing threads, nen threads from fingertips, short, slim, crouching, attacking, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching, low kick, wind-up
2: crouching, low kick, motion lines, impact
3: crouching, low kick, follow-through
4: recovering, returning to fighting stance
5: anticipation, leaning back
6: leg sweep, crouching, leg extended along the floor, big wind-up
7: leg sweep, crouching, leg extended along the floor, motion lines, impact flash
8: leg sweep, crouching, leg extended along the floor, follow-through
9: recovering, returning to fighting stance
```

### machi_air_attacks

8 frames · 1024×1024 each · join into `art/raw/machi_air_attacks.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, machi komacine, hunter x hunter, 1girl, pink hair, high ponytail, stern expression, dark ninja outfit, wrapped top, sash, fitted pants, glowing threads, nen threads from fingertips, short, slim, midair, jumping, attacking, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: midair, flying kick, wind-up
2: midair, flying kick, motion lines, impact
3: midair, flying kick, follow-through
4: recovering, returning to fighting stance, midair
5: midair, heel drop, heel coming down, wind-up
6: midair, heel drop, heel coming down, motion lines, impact
7: midair, heel drop, heel coming down, follow-through
8: recovering, returning to fighting stance, midair
```

### machi_nen_thread

4 frames · 1024×1024 each · join into `art/raw/machi_nen_thread.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, machi komacine, hunter x hunter, 1girl, pink hair, high ponytail, stern expression, dark ninja outfit, wrapped top, sash, fitted pants, glowing threads, nen threads from fingertips, short, slim, nen thread, glowing thread, needle, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: drawing arm back, thread in fingers
2: flinging thread forward
3: thread flying forward
4: thread extended
```

### machi_nen_thread_projectile

4 frames · 1024×1024 each · join into `art/raw/machi_nen_thread_projectile.png` · use the **effect** negative

The effect alone, flying right and looping. Keep it the same size in every frame.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, no humans, visual effect, game sprite, glowing needle with thread, flying right, soft pink glow, centered, simple background, (grey background:1.2)
```

Frames:

```
1: needle with short thread
2: needle with wavy thread
3: needle with long thread
4: needle with straight thread
```

### machi_thread_lash

5 frames · 1024×1024 each · join into `art/raw/machi_thread_lash.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, machi komacine, hunter x hunter, 1girl, pink hair, high ponytail, stern expression, dark ninja outfit, wrapped top, sash, fitted pants, glowing threads, nen threads from fingertips, short, slim, whipping thread, glowing thread, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: drawing thread back
2: lunging
3: lashing thread
4: thread impact
5: recovering
```

### machi_thread_pull

4 frames · 1024×1024 each · join into `art/raw/machi_thread_pull.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, machi komacine, hunter x hunter, 1girl, pink hair, high ponytail, stern expression, dark ninja outfit, wrapped top, sash, fitted pants, glowing threads, nen threads from fingertips, short, slim, pulling thread, glowing thread taut, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: arm extended, thread taut
2: yanking
3: pulling hard
4: recovering
```

### machi_rising_kick

5 frames · 1024×1024 each · join into `art/raw/machi_rising_kick.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, machi komacine, hunter x hunter, 1girl, pink hair, high ponytail, stern expression, dark ninja outfit, wrapped top, sash, fitted pants, glowing threads, nen threads from fingertips, short, slim, rising kick, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching
2: jumping, kicking upward
3: rising kick, midair
4: peak
5: falling, midair
```

### machi_grab

6 frames · 1024×1024 each · join into `art/raw/machi_grab.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, machi komacine, hunter x hunter, 1girl, pink hair, high ponytail, stern expression, dark ninja outfit, wrapped top, sash, fitted pants, glowing threads, nen threads from fingertips, short, slim, grabbing, throwing, solo, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: reaching forward with both hands
2: hands clenched forward, gripping
3: pulling in, leaning back
4: lifting, twisting the body
5: throwing forward with both arms, big swing
6: follow-through, arms extended forward
```

### machi_dizzy

4 frames · 1024×1024 each · join into `art/raw/machi_dizzy.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, machi komacine, hunter x hunter, 1girl, pink hair, high ponytail, stern expression, dark ninja outfit, wrapped top, sash, fitted pants, glowing threads, nen threads from fingertips, short, slim, dizzy, dazed, @_@, swirly eyes, wobbly legs, arms hanging, small stars circling head, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: swaying left
2: swaying upright
3: swaying right
4: swaying upright
```

### machi_ren

4 frames · 1024×1024 each · join into `art/raw/machi_ren.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, machi komacine, hunter x hunter, 1girl, pink hair, high ponytail, stern expression, dark ninja outfit, wrapped top, sash, fitted pants, glowing threads, nen threads from fingertips, short, slim, soft pink aura, glowing aura, aura around body, power up, shouting, wide stance, fists clenched, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: small aura flaring up
2: aura growing
3: large aura
4: huge aura pulsing
```

### machi_ken

2 frames · 1024×1024 each · join into `art/raw/machi_ken.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, machi komacine, hunter x hunter, 1girl, pink hair, high ponytail, stern expression, dark ninja outfit, wrapped top, sash, fitted pants, glowing threads, nen threads from fingertips, short, slim, thin soft pink aura covering whole body, glowing outline, guarding, arms crossed in front, calm expression, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: steady aura
2: aura flickering slightly
```

### machi_ko

6 frames · 1024×1024 each · join into `art/raw/machi_ko.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, machi komacine, hunter x hunter, 1girl, pink hair, high ponytail, stern expression, dark ninja outfit, wrapped top, sash, fitted pants, glowing threads, nen threads from fingertips, short, slim, needle strike, soft pink aura, ko, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: gathering aura into needle
2: needle glowing
3: lunging
4: devastating stab
5: blinding flash
6: recovering
```

### machi_hatsu

4 frames · 1024×1024 each · join into `art/raw/machi_hatsu.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, machi komacine, hunter x hunter, 1girl, pink hair, high ponytail, stern expression, dark ninja outfit, wrapped top, sash, fitted pants, glowing threads, nen threads from fingertips, short, slim, nen stitch, sewing, glowing thread, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: threads ready
2: sewing motion
3: stitching
4: pulling thread tight
```

### machi_max_hatsu

5 frames · 1024×1024 each · join into `art/raw/machi_max_hatsu.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, machi komacine, hunter x hunter, 1girl, pink hair, high ponytail, stern expression, dark ninja outfit, wrapped top, sash, fitted pants, glowing threads, nen threads from fingertips, short, slim, thread net, glowing threads, web of threads, huge aura, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: threads spreading
2: flinging threads
3: net forming
4: net closing
5: pulling tight
```

### machi_win

6 frames · 1024×1024 each · join into `art/raw/machi_win.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, machi komacine, hunter x hunter, 1girl, pink hair, high ponytail, stern expression, dark ninja outfit, wrapped top, sash, fitted pants, glowing threads, nen threads from fingertips, short, slim, arms crossed, threads glinting, cold look, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: starting the victory pose
2: moving into the victory pose
3: victory pose
4: victory pose, held
5: victory pose, small movement
6: victory pose, held
```

### machi_portrait

Single image · 832×1216 (crop to 2:3) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, machi komacine, hunter x hunter, 1girl, pink hair, high ponytail, stern expression, dark ninja outfit, wrapped top, sash, fitted pants, glowing threads, nen threads from fingertips, short, slim, upper body, portrait, head and shoulders, three-quarter view, turned to the right, looking at viewer, confident expression, simple background, (grey background:1.2)
```

### machi_face_icon

Single image · 1024×1024 (shrink to 32×24) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, machi komacine, hunter x hunter, 1girl, pink hair, high ponytail, stern expression, dark ninja outfit, wrapped top, sash, fitted pants, glowing threads, nen threads from fingertips, short, slim, face, close-up, portrait, head only, three-quarter view, turned to the right, determined expression, bold simple shapes, simple background, (grey background:1.2)
```

### machi_hatsu_cutin

Single image · 1536×640 (crop to 13:5) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, machi komacine, hunter x hunter, 1girl, pink hair, high ponytail, stern expression, dark ninja outfit, wrapped top, sash, fitted pants, glowing threads, nen threads from fingertips, short, slim, close-up, face focus, intense eyes, shouting, soft pink aura, blazing aura, speed lines, dramatic lighting, dynamic angle, emphasis lines, wide shot banner
```

---

## Phinks

Character tags used in every Phinks prompt:

```
phinks magcub, hunter x hunter, 1boy, tall, muscular male, blonde hair, short hair, no eyebrows, squinting, scowl, black tracksuit, track jacket, track pants, white stripes, athletic
```

Aura colour: **light orange**.

### phinks_ref_sheet

Single image · 1344×768 · use the **sheet** negative

Make this first. Use it as the IPAdapter reference image for every other piece of this character.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, phinks magcub, hunter x hunter, 1boy, tall, muscular male, blonde hair, short hair, no eyebrows, squinting, scowl, black tracksuit, track jacket, track pants, white stripes, athletic, character sheet, reference sheet, multiple views, (front view, side view, back view, three-quarter view:1.1), standing, neutral pose, full body, same character, simple background, white background
```

### phinks_idle

6 frames · 1024×1024 each · join into `art/raw/phinks_idle.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, phinks magcub, hunter x hunter, 1boy, tall, muscular male, blonde hair, short hair, no eyebrows, squinting, scowl, black tracksuit, track jacket, track pants, white stripes, athletic, boxing stance, fists up, rolling one shoulder, scowl, standing, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: neutral
2: breathing in, shoulders rising slightly
3: shoulders raised
4: breathing out
5: shoulders lowering
6: settling back
```

### phinks_walk

8 frames · 1024×1024 each · join into `art/raw/phinks_walk.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, phinks magcub, hunter x hunter, 1boy, tall, muscular male, blonde hair, short hair, no eyebrows, squinting, scowl, black tracksuit, track jacket, track pants, white stripes, athletic, walking forward, fighting stance, guard up, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: walk cycle, right foot forward, contact
2: walk cycle, weight down on right foot
3: walk cycle, legs passing
4: walk cycle, rising on right foot
5: walk cycle, left foot forward, contact
6: walk cycle, weight down on left foot
7: walk cycle, legs passing
8: walk cycle, rising on left foot
```

### phinks_dash

6 frames · 1024×1024 each · join into `art/raw/phinks_dash.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, phinks magcub, hunter x hunter, 1boy, tall, muscular male, blonde hair, short hair, no eyebrows, squinting, scowl, black tracksuit, track jacket, track pants, white stripes, athletic, running, dashing forward, leaning forward, motion lines, speed lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: run cycle, right foot pushing off
2: run cycle, both feet off the ground
3: run cycle, left foot landing
4: run cycle, left foot pushing off
5: run cycle, both feet off the ground
6: run cycle, right foot landing
```

### phinks_jump

5 frames · 1024×1024 each · join into `art/raw/phinks_jump.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, phinks magcub, hunter x hunter, 1boy, tall, muscular male, blonde hair, short hair, no eyebrows, squinting, scowl, black tracksuit, track jacket, track pants, white stripes, athletic, jumping, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching, about to jump
2: leaving the ground, legs extending
3: rising, knees tucked, midair
4: peak of the jump, midair
5: falling, legs extended toward the ground, midair
```

### phinks_crouch

3 frames · 1024×1024 each · join into `art/raw/phinks_crouch.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, phinks magcub, hunter x hunter, 1boy, tall, muscular male, blonde hair, short hair, no eyebrows, squinting, scowl, black tracksuit, track jacket, track pants, white stripes, athletic, crouching, fighting stance, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: standing, starting to crouch
2: half crouch, knees bending
3: squatting, low crouching fighting stance, guard up
```

### phinks_block

4 frames · 1024×1024 each · join into `art/raw/phinks_block.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, phinks magcub, hunter x hunter, 1boy, tall, muscular male, blonde hair, short hair, no eyebrows, squinting, scowl, black tracksuit, track jacket, track pants, white stripes, athletic, guarding, blocking, bracing, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: standing, forearms crossed in front of face
2: standing, forearms crossed in front of face, leaning back slightly
3: crouching, arms covering head
4: crouching, arms covering head, leaning back slightly
```

### phinks_hit

4 frames · 1024×1024 each · join into `art/raw/phinks_hit.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, phinks magcub, hunter x hunter, 1boy, tall, muscular male, blonde hair, short hair, no eyebrows, squinting, scowl, black tracksuit, track jacket, track pants, white stripes, athletic, getting hit, pained expression, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: head snapping back, hit in the face
2: hunched over, hit in the stomach
3: staggering, leaning far back, heavy hit
4: crouching, flinching
```

### phinks_knockdown

7 frames · 1024×1024 each · join into `art/raw/phinks_knockdown.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, phinks magcub, hunter x hunter, 1boy, tall, muscular male, blonde hair, short hair, no eyebrows, squinting, scowl, black tracksuit, track jacket, track pants, white stripes, athletic, knocked down, pained expression, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: launched backward, midair, body arched
2: falling backward, midair, head toward the left
3: hitting the ground, bouncing, impact dust
4: lying on back, on the ground, head toward the left
5: pushing up from the ground
6: kneeling on one knee
7: standing up
```

### phinks_light_combo

9 frames · 1024×1024 each · join into `art/raw/phinks_light_combo.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, phinks magcub, hunter x hunter, 1boy, tall, muscular male, blonde hair, short hair, no eyebrows, squinting, scowl, black tracksuit, track jacket, track pants, white stripes, athletic, attacking, fighting, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: jab, wind-up
2: jab, motion lines, impact
3: recovering, returning to fighting stance
4: hook punch, wind-up
5: hook punch, motion lines, impact
6: recovering, returning to fighting stance
7: knee strike, wind-up
8: knee strike, motion lines, impact
9: recovering, returning to fighting stance
```

### phinks_heavy

10 frames · 1024×1024 each · join into `art/raw/phinks_heavy.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, phinks magcub, hunter x hunter, 1boy, tall, muscular male, blonde hair, short hair, no eyebrows, squinting, scowl, black tracksuit, track jacket, track pants, white stripes, athletic, attacking, fighting, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: anticipation, leaning back
2: haymaker punch, big wind-up
3: haymaker punch, motion lines, impact flash
4: haymaker punch, follow-through
5: recovering, returning to fighting stance
6: crouching, ready to spring up
7: uppercut, rising, fist raised high, starting to rise
8: uppercut, rising, fist raised high, midair, rising, motion lines
9: peak of the jump, midair
10: falling, midair
```

### phinks_heavy_forward

6 frames · 1024×1024 each · join into `art/raw/phinks_heavy_forward.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, phinks magcub, hunter x hunter, 1boy, tall, muscular male, blonde hair, short hair, no eyebrows, squinting, scowl, black tracksuit, track jacket, track pants, white stripes, athletic, attacking, lunging forward, long reach, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: anticipation, leaning back
2: stepping forward, hook punch, long reach, wind-up
3: stepping forward, hook punch, long reach, stepping in
4: stepping forward, hook punch, long reach, motion lines, impact flash
5: stepping forward, hook punch, long reach, follow-through
6: recovering, returning to fighting stance
```

### phinks_crouch_attacks

9 frames · 1024×1024 each · join into `art/raw/phinks_crouch_attacks.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, phinks magcub, hunter x hunter, 1boy, tall, muscular male, blonde hair, short hair, no eyebrows, squinting, scowl, black tracksuit, track jacket, track pants, white stripes, athletic, crouching, attacking, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching, low jab, wind-up
2: crouching, low jab, motion lines, impact
3: crouching, low jab, follow-through
4: recovering, returning to fighting stance
5: anticipation, leaning back
6: leg sweep, crouching, leg extended along the floor, big wind-up
7: leg sweep, crouching, leg extended along the floor, motion lines, impact flash
8: leg sweep, crouching, leg extended along the floor, follow-through
9: recovering, returning to fighting stance
```

### phinks_air_attacks

8 frames · 1024×1024 each · join into `art/raw/phinks_air_attacks.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, phinks magcub, hunter x hunter, 1boy, tall, muscular male, blonde hair, short hair, no eyebrows, squinting, scowl, black tracksuit, track jacket, track pants, white stripes, athletic, midair, jumping, attacking, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: midair, knee strike, wind-up
2: midair, knee strike, motion lines, impact
3: midair, knee strike, follow-through
4: recovering, returning to fighting stance, midair
5: midair, hammer fist swinging down, wind-up
6: midair, hammer fist swinging down, motion lines, impact
7: midair, hammer fist swinging down, follow-through
8: recovering, returning to fighting stance, midair
```

### phinks_straight_punch

5 frames · 1024×1024 each · join into `art/raw/phinks_straight_punch.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, phinks magcub, hunter x hunter, 1boy, tall, muscular male, blonde hair, short hair, no eyebrows, squinting, scowl, black tracksuit, track jacket, track pants, white stripes, athletic, straight punch, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: fist drawn back
2: stepping
3: straight punch, arm extended
4: impact
5: recovering
```

### phinks_dashing_hook

5 frames · 1024×1024 each · join into `art/raw/phinks_dashing_hook.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, phinks magcub, hunter x hunter, 1boy, tall, muscular male, blonde hair, short hair, no eyebrows, squinting, scowl, black tracksuit, track jacket, track pants, white stripes, athletic, dashing hook punch, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching
2: dashing forward
3: hook punch
4: impact
5: recovering
```

### phinks_rising_uppercut

5 frames · 1024×1024 each · join into `art/raw/phinks_rising_uppercut.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, phinks magcub, hunter x hunter, 1boy, tall, muscular male, blonde hair, short hair, no eyebrows, squinting, scowl, black tracksuit, track jacket, track pants, white stripes, athletic, uppercut, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching
2: rising uppercut
3: fist raised high, midair
4: peak
5: falling, midair
```

### phinks_arm_spin

6 frames · 1024×1024 each · join into `art/raw/phinks_arm_spin.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, phinks magcub, hunter x hunter, 1boy, tall, muscular male, blonde hair, short hair, no eyebrows, squinting, scowl, black tracksuit, track jacket, track pants, white stripes, athletic, spinning arm, windmill arm, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: starting arm rotation
2: arm spinning
3: arm spinning faster
4: arm a blur, aura building
5: arm spinning, light orange aura
6: stopping, fist ready
```

### phinks_grab

6 frames · 1024×1024 each · join into `art/raw/phinks_grab.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, phinks magcub, hunter x hunter, 1boy, tall, muscular male, blonde hair, short hair, no eyebrows, squinting, scowl, black tracksuit, track jacket, track pants, white stripes, athletic, grabbing, throwing, solo, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: reaching forward with both hands
2: hands clenched forward, gripping
3: pulling in, leaning back
4: lifting, twisting the body
5: throwing forward with both arms, big swing
6: follow-through, arms extended forward
```

### phinks_dizzy

4 frames · 1024×1024 each · join into `art/raw/phinks_dizzy.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, phinks magcub, hunter x hunter, 1boy, tall, muscular male, blonde hair, short hair, no eyebrows, squinting, scowl, black tracksuit, track jacket, track pants, white stripes, athletic, dizzy, dazed, @_@, swirly eyes, wobbly legs, arms hanging, small stars circling head, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: swaying left
2: swaying upright
3: swaying right
4: swaying upright
```

### phinks_ren

4 frames · 1024×1024 each · join into `art/raw/phinks_ren.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, phinks magcub, hunter x hunter, 1boy, tall, muscular male, blonde hair, short hair, no eyebrows, squinting, scowl, black tracksuit, track jacket, track pants, white stripes, athletic, light orange aura, glowing aura, aura around body, power up, shouting, wide stance, fists clenched, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: small aura flaring up
2: aura growing
3: large aura
4: huge aura pulsing
```

### phinks_ken

2 frames · 1024×1024 each · join into `art/raw/phinks_ken.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, phinks magcub, hunter x hunter, 1boy, tall, muscular male, blonde hair, short hair, no eyebrows, squinting, scowl, black tracksuit, track jacket, track pants, white stripes, athletic, thin light orange aura covering whole body, glowing outline, guarding, arms crossed in front, calm expression, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: steady aura
2: aura flickering slightly
```

### phinks_ko

6 frames · 1024×1024 each · join into `art/raw/phinks_ko.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, phinks magcub, hunter x hunter, 1boy, tall, muscular male, blonde hair, short hair, no eyebrows, squinting, scowl, black tracksuit, track jacket, track pants, white stripes, athletic, ripper cyclotron, light orange aura, ko, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: spinning arm
2: arm spinning fast, aura
3: stepping forward
4: devastating punch
5: blinding flash
6: recovering
```

### phinks_hatsu

6 frames · 1024×1024 each · join into `art/raw/phinks_hatsu.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, phinks magcub, hunter x hunter, 1boy, tall, muscular male, blonde hair, short hair, no eyebrows, squinting, scowl, black tracksuit, track jacket, track pants, white stripes, athletic, ripper cyclotron, spinning arm, light orange aura, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: arm rotating
2: rotating faster
3: arm a blur
4: lunging
5: huge punch, aura burst
6: recovering
```

### phinks_max_hatsu

7 frames · 1024×1024 each · join into `art/raw/phinks_max_hatsu.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, phinks magcub, hunter x hunter, 1boy, tall, muscular male, blonde hair, short hair, no eyebrows, squinting, scowl, black tracksuit, track jacket, track pants, white stripes, athletic, ripper cyclotron full spin, spinning arm, huge light orange aura, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: arm rotating
2: arm a blur
3: aura swirling
4: lunging
5: enormous punch
6: explosion
7: recovering
```

### phinks_win

6 frames · 1024×1024 each · join into `art/raw/phinks_win.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, phinks magcub, hunter x hunter, 1boy, tall, muscular male, blonde hair, short hair, no eyebrows, squinting, scowl, black tracksuit, track jacket, track pants, white stripes, athletic, swinging arm in circles, cocky grin, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: starting the victory pose
2: moving into the victory pose
3: victory pose
4: victory pose, held
5: victory pose, small movement
6: victory pose, held
```

### phinks_portrait

Single image · 832×1216 (crop to 2:3) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, phinks magcub, hunter x hunter, 1boy, tall, muscular male, blonde hair, short hair, no eyebrows, squinting, scowl, black tracksuit, track jacket, track pants, white stripes, athletic, upper body, portrait, head and shoulders, three-quarter view, turned to the right, looking at viewer, confident expression, simple background, (grey background:1.2)
```

### phinks_face_icon

Single image · 1024×1024 (shrink to 32×24) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, phinks magcub, hunter x hunter, 1boy, tall, muscular male, blonde hair, short hair, no eyebrows, squinting, scowl, black tracksuit, track jacket, track pants, white stripes, athletic, face, close-up, portrait, head only, three-quarter view, turned to the right, determined expression, bold simple shapes, simple background, (grey background:1.2)
```

### phinks_hatsu_cutin

Single image · 1536×640 (crop to 13:5) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, phinks magcub, hunter x hunter, 1boy, tall, muscular male, blonde hair, short hair, no eyebrows, squinting, scowl, black tracksuit, track jacket, track pants, white stripes, athletic, close-up, face focus, intense eyes, shouting, light orange aura, blazing aura, speed lines, dramatic lighting, dynamic angle, emphasis lines, wide shot banner
```

---

## Shalnark

Character tags used in every Shalnark prompt:

```
shalnark, hunter x hunter, 1boy, blonde hair, short hair, green eyes, smile, green jacket, brown pants, holding phone, slim, average height
```

Aura colour: **mint**.

### shalnark_ref_sheet

Single image · 1344×768 · use the **sheet** negative

Make this first. Use it as the IPAdapter reference image for every other piece of this character.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shalnark, hunter x hunter, 1boy, blonde hair, short hair, green eyes, smile, green jacket, brown pants, holding phone, slim, average height, character sheet, reference sheet, multiple views, (front view, side view, back view, three-quarter view:1.1), standing, neutral pose, full body, same character, simple background, white background
```

### shalnark_idle

6 frames · 1024×1024 each · join into `art/raw/shalnark_idle.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shalnark, hunter x hunter, 1boy, blonde hair, short hair, green eyes, smile, green jacket, brown pants, holding phone, slim, average height, light stance, holding phone in one hand, cheerful smile, standing, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: neutral
2: breathing in, shoulders rising slightly
3: shoulders raised
4: breathing out
5: shoulders lowering
6: settling back
```

### shalnark_walk

8 frames · 1024×1024 each · join into `art/raw/shalnark_walk.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shalnark, hunter x hunter, 1boy, blonde hair, short hair, green eyes, smile, green jacket, brown pants, holding phone, slim, average height, walking forward, fighting stance, guard up, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: walk cycle, right foot forward, contact
2: walk cycle, weight down on right foot
3: walk cycle, legs passing
4: walk cycle, rising on right foot
5: walk cycle, left foot forward, contact
6: walk cycle, weight down on left foot
7: walk cycle, legs passing
8: walk cycle, rising on left foot
```

### shalnark_dash

6 frames · 1024×1024 each · join into `art/raw/shalnark_dash.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shalnark, hunter x hunter, 1boy, blonde hair, short hair, green eyes, smile, green jacket, brown pants, holding phone, slim, average height, running, dashing forward, leaning forward, motion lines, speed lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: run cycle, right foot pushing off
2: run cycle, both feet off the ground
3: run cycle, left foot landing
4: run cycle, left foot pushing off
5: run cycle, both feet off the ground
6: run cycle, right foot landing
```

### shalnark_jump

5 frames · 1024×1024 each · join into `art/raw/shalnark_jump.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shalnark, hunter x hunter, 1boy, blonde hair, short hair, green eyes, smile, green jacket, brown pants, holding phone, slim, average height, jumping, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching, about to jump
2: leaving the ground, legs extending
3: rising, knees tucked, midair
4: peak of the jump, midair
5: falling, legs extended toward the ground, midair
```

### shalnark_crouch

3 frames · 1024×1024 each · join into `art/raw/shalnark_crouch.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shalnark, hunter x hunter, 1boy, blonde hair, short hair, green eyes, smile, green jacket, brown pants, holding phone, slim, average height, crouching, fighting stance, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: standing, starting to crouch
2: half crouch, knees bending
3: squatting, low crouching fighting stance, guard up
```

### shalnark_block

4 frames · 1024×1024 each · join into `art/raw/shalnark_block.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shalnark, hunter x hunter, 1boy, blonde hair, short hair, green eyes, smile, green jacket, brown pants, holding phone, slim, average height, guarding, blocking, bracing, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: standing, forearms crossed in front of face
2: standing, forearms crossed in front of face, leaning back slightly
3: crouching, arms covering head
4: crouching, arms covering head, leaning back slightly
```

### shalnark_hit

4 frames · 1024×1024 each · join into `art/raw/shalnark_hit.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shalnark, hunter x hunter, 1boy, blonde hair, short hair, green eyes, smile, green jacket, brown pants, holding phone, slim, average height, getting hit, pained expression, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: head snapping back, hit in the face
2: hunched over, hit in the stomach
3: staggering, leaning far back, heavy hit
4: crouching, flinching
```

### shalnark_knockdown

7 frames · 1024×1024 each · join into `art/raw/shalnark_knockdown.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shalnark, hunter x hunter, 1boy, blonde hair, short hair, green eyes, smile, green jacket, brown pants, holding phone, slim, average height, knocked down, pained expression, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: launched backward, midair, body arched
2: falling backward, midair, head toward the left
3: hitting the ground, bouncing, impact dust
4: lying on back, on the ground, head toward the left
5: pushing up from the ground
6: kneeling on one knee
7: standing up
```

### shalnark_light_combo

9 frames · 1024×1024 each · join into `art/raw/shalnark_light_combo.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shalnark, hunter x hunter, 1boy, blonde hair, short hair, green eyes, smile, green jacket, brown pants, holding phone, slim, average height, attacking, fighting, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: jab, wind-up
2: jab, motion lines, impact
3: recovering, returning to fighting stance
4: elbow strike, wind-up
5: elbow strike, motion lines, impact
6: recovering, returning to fighting stance
7: side kick, wind-up
8: side kick, motion lines, impact
9: recovering, returning to fighting stance
```

### shalnark_heavy

10 frames · 1024×1024 each · join into `art/raw/shalnark_heavy.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shalnark, hunter x hunter, 1boy, blonde hair, short hair, green eyes, smile, green jacket, brown pants, holding phone, slim, average height, attacking, fighting, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: anticipation, leaning back
2: bashing with phone, big wind-up
3: bashing with phone, motion lines, impact flash
4: bashing with phone, follow-through
5: recovering, returning to fighting stance
6: crouching, ready to spring up
7: rising knee strike, jumping, starting to rise
8: rising knee strike, jumping, midair, rising, motion lines
9: peak of the jump, midair
10: falling, midair
```

### shalnark_heavy_forward

6 frames · 1024×1024 each · join into `art/raw/shalnark_heavy_forward.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shalnark, hunter x hunter, 1boy, blonde hair, short hair, green eyes, smile, green jacket, brown pants, holding phone, slim, average height, attacking, lunging forward, long reach, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: anticipation, leaning back
2: stepping forward, kick, long reach, wind-up
3: stepping forward, kick, long reach, stepping in
4: stepping forward, kick, long reach, motion lines, impact flash
5: stepping forward, kick, long reach, follow-through
6: recovering, returning to fighting stance
```

### shalnark_crouch_attacks

9 frames · 1024×1024 each · join into `art/raw/shalnark_crouch_attacks.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shalnark, hunter x hunter, 1boy, blonde hair, short hair, green eyes, smile, green jacket, brown pants, holding phone, slim, average height, crouching, attacking, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching, low kick, wind-up
2: crouching, low kick, motion lines, impact
3: crouching, low kick, follow-through
4: recovering, returning to fighting stance
5: anticipation, leaning back
6: leg sweep, crouching, leg extended along the floor, big wind-up
7: leg sweep, crouching, leg extended along the floor, motion lines, impact flash
8: leg sweep, crouching, leg extended along the floor, follow-through
9: recovering, returning to fighting stance
```

### shalnark_air_attacks

8 frames · 1024×1024 each · join into `art/raw/shalnark_air_attacks.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shalnark, hunter x hunter, 1boy, blonde hair, short hair, green eyes, smile, green jacket, brown pants, holding phone, slim, average height, midair, jumping, attacking, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: midair, flying kick, wind-up
2: midair, flying kick, motion lines, impact
3: midair, flying kick, follow-through
4: recovering, returning to fighting stance, midair
5: midair, axe kick, heel coming down, wind-up
6: midair, axe kick, heel coming down, motion lines, impact
7: midair, axe kick, heel coming down, follow-through
8: recovering, returning to fighting stance, midair
```

### shalnark_antenna_throw

4 frames · 1024×1024 each · join into `art/raw/shalnark_antenna_throw.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shalnark, hunter x hunter, 1boy, blonde hair, short hair, green eyes, smile, green jacket, brown pants, holding phone, slim, average height, throwing antenna, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: holding antenna
2: arm drawn back
3: throwing antenna
4: follow-through
```

### shalnark_antenna_throw_projectile

4 frames · 1024×1024 each · join into `art/raw/shalnark_antenna_throw_projectile.png` · use the **effect** negative

The effect alone, flying right and looping. Keep it the same size in every frame.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, no humans, visual effect, game sprite, small antenna, needle-like antenna with a ball tip, spinning, flying right, centered, simple background, (grey background:1.2)
```

Frames:

```
1: antenna pointing right
2: antenna rotated
3: antenna pointing left
4: antenna rotated back
```

### shalnark_phone_strike

5 frames · 1024×1024 each · join into `art/raw/shalnark_phone_strike.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shalnark, hunter x hunter, 1boy, blonde hair, short hair, green eyes, smile, green jacket, brown pants, holding phone, slim, average height, bashing with phone, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: phone raised
2: stepping forward
3: striking with phone
4: impact
5: recovering
```

### shalnark_black_voice_come

4 frames · 1024×1024 each · join into `art/raw/shalnark_black_voice_come.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shalnark, hunter x hunter, 1boy, blonde hair, short hair, green eyes, smile, green jacket, brown pants, holding phone, slim, average height, black voice, typing on phone, mint aura, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: looking at phone
2: typing on phone
3: pressing button, aura
4: gesturing come here
```

### shalnark_rising_kick

5 frames · 1024×1024 each · join into `art/raw/shalnark_rising_kick.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shalnark, hunter x hunter, 1boy, blonde hair, short hair, green eyes, smile, green jacket, brown pants, holding phone, slim, average height, rising kick, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching
2: jumping, kicking upward
3: rising kick, midair
4: peak
5: falling, midair
```

### shalnark_grab

6 frames · 1024×1024 each · join into `art/raw/shalnark_grab.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shalnark, hunter x hunter, 1boy, blonde hair, short hair, green eyes, smile, green jacket, brown pants, holding phone, slim, average height, grabbing, throwing, solo, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: reaching forward with both hands
2: hands clenched forward, gripping
3: pulling in, leaning back
4: lifting, twisting the body
5: throwing forward with both arms, big swing
6: follow-through, arms extended forward
```

### shalnark_dizzy

4 frames · 1024×1024 each · join into `art/raw/shalnark_dizzy.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shalnark, hunter x hunter, 1boy, blonde hair, short hair, green eyes, smile, green jacket, brown pants, holding phone, slim, average height, dizzy, dazed, @_@, swirly eyes, wobbly legs, arms hanging, small stars circling head, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: swaying left
2: swaying upright
3: swaying right
4: swaying upright
```

### shalnark_ren

4 frames · 1024×1024 each · join into `art/raw/shalnark_ren.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shalnark, hunter x hunter, 1boy, blonde hair, short hair, green eyes, smile, green jacket, brown pants, holding phone, slim, average height, mint aura, glowing aura, aura around body, power up, shouting, wide stance, fists clenched, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: small aura flaring up
2: aura growing
3: large aura
4: huge aura pulsing
```

### shalnark_ken

2 frames · 1024×1024 each · join into `art/raw/shalnark_ken.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shalnark, hunter x hunter, 1boy, blonde hair, short hair, green eyes, smile, green jacket, brown pants, holding phone, slim, average height, thin mint aura covering whole body, glowing outline, guarding, arms crossed in front, calm expression, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: steady aura
2: aura flickering slightly
```

### shalnark_ko

6 frames · 1024×1024 each · join into `art/raw/shalnark_ko.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shalnark, hunter x hunter, 1boy, blonde hair, short hair, green eyes, smile, green jacket, brown pants, holding phone, slim, average height, antenna stab, mint aura, ko, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: gathering aura into antenna
2: antenna glowing
3: lunging
4: devastating stab
5: blinding flash
6: recovering
```

### shalnark_hatsu

6 frames · 1024×1024 each · join into `art/raw/shalnark_hatsu.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shalnark, hunter x hunter, 1boy, blonde hair, short hair, green eyes, smile, green jacket, brown pants, holding phone, slim, average height, black voice, phone, antennas, mint aura, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: holding phone
2: typing on phone
3: antennas in hand
4: throwing antennas
5: commanding with phone
6: smiling
```

### shalnark_max_hatsu

6 frames · 1024×1024 each · join into `art/raw/shalnark_max_hatsu.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shalnark, hunter x hunter, 1boy, blonde hair, short hair, green eyes, smile, green jacket, brown pants, holding phone, slim, average height, auto pilot, antenna stuck in own neck, pale glowing eyes, berserk, huge mint aura, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: stabbing antenna into himself
2: eyes turning pale, glowing
3: aura exploding
4: rushing forward
5: berserk strikes
6: impact
```

### shalnark_win

6 frames · 1024×1024 each · join into `art/raw/shalnark_win.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shalnark, hunter x hunter, 1boy, blonde hair, short hair, green eyes, smile, green jacket, brown pants, holding phone, slim, average height, waving phone, friendly smile, peace sign, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: starting the victory pose
2: moving into the victory pose
3: victory pose
4: victory pose, held
5: victory pose, small movement
6: victory pose, held
```

### shalnark_portrait

Single image · 832×1216 (crop to 2:3) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shalnark, hunter x hunter, 1boy, blonde hair, short hair, green eyes, smile, green jacket, brown pants, holding phone, slim, average height, upper body, portrait, head and shoulders, three-quarter view, turned to the right, looking at viewer, confident expression, simple background, (grey background:1.2)
```

### shalnark_face_icon

Single image · 1024×1024 (shrink to 32×24) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shalnark, hunter x hunter, 1boy, blonde hair, short hair, green eyes, smile, green jacket, brown pants, holding phone, slim, average height, face, close-up, portrait, head only, three-quarter view, turned to the right, determined expression, bold simple shapes, simple background, (grey background:1.2)
```

### shalnark_hatsu_cutin

Single image · 1536×640 (crop to 13:5) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shalnark, hunter x hunter, 1boy, blonde hair, short hair, green eyes, smile, green jacket, brown pants, holding phone, slim, average height, close-up, face focus, intense eyes, shouting, mint aura, blazing aura, speed lines, dramatic lighting, dynamic angle, emphasis lines, wide shot banner
```

---

## Franklin

Character tags used in every Franklin prompt:

```
franklin bordeau, hunter x hunter, 1boy, giant, very tall, very broad shoulders, long face, stitches, facial scars, stretched earlobes, long dark coat, stern expression
```

Aura colour: **orange**.

### franklin_ref_sheet

Single image · 1344×768 · use the **sheet** negative

Make this first. Use it as the IPAdapter reference image for every other piece of this character.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, franklin bordeau, hunter x hunter, 1boy, giant, very tall, very broad shoulders, long face, stitches, facial scars, stretched earlobes, long dark coat, stern expression, character sheet, reference sheet, multiple views, (front view, side view, back view, three-quarter view:1.1), standing, neutral pose, full body, same character, simple background, white background
```

### franklin_idle

6 frames · 1024×1024 each · join into `art/raw/franklin_idle.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, franklin bordeau, hunter x hunter, 1boy, giant, very tall, very broad shoulders, long face, stitches, facial scars, stretched earlobes, long dark coat, stern expression, heavy stance, both hands raised, fingertips pointed forward, stern expression, standing, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: neutral
2: breathing in, shoulders rising slightly
3: shoulders raised
4: breathing out
5: shoulders lowering
6: settling back
```

### franklin_walk

8 frames · 1024×1024 each · join into `art/raw/franklin_walk.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, franklin bordeau, hunter x hunter, 1boy, giant, very tall, very broad shoulders, long face, stitches, facial scars, stretched earlobes, long dark coat, stern expression, walking forward, fighting stance, guard up, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: walk cycle, right foot forward, contact
2: walk cycle, weight down on right foot
3: walk cycle, legs passing
4: walk cycle, rising on right foot
5: walk cycle, left foot forward, contact
6: walk cycle, weight down on left foot
7: walk cycle, legs passing
8: walk cycle, rising on left foot
```

### franklin_dash

6 frames · 1024×1024 each · join into `art/raw/franklin_dash.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, franklin bordeau, hunter x hunter, 1boy, giant, very tall, very broad shoulders, long face, stitches, facial scars, stretched earlobes, long dark coat, stern expression, running, dashing forward, leaning forward, motion lines, speed lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: run cycle, right foot pushing off
2: run cycle, both feet off the ground
3: run cycle, left foot landing
4: run cycle, left foot pushing off
5: run cycle, both feet off the ground
6: run cycle, right foot landing
```

### franklin_jump

5 frames · 1024×1024 each · join into `art/raw/franklin_jump.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, franklin bordeau, hunter x hunter, 1boy, giant, very tall, very broad shoulders, long face, stitches, facial scars, stretched earlobes, long dark coat, stern expression, jumping, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching, about to jump
2: leaving the ground, legs extending
3: rising, knees tucked, midair
4: peak of the jump, midair
5: falling, legs extended toward the ground, midair
```

### franklin_crouch

3 frames · 1024×1024 each · join into `art/raw/franklin_crouch.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, franklin bordeau, hunter x hunter, 1boy, giant, very tall, very broad shoulders, long face, stitches, facial scars, stretched earlobes, long dark coat, stern expression, crouching, fighting stance, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: standing, starting to crouch
2: half crouch, knees bending
3: squatting, low crouching fighting stance, guard up
```

### franklin_block

4 frames · 1024×1024 each · join into `art/raw/franklin_block.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, franklin bordeau, hunter x hunter, 1boy, giant, very tall, very broad shoulders, long face, stitches, facial scars, stretched earlobes, long dark coat, stern expression, guarding, blocking, bracing, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: standing, forearms crossed in front of face
2: standing, forearms crossed in front of face, leaning back slightly
3: crouching, arms covering head
4: crouching, arms covering head, leaning back slightly
```

### franklin_hit

4 frames · 1024×1024 each · join into `art/raw/franklin_hit.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, franklin bordeau, hunter x hunter, 1boy, giant, very tall, very broad shoulders, long face, stitches, facial scars, stretched earlobes, long dark coat, stern expression, getting hit, pained expression, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: head snapping back, hit in the face
2: hunched over, hit in the stomach
3: staggering, leaning far back, heavy hit
4: crouching, flinching
```

### franklin_knockdown

7 frames · 1024×1024 each · join into `art/raw/franklin_knockdown.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, franklin bordeau, hunter x hunter, 1boy, giant, very tall, very broad shoulders, long face, stitches, facial scars, stretched earlobes, long dark coat, stern expression, knocked down, pained expression, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: launched backward, midair, body arched
2: falling backward, midair, head toward the left
3: hitting the ground, bouncing, impact dust
4: lying on back, on the ground, head toward the left
5: pushing up from the ground
6: kneeling on one knee
7: standing up
```

### franklin_light_combo

9 frames · 1024×1024 each · join into `art/raw/franklin_light_combo.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, franklin bordeau, hunter x hunter, 1boy, giant, very tall, very broad shoulders, long face, stitches, facial scars, stretched earlobes, long dark coat, stern expression, attacking, fighting, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: heavy jab, wind-up
2: heavy jab, motion lines, impact
3: recovering, returning to fighting stance
4: backhand strike, wind-up
5: backhand strike, motion lines, impact
6: recovering, returning to fighting stance
7: big kick, wind-up
8: big kick, motion lines, impact
9: recovering, returning to fighting stance
```

### franklin_heavy

10 frames · 1024×1024 each · join into `art/raw/franklin_heavy.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, franklin bordeau, hunter x hunter, 1boy, giant, very tall, very broad shoulders, long face, stitches, facial scars, stretched earlobes, long dark coat, stern expression, attacking, fighting, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: anticipation, leaning back
2: hammer punch, big wind-up
3: hammer punch, motion lines, impact flash
4: hammer punch, follow-through
5: recovering, returning to fighting stance
6: crouching, ready to spring up
7: rising hammer punch, swinging upward, starting to rise
8: rising hammer punch, swinging upward, midair, rising, motion lines
9: peak of the jump, midair
10: falling, midair
```

### franklin_heavy_forward

6 frames · 1024×1024 each · join into `art/raw/franklin_heavy_forward.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, franklin bordeau, hunter x hunter, 1boy, giant, very tall, very broad shoulders, long face, stitches, facial scars, stretched earlobes, long dark coat, stern expression, attacking, lunging forward, long reach, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: anticipation, leaning back
2: stepping forward, punch, long reach, wind-up
3: stepping forward, punch, long reach, stepping in
4: stepping forward, punch, long reach, motion lines, impact flash
5: stepping forward, punch, long reach, follow-through
6: recovering, returning to fighting stance
```

### franklin_crouch_attacks

9 frames · 1024×1024 each · join into `art/raw/franklin_crouch_attacks.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, franklin bordeau, hunter x hunter, 1boy, giant, very tall, very broad shoulders, long face, stitches, facial scars, stretched earlobes, long dark coat, stern expression, crouching, attacking, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching, low punch, wind-up
2: crouching, low punch, motion lines, impact
3: crouching, low punch, follow-through
4: recovering, returning to fighting stance
5: anticipation, leaning back
6: ground slam, both fists hitting the floor, debris, big wind-up
7: ground slam, both fists hitting the floor, debris, motion lines, impact flash
8: ground slam, both fists hitting the floor, debris, follow-through
9: recovering, returning to fighting stance
```

### franklin_air_attacks

8 frames · 1024×1024 each · join into `art/raw/franklin_air_attacks.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, franklin bordeau, hunter x hunter, 1boy, giant, very tall, very broad shoulders, long face, stitches, facial scars, stretched earlobes, long dark coat, stern expression, midair, jumping, attacking, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: midair, elbow drop, wind-up
2: midair, elbow drop, motion lines, impact
3: midair, elbow drop, follow-through
4: recovering, returning to fighting stance, midair
5: midair, body slam, falling heavily, wind-up
6: midair, body slam, falling heavily, motion lines, impact
7: midair, body slam, falling heavily, follow-through
8: recovering, returning to fighting stance, midair
```

### franklin_double_machine_gun

4 frames · 1024×1024 each · join into `art/raw/franklin_double_machine_gun.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, franklin bordeau, hunter x hunter, 1boy, giant, very tall, very broad shoulders, long face, stitches, facial scars, stretched earlobes, long dark coat, stern expression, double machine gun, firing aura bullets from fingertips, both hands, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: raising both hands
2: fingertips glowing
3: firing barrage from fingertips
4: firing continues
```

### franklin_double_machine_gun_projectile

4 frames · 1024×1024 each · join into `art/raw/franklin_double_machine_gun_projectile.png` · use the **effect** negative

The effect alone, flying right and looping. Keep it the same size in every frame.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, no humans, visual effect, game sprite, stream of orange aura bullets, flying right, motion streaks, centered, simple background, (grey background:1.2)
```

Frames:

```
1: bullets in a line
2: bullets spread slightly
3: bullets in a line
4: bullets flickering
```

### franklin_finger_spread

4 frames · 1024×1024 each · join into `art/raw/franklin_finger_spread.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, franklin bordeau, hunter x hunter, 1boy, giant, very tall, very broad shoulders, long face, stitches, facial scars, stretched earlobes, long dark coat, stern expression, aura bullets, fingertips, spread shot, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: raising hand
2: fingers spread
3: firing spread shot
4: lowering hand
```

### franklin_finger_spread_projectile

4 frames · 1024×1024 each · join into `art/raw/franklin_finger_spread_projectile.png` · use the **effect** negative

The effect alone, flying right and looping. Keep it the same size in every frame.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, no humans, visual effect, game sprite, spread of orange aura bullets, flying right, fanning out, centered, simple background, (grey background:1.2)
```

Frames:

```
1: bullets close together
2: bullets fanning out
3: bullets spread wide
4: bullets flickering
```

### franklin_rising_hammer

5 frames · 1024×1024 each · join into `art/raw/franklin_rising_hammer.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, franklin bordeau, hunter x hunter, 1boy, giant, very tall, very broad shoulders, long face, stitches, facial scars, stretched earlobes, long dark coat, stern expression, rising hammer punch, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching
2: swinging fist upward
3: rising
4: peak
5: falling
```

### franklin_grab

6 frames · 1024×1024 each · join into `art/raw/franklin_grab.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, franklin bordeau, hunter x hunter, 1boy, giant, very tall, very broad shoulders, long face, stitches, facial scars, stretched earlobes, long dark coat, stern expression, grabbing, throwing, solo, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: reaching forward with both hands
2: hands clenched forward, gripping
3: pulling in, leaning back
4: lifting, twisting the body
5: throwing forward with both arms, big swing
6: follow-through, arms extended forward
```

### franklin_dizzy

4 frames · 1024×1024 each · join into `art/raw/franklin_dizzy.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, franklin bordeau, hunter x hunter, 1boy, giant, very tall, very broad shoulders, long face, stitches, facial scars, stretched earlobes, long dark coat, stern expression, dizzy, dazed, @_@, swirly eyes, wobbly legs, arms hanging, small stars circling head, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: swaying left
2: swaying upright
3: swaying right
4: swaying upright
```

### franklin_ren

4 frames · 1024×1024 each · join into `art/raw/franklin_ren.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, franklin bordeau, hunter x hunter, 1boy, giant, very tall, very broad shoulders, long face, stitches, facial scars, stretched earlobes, long dark coat, stern expression, orange aura, glowing aura, aura around body, power up, shouting, wide stance, fists clenched, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: small aura flaring up
2: aura growing
3: large aura
4: huge aura pulsing
```

### franklin_ken

2 frames · 1024×1024 each · join into `art/raw/franklin_ken.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, franklin bordeau, hunter x hunter, 1boy, giant, very tall, very broad shoulders, long face, stitches, facial scars, stretched earlobes, long dark coat, stern expression, thin orange aura covering whole body, glowing outline, guarding, arms crossed in front, calm expression, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: steady aura
2: aura flickering slightly
```

### franklin_ko

6 frames · 1024×1024 each · join into `art/raw/franklin_ko.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, franklin bordeau, hunter x hunter, 1boy, giant, very tall, very broad shoulders, long face, stitches, facial scars, stretched earlobes, long dark coat, stern expression, point-blank burst, orange aura, ko, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: gathering aura into fingertips
2: fingertips glowing
3: stepping forward
4: point-blank firing
5: blinding flash
6: recovering
```

### franklin_hatsu

4 frames · 1024×1024 each · join into `art/raw/franklin_hatsu.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, franklin bordeau, hunter x hunter, 1boy, giant, very tall, very broad shoulders, long face, stitches, facial scars, stretched earlobes, long dark coat, stern expression, double machine gun barrage, both hands, aura bullets, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: raising hands
2: firing
3: firing barrage
4: lowering
```

### franklin_max_hatsu

8 frames · 1024×1024 each · join into `art/raw/franklin_max_hatsu.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, franklin bordeau, hunter x hunter, 1boy, giant, very tall, very broad shoulders, long face, stitches, facial scars, stretched earlobes, long dark coat, stern expression, double machine gun full release, huge orange aura, endless aura bullets, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: raising hands
2: aura blazing
3: firing
4: firing barrage
5: firing barrage, bullets everywhere
6: firing continues
7: smoke
8: lowering hands
```

### franklin_win

6 frames · 1024×1024 each · join into `art/raw/franklin_win.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, franklin bordeau, hunter x hunter, 1boy, giant, very tall, very broad shoulders, long face, stitches, facial scars, stretched earlobes, long dark coat, stern expression, arms crossed, stern nod, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: starting the victory pose
2: moving into the victory pose
3: victory pose
4: victory pose, held
5: victory pose, small movement
6: victory pose, held
```

### franklin_portrait

Single image · 832×1216 (crop to 2:3) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, franklin bordeau, hunter x hunter, 1boy, giant, very tall, very broad shoulders, long face, stitches, facial scars, stretched earlobes, long dark coat, stern expression, upper body, portrait, head and shoulders, three-quarter view, turned to the right, looking at viewer, confident expression, simple background, (grey background:1.2)
```

### franklin_face_icon

Single image · 1024×1024 (shrink to 32×24) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, franklin bordeau, hunter x hunter, 1boy, giant, very tall, very broad shoulders, long face, stitches, facial scars, stretched earlobes, long dark coat, stern expression, face, close-up, portrait, head only, three-quarter view, turned to the right, determined expression, bold simple shapes, simple background, (grey background:1.2)
```

### franklin_hatsu_cutin

Single image · 1536×640 (crop to 13:5) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, franklin bordeau, hunter x hunter, 1boy, giant, very tall, very broad shoulders, long face, stitches, facial scars, stretched earlobes, long dark coat, stern expression, close-up, face focus, intense eyes, shouting, orange aura, blazing aura, speed lines, dramatic lighting, dynamic angle, emphasis lines, wide shot banner
```

---

## Shizuku

Character tags used in every Shizuku prompt:

```
shizuku murasaki, hunter x hunter, 1girl, black hair, bob cut, round eyewear, black turtleneck, black pants, holding vacuum cleaner, vacuum cleaner with a face, short, slim
```

Aura colour: **lilac**.

### shizuku_ref_sheet

Single image · 1344×768 · use the **sheet** negative

Make this first. Use it as the IPAdapter reference image for every other piece of this character.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shizuku murasaki, hunter x hunter, 1girl, black hair, bob cut, round eyewear, black turtleneck, black pants, holding vacuum cleaner, vacuum cleaner with a face, short, slim, character sheet, reference sheet, multiple views, (front view, side view, back view, three-quarter view:1.1), standing, neutral pose, full body, same character, simple background, white background
```

### shizuku_idle

6 frames · 1024×1024 each · join into `art/raw/shizuku_idle.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shizuku murasaki, hunter x hunter, 1girl, black hair, bob cut, round eyewear, black turtleneck, black pants, holding vacuum cleaner, vacuum cleaner with a face, short, slim, holding vacuum cleaner with both hands, blank expression, standing, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: neutral
2: breathing in, shoulders rising slightly
3: shoulders raised
4: breathing out
5: shoulders lowering
6: settling back
```

### shizuku_walk

8 frames · 1024×1024 each · join into `art/raw/shizuku_walk.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shizuku murasaki, hunter x hunter, 1girl, black hair, bob cut, round eyewear, black turtleneck, black pants, holding vacuum cleaner, vacuum cleaner with a face, short, slim, walking forward, fighting stance, guard up, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: walk cycle, right foot forward, contact
2: walk cycle, weight down on right foot
3: walk cycle, legs passing
4: walk cycle, rising on right foot
5: walk cycle, left foot forward, contact
6: walk cycle, weight down on left foot
7: walk cycle, legs passing
8: walk cycle, rising on left foot
```

### shizuku_dash

6 frames · 1024×1024 each · join into `art/raw/shizuku_dash.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shizuku murasaki, hunter x hunter, 1girl, black hair, bob cut, round eyewear, black turtleneck, black pants, holding vacuum cleaner, vacuum cleaner with a face, short, slim, running, dashing forward, leaning forward, motion lines, speed lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: run cycle, right foot pushing off
2: run cycle, both feet off the ground
3: run cycle, left foot landing
4: run cycle, left foot pushing off
5: run cycle, both feet off the ground
6: run cycle, right foot landing
```

### shizuku_jump

5 frames · 1024×1024 each · join into `art/raw/shizuku_jump.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shizuku murasaki, hunter x hunter, 1girl, black hair, bob cut, round eyewear, black turtleneck, black pants, holding vacuum cleaner, vacuum cleaner with a face, short, slim, jumping, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching, about to jump
2: leaving the ground, legs extending
3: rising, knees tucked, midair
4: peak of the jump, midair
5: falling, legs extended toward the ground, midair
```

### shizuku_crouch

3 frames · 1024×1024 each · join into `art/raw/shizuku_crouch.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shizuku murasaki, hunter x hunter, 1girl, black hair, bob cut, round eyewear, black turtleneck, black pants, holding vacuum cleaner, vacuum cleaner with a face, short, slim, crouching, fighting stance, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: standing, starting to crouch
2: half crouch, knees bending
3: squatting, low crouching fighting stance, guard up
```

### shizuku_block

4 frames · 1024×1024 each · join into `art/raw/shizuku_block.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shizuku murasaki, hunter x hunter, 1girl, black hair, bob cut, round eyewear, black turtleneck, black pants, holding vacuum cleaner, vacuum cleaner with a face, short, slim, guarding, blocking, bracing, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: standing, forearms crossed in front of face
2: standing, forearms crossed in front of face, leaning back slightly
3: crouching, arms covering head
4: crouching, arms covering head, leaning back slightly
```

### shizuku_hit

4 frames · 1024×1024 each · join into `art/raw/shizuku_hit.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shizuku murasaki, hunter x hunter, 1girl, black hair, bob cut, round eyewear, black turtleneck, black pants, holding vacuum cleaner, vacuum cleaner with a face, short, slim, getting hit, pained expression, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: head snapping back, hit in the face
2: hunched over, hit in the stomach
3: staggering, leaning far back, heavy hit
4: crouching, flinching
```

### shizuku_knockdown

7 frames · 1024×1024 each · join into `art/raw/shizuku_knockdown.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shizuku murasaki, hunter x hunter, 1girl, black hair, bob cut, round eyewear, black turtleneck, black pants, holding vacuum cleaner, vacuum cleaner with a face, short, slim, knocked down, pained expression, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: launched backward, midair, body arched
2: falling backward, midair, head toward the left
3: hitting the ground, bouncing, impact dust
4: lying on back, on the ground, head toward the left
5: pushing up from the ground
6: kneeling on one knee
7: standing up
```

### shizuku_light_combo

9 frames · 1024×1024 each · join into `art/raw/shizuku_light_combo.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shizuku murasaki, hunter x hunter, 1girl, black hair, bob cut, round eyewear, black turtleneck, black pants, holding vacuum cleaner, vacuum cleaner with a face, short, slim, attacking, fighting, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: jab with vacuum nozzle, wind-up
2: jab with vacuum nozzle, motion lines, impact
3: recovering, returning to fighting stance
4: swinging vacuum hose, wind-up
5: swinging vacuum hose, motion lines, impact
6: recovering, returning to fighting stance
7: kick, wind-up
8: kick, motion lines, impact
9: recovering, returning to fighting stance
```

### shizuku_heavy

10 frames · 1024×1024 each · join into `art/raw/shizuku_heavy.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shizuku murasaki, hunter x hunter, 1girl, black hair, bob cut, round eyewear, black turtleneck, black pants, holding vacuum cleaner, vacuum cleaner with a face, short, slim, attacking, fighting, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: anticipation, leaning back
2: swinging vacuum cleaner, big wind-up
3: swinging vacuum cleaner, motion lines, impact flash
4: swinging vacuum cleaner, follow-through
5: recovering, returning to fighting stance
6: crouching, ready to spring up
7: rising swing with vacuum cleaner, jumping, starting to rise
8: rising swing with vacuum cleaner, jumping, midair, rising, motion lines
9: peak of the jump, midair
10: falling, midair
```

### shizuku_heavy_forward

6 frames · 1024×1024 each · join into `art/raw/shizuku_heavy_forward.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shizuku murasaki, hunter x hunter, 1girl, black hair, bob cut, round eyewear, black turtleneck, black pants, holding vacuum cleaner, vacuum cleaner with a face, short, slim, attacking, lunging forward, long reach, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: anticipation, leaning back
2: stepping forward, swinging vacuum cleaner, long reach, wind-up
3: stepping forward, swinging vacuum cleaner, long reach, stepping in
4: stepping forward, swinging vacuum cleaner, long reach, motion lines, impact flash
5: stepping forward, swinging vacuum cleaner, long reach, follow-through
6: recovering, returning to fighting stance
```

### shizuku_crouch_attacks

9 frames · 1024×1024 each · join into `art/raw/shizuku_crouch_attacks.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shizuku murasaki, hunter x hunter, 1girl, black hair, bob cut, round eyewear, black turtleneck, black pants, holding vacuum cleaner, vacuum cleaner with a face, short, slim, crouching, attacking, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching, low jab with vacuum nozzle, wind-up
2: crouching, low jab with vacuum nozzle, motion lines, impact
3: crouching, low jab with vacuum nozzle, follow-through
4: recovering, returning to fighting stance
5: anticipation, leaning back
6: crouching, sweeping vacuum along the floor, big wind-up
7: crouching, sweeping vacuum along the floor, motion lines, impact flash
8: crouching, sweeping vacuum along the floor, follow-through
9: recovering, returning to fighting stance
```

### shizuku_air_attacks

8 frames · 1024×1024 each · join into `art/raw/shizuku_air_attacks.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shizuku murasaki, hunter x hunter, 1girl, black hair, bob cut, round eyewear, black turtleneck, black pants, holding vacuum cleaner, vacuum cleaner with a face, short, slim, midair, jumping, attacking, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: midair, flying kick, wind-up
2: midair, flying kick, motion lines, impact
3: midair, flying kick, follow-through
4: recovering, returning to fighting stance, midair
5: midair, slamming vacuum cleaner downward, wind-up
6: midair, slamming vacuum cleaner downward, motion lines, impact
7: midair, slamming vacuum cleaner downward, follow-through
8: recovering, returning to fighting stance, midair
```

### shizuku_blinky_inhale

5 frames · 1024×1024 each · join into `art/raw/shizuku_blinky_inhale.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shizuku murasaki, hunter x hunter, 1girl, black hair, bob cut, round eyewear, black turtleneck, black pants, holding vacuum cleaner, vacuum cleaner with a face, short, slim, blinky, vacuum cleaner suction, swirling wind, vortex, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: pointing vacuum nozzle forward
2: suction starting, wind lines
3: strong suction vortex
4: suction continues
5: stopping
```

### shizuku_blinky_charge

5 frames · 1024×1024 each · join into `art/raw/shizuku_blinky_charge.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shizuku murasaki, hunter x hunter, 1girl, black hair, bob cut, round eyewear, black turtleneck, black pants, holding vacuum cleaner, vacuum cleaner with a face, short, slim, charging with vacuum cleaner, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: holding vacuum
2: running forward
3: ramming with vacuum cleaner
4: impact
5: recovering
```

### shizuku_rising_swing

5 frames · 1024×1024 each · join into `art/raw/shizuku_rising_swing.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shizuku murasaki, hunter x hunter, 1girl, black hair, bob cut, round eyewear, black turtleneck, black pants, holding vacuum cleaner, vacuum cleaner with a face, short, slim, rising swing, vacuum cleaner, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching
2: swinging vacuum upward
3: rising, midair
4: peak
5: falling, midair
```

### shizuku_grab

6 frames · 1024×1024 each · join into `art/raw/shizuku_grab.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shizuku murasaki, hunter x hunter, 1girl, black hair, bob cut, round eyewear, black turtleneck, black pants, holding vacuum cleaner, vacuum cleaner with a face, short, slim, grabbing, throwing, solo, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: reaching forward with both hands
2: hands clenched forward, gripping
3: pulling in, leaning back
4: lifting, twisting the body
5: throwing forward with both arms, big swing
6: follow-through, arms extended forward
```

### shizuku_dizzy

4 frames · 1024×1024 each · join into `art/raw/shizuku_dizzy.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shizuku murasaki, hunter x hunter, 1girl, black hair, bob cut, round eyewear, black turtleneck, black pants, holding vacuum cleaner, vacuum cleaner with a face, short, slim, dizzy, dazed, @_@, swirly eyes, wobbly legs, arms hanging, small stars circling head, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: swaying left
2: swaying upright
3: swaying right
4: swaying upright
```

### shizuku_ren

4 frames · 1024×1024 each · join into `art/raw/shizuku_ren.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shizuku murasaki, hunter x hunter, 1girl, black hair, bob cut, round eyewear, black turtleneck, black pants, holding vacuum cleaner, vacuum cleaner with a face, short, slim, lilac aura, glowing aura, aura around body, power up, shouting, wide stance, fists clenched, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: small aura flaring up
2: aura growing
3: large aura
4: huge aura pulsing
```

### shizuku_ken

2 frames · 1024×1024 each · join into `art/raw/shizuku_ken.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shizuku murasaki, hunter x hunter, 1girl, black hair, bob cut, round eyewear, black turtleneck, black pants, holding vacuum cleaner, vacuum cleaner with a face, short, slim, thin lilac aura covering whole body, glowing outline, guarding, arms crossed in front, calm expression, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: steady aura
2: aura flickering slightly
```

### shizuku_ko

6 frames · 1024×1024 each · join into `art/raw/shizuku_ko.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shizuku murasaki, hunter x hunter, 1girl, black hair, bob cut, round eyewear, black turtleneck, black pants, holding vacuum cleaner, vacuum cleaner with a face, short, slim, blinky smash, lilac aura, ko, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: raising vacuum
2: vacuum glowing
3: stepping forward
4: smashing with vacuum cleaner
5: blinding flash
6: recovering
```

### shizuku_hatsu

6 frames · 1024×1024 each · join into `art/raw/shizuku_hatsu.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shizuku murasaki, hunter x hunter, 1girl, black hair, bob cut, round eyewear, black turtleneck, black pants, holding vacuum cleaner, vacuum cleaner with a face, short, slim, blinky full suction, vacuum cleaner, powerful vortex, lilac aura, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: pointing vacuum
2: suction starting
3: strong vortex
4: huge vortex
5: vortex continues
6: stopping
```

### shizuku_max_hatsu

7 frames · 1024×1024 each · join into `art/raw/shizuku_max_hatsu.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shizuku murasaki, hunter x hunter, 1girl, black hair, bob cut, round eyewear, black turtleneck, black pants, holding vacuum cleaner, vacuum cleaner with a face, short, slim, blinky swallow whole, giant vacuum cleaner mouth, huge vortex, lilac aura, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: raising vacuum
2: vacuum mouth opening wide
3: giant suction vortex
4: swallowing
5: vacuum mouth closing
6: gulp
7: recovering
```

### shizuku_win

6 frames · 1024×1024 each · join into `art/raw/shizuku_win.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shizuku murasaki, hunter x hunter, 1girl, black hair, bob cut, round eyewear, black turtleneck, black pants, holding vacuum cleaner, vacuum cleaner with a face, short, slim, pushing up glasses, head tilted, vacuum cleaner at her side, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: starting the victory pose
2: moving into the victory pose
3: victory pose
4: victory pose, held
5: victory pose, small movement
6: victory pose, held
```

### shizuku_portrait

Single image · 832×1216 (crop to 2:3) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shizuku murasaki, hunter x hunter, 1girl, black hair, bob cut, round eyewear, black turtleneck, black pants, holding vacuum cleaner, vacuum cleaner with a face, short, slim, upper body, portrait, head and shoulders, three-quarter view, turned to the right, looking at viewer, confident expression, simple background, (grey background:1.2)
```

### shizuku_face_icon

Single image · 1024×1024 (shrink to 32×24) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shizuku murasaki, hunter x hunter, 1girl, black hair, bob cut, round eyewear, black turtleneck, black pants, holding vacuum cleaner, vacuum cleaner with a face, short, slim, face, close-up, portrait, head only, three-quarter view, turned to the right, determined expression, bold simple shapes, simple background, (grey background:1.2)
```

### shizuku_hatsu_cutin

Single image · 1536×640 (crop to 13:5) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shizuku murasaki, hunter x hunter, 1girl, black hair, bob cut, round eyewear, black turtleneck, black pants, holding vacuum cleaner, vacuum cleaner with a face, short, slim, close-up, face focus, intense eyes, shouting, lilac aura, blazing aura, speed lines, dramatic lighting, dynamic angle, emphasis lines, wide shot banner
```

---

## Pakunoda

Character tags used in every Pakunoda prompt:

```
pakunoda, hunter x hunter, 1girl, tall, light blonde hair, medium hair, dark business suit, black jacket, long skirt, holding revolver, slim
```

Aura colour: **pale gold**.

### pakunoda_ref_sheet

Single image · 1344×768 · use the **sheet** negative

Make this first. Use it as the IPAdapter reference image for every other piece of this character.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, pakunoda, hunter x hunter, 1girl, tall, light blonde hair, medium hair, dark business suit, black jacket, long skirt, holding revolver, slim, character sheet, reference sheet, multiple views, (front view, side view, back view, three-quarter view:1.1), standing, neutral pose, full body, same character, simple background, white background
```

### pakunoda_idle

6 frames · 1024×1024 each · join into `art/raw/pakunoda_idle.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, pakunoda, hunter x hunter, 1girl, tall, light blonde hair, medium hair, dark business suit, black jacket, long skirt, holding revolver, slim, side stance, revolver held low, calm expression, standing, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: neutral
2: breathing in, shoulders rising slightly
3: shoulders raised
4: breathing out
5: shoulders lowering
6: settling back
```

### pakunoda_walk

8 frames · 1024×1024 each · join into `art/raw/pakunoda_walk.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, pakunoda, hunter x hunter, 1girl, tall, light blonde hair, medium hair, dark business suit, black jacket, long skirt, holding revolver, slim, walking forward, fighting stance, guard up, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: walk cycle, right foot forward, contact
2: walk cycle, weight down on right foot
3: walk cycle, legs passing
4: walk cycle, rising on right foot
5: walk cycle, left foot forward, contact
6: walk cycle, weight down on left foot
7: walk cycle, legs passing
8: walk cycle, rising on left foot
```

### pakunoda_dash

6 frames · 1024×1024 each · join into `art/raw/pakunoda_dash.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, pakunoda, hunter x hunter, 1girl, tall, light blonde hair, medium hair, dark business suit, black jacket, long skirt, holding revolver, slim, running, dashing forward, leaning forward, motion lines, speed lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: run cycle, right foot pushing off
2: run cycle, both feet off the ground
3: run cycle, left foot landing
4: run cycle, left foot pushing off
5: run cycle, both feet off the ground
6: run cycle, right foot landing
```

### pakunoda_jump

5 frames · 1024×1024 each · join into `art/raw/pakunoda_jump.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, pakunoda, hunter x hunter, 1girl, tall, light blonde hair, medium hair, dark business suit, black jacket, long skirt, holding revolver, slim, jumping, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching, about to jump
2: leaving the ground, legs extending
3: rising, knees tucked, midair
4: peak of the jump, midair
5: falling, legs extended toward the ground, midair
```

### pakunoda_crouch

3 frames · 1024×1024 each · join into `art/raw/pakunoda_crouch.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, pakunoda, hunter x hunter, 1girl, tall, light blonde hair, medium hair, dark business suit, black jacket, long skirt, holding revolver, slim, crouching, fighting stance, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: standing, starting to crouch
2: half crouch, knees bending
3: squatting, low crouching fighting stance, guard up
```

### pakunoda_block

4 frames · 1024×1024 each · join into `art/raw/pakunoda_block.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, pakunoda, hunter x hunter, 1girl, tall, light blonde hair, medium hair, dark business suit, black jacket, long skirt, holding revolver, slim, guarding, blocking, bracing, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: standing, forearms crossed in front of face
2: standing, forearms crossed in front of face, leaning back slightly
3: crouching, arms covering head
4: crouching, arms covering head, leaning back slightly
```

### pakunoda_hit

4 frames · 1024×1024 each · join into `art/raw/pakunoda_hit.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, pakunoda, hunter x hunter, 1girl, tall, light blonde hair, medium hair, dark business suit, black jacket, long skirt, holding revolver, slim, getting hit, pained expression, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: head snapping back, hit in the face
2: hunched over, hit in the stomach
3: staggering, leaning far back, heavy hit
4: crouching, flinching
```

### pakunoda_knockdown

7 frames · 1024×1024 each · join into `art/raw/pakunoda_knockdown.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, pakunoda, hunter x hunter, 1girl, tall, light blonde hair, medium hair, dark business suit, black jacket, long skirt, holding revolver, slim, knocked down, pained expression, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: launched backward, midair, body arched
2: falling backward, midair, head toward the left
3: hitting the ground, bouncing, impact dust
4: lying on back, on the ground, head toward the left
5: pushing up from the ground
6: kneeling on one knee
7: standing up
```

### pakunoda_light_combo

9 frames · 1024×1024 each · join into `art/raw/pakunoda_light_combo.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, pakunoda, hunter x hunter, 1girl, tall, light blonde hair, medium hair, dark business suit, black jacket, long skirt, holding revolver, slim, attacking, fighting, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: jab, wind-up
2: jab, motion lines, impact
3: recovering, returning to fighting stance
4: pistol whip, swinging revolver, wind-up
5: pistol whip, swinging revolver, motion lines, impact
6: recovering, returning to fighting stance
7: high kick, wind-up
8: high kick, motion lines, impact
9: recovering, returning to fighting stance
```

### pakunoda_heavy

10 frames · 1024×1024 each · join into `art/raw/pakunoda_heavy.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, pakunoda, hunter x hunter, 1girl, tall, light blonde hair, medium hair, dark business suit, black jacket, long skirt, holding revolver, slim, attacking, fighting, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: anticipation, leaning back
2: leg raised high, heel drop, big wind-up
3: leg raised high, heel drop, motion lines, impact flash
4: leg raised high, heel drop, follow-through
5: recovering, returning to fighting stance
6: crouching, ready to spring up
7: rising kick, jumping, kicking upward, starting to rise
8: rising kick, jumping, kicking upward, midair, rising, motion lines
9: peak of the jump, midair
10: falling, midair
```

### pakunoda_heavy_forward

6 frames · 1024×1024 each · join into `art/raw/pakunoda_heavy_forward.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, pakunoda, hunter x hunter, 1girl, tall, light blonde hair, medium hair, dark business suit, black jacket, long skirt, holding revolver, slim, attacking, lunging forward, long reach, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: anticipation, leaning back
2: stepping forward, kick, long reach, wind-up
3: stepping forward, kick, long reach, stepping in
4: stepping forward, kick, long reach, motion lines, impact flash
5: stepping forward, kick, long reach, follow-through
6: recovering, returning to fighting stance
```

### pakunoda_crouch_attacks

9 frames · 1024×1024 each · join into `art/raw/pakunoda_crouch_attacks.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, pakunoda, hunter x hunter, 1girl, tall, light blonde hair, medium hair, dark business suit, black jacket, long skirt, holding revolver, slim, crouching, attacking, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching, low kick, wind-up
2: crouching, low kick, motion lines, impact
3: crouching, low kick, follow-through
4: recovering, returning to fighting stance
5: anticipation, leaning back
6: leg sweep, crouching, leg extended along the floor, big wind-up
7: leg sweep, crouching, leg extended along the floor, motion lines, impact flash
8: leg sweep, crouching, leg extended along the floor, follow-through
9: recovering, returning to fighting stance
```

### pakunoda_air_attacks

8 frames · 1024×1024 each · join into `art/raw/pakunoda_air_attacks.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, pakunoda, hunter x hunter, 1girl, tall, light blonde hair, medium hair, dark business suit, black jacket, long skirt, holding revolver, slim, midair, jumping, attacking, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: midair, flying kick, wind-up
2: midair, flying kick, motion lines, impact
3: midair, flying kick, follow-through
4: recovering, returning to fighting stance, midair
5: midair, heel drop, heel coming down, wind-up
6: midair, heel drop, heel coming down, motion lines, impact
7: midair, heel drop, heel coming down, follow-through
8: recovering, returning to fighting stance, midair
```

### pakunoda_revolver_shot

4 frames · 1024×1024 each · join into `art/raw/pakunoda_revolver_shot.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, pakunoda, hunter x hunter, 1girl, tall, light blonde hair, medium hair, dark business suit, black jacket, long skirt, holding revolver, slim, aiming revolver, firing, muzzle flash, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: raising revolver
2: aiming
3: firing, muzzle flash
4: recoil
```

### pakunoda_revolver_shot_projectile

4 frames · 1024×1024 each · join into `art/raw/pakunoda_revolver_shot_projectile.png` · use the **effect** negative

The effect alone, flying right and looping. Keep it the same size in every frame.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, no humans, visual effect, game sprite, glowing aura bullet, flying right, pale gold glow, motion streak, centered, simple background, (grey background:1.2)
```

Frames:

```
1: bullet with short streak
2: bullet with long streak
3: bullet pulsing
4: bullet with sparks
```

### pakunoda_heel_rush

5 frames · 1024×1024 each · join into `art/raw/pakunoda_heel_rush.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, pakunoda, hunter x hunter, 1girl, tall, light blonde hair, medium hair, dark business suit, black jacket, long skirt, holding revolver, slim, heel kicks, rushing, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: stepping
2: kicking
3: second kick
4: heel strike
5: recovering
```

### pakunoda_rising_kick

5 frames · 1024×1024 each · join into `art/raw/pakunoda_rising_kick.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, pakunoda, hunter x hunter, 1girl, tall, light blonde hair, medium hair, dark business suit, black jacket, long skirt, holding revolver, slim, rising kick, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching
2: jumping, kicking upward
3: rising kick, midair
4: peak
5: falling, midair
```

### pakunoda_grab

6 frames · 1024×1024 each · join into `art/raw/pakunoda_grab.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, pakunoda, hunter x hunter, 1girl, tall, light blonde hair, medium hair, dark business suit, black jacket, long skirt, holding revolver, slim, grabbing, throwing, solo, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: reaching forward with both hands
2: hands clenched forward, gripping
3: pulling in, leaning back
4: lifting, twisting the body
5: throwing forward with both arms, big swing
6: follow-through, arms extended forward
```

### pakunoda_dizzy

4 frames · 1024×1024 each · join into `art/raw/pakunoda_dizzy.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, pakunoda, hunter x hunter, 1girl, tall, light blonde hair, medium hair, dark business suit, black jacket, long skirt, holding revolver, slim, dizzy, dazed, @_@, swirly eyes, wobbly legs, arms hanging, small stars circling head, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: swaying left
2: swaying upright
3: swaying right
4: swaying upright
```

### pakunoda_ren

4 frames · 1024×1024 each · join into `art/raw/pakunoda_ren.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, pakunoda, hunter x hunter, 1girl, tall, light blonde hair, medium hair, dark business suit, black jacket, long skirt, holding revolver, slim, pale gold aura, glowing aura, aura around body, power up, shouting, wide stance, fists clenched, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: small aura flaring up
2: aura growing
3: large aura
4: huge aura pulsing
```

### pakunoda_ken

2 frames · 1024×1024 each · join into `art/raw/pakunoda_ken.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, pakunoda, hunter x hunter, 1girl, tall, light blonde hair, medium hair, dark business suit, black jacket, long skirt, holding revolver, slim, thin pale gold aura covering whole body, glowing outline, guarding, arms crossed in front, calm expression, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: steady aura
2: aura flickering slightly
```

### pakunoda_ko

6 frames · 1024×1024 each · join into `art/raw/pakunoda_ko.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, pakunoda, hunter x hunter, 1girl, tall, light blonde hair, medium hair, dark business suit, black jacket, long skirt, holding revolver, slim, point-blank shot, pale gold aura, ko, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: gathering aura into revolver
2: revolver glowing
3: stepping forward
4: firing point-blank
5: blinding flash
6: recovering
```

### pakunoda_hatsu

4 frames · 1024×1024 each · join into `art/raw/pakunoda_hatsu.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, pakunoda, hunter x hunter, 1girl, tall, light blonde hair, medium hair, dark business suit, black jacket, long skirt, holding revolver, slim, memory bomb, revolver, glowing aura bullets, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: loading glowing bullets
2: aiming revolver
3: firing
4: recoil
```

### pakunoda_max_hatsu

5 frames · 1024×1024 each · join into `art/raw/pakunoda_max_hatsu.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, pakunoda, hunter x hunter, 1girl, tall, light blonde hair, medium hair, dark business suit, black jacket, long skirt, holding revolver, slim, memory bomb six bullets, revolver, glowing bullets, huge pale gold aura, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: loading six glowing bullets
2: aiming
3: firing
4: firing repeatedly
5: smoke from barrel
```

### pakunoda_win

6 frames · 1024×1024 each · join into `art/raw/pakunoda_win.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, pakunoda, hunter x hunter, 1girl, tall, light blonde hair, medium hair, dark business suit, black jacket, long skirt, holding revolver, slim, flipping hair, holding revolver up, calm smile, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: starting the victory pose
2: moving into the victory pose
3: victory pose
4: victory pose, held
5: victory pose, small movement
6: victory pose, held
```

### pakunoda_portrait

Single image · 832×1216 (crop to 2:3) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, pakunoda, hunter x hunter, 1girl, tall, light blonde hair, medium hair, dark business suit, black jacket, long skirt, holding revolver, slim, upper body, portrait, head and shoulders, three-quarter view, turned to the right, looking at viewer, confident expression, simple background, (grey background:1.2)
```

### pakunoda_face_icon

Single image · 1024×1024 (shrink to 32×24) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, pakunoda, hunter x hunter, 1girl, tall, light blonde hair, medium hair, dark business suit, black jacket, long skirt, holding revolver, slim, face, close-up, portrait, head only, three-quarter view, turned to the right, determined expression, bold simple shapes, simple background, (grey background:1.2)
```

### pakunoda_hatsu_cutin

Single image · 1536×640 (crop to 13:5) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, pakunoda, hunter x hunter, 1girl, tall, light blonde hair, medium hair, dark business suit, black jacket, long skirt, holding revolver, slim, close-up, face focus, intense eyes, shouting, pale gold aura, blazing aura, speed lines, dramatic lighting, dynamic angle, emphasis lines, wide shot banner
```

---

## Bonolenov

Character tags used in every Bonolenov prompt:

```
bonolenov ndongo, hunter x hunter, 1boy, bandages, bandaged body, fully bandaged, holes in skin, only eyes visible, sturdy, average height
```

Aura colour: **lavender**.

### bonolenov_ref_sheet

Single image · 1344×768 · use the **sheet** negative

Make this first. Use it as the IPAdapter reference image for every other piece of this character.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, bonolenov ndongo, hunter x hunter, 1boy, bandages, bandaged body, fully bandaged, holes in skin, only eyes visible, sturdy, average height, character sheet, reference sheet, multiple views, (front view, side view, back view, three-quarter view:1.1), standing, neutral pose, full body, same character, simple background, white background
```

### bonolenov_idle

6 frames · 1024×1024 each · join into `art/raw/bonolenov_idle.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, bonolenov ndongo, hunter x hunter, 1boy, bandages, bandaged body, fully bandaged, holes in skin, only eyes visible, sturdy, average height, dancer stance, arms spread wide, knees bent, standing, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: neutral
2: breathing in, shoulders rising slightly
3: shoulders raised
4: breathing out
5: shoulders lowering
6: settling back
```

### bonolenov_walk

8 frames · 1024×1024 each · join into `art/raw/bonolenov_walk.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, bonolenov ndongo, hunter x hunter, 1boy, bandages, bandaged body, fully bandaged, holes in skin, only eyes visible, sturdy, average height, walking forward, fighting stance, guard up, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: walk cycle, right foot forward, contact
2: walk cycle, weight down on right foot
3: walk cycle, legs passing
4: walk cycle, rising on right foot
5: walk cycle, left foot forward, contact
6: walk cycle, weight down on left foot
7: walk cycle, legs passing
8: walk cycle, rising on left foot
```

### bonolenov_dash

6 frames · 1024×1024 each · join into `art/raw/bonolenov_dash.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, bonolenov ndongo, hunter x hunter, 1boy, bandages, bandaged body, fully bandaged, holes in skin, only eyes visible, sturdy, average height, running, dashing forward, leaning forward, motion lines, speed lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: run cycle, right foot pushing off
2: run cycle, both feet off the ground
3: run cycle, left foot landing
4: run cycle, left foot pushing off
5: run cycle, both feet off the ground
6: run cycle, right foot landing
```

### bonolenov_jump

5 frames · 1024×1024 each · join into `art/raw/bonolenov_jump.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, bonolenov ndongo, hunter x hunter, 1boy, bandages, bandaged body, fully bandaged, holes in skin, only eyes visible, sturdy, average height, jumping, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching, about to jump
2: leaving the ground, legs extending
3: rising, knees tucked, midair
4: peak of the jump, midair
5: falling, legs extended toward the ground, midair
```

### bonolenov_crouch

3 frames · 1024×1024 each · join into `art/raw/bonolenov_crouch.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, bonolenov ndongo, hunter x hunter, 1boy, bandages, bandaged body, fully bandaged, holes in skin, only eyes visible, sturdy, average height, crouching, fighting stance, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: standing, starting to crouch
2: half crouch, knees bending
3: squatting, low crouching fighting stance, guard up
```

### bonolenov_block

4 frames · 1024×1024 each · join into `art/raw/bonolenov_block.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, bonolenov ndongo, hunter x hunter, 1boy, bandages, bandaged body, fully bandaged, holes in skin, only eyes visible, sturdy, average height, guarding, blocking, bracing, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: standing, forearms crossed in front of face
2: standing, forearms crossed in front of face, leaning back slightly
3: crouching, arms covering head
4: crouching, arms covering head, leaning back slightly
```

### bonolenov_hit

4 frames · 1024×1024 each · join into `art/raw/bonolenov_hit.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, bonolenov ndongo, hunter x hunter, 1boy, bandages, bandaged body, fully bandaged, holes in skin, only eyes visible, sturdy, average height, getting hit, pained expression, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: head snapping back, hit in the face
2: hunched over, hit in the stomach
3: staggering, leaning far back, heavy hit
4: crouching, flinching
```

### bonolenov_knockdown

7 frames · 1024×1024 each · join into `art/raw/bonolenov_knockdown.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, bonolenov ndongo, hunter x hunter, 1boy, bandages, bandaged body, fully bandaged, holes in skin, only eyes visible, sturdy, average height, knocked down, pained expression, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: launched backward, midair, body arched
2: falling backward, midair, head toward the left
3: hitting the ground, bouncing, impact dust
4: lying on back, on the ground, head toward the left
5: pushing up from the ground
6: kneeling on one knee
7: standing up
```

### bonolenov_light_combo

9 frames · 1024×1024 each · join into `art/raw/bonolenov_light_combo.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, bonolenov ndongo, hunter x hunter, 1boy, bandages, bandaged body, fully bandaged, holes in skin, only eyes visible, sturdy, average height, attacking, fighting, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: jab, wind-up
2: jab, motion lines, impact
3: recovering, returning to fighting stance
4: spinning palm strike, wind-up
5: spinning palm strike, motion lines, impact
6: recovering, returning to fighting stance
7: dancing kick, wind-up
8: dancing kick, motion lines, impact
9: recovering, returning to fighting stance
```

### bonolenov_heavy

10 frames · 1024×1024 each · join into `art/raw/bonolenov_heavy.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, bonolenov ndongo, hunter x hunter, 1boy, bandages, bandaged body, fully bandaged, holes in skin, only eyes visible, sturdy, average height, attacking, fighting, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: anticipation, leaning back
2: drumming strike, both fists, big wind-up
3: drumming strike, both fists, motion lines, impact flash
4: drumming strike, both fists, follow-through
5: recovering, returning to fighting stance
6: crouching, ready to spring up
7: rising kick, jumping, kicking upward, starting to rise
8: rising kick, jumping, kicking upward, midair, rising, motion lines
9: peak of the jump, midair
10: falling, midair
```

### bonolenov_heavy_forward

6 frames · 1024×1024 each · join into `art/raw/bonolenov_heavy_forward.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, bonolenov ndongo, hunter x hunter, 1boy, bandages, bandaged body, fully bandaged, holes in skin, only eyes visible, sturdy, average height, attacking, lunging forward, long reach, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: anticipation, leaning back
2: stepping forward, kick, long reach, wind-up
3: stepping forward, kick, long reach, stepping in
4: stepping forward, kick, long reach, motion lines, impact flash
5: stepping forward, kick, long reach, follow-through
6: recovering, returning to fighting stance
```

### bonolenov_crouch_attacks

9 frames · 1024×1024 each · join into `art/raw/bonolenov_crouch_attacks.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, bonolenov ndongo, hunter x hunter, 1boy, bandages, bandaged body, fully bandaged, holes in skin, only eyes visible, sturdy, average height, crouching, attacking, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching, low kick, wind-up
2: crouching, low kick, motion lines, impact
3: crouching, low kick, follow-through
4: recovering, returning to fighting stance
5: anticipation, leaning back
6: spinning sweep kick, crouching, leg extended along the floor, big wind-up
7: spinning sweep kick, crouching, leg extended along the floor, motion lines, impact flash
8: spinning sweep kick, crouching, leg extended along the floor, follow-through
9: recovering, returning to fighting stance
```

### bonolenov_air_attacks

8 frames · 1024×1024 each · join into `art/raw/bonolenov_air_attacks.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, bonolenov ndongo, hunter x hunter, 1boy, bandages, bandaged body, fully bandaged, holes in skin, only eyes visible, sturdy, average height, midair, jumping, attacking, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: midair, flying kick, wind-up
2: midair, flying kick, motion lines, impact
3: midair, flying kick, follow-through
4: recovering, returning to fighting stance, midair
5: midair, falling kick, kicking downward, wind-up
6: midair, falling kick, kicking downward, motion lines, impact
7: midair, falling kick, kicking downward, follow-through
8: recovering, returning to fighting stance, midair
```

### bonolenov_battle_cantabile_mars

4 frames · 1024×1024 each · join into `art/raw/bonolenov_battle_cantabile_mars.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, bonolenov ndongo, hunter x hunter, 1boy, bandages, bandaged body, fully bandaged, holes in skin, only eyes visible, sturdy, average height, battle cantabile, dancing, sound waves, musical notes, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: dancing pose
2: spinning
3: sound waves blasting forward
4: dance ending
```

### bonolenov_battle_cantabile_mars_projectile

4 frames · 1024×1024 each · join into `art/raw/bonolenov_battle_cantabile_mars_projectile.png` · use the **effect** negative

The effect alone, flying right and looping. Keep it the same size in every frame.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, no humans, visual effect, game sprite, lavender sound wave, glowing musical notes, flying right, centered, simple background, (grey background:1.2)
```

Frames:

```
1: small wave
2: wave expanding
3: wave with notes
4: wave pulsing
```

### bonolenov_spinning_dance

5 frames · 1024×1024 each · join into `art/raw/bonolenov_spinning_dance.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, bonolenov ndongo, hunter x hunter, 1boy, bandages, bandaged body, fully bandaged, holes in skin, only eyes visible, sturdy, average height, spinning dance, spinning attack, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: starting spin
2: spinning
3: spinning fast
4: spinning kick
5: ending pose
```

### bonolenov_rising_kick

5 frames · 1024×1024 each · join into `art/raw/bonolenov_rising_kick.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, bonolenov ndongo, hunter x hunter, 1boy, bandages, bandaged body, fully bandaged, holes in skin, only eyes visible, sturdy, average height, rising kick, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching
2: jumping, kicking upward
3: rising kick, midair
4: peak
5: falling, midair
```

### bonolenov_battle_cantabile_prelude

5 frames · 1024×1024 each · join into `art/raw/bonolenov_battle_cantabile_prelude.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, bonolenov ndongo, hunter x hunter, 1boy, bandages, bandaged body, fully bandaged, holes in skin, only eyes visible, sturdy, average height, battle cantabile prelude, dancing, musical notes around body, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: dancing
2: spinning, notes appearing
3: arms spread, notes swirling
4: dancing, aura glowing
5: pose
```

### bonolenov_grab

6 frames · 1024×1024 each · join into `art/raw/bonolenov_grab.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, bonolenov ndongo, hunter x hunter, 1boy, bandages, bandaged body, fully bandaged, holes in skin, only eyes visible, sturdy, average height, grabbing, throwing, solo, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: reaching forward with both hands
2: hands clenched forward, gripping
3: pulling in, leaning back
4: lifting, twisting the body
5: throwing forward with both arms, big swing
6: follow-through, arms extended forward
```

### bonolenov_dizzy

4 frames · 1024×1024 each · join into `art/raw/bonolenov_dizzy.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, bonolenov ndongo, hunter x hunter, 1boy, bandages, bandaged body, fully bandaged, holes in skin, only eyes visible, sturdy, average height, dizzy, dazed, @_@, swirly eyes, wobbly legs, arms hanging, small stars circling head, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: swaying left
2: swaying upright
3: swaying right
4: swaying upright
```

### bonolenov_ren

4 frames · 1024×1024 each · join into `art/raw/bonolenov_ren.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, bonolenov ndongo, hunter x hunter, 1boy, bandages, bandaged body, fully bandaged, holes in skin, only eyes visible, sturdy, average height, lavender aura, glowing aura, aura around body, power up, shouting, wide stance, fists clenched, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: small aura flaring up
2: aura growing
3: large aura
4: huge aura pulsing
```

### bonolenov_ken

2 frames · 1024×1024 each · join into `art/raw/bonolenov_ken.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, bonolenov ndongo, hunter x hunter, 1boy, bandages, bandaged body, fully bandaged, holes in skin, only eyes visible, sturdy, average height, thin lavender aura covering whole body, glowing outline, guarding, arms crossed in front, calm expression, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: steady aura
2: aura flickering slightly
```

### bonolenov_ko

6 frames · 1024×1024 each · join into `art/raw/bonolenov_ko.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, bonolenov ndongo, hunter x hunter, 1boy, bandages, bandaged body, fully bandaged, holes in skin, only eyes visible, sturdy, average height, drum strike, lavender aura, ko, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: gathering aura
2: fists glowing
3: stepping forward
4: devastating strike
5: blinding flash
6: recovering
```

### bonolenov_hatsu

6 frames · 1024×1024 each · join into `art/raw/bonolenov_hatsu.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, bonolenov ndongo, hunter x hunter, 1boy, bandages, bandaged body, fully bandaged, holes in skin, only eyes visible, sturdy, average height, battle cantabile jupiter, dancing, giant glowing sphere forming around him, musical notes, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: dancing
2: spinning
3: sphere forming
4: sphere glowing
5: sphere bursting forward
6: recovering
```

### bonolenov_max_hatsu

8 frames · 1024×1024 each · join into `art/raw/bonolenov_max_hatsu.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, bonolenov ndongo, hunter x hunter, 1boy, bandages, bandaged body, fully bandaged, holes in skin, only eyes visible, sturdy, average height, battle cantabile grand finale, dancing, huge sound waves, musical notes, huge lavender aura, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: dancing
2: spinning
3: notes swirling
4: aura blazing
5: huge sound wave
6: explosion of sound
7: notes fading
8: final pose
```

### bonolenov_win

6 frames · 1024×1024 each · join into `art/raw/bonolenov_win.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, bonolenov ndongo, hunter x hunter, 1boy, bandages, bandaged body, fully bandaged, holes in skin, only eyes visible, sturdy, average height, spinning dance pose, one leg raised, arms spread, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: starting the victory pose
2: moving into the victory pose
3: victory pose
4: victory pose, held
5: victory pose, small movement
6: victory pose, held
```

### bonolenov_portrait

Single image · 832×1216 (crop to 2:3) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, bonolenov ndongo, hunter x hunter, 1boy, bandages, bandaged body, fully bandaged, holes in skin, only eyes visible, sturdy, average height, upper body, portrait, head and shoulders, three-quarter view, turned to the right, looking at viewer, confident expression, simple background, (grey background:1.2)
```

### bonolenov_face_icon

Single image · 1024×1024 (shrink to 32×24) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, bonolenov ndongo, hunter x hunter, 1boy, bandages, bandaged body, fully bandaged, holes in skin, only eyes visible, sturdy, average height, face, close-up, portrait, head only, three-quarter view, turned to the right, determined expression, bold simple shapes, simple background, (grey background:1.2)
```

### bonolenov_hatsu_cutin

Single image · 1536×640 (crop to 13:5) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, bonolenov ndongo, hunter x hunter, 1boy, bandages, bandaged body, fully bandaged, holes in skin, only eyes visible, sturdy, average height, close-up, face focus, intense eyes, shouting, lavender aura, blazing aura, speed lines, dramatic lighting, dynamic angle, emphasis lines, wide shot banner
```

---

## Kortopi

Character tags used in every Kortopi prompt:

```
kortopi, hunter x hunter, 1boy, very short, round body, very long hair, grey hair, hair covering body, hair over eyes, one eye visible, small hands, barefoot
```

Aura colour: **light green**.

### kortopi_ref_sheet

Single image · 1344×768 · use the **sheet** negative

Make this first. Use it as the IPAdapter reference image for every other piece of this character.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kortopi, hunter x hunter, 1boy, very short, round body, very long hair, grey hair, hair covering body, hair over eyes, one eye visible, small hands, barefoot, character sheet, reference sheet, multiple views, (front view, side view, back view, three-quarter view:1.1), standing, neutral pose, full body, same character, simple background, white background
```

### kortopi_idle

6 frames · 1024×1024 each · join into `art/raw/kortopi_idle.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kortopi, hunter x hunter, 1boy, very short, round body, very long hair, grey hair, hair covering body, hair over eyes, one eye visible, small hands, barefoot, standing still, long hair swaying, small hands peeking out, standing, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: neutral
2: breathing in, shoulders rising slightly
3: shoulders raised
4: breathing out
5: shoulders lowering
6: settling back
```

### kortopi_walk

8 frames · 1024×1024 each · join into `art/raw/kortopi_walk.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kortopi, hunter x hunter, 1boy, very short, round body, very long hair, grey hair, hair covering body, hair over eyes, one eye visible, small hands, barefoot, walking forward, fighting stance, guard up, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: walk cycle, right foot forward, contact
2: walk cycle, weight down on right foot
3: walk cycle, legs passing
4: walk cycle, rising on right foot
5: walk cycle, left foot forward, contact
6: walk cycle, weight down on left foot
7: walk cycle, legs passing
8: walk cycle, rising on left foot
```

### kortopi_dash

6 frames · 1024×1024 each · join into `art/raw/kortopi_dash.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kortopi, hunter x hunter, 1boy, very short, round body, very long hair, grey hair, hair covering body, hair over eyes, one eye visible, small hands, barefoot, running, dashing forward, leaning forward, motion lines, speed lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: run cycle, right foot pushing off
2: run cycle, both feet off the ground
3: run cycle, left foot landing
4: run cycle, left foot pushing off
5: run cycle, both feet off the ground
6: run cycle, right foot landing
```

### kortopi_jump

5 frames · 1024×1024 each · join into `art/raw/kortopi_jump.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kortopi, hunter x hunter, 1boy, very short, round body, very long hair, grey hair, hair covering body, hair over eyes, one eye visible, small hands, barefoot, jumping, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching, about to jump
2: leaving the ground, legs extending
3: rising, knees tucked, midair
4: peak of the jump, midair
5: falling, legs extended toward the ground, midair
```

### kortopi_crouch

3 frames · 1024×1024 each · join into `art/raw/kortopi_crouch.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kortopi, hunter x hunter, 1boy, very short, round body, very long hair, grey hair, hair covering body, hair over eyes, one eye visible, small hands, barefoot, crouching, fighting stance, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: standing, starting to crouch
2: half crouch, knees bending
3: squatting, low crouching fighting stance, guard up
```

### kortopi_block

4 frames · 1024×1024 each · join into `art/raw/kortopi_block.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kortopi, hunter x hunter, 1boy, very short, round body, very long hair, grey hair, hair covering body, hair over eyes, one eye visible, small hands, barefoot, guarding, blocking, bracing, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: standing, forearms crossed in front of face
2: standing, forearms crossed in front of face, leaning back slightly
3: crouching, arms covering head
4: crouching, arms covering head, leaning back slightly
```

### kortopi_hit

4 frames · 1024×1024 each · join into `art/raw/kortopi_hit.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kortopi, hunter x hunter, 1boy, very short, round body, very long hair, grey hair, hair covering body, hair over eyes, one eye visible, small hands, barefoot, getting hit, pained expression, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: head snapping back, hit in the face
2: hunched over, hit in the stomach
3: staggering, leaning far back, heavy hit
4: crouching, flinching
```

### kortopi_knockdown

7 frames · 1024×1024 each · join into `art/raw/kortopi_knockdown.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kortopi, hunter x hunter, 1boy, very short, round body, very long hair, grey hair, hair covering body, hair over eyes, one eye visible, small hands, barefoot, knocked down, pained expression, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: launched backward, midair, body arched
2: falling backward, midair, head toward the left
3: hitting the ground, bouncing, impact dust
4: lying on back, on the ground, head toward the left
5: pushing up from the ground
6: kneeling on one knee
7: standing up
```

### kortopi_light_combo

9 frames · 1024×1024 each · join into `art/raw/kortopi_light_combo.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kortopi, hunter x hunter, 1boy, very short, round body, very long hair, grey hair, hair covering body, hair over eyes, one eye visible, small hands, barefoot, attacking, fighting, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: swiping with long hair, wind-up
2: swiping with long hair, motion lines, impact
3: recovering, returning to fighting stance
4: headbutt, wind-up
5: headbutt, motion lines, impact
6: recovering, returning to fighting stance
7: rolling body bump, wind-up
8: rolling body bump, motion lines, impact
9: recovering, returning to fighting stance
```

### kortopi_heavy

10 frames · 1024×1024 each · join into `art/raw/kortopi_heavy.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kortopi, hunter x hunter, 1boy, very short, round body, very long hair, grey hair, hair covering body, hair over eyes, one eye visible, small hands, barefoot, attacking, fighting, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: anticipation, leaning back
2: leaping body slam, big wind-up
3: leaping body slam, motion lines, impact flash
4: leaping body slam, follow-through
5: recovering, returning to fighting stance
6: crouching, ready to spring up
7: rising headbutt, jumping upward, starting to rise
8: rising headbutt, jumping upward, midair, rising, motion lines
9: peak of the jump, midair
10: falling, midair
```

### kortopi_heavy_forward

6 frames · 1024×1024 each · join into `art/raw/kortopi_heavy_forward.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kortopi, hunter x hunter, 1boy, very short, round body, very long hair, grey hair, hair covering body, hair over eyes, one eye visible, small hands, barefoot, attacking, lunging forward, long reach, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: anticipation, leaning back
2: rolling forward, charging, ball of hair, wind-up
3: rolling forward, charging, ball of hair, stepping in
4: rolling forward, charging, ball of hair, motion lines, impact flash
5: rolling forward, charging, ball of hair, follow-through
6: recovering, returning to fighting stance
```

### kortopi_crouch_attacks

9 frames · 1024×1024 each · join into `art/raw/kortopi_crouch_attacks.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kortopi, hunter x hunter, 1boy, very short, round body, very long hair, grey hair, hair covering body, hair over eyes, one eye visible, small hands, barefoot, crouching, attacking, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching, low swipe, wind-up
2: crouching, low swipe, motion lines, impact
3: crouching, low swipe, follow-through
4: recovering, returning to fighting stance
5: anticipation, leaning back
6: crouching, hair sweeping along the floor, big wind-up
7: crouching, hair sweeping along the floor, motion lines, impact flash
8: crouching, hair sweeping along the floor, follow-through
9: recovering, returning to fighting stance
```

### kortopi_air_attacks

8 frames · 1024×1024 each · join into `art/raw/kortopi_air_attacks.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kortopi, hunter x hunter, 1boy, very short, round body, very long hair, grey hair, hair covering body, hair over eyes, one eye visible, small hands, barefoot, midair, jumping, attacking, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: midair, body bump, wind-up
2: midair, body bump, motion lines, impact
3: midair, body bump, follow-through
4: recovering, returning to fighting stance, midair
5: midair, falling body slam, wind-up
6: midair, falling body slam, motion lines, impact
7: midair, falling body slam, follow-through
8: recovering, returning to fighting stance, midair
```

### kortopi_gallery_fake

5 frames · 1024×1024 each · join into `art/raw/kortopi_gallery_fake.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kortopi, hunter x hunter, 1boy, very short, round body, very long hair, grey hair, hair covering body, hair over eyes, one eye visible, small hands, barefoot, gallery fake, copying, glowing hand, duplicate object appearing, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: raising right hand
2: hand glowing
3: touching the air
4: copy appearing beside him
5: copy complete
```

### kortopi_hairball_roll

5 frames · 1024×1024 each · join into `art/raw/kortopi_hairball_roll.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kortopi, hunter x hunter, 1boy, very short, round body, very long hair, grey hair, hair covering body, hair over eyes, one eye visible, small hands, barefoot, rolling, ball of hair, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: curling up
2: rolling
3: rolling fast
4: bump
5: uncurling
```

### kortopi_rising_headbutt

5 frames · 1024×1024 each · join into `art/raw/kortopi_rising_headbutt.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kortopi, hunter x hunter, 1boy, very short, round body, very long hair, grey hair, hair covering body, hair over eyes, one eye visible, small hands, barefoot, rising headbutt, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching
2: jumping upward
3: headbutt, midair
4: peak
5: falling, midair
```

### kortopi_grab

6 frames · 1024×1024 each · join into `art/raw/kortopi_grab.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kortopi, hunter x hunter, 1boy, very short, round body, very long hair, grey hair, hair covering body, hair over eyes, one eye visible, small hands, barefoot, grabbing, throwing, solo, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: reaching forward with both hands
2: hands clenched forward, gripping
3: pulling in, leaning back
4: lifting, twisting the body
5: throwing forward with both arms, big swing
6: follow-through, arms extended forward
```

### kortopi_dizzy

4 frames · 1024×1024 each · join into `art/raw/kortopi_dizzy.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kortopi, hunter x hunter, 1boy, very short, round body, very long hair, grey hair, hair covering body, hair over eyes, one eye visible, small hands, barefoot, dizzy, dazed, @_@, swirly eyes, wobbly legs, arms hanging, small stars circling head, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: swaying left
2: swaying upright
3: swaying right
4: swaying upright
```

### kortopi_ren

4 frames · 1024×1024 each · join into `art/raw/kortopi_ren.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kortopi, hunter x hunter, 1boy, very short, round body, very long hair, grey hair, hair covering body, hair over eyes, one eye visible, small hands, barefoot, light green aura, glowing aura, aura around body, power up, shouting, wide stance, fists clenched, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: small aura flaring up
2: aura growing
3: large aura
4: huge aura pulsing
```

### kortopi_ken

2 frames · 1024×1024 each · join into `art/raw/kortopi_ken.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kortopi, hunter x hunter, 1boy, very short, round body, very long hair, grey hair, hair covering body, hair over eyes, one eye visible, small hands, barefoot, thin light green aura covering whole body, glowing outline, guarding, arms crossed in front, calm expression, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: steady aura
2: aura flickering slightly
```

### kortopi_ko

6 frames · 1024×1024 each · join into `art/raw/kortopi_ko.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kortopi, hunter x hunter, 1boy, very short, round body, very long hair, grey hair, hair covering body, hair over eyes, one eye visible, small hands, barefoot, gallery strike, light green aura, ko, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: gathering aura
2: glowing hand
3: stepping
4: strike
5: blinding flash
6: recovering
```

### kortopi_hatsu

4 frames · 1024×1024 each · join into `art/raw/kortopi_hatsu.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kortopi, hunter x hunter, 1boy, very short, round body, very long hair, grey hair, hair covering body, hair over eyes, one eye visible, small hands, barefoot, gallery fake copies, glowing hand, copies of himself appearing, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: raising hand
2: glowing
3: copies appearing
4: copies standing beside him
```

### kortopi_max_hatsu

5 frames · 1024×1024 each · join into `art/raw/kortopi_max_hatsu.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kortopi, hunter x hunter, 1boy, very short, round body, very long hair, grey hair, hair covering body, hair over eyes, one eye visible, small hands, barefoot, gallery fake mass copies, many copies, huge light green aura, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: raising hand
2: glowing
3: many copies appearing
4: copies rushing forward
5: copies vanishing
```

### kortopi_win

6 frames · 1024×1024 each · join into `art/raw/kortopi_win.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kortopi, hunter x hunter, 1boy, very short, round body, very long hair, grey hair, hair covering body, hair over eyes, one eye visible, small hands, barefoot, small happy hop, small hands raised, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: starting the victory pose
2: moving into the victory pose
3: victory pose
4: victory pose, held
5: victory pose, small movement
6: victory pose, held
```

### kortopi_portrait

Single image · 832×1216 (crop to 2:3) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kortopi, hunter x hunter, 1boy, very short, round body, very long hair, grey hair, hair covering body, hair over eyes, one eye visible, small hands, barefoot, upper body, portrait, head and shoulders, three-quarter view, turned to the right, looking at viewer, confident expression, simple background, (grey background:1.2)
```

### kortopi_face_icon

Single image · 1024×1024 (shrink to 32×24) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kortopi, hunter x hunter, 1boy, very short, round body, very long hair, grey hair, hair covering body, hair over eyes, one eye visible, small hands, barefoot, face, close-up, portrait, head only, three-quarter view, turned to the right, determined expression, bold simple shapes, simple background, (grey background:1.2)
```

### kortopi_hatsu_cutin

Single image · 1536×640 (crop to 13:5) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kortopi, hunter x hunter, 1boy, very short, round body, very long hair, grey hair, hair covering body, hair over eyes, one eye visible, small hands, barefoot, close-up, face focus, intense eyes, shouting, light green aura, blazing aura, speed lines, dramatic lighting, dynamic angle, emphasis lines, wide shot banner
```

---

## Kalluto

Character tags used in every Kalluto prompt:

```
kalluto zoldyck, hunter x hunter, 1boy, androgynous, male child, black hair, bob cut, hime cut, calm expression, purple kimono, patterned kimono, geta, holding paper fan, folding fan, short, slim
```

Aura colour: **pale lilac**.

### kalluto_ref_sheet

Single image · 1344×768 · use the **sheet** negative

Make this first. Use it as the IPAdapter reference image for every other piece of this character.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kalluto zoldyck, hunter x hunter, 1boy, androgynous, male child, black hair, bob cut, hime cut, calm expression, purple kimono, patterned kimono, geta, holding paper fan, folding fan, short, slim, character sheet, reference sheet, multiple views, (front view, side view, back view, three-quarter view:1.1), standing, neutral pose, full body, same character, simple background, white background
```

### kalluto_idle

6 frames · 1024×1024 each · join into `art/raw/kalluto_idle.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kalluto zoldyck, hunter x hunter, 1boy, androgynous, male child, black hair, bob cut, hime cut, calm expression, purple kimono, patterned kimono, geta, holding paper fan, folding fan, short, slim, elegant stance, open fan held in front, calm expression, standing, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: neutral
2: breathing in, shoulders rising slightly
3: shoulders raised
4: breathing out
5: shoulders lowering
6: settling back
```

### kalluto_walk

8 frames · 1024×1024 each · join into `art/raw/kalluto_walk.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kalluto zoldyck, hunter x hunter, 1boy, androgynous, male child, black hair, bob cut, hime cut, calm expression, purple kimono, patterned kimono, geta, holding paper fan, folding fan, short, slim, walking forward, fighting stance, guard up, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: walk cycle, right foot forward, contact
2: walk cycle, weight down on right foot
3: walk cycle, legs passing
4: walk cycle, rising on right foot
5: walk cycle, left foot forward, contact
6: walk cycle, weight down on left foot
7: walk cycle, legs passing
8: walk cycle, rising on left foot
```

### kalluto_dash

6 frames · 1024×1024 each · join into `art/raw/kalluto_dash.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kalluto zoldyck, hunter x hunter, 1boy, androgynous, male child, black hair, bob cut, hime cut, calm expression, purple kimono, patterned kimono, geta, holding paper fan, folding fan, short, slim, running, dashing forward, leaning forward, motion lines, speed lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: run cycle, right foot pushing off
2: run cycle, both feet off the ground
3: run cycle, left foot landing
4: run cycle, left foot pushing off
5: run cycle, both feet off the ground
6: run cycle, right foot landing
```

### kalluto_jump

5 frames · 1024×1024 each · join into `art/raw/kalluto_jump.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kalluto zoldyck, hunter x hunter, 1boy, androgynous, male child, black hair, bob cut, hime cut, calm expression, purple kimono, patterned kimono, geta, holding paper fan, folding fan, short, slim, jumping, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching, about to jump
2: leaving the ground, legs extending
3: rising, knees tucked, midair
4: peak of the jump, midair
5: falling, legs extended toward the ground, midair
```

### kalluto_crouch

3 frames · 1024×1024 each · join into `art/raw/kalluto_crouch.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kalluto zoldyck, hunter x hunter, 1boy, androgynous, male child, black hair, bob cut, hime cut, calm expression, purple kimono, patterned kimono, geta, holding paper fan, folding fan, short, slim, crouching, fighting stance, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: standing, starting to crouch
2: half crouch, knees bending
3: squatting, low crouching fighting stance, guard up
```

### kalluto_block

4 frames · 1024×1024 each · join into `art/raw/kalluto_block.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kalluto zoldyck, hunter x hunter, 1boy, androgynous, male child, black hair, bob cut, hime cut, calm expression, purple kimono, patterned kimono, geta, holding paper fan, folding fan, short, slim, guarding, blocking, bracing, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: standing, forearms crossed in front of face
2: standing, forearms crossed in front of face, leaning back slightly
3: crouching, arms covering head
4: crouching, arms covering head, leaning back slightly
```

### kalluto_hit

4 frames · 1024×1024 each · join into `art/raw/kalluto_hit.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kalluto zoldyck, hunter x hunter, 1boy, androgynous, male child, black hair, bob cut, hime cut, calm expression, purple kimono, patterned kimono, geta, holding paper fan, folding fan, short, slim, getting hit, pained expression, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: head snapping back, hit in the face
2: hunched over, hit in the stomach
3: staggering, leaning far back, heavy hit
4: crouching, flinching
```

### kalluto_knockdown

7 frames · 1024×1024 each · join into `art/raw/kalluto_knockdown.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kalluto zoldyck, hunter x hunter, 1boy, androgynous, male child, black hair, bob cut, hime cut, calm expression, purple kimono, patterned kimono, geta, holding paper fan, folding fan, short, slim, knocked down, pained expression, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: launched backward, midair, body arched
2: falling backward, midair, head toward the left
3: hitting the ground, bouncing, impact dust
4: lying on back, on the ground, head toward the left
5: pushing up from the ground
6: kneeling on one knee
7: standing up
```

### kalluto_light_combo

9 frames · 1024×1024 each · join into `art/raw/kalluto_light_combo.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kalluto zoldyck, hunter x hunter, 1boy, androgynous, male child, black hair, bob cut, hime cut, calm expression, purple kimono, patterned kimono, geta, holding paper fan, folding fan, short, slim, attacking, fighting, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: tapping with closed fan, wind-up
2: tapping with closed fan, motion lines, impact
3: recovering, returning to fighting stance
4: slashing with open fan, wind-up
5: slashing with open fan, motion lines, impact
6: recovering, returning to fighting stance
7: spin kick, wind-up
8: spin kick, motion lines, impact
9: recovering, returning to fighting stance
```

### kalluto_heavy

10 frames · 1024×1024 each · join into `art/raw/kalluto_heavy.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kalluto zoldyck, hunter x hunter, 1boy, androgynous, male child, black hair, bob cut, hime cut, calm expression, purple kimono, patterned kimono, geta, holding paper fan, folding fan, short, slim, attacking, fighting, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: anticipation, leaning back
2: sweeping fan, big wind-up
3: sweeping fan, motion lines, impact flash
4: sweeping fan, follow-through
5: recovering, returning to fighting stance
6: crouching, ready to spring up
7: rising fan slash, jumping, starting to rise
8: rising fan slash, jumping, midair, rising, motion lines
9: peak of the jump, midair
10: falling, midair
```

### kalluto_heavy_forward

6 frames · 1024×1024 each · join into `art/raw/kalluto_heavy_forward.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kalluto zoldyck, hunter x hunter, 1boy, androgynous, male child, black hair, bob cut, hime cut, calm expression, purple kimono, patterned kimono, geta, holding paper fan, folding fan, short, slim, attacking, lunging forward, long reach, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: anticipation, leaning back
2: stepping forward, fan slash, long reach, wind-up
3: stepping forward, fan slash, long reach, stepping in
4: stepping forward, fan slash, long reach, motion lines, impact flash
5: stepping forward, fan slash, long reach, follow-through
6: recovering, returning to fighting stance
```

### kalluto_crouch_attacks

9 frames · 1024×1024 each · join into `art/raw/kalluto_crouch_attacks.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kalluto zoldyck, hunter x hunter, 1boy, androgynous, male child, black hair, bob cut, hime cut, calm expression, purple kimono, patterned kimono, geta, holding paper fan, folding fan, short, slim, crouching, attacking, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching, low fan slash, wind-up
2: crouching, low fan slash, motion lines, impact
3: crouching, low fan slash, follow-through
4: recovering, returning to fighting stance
5: anticipation, leaning back
6: crouching, low sweep along the floor, big wind-up
7: crouching, low sweep along the floor, motion lines, impact flash
8: crouching, low sweep along the floor, follow-through
9: recovering, returning to fighting stance
```

### kalluto_air_attacks

8 frames · 1024×1024 each · join into `art/raw/kalluto_air_attacks.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kalluto zoldyck, hunter x hunter, 1boy, androgynous, male child, black hair, bob cut, hime cut, calm expression, purple kimono, patterned kimono, geta, holding paper fan, folding fan, short, slim, midair, jumping, attacking, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: midair, fan slash, wind-up
2: midair, fan slash, motion lines, impact
3: midair, fan slash, follow-through
4: recovering, returning to fighting stance, midair
5: midair, falling fan slash, slashing downward, wind-up
6: midair, falling fan slash, slashing downward, motion lines, impact
7: midair, falling fan slash, slashing downward, follow-through
8: recovering, returning to fighting stance, midair
```

### kalluto_paper_shower

4 frames · 1024×1024 each · join into `art/raw/kalluto_paper_shower.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kalluto zoldyck, hunter x hunter, 1boy, androgynous, male child, black hair, bob cut, hime cut, calm expression, purple kimono, patterned kimono, geta, holding paper fan, folding fan, short, slim, paper confetti, paper pieces flying, folding fan, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: raising fan
2: swinging fan
3: paper pieces flying forward
4: fan lowered
```

### kalluto_paper_shower_projectile

4 frames · 1024×1024 each · join into `art/raw/kalluto_paper_shower_projectile.png` · use the **effect** negative

The effect alone, flying right and looping. Keep it the same size in every frame.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, no humans, visual effect, game sprite, swarm of paper pieces, paper confetti, flying right, pale lilac glow, centered, simple background, (grey background:1.2)
```

Frames:

```
1: paper swarm tight
2: paper swarm spreading
3: paper swarm swirling
4: paper swarm wide
```

### kalluto_fan_cutter

5 frames · 1024×1024 each · join into `art/raw/kalluto_fan_cutter.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kalluto zoldyck, hunter x hunter, 1boy, androgynous, male child, black hair, bob cut, hime cut, calm expression, purple kimono, patterned kimono, geta, holding paper fan, folding fan, short, slim, fan slash, sharp paper, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: fan drawn back
2: stepping
3: slashing
4: follow-through
5: recovering
```

### kalluto_paper_spiral

5 frames · 1024×1024 each · join into `art/raw/kalluto_paper_spiral.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kalluto zoldyck, hunter x hunter, 1boy, androgynous, male child, black hair, bob cut, hime cut, calm expression, purple kimono, patterned kimono, geta, holding paper fan, folding fan, short, slim, paper spiral, swirling paper, rising, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching, fan raised
2: paper swirling
3: rising in paper spiral
4: peak
5: falling
```

### kalluto_grab

6 frames · 1024×1024 each · join into `art/raw/kalluto_grab.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kalluto zoldyck, hunter x hunter, 1boy, androgynous, male child, black hair, bob cut, hime cut, calm expression, purple kimono, patterned kimono, geta, holding paper fan, folding fan, short, slim, grabbing, throwing, solo, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: reaching forward with both hands
2: hands clenched forward, gripping
3: pulling in, leaning back
4: lifting, twisting the body
5: throwing forward with both arms, big swing
6: follow-through, arms extended forward
```

### kalluto_dizzy

4 frames · 1024×1024 each · join into `art/raw/kalluto_dizzy.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kalluto zoldyck, hunter x hunter, 1boy, androgynous, male child, black hair, bob cut, hime cut, calm expression, purple kimono, patterned kimono, geta, holding paper fan, folding fan, short, slim, dizzy, dazed, @_@, swirly eyes, wobbly legs, arms hanging, small stars circling head, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: swaying left
2: swaying upright
3: swaying right
4: swaying upright
```

### kalluto_ren

4 frames · 1024×1024 each · join into `art/raw/kalluto_ren.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kalluto zoldyck, hunter x hunter, 1boy, androgynous, male child, black hair, bob cut, hime cut, calm expression, purple kimono, patterned kimono, geta, holding paper fan, folding fan, short, slim, pale lilac aura, glowing aura, aura around body, power up, shouting, wide stance, fists clenched, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: small aura flaring up
2: aura growing
3: large aura
4: huge aura pulsing
```

### kalluto_ken

2 frames · 1024×1024 each · join into `art/raw/kalluto_ken.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kalluto zoldyck, hunter x hunter, 1boy, androgynous, male child, black hair, bob cut, hime cut, calm expression, purple kimono, patterned kimono, geta, holding paper fan, folding fan, short, slim, thin pale lilac aura covering whole body, glowing outline, guarding, arms crossed in front, calm expression, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: steady aura
2: aura flickering slightly
```

### kalluto_ko

6 frames · 1024×1024 each · join into `art/raw/kalluto_ko.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kalluto zoldyck, hunter x hunter, 1boy, androgynous, male child, black hair, bob cut, hime cut, calm expression, purple kimono, patterned kimono, geta, holding paper fan, folding fan, short, slim, fan cut, pale lilac aura, ko, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: gathering aura into fan
2: fan glowing
3: stepping forward
4: devastating fan slash
5: blinding flash
6: recovering
```

### kalluto_hatsu

4 frames · 1024×1024 each · join into `art/raw/kalluto_hatsu.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kalluto zoldyck, hunter x hunter, 1boy, androgynous, male child, black hair, bob cut, hime cut, calm expression, purple kimono, patterned kimono, geta, holding paper fan, folding fan, short, slim, dancing paper, swirling paper pieces, folding fan, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: raising fan
2: paper rising
3: paper dancing
4: paper swirling forward
```

### kalluto_max_hatsu

5 frames · 1024×1024 each · join into `art/raw/kalluto_max_hatsu.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kalluto zoldyck, hunter x hunter, 1boy, androgynous, male child, black hair, bob cut, hime cut, calm expression, purple kimono, patterned kimono, geta, holding paper fan, folding fan, short, slim, paper storm, huge storm of paper, huge pale lilac aura, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: raising fan
2: paper rising
3: paper storm
4: storm surging forward
5: paper settling
```

### kalluto_win

6 frames · 1024×1024 each · join into `art/raw/kalluto_win.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kalluto zoldyck, hunter x hunter, 1boy, androgynous, male child, black hair, bob cut, hime cut, calm expression, purple kimono, patterned kimono, geta, holding paper fan, folding fan, short, slim, fan covering mouth, small bow, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: starting the victory pose
2: moving into the victory pose
3: victory pose
4: victory pose, held
5: victory pose, small movement
6: victory pose, held
```

### kalluto_portrait

Single image · 832×1216 (crop to 2:3) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kalluto zoldyck, hunter x hunter, 1boy, androgynous, male child, black hair, bob cut, hime cut, calm expression, purple kimono, patterned kimono, geta, holding paper fan, folding fan, short, slim, upper body, portrait, head and shoulders, three-quarter view, turned to the right, looking at viewer, confident expression, simple background, (grey background:1.2)
```

### kalluto_face_icon

Single image · 1024×1024 (shrink to 32×24) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kalluto zoldyck, hunter x hunter, 1boy, androgynous, male child, black hair, bob cut, hime cut, calm expression, purple kimono, patterned kimono, geta, holding paper fan, folding fan, short, slim, face, close-up, portrait, head only, three-quarter view, turned to the right, determined expression, bold simple shapes, simple background, (grey background:1.2)
```

### kalluto_hatsu_cutin

Single image · 1536×640 (crop to 13:5) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, kalluto zoldyck, hunter x hunter, 1boy, androgynous, male child, black hair, bob cut, hime cut, calm expression, purple kimono, patterned kimono, geta, holding paper fan, folding fan, short, slim, close-up, face focus, intense eyes, shouting, pale lilac aura, blazing aura, speed lines, dramatic lighting, dynamic angle, emphasis lines, wide shot banner
```

---

## Neferpitou

Character tags used in every Neferpitou prompt:

```
neferpitou, hunter x hunter, chimera ant, androgynous, cat ears, cat tail, white hair, short hair, wavy hair, red eyes, white shirt, dark shorts, slim, agile
```

Aura colour: **deep purple**.

### pitou_ref_sheet

Single image · 1344×768 · use the **sheet** negative

Make this first. Use it as the IPAdapter reference image for every other piece of this character.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, neferpitou, hunter x hunter, chimera ant, androgynous, cat ears, cat tail, white hair, short hair, wavy hair, red eyes, white shirt, dark shorts, slim, agile, character sheet, reference sheet, multiple views, (front view, side view, back view, three-quarter view:1.1), standing, neutral pose, full body, same character, simple background, white background
```

### pitou_idle

6 frames · 1024×1024 each · join into `art/raw/pitou_idle.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, neferpitou, hunter x hunter, chimera ant, androgynous, cat ears, cat tail, white hair, short hair, wavy hair, red eyes, white shirt, dark shorts, slim, agile, cat-like crouching stance, claws out, tail raised, playful grin, standing, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: neutral
2: breathing in, shoulders rising slightly
3: shoulders raised
4: breathing out
5: shoulders lowering
6: settling back
```

### pitou_walk

8 frames · 1024×1024 each · join into `art/raw/pitou_walk.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, neferpitou, hunter x hunter, chimera ant, androgynous, cat ears, cat tail, white hair, short hair, wavy hair, red eyes, white shirt, dark shorts, slim, agile, walking forward, fighting stance, guard up, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: walk cycle, right foot forward, contact
2: walk cycle, weight down on right foot
3: walk cycle, legs passing
4: walk cycle, rising on right foot
5: walk cycle, left foot forward, contact
6: walk cycle, weight down on left foot
7: walk cycle, legs passing
8: walk cycle, rising on left foot
```

### pitou_dash

6 frames · 1024×1024 each · join into `art/raw/pitou_dash.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, neferpitou, hunter x hunter, chimera ant, androgynous, cat ears, cat tail, white hair, short hair, wavy hair, red eyes, white shirt, dark shorts, slim, agile, running, dashing forward, leaning forward, motion lines, speed lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: run cycle, right foot pushing off
2: run cycle, both feet off the ground
3: run cycle, left foot landing
4: run cycle, left foot pushing off
5: run cycle, both feet off the ground
6: run cycle, right foot landing
```

### pitou_jump

5 frames · 1024×1024 each · join into `art/raw/pitou_jump.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, neferpitou, hunter x hunter, chimera ant, androgynous, cat ears, cat tail, white hair, short hair, wavy hair, red eyes, white shirt, dark shorts, slim, agile, jumping, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching, about to jump
2: leaving the ground, legs extending
3: rising, knees tucked, midair
4: peak of the jump, midair
5: falling, legs extended toward the ground, midair
```

### pitou_crouch

3 frames · 1024×1024 each · join into `art/raw/pitou_crouch.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, neferpitou, hunter x hunter, chimera ant, androgynous, cat ears, cat tail, white hair, short hair, wavy hair, red eyes, white shirt, dark shorts, slim, agile, crouching, fighting stance, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: standing, starting to crouch
2: half crouch, knees bending
3: squatting, low crouching fighting stance, guard up
```

### pitou_block

4 frames · 1024×1024 each · join into `art/raw/pitou_block.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, neferpitou, hunter x hunter, chimera ant, androgynous, cat ears, cat tail, white hair, short hair, wavy hair, red eyes, white shirt, dark shorts, slim, agile, guarding, blocking, bracing, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: standing, forearms crossed in front of face
2: standing, forearms crossed in front of face, leaning back slightly
3: crouching, arms covering head
4: crouching, arms covering head, leaning back slightly
```

### pitou_hit

4 frames · 1024×1024 each · join into `art/raw/pitou_hit.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, neferpitou, hunter x hunter, chimera ant, androgynous, cat ears, cat tail, white hair, short hair, wavy hair, red eyes, white shirt, dark shorts, slim, agile, getting hit, pained expression, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: head snapping back, hit in the face
2: hunched over, hit in the stomach
3: staggering, leaning far back, heavy hit
4: crouching, flinching
```

### pitou_knockdown

7 frames · 1024×1024 each · join into `art/raw/pitou_knockdown.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, neferpitou, hunter x hunter, chimera ant, androgynous, cat ears, cat tail, white hair, short hair, wavy hair, red eyes, white shirt, dark shorts, slim, agile, knocked down, pained expression, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: launched backward, midair, body arched
2: falling backward, midair, head toward the left
3: hitting the ground, bouncing, impact dust
4: lying on back, on the ground, head toward the left
5: pushing up from the ground
6: kneeling on one knee
7: standing up
```

### pitou_light_combo

9 frames · 1024×1024 each · join into `art/raw/pitou_light_combo.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, neferpitou, hunter x hunter, chimera ant, androgynous, cat ears, cat tail, white hair, short hair, wavy hair, red eyes, white shirt, dark shorts, slim, agile, attacking, fighting, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: claw jab, clawed hand, wind-up
2: claw jab, clawed hand, motion lines, impact
3: recovering, returning to fighting stance
4: claw swipe, slashing, wind-up
5: claw swipe, slashing, motion lines, impact
6: recovering, returning to fighting stance
7: spinning kick, wind-up
8: spinning kick, motion lines, impact
9: recovering, returning to fighting stance
```

### pitou_heavy

10 frames · 1024×1024 each · join into `art/raw/pitou_heavy.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, neferpitou, hunter x hunter, chimera ant, androgynous, cat ears, cat tail, white hair, short hair, wavy hair, red eyes, white shirt, dark shorts, slim, agile, attacking, fighting, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: anticipation, leaning back
2: double claw slash, both hands, big wind-up
3: double claw slash, both hands, motion lines, impact flash
4: double claw slash, both hands, follow-through
5: recovering, returning to fighting stance
6: crouching, ready to spring up
7: rising claw slash, jumping upward, starting to rise
8: rising claw slash, jumping upward, midair, rising, motion lines
9: peak of the jump, midair
10: falling, midair
```

### pitou_heavy_forward

6 frames · 1024×1024 each · join into `art/raw/pitou_heavy_forward.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, neferpitou, hunter x hunter, chimera ant, androgynous, cat ears, cat tail, white hair, short hair, wavy hair, red eyes, white shirt, dark shorts, slim, agile, attacking, lunging forward, long reach, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: anticipation, leaning back
2: lunging forward, claw slash, long reach, wind-up
3: lunging forward, claw slash, long reach, stepping in
4: lunging forward, claw slash, long reach, motion lines, impact flash
5: lunging forward, claw slash, long reach, follow-through
6: recovering, returning to fighting stance
```

### pitou_crouch_attacks

9 frames · 1024×1024 each · join into `art/raw/pitou_crouch_attacks.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, neferpitou, hunter x hunter, chimera ant, androgynous, cat ears, cat tail, white hair, short hair, wavy hair, red eyes, white shirt, dark shorts, slim, agile, crouching, attacking, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching, low claw swipe, wind-up
2: crouching, low claw swipe, motion lines, impact
3: crouching, low claw swipe, follow-through
4: recovering, returning to fighting stance
5: anticipation, leaning back
6: crouching, tail sweep along the floor, big wind-up
7: crouching, tail sweep along the floor, motion lines, impact flash
8: crouching, tail sweep along the floor, follow-through
9: recovering, returning to fighting stance
```

### pitou_air_attacks

8 frames · 1024×1024 each · join into `art/raw/pitou_air_attacks.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, neferpitou, hunter x hunter, chimera ant, androgynous, cat ears, cat tail, white hair, short hair, wavy hair, red eyes, white shirt, dark shorts, slim, agile, midair, jumping, attacking, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: midair, claw slash, wind-up
2: midair, claw slash, motion lines, impact
3: midair, claw slash, follow-through
4: recovering, returning to fighting stance, midair
5: midair, diving kick, kicking downward, wind-up
6: midair, diving kick, kicking downward, motion lines, impact
7: midair, diving kick, kicking downward, follow-through
8: recovering, returning to fighting stance, midair
```

### pitou_claw_lunge

5 frames · 1024×1024 each · join into `art/raw/pitou_claw_lunge.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, neferpitou, hunter x hunter, chimera ant, androgynous, cat ears, cat tail, white hair, short hair, wavy hair, red eyes, white shirt, dark shorts, slim, agile, claw slash, lunging, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching, claws out
2: lunging forward
3: claw slash
4: follow-through
5: landing
```

### pitou_pounce

5 frames · 1024×1024 each · join into `art/raw/pitou_pounce.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, neferpitou, hunter x hunter, chimera ant, androgynous, cat ears, cat tail, white hair, short hair, wavy hair, red eyes, white shirt, dark shorts, slim, agile, pouncing, cat-like leap, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching low, tail raised
2: leaping
3: midair pounce
4: landing claws first
5: recovering
```

### pitou_rising_claw

5 frames · 1024×1024 each · join into `art/raw/pitou_rising_claw.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, neferpitou, hunter x hunter, chimera ant, androgynous, cat ears, cat tail, white hair, short hair, wavy hair, red eyes, white shirt, dark shorts, slim, agile, rising claw slash, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching
2: jumping, slashing upward
3: rising, midair
4: peak
5: falling, midair
```

### pitou_grab

6 frames · 1024×1024 each · join into `art/raw/pitou_grab.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, neferpitou, hunter x hunter, chimera ant, androgynous, cat ears, cat tail, white hair, short hair, wavy hair, red eyes, white shirt, dark shorts, slim, agile, grabbing, throwing, solo, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: reaching forward with both hands
2: hands clenched forward, gripping
3: pulling in, leaning back
4: lifting, twisting the body
5: throwing forward with both arms, big swing
6: follow-through, arms extended forward
```

### pitou_dizzy

4 frames · 1024×1024 each · join into `art/raw/pitou_dizzy.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, neferpitou, hunter x hunter, chimera ant, androgynous, cat ears, cat tail, white hair, short hair, wavy hair, red eyes, white shirt, dark shorts, slim, agile, dizzy, dazed, @_@, swirly eyes, wobbly legs, arms hanging, small stars circling head, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: swaying left
2: swaying upright
3: swaying right
4: swaying upright
```

### pitou_ren

4 frames · 1024×1024 each · join into `art/raw/pitou_ren.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, neferpitou, hunter x hunter, chimera ant, androgynous, cat ears, cat tail, white hair, short hair, wavy hair, red eyes, white shirt, dark shorts, slim, agile, deep purple aura, glowing aura, aura around body, power up, shouting, wide stance, fists clenched, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: small aura flaring up
2: aura growing
3: large aura
4: huge aura pulsing
```

### pitou_ken

2 frames · 1024×1024 each · join into `art/raw/pitou_ken.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, neferpitou, hunter x hunter, chimera ant, androgynous, cat ears, cat tail, white hair, short hair, wavy hair, red eyes, white shirt, dark shorts, slim, agile, thin deep purple aura covering whole body, glowing outline, guarding, arms crossed in front, calm expression, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: steady aura
2: aura flickering slightly
```

### pitou_ko

6 frames · 1024×1024 each · join into `art/raw/pitou_ko.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, neferpitou, hunter x hunter, chimera ant, androgynous, cat ears, cat tail, white hair, short hair, wavy hair, red eyes, white shirt, dark shorts, slim, agile, cat strike, deep purple aura, ko, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: gathering aura into claws
2: claws glowing
3: lunging
4: devastating claw strike
5: blinding flash
6: recovering
```

### pitou_hatsu

4 frames · 1024×1024 each · join into `art/raw/pitou_hatsu.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, neferpitou, hunter x hunter, chimera ant, androgynous, cat ears, cat tail, white hair, short hair, wavy hair, red eyes, white shirt, dark shorts, slim, agile, doctor blythe, large puppet doctor with stitched face behind, connected by thread to tail, deep purple aura, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: kneeling
2: puppet doctor appearing
3: puppet doctor looming
4: puppet reaching forward
```

### pitou_max_hatsu

6 frames · 1024×1024 each · join into `art/raw/pitou_max_hatsu.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, neferpitou, hunter x hunter, chimera ant, androgynous, cat ears, cat tail, white hair, short hair, wavy hair, red eyes, white shirt, dark shorts, slim, agile, terpsichora, ballerina puppet behind, controlling the body, deep purple aura, huge aura, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching
2: ballerina puppet appearing
3: puppet controlling body
4: explosive leap
5: devastating strike
6: landing
```

### pitou_win

6 frames · 1024×1024 each · join into `art/raw/pitou_win.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, neferpitou, hunter x hunter, chimera ant, androgynous, cat ears, cat tail, white hair, short hair, wavy hair, red eyes, white shirt, dark shorts, slim, agile, stretching like a cat, playful grin, tail swaying, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: starting the victory pose
2: moving into the victory pose
3: victory pose
4: victory pose, held
5: victory pose, small movement
6: victory pose, held
```

### pitou_portrait

Single image · 832×1216 (crop to 2:3) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, neferpitou, hunter x hunter, chimera ant, androgynous, cat ears, cat tail, white hair, short hair, wavy hair, red eyes, white shirt, dark shorts, slim, agile, upper body, portrait, head and shoulders, three-quarter view, turned to the right, looking at viewer, confident expression, simple background, (grey background:1.2)
```

### pitou_face_icon

Single image · 1024×1024 (shrink to 32×24) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, neferpitou, hunter x hunter, chimera ant, androgynous, cat ears, cat tail, white hair, short hair, wavy hair, red eyes, white shirt, dark shorts, slim, agile, face, close-up, portrait, head only, three-quarter view, turned to the right, determined expression, bold simple shapes, simple background, (grey background:1.2)
```

### pitou_hatsu_cutin

Single image · 1536×640 (crop to 13:5) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, neferpitou, hunter x hunter, chimera ant, androgynous, cat ears, cat tail, white hair, short hair, wavy hair, red eyes, white shirt, dark shorts, slim, agile, close-up, face focus, intense eyes, shouting, deep purple aura, blazing aura, speed lines, dramatic lighting, dynamic angle, emphasis lines, wide shot banner
```

---

## Shaiapouf

Character tags used in every Shaiapouf prompt:

```
shaiapouf, hunter x hunter, chimera ant, 1boy, tall, blonde hair, long hair, wavy hair, antennae, insect wings, butterfly wings, white suit, slender
```

Aura colour: **pale pink**.

### pouf_ref_sheet

Single image · 1344×768 · use the **sheet** negative

Make this first. Use it as the IPAdapter reference image for every other piece of this character.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shaiapouf, hunter x hunter, chimera ant, 1boy, tall, blonde hair, long hair, wavy hair, antennae, insect wings, butterfly wings, white suit, slender, character sheet, reference sheet, multiple views, (front view, side view, back view, three-quarter view:1.1), standing, neutral pose, full body, same character, simple background, white background
```

### pouf_idle

6 frames · 1024×1024 each · join into `art/raw/pouf_idle.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shaiapouf, hunter x hunter, chimera ant, 1boy, tall, blonde hair, long hair, wavy hair, antennae, insect wings, butterfly wings, white suit, slender, elegant upright stance, wings half spread, hand on chest, standing, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: neutral
2: breathing in, shoulders rising slightly
3: shoulders raised
4: breathing out
5: shoulders lowering
6: settling back
```

### pouf_walk

8 frames · 1024×1024 each · join into `art/raw/pouf_walk.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shaiapouf, hunter x hunter, chimera ant, 1boy, tall, blonde hair, long hair, wavy hair, antennae, insect wings, butterfly wings, white suit, slender, walking forward, fighting stance, guard up, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: walk cycle, right foot forward, contact
2: walk cycle, weight down on right foot
3: walk cycle, legs passing
4: walk cycle, rising on right foot
5: walk cycle, left foot forward, contact
6: walk cycle, weight down on left foot
7: walk cycle, legs passing
8: walk cycle, rising on left foot
```

### pouf_dash

6 frames · 1024×1024 each · join into `art/raw/pouf_dash.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shaiapouf, hunter x hunter, chimera ant, 1boy, tall, blonde hair, long hair, wavy hair, antennae, insect wings, butterfly wings, white suit, slender, running, dashing forward, leaning forward, motion lines, speed lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: run cycle, right foot pushing off
2: run cycle, both feet off the ground
3: run cycle, left foot landing
4: run cycle, left foot pushing off
5: run cycle, both feet off the ground
6: run cycle, right foot landing
```

### pouf_jump

5 frames · 1024×1024 each · join into `art/raw/pouf_jump.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shaiapouf, hunter x hunter, chimera ant, 1boy, tall, blonde hair, long hair, wavy hair, antennae, insect wings, butterfly wings, white suit, slender, jumping, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching, about to jump
2: leaving the ground, legs extending
3: rising, knees tucked, midair
4: peak of the jump, midair
5: falling, legs extended toward the ground, midair
```

### pouf_crouch

3 frames · 1024×1024 each · join into `art/raw/pouf_crouch.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shaiapouf, hunter x hunter, chimera ant, 1boy, tall, blonde hair, long hair, wavy hair, antennae, insect wings, butterfly wings, white suit, slender, crouching, fighting stance, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: standing, starting to crouch
2: half crouch, knees bending
3: squatting, low crouching fighting stance, guard up
```

### pouf_block

4 frames · 1024×1024 each · join into `art/raw/pouf_block.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shaiapouf, hunter x hunter, chimera ant, 1boy, tall, blonde hair, long hair, wavy hair, antennae, insect wings, butterfly wings, white suit, slender, guarding, blocking, bracing, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: standing, forearms crossed in front of face
2: standing, forearms crossed in front of face, leaning back slightly
3: crouching, arms covering head
4: crouching, arms covering head, leaning back slightly
```

### pouf_hit

4 frames · 1024×1024 each · join into `art/raw/pouf_hit.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shaiapouf, hunter x hunter, chimera ant, 1boy, tall, blonde hair, long hair, wavy hair, antennae, insect wings, butterfly wings, white suit, slender, getting hit, pained expression, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: head snapping back, hit in the face
2: hunched over, hit in the stomach
3: staggering, leaning far back, heavy hit
4: crouching, flinching
```

### pouf_knockdown

7 frames · 1024×1024 each · join into `art/raw/pouf_knockdown.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shaiapouf, hunter x hunter, chimera ant, 1boy, tall, blonde hair, long hair, wavy hair, antennae, insect wings, butterfly wings, white suit, slender, knocked down, pained expression, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: launched backward, midair, body arched
2: falling backward, midair, head toward the left
3: hitting the ground, bouncing, impact dust
4: lying on back, on the ground, head toward the left
5: pushing up from the ground
6: kneeling on one knee
7: standing up
```

### pouf_light_combo

9 frames · 1024×1024 each · join into `art/raw/pouf_light_combo.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shaiapouf, hunter x hunter, chimera ant, 1boy, tall, blonde hair, long hair, wavy hair, antennae, insect wings, butterfly wings, white suit, slender, attacking, fighting, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: flicking wing forward, wind-up
2: flicking wing forward, motion lines, impact
3: recovering, returning to fighting stance
4: backhand slap, wind-up
5: backhand slap, motion lines, impact
6: recovering, returning to fighting stance
7: high kick, wind-up
8: high kick, motion lines, impact
9: recovering, returning to fighting stance
```

### pouf_heavy

10 frames · 1024×1024 each · join into `art/raw/pouf_heavy.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shaiapouf, hunter x hunter, chimera ant, 1boy, tall, blonde hair, long hair, wavy hair, antennae, insect wings, butterfly wings, white suit, slender, attacking, fighting, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: anticipation, leaning back
2: wing slash, big wind-up
3: wing slash, motion lines, impact flash
4: wing slash, follow-through
5: recovering, returning to fighting stance
6: crouching, ready to spring up
7: rising with wings, wing slash upward, starting to rise
8: rising with wings, wing slash upward, midair, rising, motion lines
9: peak of the jump, midair
10: falling, midair
```

### pouf_heavy_forward

6 frames · 1024×1024 each · join into `art/raw/pouf_heavy_forward.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shaiapouf, hunter x hunter, chimera ant, 1boy, tall, blonde hair, long hair, wavy hair, antennae, insect wings, butterfly wings, white suit, slender, attacking, lunging forward, long reach, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: anticipation, leaning back
2: gliding forward, wing slash, long reach, wind-up
3: gliding forward, wing slash, long reach, stepping in
4: gliding forward, wing slash, long reach, motion lines, impact flash
5: gliding forward, wing slash, long reach, follow-through
6: recovering, returning to fighting stance
```

### pouf_crouch_attacks

9 frames · 1024×1024 each · join into `art/raw/pouf_crouch_attacks.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shaiapouf, hunter x hunter, chimera ant, 1boy, tall, blonde hair, long hair, wavy hair, antennae, insect wings, butterfly wings, white suit, slender, crouching, attacking, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching, low kick, wind-up
2: crouching, low kick, motion lines, impact
3: crouching, low kick, follow-through
4: recovering, returning to fighting stance
5: anticipation, leaning back
6: leg sweep, crouching, leg extended along the floor, big wind-up
7: leg sweep, crouching, leg extended along the floor, motion lines, impact flash
8: leg sweep, crouching, leg extended along the floor, follow-through
9: recovering, returning to fighting stance
```

### pouf_air_attacks

8 frames · 1024×1024 each · join into `art/raw/pouf_air_attacks.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shaiapouf, hunter x hunter, chimera ant, 1boy, tall, blonde hair, long hair, wavy hair, antennae, insect wings, butterfly wings, white suit, slender, midair, jumping, attacking, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: midair, wing strike, wind-up
2: midair, wing strike, motion lines, impact
3: midair, wing strike, follow-through
4: recovering, returning to fighting stance, midair
5: midair, diving with wings, slashing downward, wind-up
6: midair, diving with wings, slashing downward, motion lines, impact
7: midair, diving with wings, slashing downward, follow-through
8: recovering, returning to fighting stance, midair
```

### pouf_beelzebub_swarm

4 frames · 1024×1024 each · join into `art/raw/pouf_beelzebub_swarm.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shaiapouf, hunter x hunter, chimera ant, 1boy, tall, blonde hair, long hair, wavy hair, antennae, insect wings, butterfly wings, white suit, slender, beelzebub, splitting into tiny winged clones, swarm, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: wings spread
2: body splitting into tiny clones
3: swarm flying forward
4: reforming
```

### pouf_beelzebub_swarm_projectile

4 frames · 1024×1024 each · join into `art/raw/pouf_beelzebub_swarm_projectile.png` · use the **effect** negative

The effect alone, flying right and looping. Keep it the same size in every frame.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, no humans, visual effect, game sprite, swarm of tiny winged clones, small flying fairy-like figures, flying right, centered, simple background, (grey background:1.2)
```

Frames:

```
1: swarm tight
2: swarm spreading
3: swarm swirling
4: swarm wide
```

### pouf_wing_dash

5 frames · 1024×1024 each · join into `art/raw/pouf_wing_dash.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shaiapouf, hunter x hunter, chimera ant, 1boy, tall, blonde hair, long hair, wavy hair, antennae, insect wings, butterfly wings, white suit, slender, flying dash, wings, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: wings spreading
2: dashing forward
3: wing slash
4: follow-through
5: landing
```

### pouf_spiritual_message_answer

5 frames · 1024×1024 each · join into `art/raw/pouf_spiritual_message_answer.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shaiapouf, hunter x hunter, chimera ant, 1boy, tall, blonde hair, long hair, wavy hair, antennae, insect wings, butterfly wings, white suit, slender, spiritual message, counterattack, glowing scale powder, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: guarding with wings
2: scale powder glowing
3: counter strike
4: follow-through
5: recovering
```

### pouf_rising_wings

5 frames · 1024×1024 each · join into `art/raw/pouf_rising_wings.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shaiapouf, hunter x hunter, chimera ant, 1boy, tall, blonde hair, long hair, wavy hair, antennae, insect wings, butterfly wings, white suit, slender, rising with wings, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching
2: wings beating
3: rising, wing slash, midair
4: peak
5: falling, midair
```

### pouf_spiritual_message

4 frames · 1024×1024 each · join into `art/raw/pouf_spiritual_message.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shaiapouf, hunter x hunter, chimera ant, 1boy, tall, blonde hair, long hair, wavy hair, antennae, insect wings, butterfly wings, white suit, slender, spiritual message, wings spread, glowing scale powder in the air, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: wings spreading
2: scale powder drifting
3: scale powder glowing
4: wings folding
```

### pouf_grab

6 frames · 1024×1024 each · join into `art/raw/pouf_grab.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shaiapouf, hunter x hunter, chimera ant, 1boy, tall, blonde hair, long hair, wavy hair, antennae, insect wings, butterfly wings, white suit, slender, grabbing, throwing, solo, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: reaching forward with both hands
2: hands clenched forward, gripping
3: pulling in, leaning back
4: lifting, twisting the body
5: throwing forward with both arms, big swing
6: follow-through, arms extended forward
```

### pouf_dizzy

4 frames · 1024×1024 each · join into `art/raw/pouf_dizzy.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shaiapouf, hunter x hunter, chimera ant, 1boy, tall, blonde hair, long hair, wavy hair, antennae, insect wings, butterfly wings, white suit, slender, dizzy, dazed, @_@, swirly eyes, wobbly legs, arms hanging, small stars circling head, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: swaying left
2: swaying upright
3: swaying right
4: swaying upright
```

### pouf_ren

4 frames · 1024×1024 each · join into `art/raw/pouf_ren.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shaiapouf, hunter x hunter, chimera ant, 1boy, tall, blonde hair, long hair, wavy hair, antennae, insect wings, butterfly wings, white suit, slender, pale pink aura, glowing aura, aura around body, power up, shouting, wide stance, fists clenched, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: small aura flaring up
2: aura growing
3: large aura
4: huge aura pulsing
```

### pouf_ken

2 frames · 1024×1024 each · join into `art/raw/pouf_ken.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shaiapouf, hunter x hunter, chimera ant, 1boy, tall, blonde hair, long hair, wavy hair, antennae, insect wings, butterfly wings, white suit, slender, thin pale pink aura covering whole body, glowing outline, guarding, arms crossed in front, calm expression, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: steady aura
2: aura flickering slightly
```

### pouf_ko

6 frames · 1024×1024 each · join into `art/raw/pouf_ko.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shaiapouf, hunter x hunter, chimera ant, 1boy, tall, blonde hair, long hair, wavy hair, antennae, insect wings, butterfly wings, white suit, slender, wing strike, pale pink aura, ko, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: gathering aura into wings
2: wings glowing
3: lunging
4: devastating wing slash
5: blinding flash
6: recovering
```

### pouf_hatsu

4 frames · 1024×1024 each · join into `art/raw/pouf_hatsu.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shaiapouf, hunter x hunter, chimera ant, 1boy, tall, blonde hair, long hair, wavy hair, antennae, insect wings, butterfly wings, white suit, slender, beelzebub clone strike, tiny clones, swarm attack, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: wings spread
2: splitting into clones
3: clones striking
4: reforming
```

### pouf_max_hatsu

7 frames · 1024×1024 each · join into `art/raw/pouf_max_hatsu.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shaiapouf, hunter x hunter, chimera ant, 1boy, tall, blonde hair, long hair, wavy hair, antennae, insect wings, butterfly wings, white suit, slender, cocoon of scales, glowing scale powder cocoon, huge pale pink aura, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: wings spread
2: scales scattering
3: scales swirling
4: cocoon forming
5: cocoon glowing
6: cocoon bursting
7: pose
```

### pouf_win

6 frames · 1024×1024 each · join into `art/raw/pouf_win.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shaiapouf, hunter x hunter, chimera ant, 1boy, tall, blonde hair, long hair, wavy hair, antennae, insect wings, butterfly wings, white suit, slender, wings spread wide, arms open, ecstatic expression, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: starting the victory pose
2: moving into the victory pose
3: victory pose
4: victory pose, held
5: victory pose, small movement
6: victory pose, held
```

### pouf_portrait

Single image · 832×1216 (crop to 2:3) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shaiapouf, hunter x hunter, chimera ant, 1boy, tall, blonde hair, long hair, wavy hair, antennae, insect wings, butterfly wings, white suit, slender, upper body, portrait, head and shoulders, three-quarter view, turned to the right, looking at viewer, confident expression, simple background, (grey background:1.2)
```

### pouf_face_icon

Single image · 1024×1024 (shrink to 32×24) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shaiapouf, hunter x hunter, chimera ant, 1boy, tall, blonde hair, long hair, wavy hair, antennae, insect wings, butterfly wings, white suit, slender, face, close-up, portrait, head only, three-quarter view, turned to the right, determined expression, bold simple shapes, simple background, (grey background:1.2)
```

### pouf_hatsu_cutin

Single image · 1536×640 (crop to 13:5) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, shaiapouf, hunter x hunter, chimera ant, 1boy, tall, blonde hair, long hair, wavy hair, antennae, insect wings, butterfly wings, white suit, slender, close-up, face focus, intense eyes, shouting, pale pink aura, blazing aura, speed lines, dramatic lighting, dynamic angle, emphasis lines, wide shot banner
```

---

## Youpi

Character tags used in every Youpi prompt:

```
menthuthuyoupi, hunter x hunter, chimera ant, 1boy, giant, huge, very broad, muscular, small eyes, big ears, wide mouth, heavy build
```

Aura colour: **red**.

### youpi_ref_sheet

Single image · 1344×768 · use the **sheet** negative

Make this first. Use it as the IPAdapter reference image for every other piece of this character.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, menthuthuyoupi, hunter x hunter, chimera ant, 1boy, giant, huge, very broad, muscular, small eyes, big ears, wide mouth, heavy build, character sheet, reference sheet, multiple views, (front view, side view, back view, three-quarter view:1.1), standing, neutral pose, full body, same character, simple background, white background
```

### youpi_idle

6 frames · 1024×1024 each · join into `art/raw/youpi_idle.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, menthuthuyoupi, hunter x hunter, chimera ant, 1boy, giant, huge, very broad, muscular, small eyes, big ears, wide mouth, heavy build, hulking stance, huge arms hanging low, hunched, standing, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: neutral
2: breathing in, shoulders rising slightly
3: shoulders raised
4: breathing out
5: shoulders lowering
6: settling back
```

### youpi_walk

8 frames · 1024×1024 each · join into `art/raw/youpi_walk.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, menthuthuyoupi, hunter x hunter, chimera ant, 1boy, giant, huge, very broad, muscular, small eyes, big ears, wide mouth, heavy build, walking forward, fighting stance, guard up, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: walk cycle, right foot forward, contact
2: walk cycle, weight down on right foot
3: walk cycle, legs passing
4: walk cycle, rising on right foot
5: walk cycle, left foot forward, contact
6: walk cycle, weight down on left foot
7: walk cycle, legs passing
8: walk cycle, rising on left foot
```

### youpi_dash

6 frames · 1024×1024 each · join into `art/raw/youpi_dash.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, menthuthuyoupi, hunter x hunter, chimera ant, 1boy, giant, huge, very broad, muscular, small eyes, big ears, wide mouth, heavy build, running, dashing forward, leaning forward, motion lines, speed lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: run cycle, right foot pushing off
2: run cycle, both feet off the ground
3: run cycle, left foot landing
4: run cycle, left foot pushing off
5: run cycle, both feet off the ground
6: run cycle, right foot landing
```

### youpi_jump

5 frames · 1024×1024 each · join into `art/raw/youpi_jump.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, menthuthuyoupi, hunter x hunter, chimera ant, 1boy, giant, huge, very broad, muscular, small eyes, big ears, wide mouth, heavy build, jumping, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching, about to jump
2: leaving the ground, legs extending
3: rising, knees tucked, midair
4: peak of the jump, midair
5: falling, legs extended toward the ground, midair
```

### youpi_crouch

3 frames · 1024×1024 each · join into `art/raw/youpi_crouch.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, menthuthuyoupi, hunter x hunter, chimera ant, 1boy, giant, huge, very broad, muscular, small eyes, big ears, wide mouth, heavy build, crouching, fighting stance, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: standing, starting to crouch
2: half crouch, knees bending
3: squatting, low crouching fighting stance, guard up
```

### youpi_block

4 frames · 1024×1024 each · join into `art/raw/youpi_block.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, menthuthuyoupi, hunter x hunter, chimera ant, 1boy, giant, huge, very broad, muscular, small eyes, big ears, wide mouth, heavy build, guarding, blocking, bracing, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: standing, forearms crossed in front of face
2: standing, forearms crossed in front of face, leaning back slightly
3: crouching, arms covering head
4: crouching, arms covering head, leaning back slightly
```

### youpi_hit

4 frames · 1024×1024 each · join into `art/raw/youpi_hit.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, menthuthuyoupi, hunter x hunter, chimera ant, 1boy, giant, huge, very broad, muscular, small eyes, big ears, wide mouth, heavy build, getting hit, pained expression, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: head snapping back, hit in the face
2: hunched over, hit in the stomach
3: staggering, leaning far back, heavy hit
4: crouching, flinching
```

### youpi_knockdown

7 frames · 1024×1024 each · join into `art/raw/youpi_knockdown.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, menthuthuyoupi, hunter x hunter, chimera ant, 1boy, giant, huge, very broad, muscular, small eyes, big ears, wide mouth, heavy build, knocked down, pained expression, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: launched backward, midair, body arched
2: falling backward, midair, head toward the left
3: hitting the ground, bouncing, impact dust
4: lying on back, on the ground, head toward the left
5: pushing up from the ground
6: kneeling on one knee
7: standing up
```

### youpi_light_combo

9 frames · 1024×1024 each · join into `art/raw/youpi_light_combo.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, menthuthuyoupi, hunter x hunter, chimera ant, 1boy, giant, huge, very broad, muscular, small eyes, big ears, wide mouth, heavy build, attacking, fighting, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: hammer jab, wind-up
2: hammer jab, motion lines, impact
3: recovering, returning to fighting stance
4: backfist, wind-up
5: backfist, motion lines, impact
6: recovering, returning to fighting stance
7: stomp, stomping, wind-up
8: stomp, stomping, motion lines, impact
9: recovering, returning to fighting stance
```

### youpi_heavy

10 frames · 1024×1024 each · join into `art/raw/youpi_heavy.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, menthuthuyoupi, hunter x hunter, chimera ant, 1boy, giant, huge, very broad, muscular, small eyes, big ears, wide mouth, heavy build, attacking, fighting, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: anticipation, leaning back
2: giant fist punch, big wind-up
3: giant fist punch, motion lines, impact flash
4: giant fist punch, follow-through
5: recovering, returning to fighting stance
6: crouching, ready to spring up
7: rising uppercut, fist raised high, starting to rise
8: rising uppercut, fist raised high, midair, rising, motion lines
9: peak of the jump, midair
10: falling, midair
```

### youpi_heavy_forward

6 frames · 1024×1024 each · join into `art/raw/youpi_heavy_forward.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, menthuthuyoupi, hunter x hunter, chimera ant, 1boy, giant, huge, very broad, muscular, small eyes, big ears, wide mouth, heavy build, attacking, lunging forward, long reach, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: anticipation, leaning back
2: charging forward, giant fist, long reach, wind-up
3: charging forward, giant fist, long reach, stepping in
4: charging forward, giant fist, long reach, motion lines, impact flash
5: charging forward, giant fist, long reach, follow-through
6: recovering, returning to fighting stance
```

### youpi_crouch_attacks

9 frames · 1024×1024 each · join into `art/raw/youpi_crouch_attacks.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, menthuthuyoupi, hunter x hunter, chimera ant, 1boy, giant, huge, very broad, muscular, small eyes, big ears, wide mouth, heavy build, crouching, attacking, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching, low punch, wind-up
2: crouching, low punch, motion lines, impact
3: crouching, low punch, follow-through
4: recovering, returning to fighting stance
5: anticipation, leaning back
6: ground pound, both fists slamming the floor, debris, big wind-up
7: ground pound, both fists slamming the floor, debris, motion lines, impact flash
8: ground pound, both fists slamming the floor, debris, follow-through
9: recovering, returning to fighting stance
```

### youpi_air_attacks

8 frames · 1024×1024 each · join into `art/raw/youpi_air_attacks.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, menthuthuyoupi, hunter x hunter, chimera ant, 1boy, giant, huge, very broad, muscular, small eyes, big ears, wide mouth, heavy build, midair, jumping, attacking, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: midair, elbow drop, wind-up
2: midair, elbow drop, motion lines, impact
3: midair, elbow drop, follow-through
4: recovering, returning to fighting stance, midair
5: midair, body slam, falling heavily, wind-up
6: midair, body slam, falling heavily, motion lines, impact
7: midair, body slam, falling heavily, follow-through
8: recovering, returning to fighting stance, midair
```

### youpi_rage_burst

4 frames · 1024×1024 each · join into `art/raw/youpi_rage_burst.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, menthuthuyoupi, hunter x hunter, chimera ant, 1boy, giant, huge, very broad, muscular, small eyes, big ears, wide mouth, heavy build, rage, red aura explosion, shouting, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: clenching
2: roaring
3: red aura exploding
4: calming
```

### youpi_body_charge

5 frames · 1024×1024 each · join into `art/raw/youpi_body_charge.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, menthuthuyoupi, hunter x hunter, chimera ant, 1boy, giant, huge, very broad, muscular, small eyes, big ears, wide mouth, heavy build, body charge, charging, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: lowering body
2: charging
3: slamming
4: impact
5: recovering
```

### youpi_rising_fist

5 frames · 1024×1024 each · join into `art/raw/youpi_rising_fist.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, menthuthuyoupi, hunter x hunter, chimera ant, 1boy, giant, huge, very broad, muscular, small eyes, big ears, wide mouth, heavy build, rising uppercut, giant fist, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching
2: swinging fist upward
3: rising
4: peak
5: falling
```

### youpi_grab

6 frames · 1024×1024 each · join into `art/raw/youpi_grab.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, menthuthuyoupi, hunter x hunter, chimera ant, 1boy, giant, huge, very broad, muscular, small eyes, big ears, wide mouth, heavy build, grabbing, throwing, solo, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: reaching forward with both hands
2: hands clenched forward, gripping
3: pulling in, leaning back
4: lifting, twisting the body
5: throwing forward with both arms, big swing
6: follow-through, arms extended forward
```

### youpi_dizzy

4 frames · 1024×1024 each · join into `art/raw/youpi_dizzy.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, menthuthuyoupi, hunter x hunter, chimera ant, 1boy, giant, huge, very broad, muscular, small eyes, big ears, wide mouth, heavy build, dizzy, dazed, @_@, swirly eyes, wobbly legs, arms hanging, small stars circling head, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: swaying left
2: swaying upright
3: swaying right
4: swaying upright
```

### youpi_ren

4 frames · 1024×1024 each · join into `art/raw/youpi_ren.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, menthuthuyoupi, hunter x hunter, chimera ant, 1boy, giant, huge, very broad, muscular, small eyes, big ears, wide mouth, heavy build, red aura, glowing aura, aura around body, power up, shouting, wide stance, fists clenched, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: small aura flaring up
2: aura growing
3: large aura
4: huge aura pulsing
```

### youpi_ken

2 frames · 1024×1024 each · join into `art/raw/youpi_ken.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, menthuthuyoupi, hunter x hunter, chimera ant, 1boy, giant, huge, very broad, muscular, small eyes, big ears, wide mouth, heavy build, thin red aura covering whole body, glowing outline, guarding, arms crossed in front, calm expression, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: steady aura
2: aura flickering slightly
```

### youpi_ko

6 frames · 1024×1024 each · join into `art/raw/youpi_ko.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, menthuthuyoupi, hunter x hunter, chimera ant, 1boy, giant, huge, very broad, muscular, small eyes, big ears, wide mouth, heavy build, giant fist, red aura, ko, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: gathering aura
2: fist swelling
3: stepping
4: devastating punch
5: blinding flash
6: recovering
```

### youpi_hatsu

5 frames · 1024×1024 each · join into `art/raw/youpi_hatsu.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, menthuthuyoupi, hunter x hunter, chimera ant, 1boy, giant, huge, very broad, muscular, small eyes, big ears, wide mouth, heavy build, rage, body bulging, arms transforming, red aura, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: roaring
2: muscles bulging
3: arms swelling
4: smashing
5: recovering
```

### youpi_max_hatsu

7 frames · 1024×1024 each · join into `art/raw/youpi_max_hatsu.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, menthuthuyoupi, hunter x hunter, chimera ant, 1boy, giant, huge, very broad, muscular, small eyes, big ears, wide mouth, heavy build, rage blast, mouth wide open, giant red aura blast from mouth, huge aura, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: roaring
2: mouth opening wide
3: aura gathering in mouth
4: giant blast firing
5: blast continuing
6: explosion
7: recovering
```

### youpi_win

6 frames · 1024×1024 each · join into `art/raw/youpi_win.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, menthuthuyoupi, hunter x hunter, chimera ant, 1boy, giant, huge, very broad, muscular, small eyes, big ears, wide mouth, heavy build, pounding chest with both fists, roaring, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: starting the victory pose
2: moving into the victory pose
3: victory pose
4: victory pose, held
5: victory pose, small movement
6: victory pose, held
```

### youpi_portrait

Single image · 832×1216 (crop to 2:3) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, menthuthuyoupi, hunter x hunter, chimera ant, 1boy, giant, huge, very broad, muscular, small eyes, big ears, wide mouth, heavy build, upper body, portrait, head and shoulders, three-quarter view, turned to the right, looking at viewer, confident expression, simple background, (grey background:1.2)
```

### youpi_face_icon

Single image · 1024×1024 (shrink to 32×24) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, menthuthuyoupi, hunter x hunter, chimera ant, 1boy, giant, huge, very broad, muscular, small eyes, big ears, wide mouth, heavy build, face, close-up, portrait, head only, three-quarter view, turned to the right, determined expression, bold simple shapes, simple background, (grey background:1.2)
```

### youpi_hatsu_cutin

Single image · 1536×640 (crop to 13:5) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, menthuthuyoupi, hunter x hunter, chimera ant, 1boy, giant, huge, very broad, muscular, small eyes, big ears, wide mouth, heavy build, close-up, face focus, intense eyes, shouting, red aura, blazing aura, speed lines, dramatic lighting, dynamic angle, emphasis lines, wide shot banner
```

---

## Meruem

Character tags used in every Meruem prompt:

```
meruem, hunter x hunter, chimera ant, 1boy, pale green skin, green carapace on head, helmet-like head, intense eyes, long segmented tail, sharp tail tip, lean, muscular
```

Aura colour: **green**.

### meruem_ref_sheet

Single image · 1344×768 · use the **sheet** negative

Make this first. Use it as the IPAdapter reference image for every other piece of this character.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, meruem, hunter x hunter, chimera ant, 1boy, pale green skin, green carapace on head, helmet-like head, intense eyes, long segmented tail, sharp tail tip, lean, muscular, character sheet, reference sheet, multiple views, (front view, side view, back view, three-quarter view:1.1), standing, neutral pose, full body, same character, simple background, white background
```

### meruem_idle

6 frames · 1024×1024 each · join into `art/raw/meruem_idle.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, meruem, hunter x hunter, chimera ant, 1boy, pale green skin, green carapace on head, helmet-like head, intense eyes, long segmented tail, sharp tail tip, lean, muscular, upright regal stance, arms at sides, tail curled behind, cold stare, standing, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: neutral
2: breathing in, shoulders rising slightly
3: shoulders raised
4: breathing out
5: shoulders lowering
6: settling back
```

### meruem_walk

8 frames · 1024×1024 each · join into `art/raw/meruem_walk.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, meruem, hunter x hunter, chimera ant, 1boy, pale green skin, green carapace on head, helmet-like head, intense eyes, long segmented tail, sharp tail tip, lean, muscular, walking forward, fighting stance, guard up, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: walk cycle, right foot forward, contact
2: walk cycle, weight down on right foot
3: walk cycle, legs passing
4: walk cycle, rising on right foot
5: walk cycle, left foot forward, contact
6: walk cycle, weight down on left foot
7: walk cycle, legs passing
8: walk cycle, rising on left foot
```

### meruem_dash

6 frames · 1024×1024 each · join into `art/raw/meruem_dash.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, meruem, hunter x hunter, chimera ant, 1boy, pale green skin, green carapace on head, helmet-like head, intense eyes, long segmented tail, sharp tail tip, lean, muscular, running, dashing forward, leaning forward, motion lines, speed lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: run cycle, right foot pushing off
2: run cycle, both feet off the ground
3: run cycle, left foot landing
4: run cycle, left foot pushing off
5: run cycle, both feet off the ground
6: run cycle, right foot landing
```

### meruem_jump

5 frames · 1024×1024 each · join into `art/raw/meruem_jump.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, meruem, hunter x hunter, chimera ant, 1boy, pale green skin, green carapace on head, helmet-like head, intense eyes, long segmented tail, sharp tail tip, lean, muscular, jumping, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching, about to jump
2: leaving the ground, legs extending
3: rising, knees tucked, midair
4: peak of the jump, midair
5: falling, legs extended toward the ground, midair
```

### meruem_crouch

3 frames · 1024×1024 each · join into `art/raw/meruem_crouch.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, meruem, hunter x hunter, chimera ant, 1boy, pale green skin, green carapace on head, helmet-like head, intense eyes, long segmented tail, sharp tail tip, lean, muscular, crouching, fighting stance, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: standing, starting to crouch
2: half crouch, knees bending
3: squatting, low crouching fighting stance, guard up
```

### meruem_block

4 frames · 1024×1024 each · join into `art/raw/meruem_block.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, meruem, hunter x hunter, chimera ant, 1boy, pale green skin, green carapace on head, helmet-like head, intense eyes, long segmented tail, sharp tail tip, lean, muscular, guarding, blocking, bracing, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: standing, forearms crossed in front of face
2: standing, forearms crossed in front of face, leaning back slightly
3: crouching, arms covering head
4: crouching, arms covering head, leaning back slightly
```

### meruem_hit

4 frames · 1024×1024 each · join into `art/raw/meruem_hit.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, meruem, hunter x hunter, chimera ant, 1boy, pale green skin, green carapace on head, helmet-like head, intense eyes, long segmented tail, sharp tail tip, lean, muscular, getting hit, pained expression, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: head snapping back, hit in the face
2: hunched over, hit in the stomach
3: staggering, leaning far back, heavy hit
4: crouching, flinching
```

### meruem_knockdown

7 frames · 1024×1024 each · join into `art/raw/meruem_knockdown.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, meruem, hunter x hunter, chimera ant, 1boy, pale green skin, green carapace on head, helmet-like head, intense eyes, long segmented tail, sharp tail tip, lean, muscular, knocked down, pained expression, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: launched backward, midair, body arched
2: falling backward, midair, head toward the left
3: hitting the ground, bouncing, impact dust
4: lying on back, on the ground, head toward the left
5: pushing up from the ground
6: kneeling on one knee
7: standing up
```

### meruem_light_combo

9 frames · 1024×1024 each · join into `art/raw/meruem_light_combo.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, meruem, hunter x hunter, chimera ant, 1boy, pale green skin, green carapace on head, helmet-like head, intense eyes, long segmented tail, sharp tail tip, lean, muscular, attacking, fighting, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: quick jab, wind-up
2: quick jab, motion lines, impact
3: recovering, returning to fighting stance
4: palm strike, wind-up
5: palm strike, motion lines, impact
6: recovering, returning to fighting stance
7: tail whip, swinging tail, wind-up
8: tail whip, swinging tail, motion lines, impact
9: recovering, returning to fighting stance
```

### meruem_heavy

10 frames · 1024×1024 each · join into `art/raw/meruem_heavy.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, meruem, hunter x hunter, chimera ant, 1boy, pale green skin, green carapace on head, helmet-like head, intense eyes, long segmented tail, sharp tail tip, lean, muscular, attacking, fighting, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: anticipation, leaning back
2: powerful punch, big wind-up
3: powerful punch, motion lines, impact flash
4: powerful punch, follow-through
5: recovering, returning to fighting stance
6: crouching, ready to spring up
7: rising tail strike, jumping, tail swinging upward, starting to rise
8: rising tail strike, jumping, tail swinging upward, midair, rising, motion lines
9: peak of the jump, midair
10: falling, midair
```

### meruem_heavy_forward

6 frames · 1024×1024 each · join into `art/raw/meruem_heavy_forward.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, meruem, hunter x hunter, chimera ant, 1boy, pale green skin, green carapace on head, helmet-like head, intense eyes, long segmented tail, sharp tail tip, lean, muscular, attacking, lunging forward, long reach, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: anticipation, leaning back
2: lunging tail stab, tail thrust forward, long reach, wind-up
3: lunging tail stab, tail thrust forward, long reach, stepping in
4: lunging tail stab, tail thrust forward, long reach, motion lines, impact flash
5: lunging tail stab, tail thrust forward, long reach, follow-through
6: recovering, returning to fighting stance
```

### meruem_crouch_attacks

9 frames · 1024×1024 each · join into `art/raw/meruem_crouch_attacks.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, meruem, hunter x hunter, chimera ant, 1boy, pale green skin, green carapace on head, helmet-like head, intense eyes, long segmented tail, sharp tail tip, lean, muscular, crouching, attacking, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching, low tail strike, wind-up
2: crouching, low tail strike, motion lines, impact
3: crouching, low tail strike, follow-through
4: recovering, returning to fighting stance
5: anticipation, leaning back
6: crouching, tail sweep along the floor, big wind-up
7: crouching, tail sweep along the floor, motion lines, impact flash
8: crouching, tail sweep along the floor, follow-through
9: recovering, returning to fighting stance
```

### meruem_air_attacks

8 frames · 1024×1024 each · join into `art/raw/meruem_air_attacks.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, meruem, hunter x hunter, chimera ant, 1boy, pale green skin, green carapace on head, helmet-like head, intense eyes, long segmented tail, sharp tail tip, lean, muscular, midair, jumping, attacking, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: midair, flying kick, wind-up
2: midair, flying kick, motion lines, impact
3: midair, flying kick, follow-through
4: recovering, returning to fighting stance, midair
5: midair, tail slam downward, wind-up
6: midair, tail slam downward, motion lines, impact
7: midair, tail slam downward, follow-through
8: recovering, returning to fighting stance, midair
```

### meruem_tail_strike

5 frames · 1024×1024 each · join into `art/raw/meruem_tail_strike.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, meruem, hunter x hunter, chimera ant, 1boy, pale green skin, green carapace on head, helmet-like head, intense eyes, long segmented tail, sharp tail tip, lean, muscular, tail strike, tail thrust, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: tail drawn back
2: tail thrusting
3: tail fully extended
4: impact
5: recovering
```

### meruem_royal_advance

5 frames · 1024×1024 each · join into `art/raw/meruem_royal_advance.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, meruem, hunter x hunter, chimera ant, 1boy, pale green skin, green carapace on head, helmet-like head, intense eyes, long segmented tail, sharp tail tip, lean, muscular, regal advance, walking forward calmly, aura pressure, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: stepping
2: advancing
3: advancing, aura
4: strike
5: recovering
```

### meruem_rising_tail

5 frames · 1024×1024 each · join into `art/raw/meruem_rising_tail.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, meruem, hunter x hunter, chimera ant, 1boy, pale green skin, green carapace on head, helmet-like head, intense eyes, long segmented tail, sharp tail tip, lean, muscular, rising tail strike, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching
2: tail swinging upward
3: rising, midair
4: peak
5: falling, midair
```

### meruem_grab

6 frames · 1024×1024 each · join into `art/raw/meruem_grab.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, meruem, hunter x hunter, chimera ant, 1boy, pale green skin, green carapace on head, helmet-like head, intense eyes, long segmented tail, sharp tail tip, lean, muscular, grabbing, throwing, solo, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: reaching forward with both hands
2: hands clenched forward, gripping
3: pulling in, leaning back
4: lifting, twisting the body
5: throwing forward with both arms, big swing
6: follow-through, arms extended forward
```

### meruem_dizzy

4 frames · 1024×1024 each · join into `art/raw/meruem_dizzy.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, meruem, hunter x hunter, chimera ant, 1boy, pale green skin, green carapace on head, helmet-like head, intense eyes, long segmented tail, sharp tail tip, lean, muscular, dizzy, dazed, @_@, swirly eyes, wobbly legs, arms hanging, small stars circling head, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: swaying left
2: swaying upright
3: swaying right
4: swaying upright
```

### meruem_ren

4 frames · 1024×1024 each · join into `art/raw/meruem_ren.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, meruem, hunter x hunter, chimera ant, 1boy, pale green skin, green carapace on head, helmet-like head, intense eyes, long segmented tail, sharp tail tip, lean, muscular, green aura, glowing aura, aura around body, power up, shouting, wide stance, fists clenched, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: small aura flaring up
2: aura growing
3: large aura
4: huge aura pulsing
```

### meruem_ken

2 frames · 1024×1024 each · join into `art/raw/meruem_ken.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, meruem, hunter x hunter, chimera ant, 1boy, pale green skin, green carapace on head, helmet-like head, intense eyes, long segmented tail, sharp tail tip, lean, muscular, thin green aura covering whole body, glowing outline, guarding, arms crossed in front, calm expression, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: steady aura
2: aura flickering slightly
```

### meruem_ko

6 frames · 1024×1024 each · join into `art/raw/meruem_ko.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, meruem, hunter x hunter, chimera ant, 1boy, pale green skin, green carapace on head, helmet-like head, intense eyes, long segmented tail, sharp tail tip, lean, muscular, royal fist, green aura, ko, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: gathering aura
2: fist glowing
3: stepping
4: devastating punch
5: blinding flash
6: recovering
```

### meruem_hatsu

4 frames · 1024×1024 each · join into `art/raw/meruem_hatsu.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, meruem, hunter x hunter, chimera ant, 1boy, pale green skin, green carapace on head, helmet-like head, intense eyes, long segmented tail, sharp tail tip, lean, muscular, aura synthesis, glowing green aura, aura wings, aura patterns on skin, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: standing calmly
2: aura glowing
3: aura wings forming
4: aura blazing
```

### meruem_max_hatsu

9 frames · 1024×1024 each · join into `art/raw/meruem_max_hatsu.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, meruem, hunter x hunter, chimera ant, 1boy, pale green skin, green carapace on head, helmet-like head, intense eyes, long segmented tail, sharp tail tip, lean, muscular, rage of the king, huge green aura, aura wings, explosive aura, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: aura glowing
2: aura wings forming
3: aura blazing
4: lunging
5: barrage
6: tail strike
7: devastating punch
8: explosion
9: recovering
```

### meruem_win

6 frames · 1024×1024 each · join into `art/raw/meruem_win.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, meruem, hunter x hunter, chimera ant, 1boy, pale green skin, green carapace on head, helmet-like head, intense eyes, long segmented tail, sharp tail tip, lean, muscular, arms crossed, tail raised, cold regal stare, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: starting the victory pose
2: moving into the victory pose
3: victory pose
4: victory pose, held
5: victory pose, small movement
6: victory pose, held
```

### meruem_portrait

Single image · 832×1216 (crop to 2:3) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, meruem, hunter x hunter, chimera ant, 1boy, pale green skin, green carapace on head, helmet-like head, intense eyes, long segmented tail, sharp tail tip, lean, muscular, upper body, portrait, head and shoulders, three-quarter view, turned to the right, looking at viewer, confident expression, simple background, (grey background:1.2)
```

### meruem_face_icon

Single image · 1024×1024 (shrink to 32×24) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, meruem, hunter x hunter, chimera ant, 1boy, pale green skin, green carapace on head, helmet-like head, intense eyes, long segmented tail, sharp tail tip, lean, muscular, face, close-up, portrait, head only, three-quarter view, turned to the right, determined expression, bold simple shapes, simple background, (grey background:1.2)
```

### meruem_hatsu_cutin

Single image · 1536×640 (crop to 13:5) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, meruem, hunter x hunter, chimera ant, 1boy, pale green skin, green carapace on head, helmet-like head, intense eyes, long segmented tail, sharp tail tip, lean, muscular, close-up, face focus, intense eyes, shouting, green aura, blazing aura, speed lines, dramatic lighting, dynamic angle, emphasis lines, wide shot banner
```

---

## Bisky

Character tags used in every Bisky prompt:

```
biscuit krueger, hunter x hunter, 1girl, short, small, blonde hair, long hair, twintails, blue eyes, frilly dress, pink dress, ribbons
```

Aura colour: **pale pink**. Bisky's pink dress is far enough from magenta for the slicer; keep it "pink" or "light pink", not "magenta".

### bisky_ref_sheet

Single image · 1344×768 · use the **sheet** negative

Make this first. Use it as the IPAdapter reference image for every other piece of this character.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, biscuit krueger, hunter x hunter, 1girl, short, small, blonde hair, long hair, twintails, blue eyes, frilly dress, pink dress, ribbons, character sheet, reference sheet, multiple views, (front view, side view, back view, three-quarter view:1.1), standing, neutral pose, full body, same character, simple background, white background
```

### bisky_idle

6 frames · 1024×1024 each · join into `art/raw/bisky_idle.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, biscuit krueger, hunter x hunter, 1girl, short, small, blonde hair, long hair, twintails, blue eyes, frilly dress, pink dress, ribbons, cute fighting stance, fists up, confident smile, standing, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: neutral
2: breathing in, shoulders rising slightly
3: shoulders raised
4: breathing out
5: shoulders lowering
6: settling back
```

### bisky_walk

8 frames · 1024×1024 each · join into `art/raw/bisky_walk.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, biscuit krueger, hunter x hunter, 1girl, short, small, blonde hair, long hair, twintails, blue eyes, frilly dress, pink dress, ribbons, walking forward, fighting stance, guard up, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: walk cycle, right foot forward, contact
2: walk cycle, weight down on right foot
3: walk cycle, legs passing
4: walk cycle, rising on right foot
5: walk cycle, left foot forward, contact
6: walk cycle, weight down on left foot
7: walk cycle, legs passing
8: walk cycle, rising on left foot
```

### bisky_dash

6 frames · 1024×1024 each · join into `art/raw/bisky_dash.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, biscuit krueger, hunter x hunter, 1girl, short, small, blonde hair, long hair, twintails, blue eyes, frilly dress, pink dress, ribbons, running, dashing forward, leaning forward, motion lines, speed lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: run cycle, right foot pushing off
2: run cycle, both feet off the ground
3: run cycle, left foot landing
4: run cycle, left foot pushing off
5: run cycle, both feet off the ground
6: run cycle, right foot landing
```

### bisky_jump

5 frames · 1024×1024 each · join into `art/raw/bisky_jump.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, biscuit krueger, hunter x hunter, 1girl, short, small, blonde hair, long hair, twintails, blue eyes, frilly dress, pink dress, ribbons, jumping, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching, about to jump
2: leaving the ground, legs extending
3: rising, knees tucked, midair
4: peak of the jump, midair
5: falling, legs extended toward the ground, midair
```

### bisky_crouch

3 frames · 1024×1024 each · join into `art/raw/bisky_crouch.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, biscuit krueger, hunter x hunter, 1girl, short, small, blonde hair, long hair, twintails, blue eyes, frilly dress, pink dress, ribbons, crouching, fighting stance, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: standing, starting to crouch
2: half crouch, knees bending
3: squatting, low crouching fighting stance, guard up
```

### bisky_block

4 frames · 1024×1024 each · join into `art/raw/bisky_block.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, biscuit krueger, hunter x hunter, 1girl, short, small, blonde hair, long hair, twintails, blue eyes, frilly dress, pink dress, ribbons, guarding, blocking, bracing, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: standing, forearms crossed in front of face
2: standing, forearms crossed in front of face, leaning back slightly
3: crouching, arms covering head
4: crouching, arms covering head, leaning back slightly
```

### bisky_hit

4 frames · 1024×1024 each · join into `art/raw/bisky_hit.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, biscuit krueger, hunter x hunter, 1girl, short, small, blonde hair, long hair, twintails, blue eyes, frilly dress, pink dress, ribbons, getting hit, pained expression, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: head snapping back, hit in the face
2: hunched over, hit in the stomach
3: staggering, leaning far back, heavy hit
4: crouching, flinching
```

### bisky_knockdown

7 frames · 1024×1024 each · join into `art/raw/bisky_knockdown.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, biscuit krueger, hunter x hunter, 1girl, short, small, blonde hair, long hair, twintails, blue eyes, frilly dress, pink dress, ribbons, knocked down, pained expression, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: launched backward, midair, body arched
2: falling backward, midair, head toward the left
3: hitting the ground, bouncing, impact dust
4: lying on back, on the ground, head toward the left
5: pushing up from the ground
6: kneeling on one knee
7: standing up
```

### bisky_light_combo

9 frames · 1024×1024 each · join into `art/raw/bisky_light_combo.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, biscuit krueger, hunter x hunter, 1girl, short, small, blonde hair, long hair, twintails, blue eyes, frilly dress, pink dress, ribbons, attacking, fighting, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: jab, wind-up
2: jab, motion lines, impact
3: recovering, returning to fighting stance
4: palm strike, wind-up
5: palm strike, motion lines, impact
6: recovering, returning to fighting stance
7: spin kick, wind-up
8: spin kick, motion lines, impact
9: recovering, returning to fighting stance
```

### bisky_heavy

10 frames · 1024×1024 each · join into `art/raw/bisky_heavy.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, biscuit krueger, hunter x hunter, 1girl, short, small, blonde hair, long hair, twintails, blue eyes, frilly dress, pink dress, ribbons, attacking, fighting, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: anticipation, leaning back
2: power punch, big wind-up
3: power punch, motion lines, impact flash
4: power punch, follow-through
5: recovering, returning to fighting stance
6: crouching, ready to spring up
7: uppercut, rising, fist raised high, starting to rise
8: uppercut, rising, fist raised high, midair, rising, motion lines
9: peak of the jump, midair
10: falling, midair
```

### bisky_heavy_forward

6 frames · 1024×1024 each · join into `art/raw/bisky_heavy_forward.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, biscuit krueger, hunter x hunter, 1girl, short, small, blonde hair, long hair, twintails, blue eyes, frilly dress, pink dress, ribbons, attacking, lunging forward, long reach, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: anticipation, leaning back
2: stepping forward, punch, long reach, wind-up
3: stepping forward, punch, long reach, stepping in
4: stepping forward, punch, long reach, motion lines, impact flash
5: stepping forward, punch, long reach, follow-through
6: recovering, returning to fighting stance
```

### bisky_crouch_attacks

9 frames · 1024×1024 each · join into `art/raw/bisky_crouch_attacks.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, biscuit krueger, hunter x hunter, 1girl, short, small, blonde hair, long hair, twintails, blue eyes, frilly dress, pink dress, ribbons, crouching, attacking, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching, low jab, wind-up
2: crouching, low jab, motion lines, impact
3: crouching, low jab, follow-through
4: recovering, returning to fighting stance
5: anticipation, leaning back
6: leg sweep, crouching, leg extended along the floor, big wind-up
7: leg sweep, crouching, leg extended along the floor, motion lines, impact flash
8: leg sweep, crouching, leg extended along the floor, follow-through
9: recovering, returning to fighting stance
```

### bisky_air_attacks

8 frames · 1024×1024 each · join into `art/raw/bisky_air_attacks.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, biscuit krueger, hunter x hunter, 1girl, short, small, blonde hair, long hair, twintails, blue eyes, frilly dress, pink dress, ribbons, midair, jumping, attacking, motion lines, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: midair, flying kick, wind-up
2: midair, flying kick, motion lines, impact
3: midair, flying kick, follow-through
4: recovering, returning to fighting stance, midair
5: midair, hammer fist swinging down, wind-up
6: midair, hammer fist swinging down, motion lines, impact
7: midair, hammer fist swinging down, follow-through
8: recovering, returning to fighting stance, midair
```

### bisky_palm_blast

5 frames · 1024×1024 each · join into `art/raw/bisky_palm_blast.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, biscuit krueger, hunter x hunter, 1girl, short, small, blonde hair, long hair, twintails, blue eyes, frilly dress, pink dress, ribbons, palm blast, aura from palm, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: palm drawn back
2: aura gathering
3: thrusting palm
4: aura blast
5: recovering
```

### bisky_dashing_fist

5 frames · 1024×1024 each · join into `art/raw/bisky_dashing_fist.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, biscuit krueger, hunter x hunter, 1girl, short, small, blonde hair, long hair, twintails, blue eyes, frilly dress, pink dress, ribbons, dashing punch, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching
2: dashing
3: punching
4: impact
5: recovering
```

### bisky_rising_fist

5 frames · 1024×1024 each · join into `art/raw/bisky_rising_fist.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, biscuit krueger, hunter x hunter, 1girl, short, small, blonde hair, long hair, twintails, blue eyes, frilly dress, pink dress, ribbons, rising uppercut, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: crouching
2: uppercut, rising
3: fist raised high, midair
4: peak
5: falling, midair
```

### bisky_grab

6 frames · 1024×1024 each · join into `art/raw/bisky_grab.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, biscuit krueger, hunter x hunter, 1girl, short, small, blonde hair, long hair, twintails, blue eyes, frilly dress, pink dress, ribbons, grabbing, throwing, solo, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: reaching forward with both hands
2: hands clenched forward, gripping
3: pulling in, leaning back
4: lifting, twisting the body
5: throwing forward with both arms, big swing
6: follow-through, arms extended forward
```

### bisky_dizzy

4 frames · 1024×1024 each · join into `art/raw/bisky_dizzy.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, biscuit krueger, hunter x hunter, 1girl, short, small, blonde hair, long hair, twintails, blue eyes, frilly dress, pink dress, ribbons, dizzy, dazed, @_@, swirly eyes, wobbly legs, arms hanging, small stars circling head, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: swaying left
2: swaying upright
3: swaying right
4: swaying upright
```

### bisky_ren

4 frames · 1024×1024 each · join into `art/raw/bisky_ren.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, biscuit krueger, hunter x hunter, 1girl, short, small, blonde hair, long hair, twintails, blue eyes, frilly dress, pink dress, ribbons, pale pink aura, glowing aura, aura around body, power up, shouting, wide stance, fists clenched, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: small aura flaring up
2: aura growing
3: large aura
4: huge aura pulsing
```

### bisky_ken

2 frames · 1024×1024 each · join into `art/raw/bisky_ken.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, biscuit krueger, hunter x hunter, 1girl, short, small, blonde hair, long hair, twintails, blue eyes, frilly dress, pink dress, ribbons, thin pale pink aura covering whole body, glowing outline, guarding, arms crossed in front, calm expression, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: steady aura
2: aura flickering slightly
```

### bisky_ko

6 frames · 1024×1024 each · join into `art/raw/bisky_ko.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, biscuit krueger, hunter x hunter, 1girl, short, small, blonde hair, long hair, twintails, blue eyes, frilly dress, pink dress, ribbons, hidden strength, muscular arm, pale pink aura, ko, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: gathering aura
2: arm bulging with muscle
3: stepping
4: devastating punch
5: blinding flash
6: recovering
```

### bisky_hatsu

4 frames · 1024×1024 each · join into `art/raw/bisky_hatsu.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, biscuit krueger, hunter x hunter, 1girl, short, small, blonde hair, long hair, twintails, blue eyes, frilly dress, pink dress, ribbons, magical esthetician, cookie-chan, small cute nen spirit with towel, pale pink aura, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: summoning
2: nen spirit appearing beside her
3: spirit glowing
4: spirit vanishing
```

### bisky_max_hatsu

7 frames · 1024×1024 each · join into `art/raw/bisky_max_hatsu.png`

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, biscuit krueger, hunter x hunter, 1girl, short, small, blonde hair, long hair, twintails, blue eyes, frilly dress, pink dress, ribbons, true form, transforming into a tall muscular woman, huge muscles, blonde twintails, huge pale pink aura, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: flexing
2: body growing
3: muscular true form
4: stepping forward
5: devastating punch
6: explosion
7: shrinking back
```

### bisky_win

6 frames · 1024×1024 each · join into `art/raw/bisky_win.png`

Tip: the frames differ only a little. Make frame 1, then the others with img2img from it at denoise 0.35–0.45.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, biscuit krueger, hunter x hunter, 1girl, short, small, blonde hair, long hair, twintails, blue eyes, frilly dress, pink dress, ribbons, winking, peace sign, twirling, game sprite, solo, full body, (from side:1.2), profile, facing right, simple background, (grey background:1.2)
```

Frames (add one line to the end of the prompt per render):

```
1: starting the victory pose
2: moving into the victory pose
3: victory pose
4: victory pose, held
5: victory pose, small movement
6: victory pose, held
```

### bisky_portrait

Single image · 832×1216 (crop to 2:3) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, biscuit krueger, hunter x hunter, 1girl, short, small, blonde hair, long hair, twintails, blue eyes, frilly dress, pink dress, ribbons, upper body, portrait, head and shoulders, three-quarter view, turned to the right, looking at viewer, confident expression, simple background, (grey background:1.2)
```

### bisky_face_icon

Single image · 1024×1024 (shrink to 32×24) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, biscuit krueger, hunter x hunter, 1girl, short, small, blonde hair, long hair, twintails, blue eyes, frilly dress, pink dress, ribbons, face, close-up, portrait, head only, three-quarter view, turned to the right, determined expression, bold simple shapes, simple background, (grey background:1.2)
```

### bisky_hatsu_cutin

Single image · 1536×640 (crop to 13:5) · use the **portrait** negative

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, biscuit krueger, hunter x hunter, 1girl, short, small, blonde hair, long hair, twintails, blue eyes, frilly dress, pink dress, ribbons, close-up, face focus, intense eyes, shouting, pale pink aura, blazing aura, speed lines, dramatic lighting, dynamic angle, emphasis lines, wide shot banner
```

---

## Stages

All stages: 1344×768 · use the **stage** negative · upscale 2× or more if you want more detail before resizing for the game.

### stage_heavens_arena

Single image · 1344×768 · use the **stage** negative

Heavens Arena fighting floor. The floor should run flat across the bottom fifth of the picture.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, hunter x hunter, scenery, no humans, background art, 2d fighting game stage, heavens arena, indoor arena, square stone-tiled fighting ring, stone tiles, tiered audience seating, empty seats, dark stands, bright spotlights, large screens on the walls, side view, eye level, flat ground along the bottom, wide shot, empty
```

### stage_trick_tower

Single image · 1344×768 · use the **stage** negative

Trick Tower rooftop. The floor should run flat across the bottom fifth of the picture.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, hunter x hunter, scenery, no humans, background art, 2d fighting game stage, trick tower, round stone rooftop, low battlements, trapdoors in the floor, above the clouds, dusk, orange and purple sky, distant mountains, side view, eye level, flat ground along the bottom, wide shot, empty
```

### stage_yorknew

Single image · 1344×768 · use the **stage** negative

York New City at night. The floor should run flat across the bottom fifth of the picture.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, hunter x hunter, scenery, no humans, background art, 2d fighting game stage, york new city, city street, night, skyscrapers, lit windows, street lights, starry sky, dark blue sky, side view, eye level, flat ground along the bottom, wide shot, empty
```

### stage_whale_island

Single image · 1344×768 · use the **stage** negative

Whale Island shore. The floor should run flat across the bottom fifth of the picture.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, hunter x hunter, scenery, no humans, background art, 2d fighting game stage, whale island, sandy beach, calm blue sea, small distant island, palm trees, blue sky, white clouds, sunny day, side view, eye level, flat ground along the bottom, wide shot, empty
```

### stage_palace

Single image · 1344×768 · use the **stage** negative

East Gorteau palace courtyard. The floor should run flat across the bottom fifth of the picture.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, hunter x hunter, scenery, no humans, background art, 2d fighting game stage, east gorteau royal palace, marble courtyard, palace with domes, wall with lanterns, full moon, night sky, side view, eye level, flat ground along the bottom, wide shot, empty
```

### stage_meteor_city

Single image · 1344×768 · use the **stage** negative

Meteor City. The floor should run flat across the bottom fifth of the picture.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, hunter x hunter, scenery, no humans, background art, 2d fighting game stage, meteor city, junkyard, hills of garbage, crumbling concrete towers, old tires, rusted car wrecks, hazy yellow-grey sky, side view, eye level, flat ground along the bottom, wide shot, empty
```

### stage_hideout

Single image · 1344×768 · use the **stage** negative

Phantom Troupe hideout. The floor should run flat across the bottom fifth of the picture.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, hunter x hunter, scenery, no humans, background art, 2d fighting game stage, abandoned building, ruins, indoors, cracked concrete pillars, holes in the walls, night sky, moon, rubble on the floor, side view, eye level, flat ground along the bottom, wide shot, empty
```

### stage_greed_island

Single image · 1344×768 · use the **stage** negative

Greed Island grasslands. The floor should run flat across the bottom fifth of the picture.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, hunter x hunter, scenery, no humans, background art, 2d fighting game stage, greed island, grassland, rolling green hills, dirt path, scattered trees, rocky mountains in the distance, blue sky, white clouds, side view, eye level, flat ground along the bottom, wide shot, empty
```

### stage_ant_nest

Single image · 1344×768 · use the **stage** negative

Chimera Ant nest in the NGL jungle. The floor should run flat across the bottom fifth of the picture.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, hunter x hunter, scenery, no humans, background art, 2d fighting game stage, jungle, dense jungle, hanging vines, huge tree trunks, giant earthen ant mound in the background, gloomy, green dusk sky, side view, eye level, flat ground along the bottom, wide shot, empty
```

## Effects and UI

### fx_hit_sparks

Three sparks, 5 frames each · 1024×1024 per frame · use the **effect** negative. The original piece is one sheet with three rows; make each row as its own strip (Save Image prefix `fx_row1`, `fx_row2`, `fx_row3`), then stack them (command below).

Row 1, light hit:

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, no humans, visual effect, game sprite, small white impact star, hit spark, sparkle, centered, simple background, (grey background:1.2)
```

```
1: tiny spark
2: spark expanding
3: full star burst
4: star fading
5: last specks
```

Row 2, heavy hit:

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, no humans, visual effect, game sprite, large yellow-orange burst, impact explosion, hit spark, centered, simple background, (grey background:1.2)
```

```
1: small burst
2: burst expanding
3: full explosion
4: explosion fading
5: last embers
```

Row 3, blocked hit:

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, anime coloring, official style, 2011 anime style, cel shading, flat color, clean lineart, thick outlines, no humans, visual effect, game sprite, blue guard spark, hexagonal shield flash, barrier, centered, simple background, (grey background:1.2)
```

```
1: small flash
2: shield appearing
3: full shield flash
4: shield fading
5: last glints
```

Join each row, then stack the rows:

```bash
magick fx_row1_*.png -background "#FF00FF" -alpha remove +append row1.png
magick fx_row2_*.png -background "#FF00FF" -alpha remove +append row2.png
magick fx_row3_*.png -background "#FF00FF" -alpha remove +append row3.png
magick row1.png row2.png row3.png -append art/raw/fx_hit_sparks.png
```

### ui_hud_frame

Single image · 1536×640 · use the **effect** negative

Image models are weak at exact layouts. Use this for ideas, then redraw the frame at 640×360 in Aseprite, or trace over the result.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, game ui, hud, fighting game health bars, two mirrored empty health bar frames, round timer box in the center, small square icon slot at each end, thin segmented meter under each bar, gold and black, card design, clean flat vector, simple background, (grey background:1.2)
```

## Adding a new piece

Copy an entry of the same kind. Keep the quality, style and character tags, change the action tags and the frame lines, and add the piece to the status table in `ART_PROMPTS.md`.
