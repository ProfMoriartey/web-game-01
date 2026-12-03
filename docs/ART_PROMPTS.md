# Art prompts

Every art piece in the game has an entry here: a unique name, where it is used, its status, and a prompt ready to paste into an image model.

## How to use

1. Copy the whole prompt of the piece you need.
2. For characters, also attach 2–3 screenshots of that character from the 2011 anime as reference images. That keeps the look exact.
3. Run it a few times and keep the most faithful result.
4. Save it under the piece's name (for example `gon_idle.png`) in `art/raw/`.
5. Turn it into game frames with the command from the **Strips to animations** table below, then pack: `npm run sprites:pack -- gon`. The full workflow is in `art/README.md`.
6. Change its status below to **done**.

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

## Strips to animations

Each strip becomes one or more game animations. `npm run sprites:slice -- art/raw/<strip>.png <fighter> <anim> --frames <strip frames> [--range A-B] [...]` cuts it. When a move gets a different number of frames than its timing has, open the editor and press **Match sprite frames**, then tune the timing.

| Strip | Strip frames | Game animation | Slice options |
| --- | --- | --- | --- |
| gon_idle | 6 | idle | `--fps 6 --loop` |
| gon_walk | 8 | walk | `--fps 10 --loop` |
| gon_dash | 6 | dash | `--fps 14 --loop` |
| gon_jump | 5 | jump | `--range 1-4` |
| gon_jump | 5 | backdash | `--range 2-4` |
| gon_crouch | 3 | crouch | `--range 3-3` |
| gon_block | 4 | guard / guardLow | `--range 1-2` / `--range 3-4` |
| gon_hit | 4 | hit | `--range 1-2` |
| gon_knockdown | 7 | launched / down / getup | `--range 1-3` / `--range 4-4` / `--range 5-7` |
| gon_light_combo | 9 | lightA / lightB / lightC | `--range 1-3` / `--range 4-6` / `--range 7-9` |
| gon_heavy | 10 | heavy / heavyUp | `--range 1-5` / `--range 6-10` |
| gon_heavy_forward | 6 | heavyFwd | |
| gon_crouch_attacks | 9 | crouchLight / crouchHeavy | `--range 1-4` / `--range 5-9` |
| gon_air_attacks | 8 | airLight / airHeavy | `--range 1-4` / `--range 5-8` |
| gon_jajanken_rock | 10 | specialF | |
| gon_rising_rock | 6 | specialU | |
| gon_jajanken_paper | 12 | specialN / specialN_projectile | `--range 1-8` / `--range 9-12 --projectile --fps 12 --loop` |
| gon_win | 6 | win | `--fps 6 --loop` |
| gon_grab | 6 | grab / grabBack | (both the same strip) |
| gon_dizzy | 4 | dizzy | `--fps 4 --loop` |
| gon_ren | 4 | ren | `--fps 8 --loop` |
| gon_ken | 2 | ken | `--range 1-1` |
| gon_ko | 6 | ko | |
| gon_hatsu | 7 | hatsu | |
| gon_max_hatsu | 10 | maxHatsu | |
| gon_hit | 4 | thrown | `--range 3-3` |
| killua_idle | 6 | idle | `--fps 6 --loop` |
| killua_walk | 8 | walk | `--fps 10 --loop` |
| killua_dash | 6 | dash | `--fps 14 --loop` |
| killua_jump | 5 | jump | `--range 1-4` |
| killua_jump | 5 | backdash | `--range 2-4` |
| killua_crouch | 3 | crouch | `--range 3-3` |
| killua_block | 4 | guard / guardLow | `--range 1-2` / `--range 3-4` |
| killua_hit | 4 | hit | `--range 1-2` |
| killua_knockdown | 7 | launched / down / getup | `--range 1-3` / `--range 4-4` / `--range 5-7` |
| killua_light_combo | 9 | lightA / lightB / lightC | `--range 1-3` / `--range 4-6` / `--range 7-9` |
| killua_heavy | 10 | heavy / heavyUp | `--range 1-5` / `--range 6-10` |
| killua_heavy_forward | 6 | heavyFwd | |
| killua_crouch_attacks | 9 | crouchLight / crouchHeavy | `--range 1-4` / `--range 5-9` |
| killua_air_attacks | 8 | airLight / airHeavy | `--range 1-4` / `--range 5-8` |
| killua_lightning_dash | 6 | specialF | |
| killua_thunder_rise | 6 | specialU | |
| killua_yoyo | 8 | specialN | `--range 1-5` |
| killua_yoyo_projectile | 4 | specialN_projectile | `--projectile --fps 12 --loop` |
| killua_win | 6 | win | `--fps 6 --loop` |
| killua_grab | 6 | grab / grabBack | (both the same strip) |
| killua_dizzy | 4 | dizzy | `--fps 4 --loop` |
| killua_ren | 4 | ren | `--fps 8 --loop` |
| killua_ken | 2 | ken | `--range 1-1` |
| killua_ko | 6 | ko | |
| killua_hatsu | 7 | hatsu | |
| killua_max_hatsu | 10 | maxHatsu | |
| killua_hit | 4 | thrown | `--range 3-3` |
| kurapika_idle | 6 | idle | `--fps 6 --loop` |
| kurapika_walk | 8 | walk | `--fps 10 --loop` |
| kurapika_dash | 6 | dash | `--fps 14 --loop` |
| kurapika_jump | 5 | jump | `--range 1-4` |
| kurapika_jump | 5 | backdash | `--range 2-4` |
| kurapika_crouch | 3 | crouch | `--range 3-3` |
| kurapika_block | 4 | guard / guardLow | `--range 1-2` / `--range 3-4` |
| kurapika_hit | 4 | hit / thrown | `--range 1-2` / `--range 3-3` |
| kurapika_knockdown | 7 | launched / down / getup | `--range 1-3` / `--range 4-4` / `--range 5-7` |
| kurapika_light_combo | 9 | lightA / lightB / lightC | `--range 1-3` / `--range 4-6` / `--range 7-9` |
| kurapika_heavy | 10 | heavy / heavyUp | `--range 1-5` / `--range 6-10` |
| kurapika_heavy_forward | 6 | heavyFwd |  |
| kurapika_crouch_attacks | 9 | crouchLight / crouchHeavy | `--range 1-4` / `--range 5-9` |
| kurapika_air_attacks | 8 | airLight / airHeavy | `--range 1-4` / `--range 5-8` |
| kurapika_dowsing_chain | 5 | specialN |  |
| kurapika_dowsing_chain_projectile | 4 | specialN_projectile | `--projectile --fps 12 --loop` |
| kurapika_chain_strike | 5 | specialF |  |
| kurapika_holy_chain_rise | 5 | specialU |  |
| kurapika_grab | 6 | grab / grabBack | (both the same strip) |
| kurapika_dizzy | 4 | dizzy | `--fps 4 --loop` |
| kurapika_ren | 4 | ren | `--fps 8 --loop` |
| kurapika_ken | 2 | ken | `--range 1-1` |
| kurapika_ko | 6 | ko |  |
| kurapika_hatsu | 4 | hatsu |  |
| kurapika_max_hatsu | 8 | maxHatsu |  |
| kurapika_win | 6 | win | `--fps 6 --loop` |
| leorio_idle | 6 | idle | `--fps 6 --loop` |
| leorio_walk | 8 | walk | `--fps 10 --loop` |
| leorio_dash | 6 | dash | `--fps 14 --loop` |
| leorio_jump | 5 | jump | `--range 1-4` |
| leorio_jump | 5 | backdash | `--range 2-4` |
| leorio_crouch | 3 | crouch | `--range 3-3` |
| leorio_block | 4 | guard / guardLow | `--range 1-2` / `--range 3-4` |
| leorio_hit | 4 | hit / thrown | `--range 1-2` / `--range 3-3` |
| leorio_knockdown | 7 | launched / down / getup | `--range 1-3` / `--range 4-4` / `--range 5-7` |
| leorio_light_combo | 9 | lightA / lightB / lightC | `--range 1-3` / `--range 4-6` / `--range 7-9` |
| leorio_heavy | 10 | heavy / heavyUp | `--range 1-5` / `--range 6-10` |
| leorio_heavy_forward | 6 | heavyFwd |  |
| leorio_crouch_attacks | 9 | crouchLight / crouchHeavy | `--range 1-4` / `--range 5-9` |
| leorio_air_attacks | 8 | airLight / airHeavy | `--range 1-4` / `--range 5-8` |
| leorio_warp_punch | 5 | specialN |  |
| leorio_warp_punch_projectile | 4 | specialN_projectile | `--projectile --fps 12 --loop` |
| leorio_briefcase_rush | 5 | specialF |  |
| leorio_doctor_uppercut | 5 | specialU |  |
| leorio_grab | 6 | grab / grabBack | (both the same strip) |
| leorio_dizzy | 4 | dizzy | `--fps 4 --loop` |
| leorio_ren | 4 | ren | `--fps 8 --loop` |
| leorio_ken | 2 | ken | `--range 1-1` |
| leorio_ko | 6 | ko |  |
| leorio_hatsu | 5 | hatsu |  |
| leorio_max_hatsu | 7 | maxHatsu |  |
| leorio_win | 6 | win | `--fps 6 --loop` |
| hisoka_idle | 6 | idle | `--fps 6 --loop` |
| hisoka_walk | 8 | walk | `--fps 10 --loop` |
| hisoka_dash | 6 | dash | `--fps 14 --loop` |
| hisoka_jump | 5 | jump | `--range 1-4` |
| hisoka_jump | 5 | backdash | `--range 2-4` |
| hisoka_crouch | 3 | crouch | `--range 3-3` |
| hisoka_block | 4 | guard / guardLow | `--range 1-2` / `--range 3-4` |
| hisoka_hit | 4 | hit / thrown | `--range 1-2` / `--range 3-3` |
| hisoka_knockdown | 7 | launched / down / getup | `--range 1-3` / `--range 4-4` / `--range 5-7` |
| hisoka_light_combo | 9 | lightA / lightB / lightC | `--range 1-3` / `--range 4-6` / `--range 7-9` |
| hisoka_heavy | 10 | heavy / heavyUp | `--range 1-5` / `--range 6-10` |
| hisoka_heavy_forward | 6 | heavyFwd |  |
| hisoka_crouch_attacks | 9 | crouchLight / crouchHeavy | `--range 1-4` / `--range 5-9` |
| hisoka_air_attacks | 8 | airLight / airHeavy | `--range 1-4` / `--range 5-8` |
| hisoka_bungee_gum | 4 | specialN |  |
| hisoka_bungee_gum_projectile | 4 | specialN_projectile | `--projectile --fps 12 --loop` |
| hisoka_card_toss | 4 | specialF |  |
| hisoka_card_toss_projectile | 4 | specialF_projectile | `--projectile --fps 12 --loop` |
| hisoka_bungee_pull | 4 | specialB |  |
| hisoka_rising_card | 5 | specialU |  |
| hisoka_grab | 6 | grab / grabBack | (both the same strip) |
| hisoka_dizzy | 4 | dizzy | `--fps 4 --loop` |
| hisoka_ren | 4 | ren | `--fps 8 --loop` |
| hisoka_ken | 2 | ken | `--range 1-1` |
| hisoka_ko | 6 | ko |  |
| hisoka_hatsu | 6 | hatsu |  |
| hisoka_max_hatsu | 10 | maxHatsu |  |
| hisoka_win | 6 | win | `--fps 6 --loop` |
| chrollo_idle | 6 | idle | `--fps 6 --loop` |
| chrollo_walk | 8 | walk | `--fps 10 --loop` |
| chrollo_dash | 6 | dash | `--fps 14 --loop` |
| chrollo_jump | 5 | jump | `--range 1-4` |
| chrollo_jump | 5 | backdash | `--range 2-4` |
| chrollo_crouch | 3 | crouch | `--range 3-3` |
| chrollo_block | 4 | guard / guardLow | `--range 1-2` / `--range 3-4` |
| chrollo_hit | 4 | hit / thrown | `--range 1-2` / `--range 3-3` |
| chrollo_knockdown | 7 | launched / down / getup | `--range 1-3` / `--range 4-4` / `--range 5-7` |
| chrollo_light_combo | 9 | lightA / lightB / lightC | `--range 1-3` / `--range 4-6` / `--range 7-9` |
| chrollo_heavy | 10 | heavy / heavyUp | `--range 1-5` / `--range 6-10` |
| chrollo_heavy_forward | 6 | heavyFwd |  |
| chrollo_crouch_attacks | 9 | crouchLight / crouchHeavy | `--range 1-4` / `--range 5-9` |
| chrollo_air_attacks | 8 | airLight / airHeavy | `--range 1-4` / `--range 5-8` |
| chrollo_skill_hunter | 5 | specialN |  |
| chrollo_knife_rush | 5 | specialF |  |
| chrollo_rising_knife | 5 | specialU |  |
| chrollo_grab | 6 | grab / grabBack | (both the same strip) |
| chrollo_dizzy | 4 | dizzy | `--fps 4 --loop` |
| chrollo_ren | 4 | ren | `--fps 8 --loop` |
| chrollo_ken | 2 | ken | `--range 1-1` |
| chrollo_ko | 6 | ko |  |
| chrollo_hatsu | 6 | hatsu |  |
| chrollo_max_hatsu | 7 | maxHatsu |  |
| chrollo_win | 6 | win | `--fps 6 --loop` |
| uvogin_idle | 6 | idle | `--fps 6 --loop` |
| uvogin_walk | 8 | walk | `--fps 10 --loop` |
| uvogin_dash | 6 | dash | `--fps 14 --loop` |
| uvogin_jump | 5 | jump | `--range 1-4` |
| uvogin_jump | 5 | backdash | `--range 2-4` |
| uvogin_crouch | 3 | crouch | `--range 3-3` |
| uvogin_block | 4 | guard / guardLow | `--range 1-2` / `--range 3-4` |
| uvogin_hit | 4 | hit / thrown | `--range 1-2` / `--range 3-3` |
| uvogin_knockdown | 7 | launched / down / getup | `--range 1-3` / `--range 4-4` / `--range 5-7` |
| uvogin_light_combo | 9 | lightA / lightB / lightC | `--range 1-3` / `--range 4-6` / `--range 7-9` |
| uvogin_heavy | 10 | heavy / heavyUp | `--range 1-5` / `--range 6-10` |
| uvogin_heavy_forward | 6 | heavyFwd |  |
| uvogin_crouch_attacks | 9 | crouchLight / crouchHeavy | `--range 1-4` / `--range 5-9` |
| uvogin_air_attacks | 8 | airLight / airHeavy | `--range 1-4` / `--range 5-8` |
| uvogin_roar | 4 | specialN |  |
| uvogin_bull_charge | 5 | specialF |  |
| uvogin_rock_breaker | 5 | specialU |  |
| uvogin_grab | 6 | grab / grabBack | (both the same strip) |
| uvogin_dizzy | 4 | dizzy | `--fps 4 --loop` |
| uvogin_ren | 4 | ren | `--fps 8 --loop` |
| uvogin_ken | 2 | ken | `--range 1-1` |
| uvogin_ko | 6 | ko |  |
| uvogin_hatsu | 7 | hatsu |  |
| uvogin_max_hatsu | 7 | maxHatsu |  |
| uvogin_win | 6 | win | `--fps 6 --loop` |
| netero_idle | 6 | idle | `--fps 6 --loop` |
| netero_walk | 8 | walk | `--fps 10 --loop` |
| netero_dash | 6 | dash | `--fps 14 --loop` |
| netero_jump | 5 | jump | `--range 1-4` |
| netero_jump | 5 | backdash | `--range 2-4` |
| netero_crouch | 3 | crouch | `--range 3-3` |
| netero_block | 4 | guard / guardLow | `--range 1-2` / `--range 3-4` |
| netero_hit | 4 | hit / thrown | `--range 1-2` / `--range 3-3` |
| netero_knockdown | 7 | launched / down / getup | `--range 1-3` / `--range 4-4` / `--range 5-7` |
| netero_light_combo | 9 | lightA / lightB / lightC | `--range 1-3` / `--range 4-6` / `--range 7-9` |
| netero_heavy | 10 | heavy / heavyUp | `--range 1-5` / `--range 6-10` |
| netero_heavy_forward | 6 | heavyFwd |  |
| netero_crouch_attacks | 9 | crouchLight / crouchHeavy | `--range 1-4` / `--range 5-9` |
| netero_air_attacks | 8 | airLight / airHeavy | `--range 1-4` / `--range 5-8` |
| netero_kannon_palm | 5 | specialN |  |
| netero_ninety_nine_hands | 7 | specialF |  |
| netero_rising_kannon | 5 | specialU |  |
| netero_grab | 6 | grab / grabBack | (both the same strip) |
| netero_dizzy | 4 | dizzy | `--fps 4 --loop` |
| netero_ren | 4 | ren | `--fps 8 --loop` |
| netero_ken | 2 | ken | `--range 1-1` |
| netero_ko | 6 | ko |  |
| netero_hatsu | 5 | hatsu |  |
| netero_max_hatsu | 8 | maxHatsu |  |
| netero_win | 6 | win | `--fps 6 --loop` |

`gon_jajanken_scissors`, `killua_thunderbolt` and `killua_godspeed` are for moves added in later milestones.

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
| gon_jajanken_scissors | Gon special: Scissors (later move) | M6 | todo |
| gon_heavy_forward | Gon forward heavy (stepping punch) | M2 | todo |
| gon_crouch_attacks | Gon crouching jab and sweep | M2 | todo |
| gon_air_attacks | Gon air knee and air hammer | M2 | todo |
| gon_rising_rock | Gon special: Rising Rock (anti-air) | M2 | todo |
| gon_jajanken_paper | Gon special: Paper | M2 | todo |
| gon_win | Gon victory pose | M3 | todo |
| gon_grab | Gon grab and throw | M3 | todo |
| gon_dizzy | Gon dizzy after a guard crush | M3 | todo |
| gon_ren | Gon charging aura (Ren) | M4 | todo |
| gon_ken | Gon aura guard (Ken) | M4 | todo |
| gon_ko | Gon Ko strike | M4 | todo |
| gon_hatsu | Gon Hatsu | M4 | todo |
| gon_max_hatsu | Gon Max Hatsu | M4 | todo |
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
| killua_thunderbolt | Killua special: Thunderbolt (later move) | M6 | todo |
| killua_yoyo | Killua special: yo-yo throw (body) | M2 | todo |
| killua_yoyo_projectile | Killua yo-yo in flight | M2 | todo |
| killua_heavy_forward | Killua forward heavy (lunging claw) | M2 | todo |
| killua_crouch_attacks | Killua crouching claw and sweep | M2 | todo |
| killua_air_attacks | Killua air claw and axe kick | M2 | todo |
| killua_lightning_dash | Killua special: Lightning Dash | M2 | todo |
| killua_thunder_rise | Killua special: Thunder Rise (anti-air) | M2 | todo |
| killua_godspeed | Killua Godspeed state and dash | M4 | todo |
| killua_win | Killua victory pose | M3 | todo |
| killua_grab | Killua grab and throw | M3 | todo |
| killua_dizzy | Killua dizzy after a guard crush | M3 | todo |
| killua_ren | Killua charging aura (Ren) | M4 | todo |
| killua_ken | Killua aura guard (Ken) | M4 | todo |
| killua_ko | Killua Ko strike | M4 | todo |
| killua_hatsu | Killua Hatsu | M4 | todo |
| killua_max_hatsu | Killua Max Hatsu | M4 | todo |
| killua_portrait | Killua character select portrait | M3 | todo |
| killua_face_icon | Killua health bar icon | M3 | todo |
| killua_hatsu_cutin | Killua ultimate cut-in | M4 | todo |
| stage_heavens_arena | First stage background | M2 | todo |
| fx_hit_sparks | Shared hit spark effects | M3 | todo |
| ui_hud_frame | Health and aura bar frame | M3 | todo |
| kurapika_ref_sheet | Kurapika model sheet, reference for all Kurapika art | M6 | todo |
| kurapika_idle | Kurapika idle loop | M6 | todo |
| kurapika_walk | Kurapika walk loop | M6 | todo |
| kurapika_dash | Kurapika forward dash | M6 | todo |
| kurapika_jump | Kurapika jump arc | M6 | todo |
| kurapika_crouch | Kurapika crouch | M6 | todo |
| kurapika_block | Kurapika standing and crouching block | M6 | todo |
| kurapika_hit | Kurapika hit reactions | M6 | todo |
| kurapika_knockdown | Kurapika knockdown and get-up | M6 | todo |
| kurapika_light_combo | Kurapika light attacks | M6 | todo |
| kurapika_heavy | Kurapika heavy attacks | M6 | todo |
| kurapika_heavy_forward | Kurapika forward heavy | M6 | todo |
| kurapika_crouch_attacks | Kurapika crouching attacks | M6 | todo |
| kurapika_air_attacks | Kurapika air attacks | M6 | todo |
| kurapika_dowsing_chain | Kurapika special: Dowsing Chain | M6 | todo |
| kurapika_dowsing_chain_projectile | Kurapika Dowsing Chain effect | M6 | todo |
| kurapika_chain_strike | Kurapika special: Chain Strike | M6 | todo |
| kurapika_holy_chain_rise | Kurapika special: Holy Chain Rise | M6 | todo |
| kurapika_grab | Kurapika grab and throw | M6 | todo |
| kurapika_dizzy | Kurapika dizzy | M6 | todo |
| kurapika_ren | Kurapika charging aura (Ren) | M6 | todo |
| kurapika_ken | Kurapika aura guard (Ken) | M6 | todo |
| kurapika_ko | Kurapika Ko strike | M6 | todo |
| kurapika_hatsu | Kurapika Hatsu | M6 | todo |
| kurapika_max_hatsu | Kurapika Max Hatsu | M6 | todo |
| kurapika_win | Kurapika victory pose | M6 | todo |
| kurapika_portrait | Kurapika character select portrait | M6 | todo |
| kurapika_face_icon | Kurapika health bar icon | M6 | todo |
| kurapika_hatsu_cutin | Kurapika ultimate cut-in | M6 | todo |
| leorio_ref_sheet | Leorio model sheet, reference for all Leorio art | M6 | todo |
| leorio_idle | Leorio idle loop | M6 | todo |
| leorio_walk | Leorio walk loop | M6 | todo |
| leorio_dash | Leorio forward dash | M6 | todo |
| leorio_jump | Leorio jump arc | M6 | todo |
| leorio_crouch | Leorio crouch | M6 | todo |
| leorio_block | Leorio standing and crouching block | M6 | todo |
| leorio_hit | Leorio hit reactions | M6 | todo |
| leorio_knockdown | Leorio knockdown and get-up | M6 | todo |
| leorio_light_combo | Leorio light attacks | M6 | todo |
| leorio_heavy | Leorio heavy attacks | M6 | todo |
| leorio_heavy_forward | Leorio forward heavy | M6 | todo |
| leorio_crouch_attacks | Leorio crouching attacks | M6 | todo |
| leorio_air_attacks | Leorio air attacks | M6 | todo |
| leorio_warp_punch | Leorio special: Warp Punch | M6 | todo |
| leorio_warp_punch_projectile | Leorio Warp Punch effect | M6 | todo |
| leorio_briefcase_rush | Leorio special: Briefcase Rush | M6 | todo |
| leorio_doctor_uppercut | Leorio special: Doctor Uppercut | M6 | todo |
| leorio_grab | Leorio grab and throw | M6 | todo |
| leorio_dizzy | Leorio dizzy | M6 | todo |
| leorio_ren | Leorio charging aura (Ren) | M6 | todo |
| leorio_ken | Leorio aura guard (Ken) | M6 | todo |
| leorio_ko | Leorio Ko strike | M6 | todo |
| leorio_hatsu | Leorio Hatsu | M6 | todo |
| leorio_max_hatsu | Leorio Max Hatsu | M6 | todo |
| leorio_win | Leorio victory pose | M6 | todo |
| leorio_portrait | Leorio character select portrait | M6 | todo |
| leorio_face_icon | Leorio health bar icon | M6 | todo |
| leorio_hatsu_cutin | Leorio ultimate cut-in | M6 | todo |
| hisoka_ref_sheet | Hisoka model sheet, reference for all Hisoka art | M6 | todo |
| hisoka_idle | Hisoka idle loop | M6 | todo |
| hisoka_walk | Hisoka walk loop | M6 | todo |
| hisoka_dash | Hisoka forward dash | M6 | todo |
| hisoka_jump | Hisoka jump arc | M6 | todo |
| hisoka_crouch | Hisoka crouch | M6 | todo |
| hisoka_block | Hisoka standing and crouching block | M6 | todo |
| hisoka_hit | Hisoka hit reactions | M6 | todo |
| hisoka_knockdown | Hisoka knockdown and get-up | M6 | todo |
| hisoka_light_combo | Hisoka light attacks | M6 | todo |
| hisoka_heavy | Hisoka heavy attacks | M6 | todo |
| hisoka_heavy_forward | Hisoka forward heavy | M6 | todo |
| hisoka_crouch_attacks | Hisoka crouching attacks | M6 | todo |
| hisoka_air_attacks | Hisoka air attacks | M6 | todo |
| hisoka_bungee_gum | Hisoka special: Bungee Gum | M6 | todo |
| hisoka_bungee_gum_projectile | Hisoka Bungee Gum effect | M6 | todo |
| hisoka_card_toss | Hisoka special: Card Toss | M6 | todo |
| hisoka_card_toss_projectile | Hisoka Card Toss effect | M6 | todo |
| hisoka_bungee_pull | Hisoka special: Bungee Pull | M6 | todo |
| hisoka_rising_card | Hisoka special: Rising Card | M6 | todo |
| hisoka_grab | Hisoka grab and throw | M6 | todo |
| hisoka_dizzy | Hisoka dizzy | M6 | todo |
| hisoka_ren | Hisoka charging aura (Ren) | M6 | todo |
| hisoka_ken | Hisoka aura guard (Ken) | M6 | todo |
| hisoka_ko | Hisoka Ko strike | M6 | todo |
| hisoka_hatsu | Hisoka Hatsu | M6 | todo |
| hisoka_max_hatsu | Hisoka Max Hatsu | M6 | todo |
| hisoka_win | Hisoka victory pose | M6 | todo |
| hisoka_portrait | Hisoka character select portrait | M6 | todo |
| hisoka_face_icon | Hisoka health bar icon | M6 | todo |
| hisoka_hatsu_cutin | Hisoka ultimate cut-in | M6 | todo |
| chrollo_ref_sheet | Chrollo model sheet, reference for all Chrollo art | M6 | todo |
| chrollo_idle | Chrollo idle loop | M6 | todo |
| chrollo_walk | Chrollo walk loop | M6 | todo |
| chrollo_dash | Chrollo forward dash | M6 | todo |
| chrollo_jump | Chrollo jump arc | M6 | todo |
| chrollo_crouch | Chrollo crouch | M6 | todo |
| chrollo_block | Chrollo standing and crouching block | M6 | todo |
| chrollo_hit | Chrollo hit reactions | M6 | todo |
| chrollo_knockdown | Chrollo knockdown and get-up | M6 | todo |
| chrollo_light_combo | Chrollo light attacks | M6 | todo |
| chrollo_heavy | Chrollo heavy attacks | M6 | todo |
| chrollo_heavy_forward | Chrollo forward heavy | M6 | todo |
| chrollo_crouch_attacks | Chrollo crouching attacks | M6 | todo |
| chrollo_air_attacks | Chrollo air attacks | M6 | todo |
| chrollo_skill_hunter | Chrollo special: Skill Hunter | M6 | todo |
| chrollo_knife_rush | Chrollo special: Knife Rush | M6 | todo |
| chrollo_rising_knife | Chrollo special: Rising Knife | M6 | todo |
| chrollo_grab | Chrollo grab and throw | M6 | todo |
| chrollo_dizzy | Chrollo dizzy | M6 | todo |
| chrollo_ren | Chrollo charging aura (Ren) | M6 | todo |
| chrollo_ken | Chrollo aura guard (Ken) | M6 | todo |
| chrollo_ko | Chrollo Ko strike | M6 | todo |
| chrollo_hatsu | Chrollo Hatsu | M6 | todo |
| chrollo_max_hatsu | Chrollo Max Hatsu | M6 | todo |
| chrollo_win | Chrollo victory pose | M6 | todo |
| chrollo_portrait | Chrollo character select portrait | M6 | todo |
| chrollo_face_icon | Chrollo health bar icon | M6 | todo |
| chrollo_hatsu_cutin | Chrollo ultimate cut-in | M6 | todo |
| uvogin_ref_sheet | Uvogin model sheet, reference for all Uvogin art | M6 | todo |
| uvogin_idle | Uvogin idle loop | M6 | todo |
| uvogin_walk | Uvogin walk loop | M6 | todo |
| uvogin_dash | Uvogin forward dash | M6 | todo |
| uvogin_jump | Uvogin jump arc | M6 | todo |
| uvogin_crouch | Uvogin crouch | M6 | todo |
| uvogin_block | Uvogin standing and crouching block | M6 | todo |
| uvogin_hit | Uvogin hit reactions | M6 | todo |
| uvogin_knockdown | Uvogin knockdown and get-up | M6 | todo |
| uvogin_light_combo | Uvogin light attacks | M6 | todo |
| uvogin_heavy | Uvogin heavy attacks | M6 | todo |
| uvogin_heavy_forward | Uvogin forward heavy | M6 | todo |
| uvogin_crouch_attacks | Uvogin crouching attacks | M6 | todo |
| uvogin_air_attacks | Uvogin air attacks | M6 | todo |
| uvogin_roar | Uvogin special: Roar | M6 | todo |
| uvogin_bull_charge | Uvogin special: Bull Charge | M6 | todo |
| uvogin_rock_breaker | Uvogin special: Rock Breaker | M6 | todo |
| uvogin_grab | Uvogin grab and throw | M6 | todo |
| uvogin_dizzy | Uvogin dizzy | M6 | todo |
| uvogin_ren | Uvogin charging aura (Ren) | M6 | todo |
| uvogin_ken | Uvogin aura guard (Ken) | M6 | todo |
| uvogin_ko | Uvogin Ko strike | M6 | todo |
| uvogin_hatsu | Uvogin Hatsu | M6 | todo |
| uvogin_max_hatsu | Uvogin Max Hatsu | M6 | todo |
| uvogin_win | Uvogin victory pose | M6 | todo |
| uvogin_portrait | Uvogin character select portrait | M6 | todo |
| uvogin_face_icon | Uvogin health bar icon | M6 | todo |
| uvogin_hatsu_cutin | Uvogin ultimate cut-in | M6 | todo |
| netero_ref_sheet | Netero model sheet, reference for all Netero art | M6 | todo |
| netero_idle | Netero idle loop | M6 | todo |
| netero_walk | Netero walk loop | M6 | todo |
| netero_dash | Netero forward dash | M6 | todo |
| netero_jump | Netero jump arc | M6 | todo |
| netero_crouch | Netero crouch | M6 | todo |
| netero_block | Netero standing and crouching block | M6 | todo |
| netero_hit | Netero hit reactions | M6 | todo |
| netero_knockdown | Netero knockdown and get-up | M6 | todo |
| netero_light_combo | Netero light attacks | M6 | todo |
| netero_heavy | Netero heavy attacks | M6 | todo |
| netero_heavy_forward | Netero forward heavy | M6 | todo |
| netero_crouch_attacks | Netero crouching attacks | M6 | todo |
| netero_air_attacks | Netero air attacks | M6 | todo |
| netero_kannon_palm | Netero special: Kannon Palm | M6 | todo |
| netero_ninety_nine_hands | Netero special: Ninety-Nine Hands | M6 | todo |
| netero_rising_kannon | Netero special: Rising Kannon | M6 | todo |
| netero_grab | Netero grab and throw | M6 | todo |
| netero_dizzy | Netero dizzy | M6 | todo |
| netero_ren | Netero charging aura (Ren) | M6 | todo |
| netero_ken | Netero aura guard (Ken) | M6 | todo |
| netero_ko | Netero Ko strike | M6 | todo |
| netero_hatsu | Netero Hatsu | M6 | todo |
| netero_max_hatsu | Netero Max Hatsu | M6 | todo |
| netero_win | Netero victory pose | M6 | todo |
| netero_portrait | Netero character select portrait | M6 | todo |
| netero_face_icon | Netero health bar icon | M6 | todo |
| netero_hatsu_cutin | Netero ultimate cut-in | M6 | todo |
| stage_trick_tower | Trick Tower stage background | M6 | todo |
| stage_yorknew | York New City stage background | M6 | todo |
| stage_whale_island | Whale Island stage background | M6 | todo |
| stage_palace | East Gorteau palace stage background | M6 | todo |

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

### gon_heavy_forward
```
Pixel art sprite animation strip of Gon Freecss from the 2011 Hunter x Hunter anime, exactly matching the anime design. 6 frames in one horizontal row: a stepping lunge forward with a straight right punch, body leaning in, back foot sliding forward. Side view facing right, motion lines on the fist. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### gon_crouch_attacks
```
Pixel art sprite animation strip of Gon Freecss from the 2011 Hunter x Hunter anime, exactly matching the anime design. 9 frames in one horizontal row: a quick low punch while crouching (4 frames), then a low spinning leg sweep along the floor (5 frames). Side view facing right, dust at the sweeping foot. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### gon_air_attacks
```
Pixel art sprite animation strip of Gon Freecss from the 2011 Hunter x Hunter anime, exactly matching the anime design. 8 frames in one horizontal row, all in mid-air: a jumping knee strike (4 frames), then a two-handed overhead hammer blow swinging downward (4 frames). Side view facing right, motion lines. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### gon_rising_rock
```
Pixel art sprite animation strip of Gon Freecss from the 2011 Hunter x Hunter anime, exactly matching the anime design. 6 frames in one horizontal row: crouching low, then an explosive jumping uppercut straight up with a fist glowing with golden-yellow Nen aura, then starting to fall. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### gon_grab
```
Pixel art sprite animation strip of Gon Freecss from the 2011 Hunter x Hunter anime, exactly matching the anime design. 6 frames in one horizontal row: reaching forward with both hands, grabbing an opponent's collar (the opponent not shown), pulling in, then a big two-handed toss forward. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### gon_dizzy
```
Pixel art sprite animation strip of Gon Freecss from the 2011 Hunter x Hunter anime, exactly matching the anime design. 4 frames in one horizontal row: dazed and stunned after his guard is broken, swaying on wobbly legs, arms hanging, eyes spinning, small stars circling his head. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### gon_ren
```
Pixel art sprite animation strip of Gon Freecss from the 2011 Hunter x Hunter anime, exactly matching the anime design. 4 frames in one horizontal row: crouched in a wide stance, fists clenched at his sides, shouting as a golden-yellow Nen aura flares up around his whole body, the aura pulsing bigger each frame. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### gon_ken
```
Pixel art sprite animation strip of Gon Freecss from the 2011 Hunter x Hunter anime, exactly matching the anime design. 2 frames in one horizontal row: a firm defensive stance with arms crossed in front, a steady thin layer of golden-yellow Nen aura covering his entire body. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### gon_ko
```
Pixel art sprite animation strip of Gon Freecss from the 2011 Hunter x Hunter anime, exactly matching the anime design. 6 frames in one horizontal row: gathering all his Nen into his right fist until the rest of his body has no aura, a long step forward, then a devastating straight punch with a blinding yellow flash on the fist. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### gon_hatsu
```
Pixel art sprite animation strip of Gon Freecss from the 2011 Hunter x Hunter anime, exactly matching the anime design. 7 frames in one horizontal row: Jajanken Rock at full power, chanting with his fist raised high, golden aura exploding around him, then a lunging punch with a huge burst of yellow aura and impact lines. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### gon_max_hatsu
```
Pixel art sprite animation strip of Gon Freecss from the 2011 Hunter x Hunter anime, exactly matching the anime design. 10 frames in one horizontal row: a furious barrage of Jajanken Rock punches, his golden aura blazing wildly, two fast punches then a final enormous Rock punch with a massive yellow explosion of aura. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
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

### killua_heavy_forward
```
Pixel art sprite animation strip of Killua Zoldyck from the 2011 Hunter x Hunter anime, exactly matching the anime design. 6 frames in one horizontal row: a sudden lunge forward with a clawed hand thrust, fingers sharpened into claws, low assassin posture. Side view facing right, sharp white motion streaks. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### killua_crouch_attacks
```
Pixel art sprite animation strip of Killua Zoldyck from the 2011 Hunter x Hunter anime, exactly matching the anime design. 9 frames in one horizontal row: a fast low claw swipe while crouching (4 frames), then a low sweeping kick along the floor (5 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### killua_air_attacks
```
Pixel art sprite animation strip of Killua Zoldyck from the 2011 Hunter x Hunter anime, exactly matching the anime design. 8 frames in one horizontal row, all in mid-air: a downward claw swipe (4 frames), then a falling axe kick with the heel coming down (4 frames). Side view facing right, motion lines. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### killua_lightning_dash
```
Pixel art sprite animation strip of Killua Zoldyck from the 2011 Hunter x Hunter anime, exactly matching the anime design. 6 frames in one horizontal row: crouching with blue-white electricity sparking on his body, then a blur-fast dash forward with a claw strike, electric afterimages trailing behind him. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### killua_thunder_rise
```
Pixel art sprite animation strip of Killua Zoldyck from the 2011 Hunter x Hunter anime, exactly matching the anime design. 6 frames in one horizontal row: crouching, then leaping straight up with an upward palm strike wrapped in crackling blue-white lightning, then starting to fall. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### killua_yoyo_projectile
```
Pixel art sprite animation strip of one of Killua Zoldyck's heavy steel yo-yos from the 2011 Hunter x Hunter anime, exactly matching the anime design, spinning in flight. 4 frames in one horizontal row, the yo-yo seen from the side rotating a quarter turn each frame, a short taut string trailing to the left. Nintendo DS anime fighting game pixel art style, clean dark outlines, limited palette. Flat pure magenta (#FF00FF) background, no text.
```

### killua_godspeed
```
Pixel art sprite animation strip of Killua Zoldyck from the 2011 Hunter x Hunter anime, exactly matching the anime design, in Godspeed form. 8 frames in one horizontal row: hair standing up and glowing, body wrapped in crackling blue-white lightning (4 looping idle frames), then a blur-fast lightning dash with electric afterimages (4 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### killua_grab
```
Pixel art sprite animation strip of Killua Zoldyck from the 2011 Hunter x Hunter anime, exactly matching the anime design. 6 frames in one horizontal row: a quick assassin grab at the opponent's throat (the opponent not shown), a spin, then a fast over-the-shoulder throw. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### killua_dizzy
```
Pixel art sprite animation strip of Killua Zoldyck from the 2011 Hunter x Hunter anime, exactly matching the anime design. 4 frames in one horizontal row: dazed and stunned after his guard is broken, swaying on wobbly legs, arms hanging, eyes spinning, small sparks of static circling his head. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### killua_ren
```
Pixel art sprite animation strip of Killua Zoldyck from the 2011 Hunter x Hunter anime, exactly matching the anime design. 4 frames in one horizontal row: crouched low, hands open at his sides, crackling blue-white electricity and Nen aura building around his body, sparks jumping off his hair. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### killua_ken
```
Pixel art sprite animation strip of Killua Zoldyck from the 2011 Hunter x Hunter anime, exactly matching the anime design. 2 frames in one horizontal row: a calm guarded stance, arms raised, a steady thin layer of blue-white Nen aura covering his whole body with faint static. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### killua_ko
```
Pixel art sprite animation strip of Killua Zoldyck from the 2011 Hunter x Hunter anime, exactly matching the anime design. 6 frames in one horizontal row: drawing all his aura into one palm, a sudden lunge, then a palm strike exploding with blue-white lightning. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### killua_hatsu
```
Pixel art sprite animation strip of Killua Zoldyck from the 2011 Hunter x Hunter anime, exactly matching the anime design. 7 frames in one horizontal row: Narukami, raising both hands as electricity gathers, then thrusting his palms forward and firing a jagged bolt of blue-white lightning (the bolt drawn leaving his hands). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### killua_max_hatsu
```
Pixel art sprite animation strip of Killua Zoldyck from the 2011 Hunter x Hunter anime, exactly matching the anime design. 10 frames in one horizontal row: Godspeed Whirlwind, hair standing up and glowing, body wrapped in lightning, a series of blur-fast lightning strikes with electric afterimages, ending in a huge lightning-charged kick. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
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

---

## Kurapika

### kurapika_ref_sheet
```
Pixel art character model sheet of Kurapika from the 2011 Hunter x Hunter anime, exactly matching the anime design: a slim young man with a neat blond bob cut and grey eyes, wearing the blue Kurta clan tabard with gold trim over a long white tunic, a chain hanging from the fingers of his right hand; slim build, average height. Show four views in one row: front, right side, back, three-quarter. Neutral standing pose. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading with 2-3 tones per colour, limited palette. Flat pure magenta (#FF00FF) background, no text, no shadows.
```

### kurapika_idle
```
Pixel art sprite animation strip of Kurapika from the 2011 Hunter x Hunter anime, exactly matching the anime design: a slim young man with a neat blond bob cut and grey eyes, wearing the blue Kurta clan tabard with gold trim over a long white tunic, a chain hanging from the fingers of his right hand; slim build, average height. 6 frames in one horizontal row: fighting idle stance in their signature style, a gentle breathing bounce across the frames. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kurapika_walk
```
Pixel art sprite animation strip of Kurapika from the 2011 Hunter x Hunter anime, exactly matching the anime design: a slim young man with a neat blond bob cut and grey eyes, wearing the blue Kurta clan tabard with gold trim over a long white tunic, a chain hanging from the fingers of his right hand; slim build, average height. 8 frames in one horizontal row: walking forward in fighting stance, a full looping walk cycle. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kurapika_dash
```
Pixel art sprite animation strip of Kurapika from the 2011 Hunter x Hunter anime, exactly matching the anime design: a slim young man with a neat blond bob cut and grey eyes, wearing the blue Kurta clan tabard with gold trim over a long white tunic, a chain hanging from the fingers of his right hand; slim build, average height. 6 frames in one horizontal row: a fast forward dash, body leaning forward, small dust puffs at the feet. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kurapika_jump
```
Pixel art sprite animation strip of Kurapika from the 2011 Hunter x Hunter anime, exactly matching the anime design: a slim young man with a neat blond bob cut and grey eyes, wearing the blue Kurta clan tabard with gold trim over a long white tunic, a chain hanging from the fingers of his right hand; slim build, average height. 5 frames in one horizontal row: crouch before jump, leaving the ground, rising with knees tucked, peak of the jump, falling and landing. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kurapika_crouch
```
Pixel art sprite animation strip of Kurapika from the 2011 Hunter x Hunter anime, exactly matching the anime design: a slim young man with a neat blond bob cut and grey eyes, wearing the blue Kurta clan tabard with gold trim over a long white tunic, a chain hanging from the fingers of his right hand; slim build, average height. 3 frames in one horizontal row: going from standing into a low crouch, then holding a low crouching fighting stance. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kurapika_block
```
Pixel art sprite animation strip of Kurapika from the 2011 Hunter x Hunter anime, exactly matching the anime design: a slim young man with a neat blond bob cut and grey eyes, wearing the blue Kurta clan tabard with gold trim over a long white tunic, a chain hanging from the fingers of his right hand; slim build, average height. 4 frames in one horizontal row: two frames of a standing block with forearms raised, two frames of a crouching block. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kurapika_hit
```
Pixel art sprite animation strip of Kurapika from the 2011 Hunter x Hunter anime, exactly matching the anime design: a slim young man with a neat blond bob cut and grey eyes, wearing the blue Kurta clan tabard with gold trim over a long white tunic, a chain hanging from the fingers of his right hand; slim build, average height. 4 frames in one horizontal row: light hit recoil to the head, light hit recoil to the body, heavy hit recoil leaning far back, crouching hit recoil. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kurapika_knockdown
```
Pixel art sprite animation strip of Kurapika from the 2011 Hunter x Hunter anime, exactly matching the anime design: a slim young man with a neat blond bob cut and grey eyes, wearing the blue Kurta clan tabard with gold trim over a long white tunic, a chain hanging from the fingers of his right hand; slim build, average height. 7 frames in one horizontal row: launched backward through the air, falling, hitting the ground, lying on their back, then getting back up in three frames. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kurapika_light_combo
```
Pixel art sprite animation strip of Kurapika from the 2011 Hunter x Hunter anime, exactly matching the anime design: a slim young man with a neat blond bob cut and grey eyes, wearing the blue Kurta clan tabard with gold trim over a long white tunic, a chain hanging from the fingers of his right hand; slim build, average height. 9 frames in one horizontal row: three quick attacks: Chain Jab (3 frames), Chain Snap (3 frames), Spinning Kick (3 frames), with motion lines on the striking limb. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kurapika_heavy
```
Pixel art sprite animation strip of Kurapika from the 2011 Hunter x Hunter anime, exactly matching the anime design: a slim young man with a neat blond bob cut and grey eyes, wearing the blue Kurta clan tabard with gold trim over a long white tunic, a chain hanging from the fingers of his right hand; slim build, average height. 10 frames in one horizontal row: Chain Lash with a big wind-up (5 frames), then Rising Chain, a rising attack that launches upward (5 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kurapika_heavy_forward
```
Pixel art sprite animation strip of Kurapika from the 2011 Hunter x Hunter anime, exactly matching the anime design: a slim young man with a neat blond bob cut and grey eyes, wearing the blue Kurta clan tabard with gold trim over a long white tunic, a chain hanging from the fingers of his right hand; slim build, average height. 6 frames in one horizontal row: Chain Sweep: a stepping forward attack with long reach. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kurapika_crouch_attacks
```
Pixel art sprite animation strip of Kurapika from the 2011 Hunter x Hunter anime, exactly matching the anime design: a slim young man with a neat blond bob cut and grey eyes, wearing the blue Kurta clan tabard with gold trim over a long white tunic, a chain hanging from the fingers of his right hand; slim build, average height. 9 frames in one horizontal row: Low Chain while crouching (4 frames), then Ground Chain along the floor (5 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kurapika_air_attacks
```
Pixel art sprite animation strip of Kurapika from the 2011 Hunter x Hunter anime, exactly matching the anime design: a slim young man with a neat blond bob cut and grey eyes, wearing the blue Kurta clan tabard with gold trim over a long white tunic, a chain hanging from the fingers of his right hand; slim build, average height. 8 frames in one horizontal row: all in mid-air: Air Kick (4 frames), then Falling Chain coming down hard (4 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kurapika_dowsing_chain
```
Pixel art sprite animation strip of Kurapika from the 2011 Hunter x Hunter anime, exactly matching the anime design: a slim young man with a neat blond bob cut and grey eyes, wearing the blue Kurta clan tabard with gold trim over a long white tunic, a chain hanging from the fingers of his right hand; slim build, average height. 5 frames in one horizontal row: performing Dowsing Chain, one of their signature special moves, faithful to how it looks in the anime. A thrown or created attack is drawn leaving the body. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kurapika_dowsing_chain_projectile
```
Pixel art sprite animation strip of the Dowsing Chain attack effect used by Kurapika in the 2011 Hunter x Hunter anime, exactly matching the anime look. 4 frames in one horizontal row, the effect alone (no character), looping, seen from the side moving right. Nintendo DS anime fighting game pixel art style, clean dark outlines, limited palette. Flat pure magenta (#FF00FF) background, no text.
```

### kurapika_chain_strike
```
Pixel art sprite animation strip of Kurapika from the 2011 Hunter x Hunter anime, exactly matching the anime design: a slim young man with a neat blond bob cut and grey eyes, wearing the blue Kurta clan tabard with gold trim over a long white tunic, a chain hanging from the fingers of his right hand; slim build, average height. 5 frames in one horizontal row: performing Chain Strike, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kurapika_holy_chain_rise
```
Pixel art sprite animation strip of Kurapika from the 2011 Hunter x Hunter anime, exactly matching the anime design: a slim young man with a neat blond bob cut and grey eyes, wearing the blue Kurta clan tabard with gold trim over a long white tunic, a chain hanging from the fingers of his right hand; slim build, average height. 5 frames in one horizontal row: performing Holy Chain Rise, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kurapika_grab
```
Pixel art sprite animation strip of Kurapika from the 2011 Hunter x Hunter anime, exactly matching the anime design: a slim young man with a neat blond bob cut and grey eyes, wearing the blue Kurta clan tabard with gold trim over a long white tunic, a chain hanging from the fingers of his right hand; slim build, average height. 6 frames in one horizontal row: Chain Bind: grabbing the opponent (not shown), pulling in, then throwing them. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kurapika_dizzy
```
Pixel art sprite animation strip of Kurapika from the 2011 Hunter x Hunter anime, exactly matching the anime design: a slim young man with a neat blond bob cut and grey eyes, wearing the blue Kurta clan tabard with gold trim over a long white tunic, a chain hanging from the fingers of his right hand; slim build, average height. 4 frames in one horizontal row: dazed after a guard crush, swaying on wobbly legs, small stars circling the head. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kurapika_ren
```
Pixel art sprite animation strip of Kurapika from the 2011 Hunter x Hunter anime, exactly matching the anime design: a slim young man with a neat blond bob cut and grey eyes, wearing the blue Kurta clan tabard with gold trim over a long white tunic, a chain hanging from the fingers of his right hand; slim build, average height. 4 frames in one horizontal row: charging Nen aura (Ren): a strong stance as a glowing aura flares up around the whole body in the colour #c8a2ff, pulsing bigger each frame. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kurapika_ken
```
Pixel art sprite animation strip of Kurapika from the 2011 Hunter x Hunter anime, exactly matching the anime design: a slim young man with a neat blond bob cut and grey eyes, wearing the blue Kurta clan tabard with gold trim over a long white tunic, a chain hanging from the fingers of his right hand; slim build, average height. 2 frames in one horizontal row: a calm guarded stance with a steady thin layer of Nen aura in the colour #c8a2ff covering the whole body (Ken). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kurapika_ko
```
Pixel art sprite animation strip of Kurapika from the 2011 Hunter x Hunter anime, exactly matching the anime design: a slim young man with a neat blond bob cut and grey eyes, wearing the blue Kurta clan tabard with gold trim over a long white tunic, a chain hanging from the fingers of his right hand; slim build, average height. 6 frames in one horizontal row: Ko: Chain Hammer: gathering all their Nen into one strike, then a devastating blow with a blinding flash. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kurapika_hatsu
```
Pixel art sprite animation strip of Kurapika from the 2011 Hunter x Hunter anime, exactly matching the anime design: a slim young man with a neat blond bob cut and grey eyes, wearing the blue Kurta clan tabard with gold trim over a long white tunic, a chain hanging from the fingers of his right hand; slim build, average height. 4 frames in one horizontal row: their Hatsu, Emperor Time, faithful to how it looks in the anime, with dramatic Nen effects. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kurapika_max_hatsu
```
Pixel art sprite animation strip of Kurapika from the 2011 Hunter x Hunter anime, exactly matching the anime design: a slim young man with a neat blond bob cut and grey eyes, wearing the blue Kurta clan tabard with gold trim over a long white tunic, a chain hanging from the fingers of his right hand; slim build, average height. 8 frames in one horizontal row: their strongest technique, Chain Jail, at full power, with huge Nen effects. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kurapika_win
```
Pixel art sprite animation strip of Kurapika from the 2011 Hunter x Hunter anime, exactly matching the anime design: a slim young man with a neat blond bob cut and grey eyes, wearing the blue Kurta clan tabard with gold trim over a long white tunic, a chain hanging from the fingers of his right hand; slim build, average height. 6 frames in one horizontal row: a victory pose in character. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kurapika_portrait
```
Pixel art bust portrait of Kurapika from the 2011 Hunter x Hunter anime, exactly matching the anime design: a slim young man with a neat blond bob cut and grey eyes, wearing the blue Kurta clan tabard with gold trim over a long white tunic, a chain hanging from the fingers of his right hand. Head and shoulders, three-quarter view facing right, for a fighting game character select screen. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Portrait aspect ratio 2:3. Flat pure magenta (#FF00FF) background, no text.
```

### kurapika_face_icon
```
Tiny pixel art face icon of Kurapika from the 2011 Hunter x Hunter anime, exactly matching the anime design, for a fighting game health bar. Face only, three-quarter view facing right, very readable at 32 by 24 pixels. Clean dark outlines, limited palette. Flat pure magenta (#FF00FF) background, no text.
```

### kurapika_hatsu_cutin
```
Dramatic anime fighting game ultimate cut-in banner, pixel art, of Kurapika from the 2011 Hunter x Hunter anime, exactly matching the anime design: close-up of the face with an intense expression, Nen aura in the colour #c8a2ff blazing around them, speed lines. Wide banner, aspect ratio 13:5. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading. No text.
```

---

## Leorio

### leorio_ref_sheet
```
Pixel art character model sheet of Leorio Paradinight from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall young man with short spiky black hair and small round tinted glasses, wearing a dark blue business suit with a loose tie, carrying a briefcase; tall, average build. Show four views in one row: front, right side, back, three-quarter. Neutral standing pose. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading with 2-3 tones per colour, limited palette. Flat pure magenta (#FF00FF) background, no text, no shadows.
```

### leorio_idle
```
Pixel art sprite animation strip of Leorio Paradinight from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall young man with short spiky black hair and small round tinted glasses, wearing a dark blue business suit with a loose tie, carrying a briefcase; tall, average build. 6 frames in one horizontal row: fighting idle stance in their signature style, a gentle breathing bounce across the frames. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### leorio_walk
```
Pixel art sprite animation strip of Leorio Paradinight from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall young man with short spiky black hair and small round tinted glasses, wearing a dark blue business suit with a loose tie, carrying a briefcase; tall, average build. 8 frames in one horizontal row: walking forward in fighting stance, a full looping walk cycle. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### leorio_dash
```
Pixel art sprite animation strip of Leorio Paradinight from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall young man with short spiky black hair and small round tinted glasses, wearing a dark blue business suit with a loose tie, carrying a briefcase; tall, average build. 6 frames in one horizontal row: a fast forward dash, body leaning forward, small dust puffs at the feet. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### leorio_jump
```
Pixel art sprite animation strip of Leorio Paradinight from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall young man with short spiky black hair and small round tinted glasses, wearing a dark blue business suit with a loose tie, carrying a briefcase; tall, average build. 5 frames in one horizontal row: crouch before jump, leaving the ground, rising with knees tucked, peak of the jump, falling and landing. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### leorio_crouch
```
Pixel art sprite animation strip of Leorio Paradinight from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall young man with short spiky black hair and small round tinted glasses, wearing a dark blue business suit with a loose tie, carrying a briefcase; tall, average build. 3 frames in one horizontal row: going from standing into a low crouch, then holding a low crouching fighting stance. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### leorio_block
```
Pixel art sprite animation strip of Leorio Paradinight from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall young man with short spiky black hair and small round tinted glasses, wearing a dark blue business suit with a loose tie, carrying a briefcase; tall, average build. 4 frames in one horizontal row: two frames of a standing block with forearms raised, two frames of a crouching block. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### leorio_hit
```
Pixel art sprite animation strip of Leorio Paradinight from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall young man with short spiky black hair and small round tinted glasses, wearing a dark blue business suit with a loose tie, carrying a briefcase; tall, average build. 4 frames in one horizontal row: light hit recoil to the head, light hit recoil to the body, heavy hit recoil leaning far back, crouching hit recoil. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### leorio_knockdown
```
Pixel art sprite animation strip of Leorio Paradinight from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall young man with short spiky black hair and small round tinted glasses, wearing a dark blue business suit with a loose tie, carrying a briefcase; tall, average build. 7 frames in one horizontal row: launched backward through the air, falling, hitting the ground, lying on their back, then getting back up in three frames. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### leorio_light_combo
```
Pixel art sprite animation strip of Leorio Paradinight from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall young man with short spiky black hair and small round tinted glasses, wearing a dark blue business suit with a loose tie, carrying a briefcase; tall, average build. 9 frames in one horizontal row: three quick attacks: Jab (3 frames), Hook (3 frames), Front Kick (3 frames), with motion lines on the striking limb. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### leorio_heavy
```
Pixel art sprite animation strip of Leorio Paradinight from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall young man with short spiky black hair and small round tinted glasses, wearing a dark blue business suit with a loose tie, carrying a briefcase; tall, average build. 10 frames in one horizontal row: Briefcase Swing with a big wind-up (5 frames), then Uppercut, a rising attack that launches upward (5 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### leorio_heavy_forward
```
Pixel art sprite animation strip of Leorio Paradinight from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall young man with short spiky black hair and small round tinted glasses, wearing a dark blue business suit with a loose tie, carrying a briefcase; tall, average build. 6 frames in one horizontal row: Stepping Hook: a stepping forward attack with long reach. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### leorio_crouch_attacks
```
Pixel art sprite animation strip of Leorio Paradinight from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall young man with short spiky black hair and small round tinted glasses, wearing a dark blue business suit with a loose tie, carrying a briefcase; tall, average build. 9 frames in one horizontal row: Low Jab while crouching (4 frames), then Leg Sweep along the floor (5 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### leorio_air_attacks
```
Pixel art sprite animation strip of Leorio Paradinight from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall young man with short spiky black hair and small round tinted glasses, wearing a dark blue business suit with a loose tie, carrying a briefcase; tall, average build. 8 frames in one horizontal row: all in mid-air: Air Knee (4 frames), then Briefcase Drop coming down hard (4 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### leorio_warp_punch
```
Pixel art sprite animation strip of Leorio Paradinight from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall young man with short spiky black hair and small round tinted glasses, wearing a dark blue business suit with a loose tie, carrying a briefcase; tall, average build. 5 frames in one horizontal row: performing Warp Punch, one of their signature special moves, faithful to how it looks in the anime. A thrown or created attack is drawn leaving the body. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### leorio_warp_punch_projectile
```
Pixel art sprite animation strip of the Warp Punch attack effect used by Leorio Paradinight in the 2011 Hunter x Hunter anime, exactly matching the anime look. 4 frames in one horizontal row, the effect alone (no character), looping, seen from the side moving right. Nintendo DS anime fighting game pixel art style, clean dark outlines, limited palette. Flat pure magenta (#FF00FF) background, no text.
```

### leorio_briefcase_rush
```
Pixel art sprite animation strip of Leorio Paradinight from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall young man with short spiky black hair and small round tinted glasses, wearing a dark blue business suit with a loose tie, carrying a briefcase; tall, average build. 5 frames in one horizontal row: performing Briefcase Rush, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### leorio_doctor_uppercut
```
Pixel art sprite animation strip of Leorio Paradinight from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall young man with short spiky black hair and small round tinted glasses, wearing a dark blue business suit with a loose tie, carrying a briefcase; tall, average build. 5 frames in one horizontal row: performing Doctor Uppercut, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### leorio_grab
```
Pixel art sprite animation strip of Leorio Paradinight from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall young man with short spiky black hair and small round tinted glasses, wearing a dark blue business suit with a loose tie, carrying a briefcase; tall, average build. 6 frames in one horizontal row: Collar Grab: grabbing the opponent (not shown), pulling in, then throwing them. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### leorio_dizzy
```
Pixel art sprite animation strip of Leorio Paradinight from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall young man with short spiky black hair and small round tinted glasses, wearing a dark blue business suit with a loose tie, carrying a briefcase; tall, average build. 4 frames in one horizontal row: dazed after a guard crush, swaying on wobbly legs, small stars circling the head. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### leorio_ren
```
Pixel art sprite animation strip of Leorio Paradinight from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall young man with short spiky black hair and small round tinted glasses, wearing a dark blue business suit with a loose tie, carrying a briefcase; tall, average build. 4 frames in one horizontal row: charging Nen aura (Ren): a strong stance as a glowing aura flares up around the whole body in the colour #9ee6a8, pulsing bigger each frame. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### leorio_ken
```
Pixel art sprite animation strip of Leorio Paradinight from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall young man with short spiky black hair and small round tinted glasses, wearing a dark blue business suit with a loose tie, carrying a briefcase; tall, average build. 2 frames in one horizontal row: a calm guarded stance with a steady thin layer of Nen aura in the colour #9ee6a8 covering the whole body (Ken). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### leorio_ko
```
Pixel art sprite animation strip of Leorio Paradinight from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall young man with short spiky black hair and small round tinted glasses, wearing a dark blue business suit with a loose tie, carrying a briefcase; tall, average build. 6 frames in one horizontal row: Ko: Warp Smash: gathering all their Nen into one strike, then a devastating blow with a blinding flash. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### leorio_hatsu
```
Pixel art sprite animation strip of Leorio Paradinight from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall young man with short spiky black hair and small round tinted glasses, wearing a dark blue business suit with a loose tie, carrying a briefcase; tall, average build. 5 frames in one horizontal row: their Hatsu, Warp Barrage, faithful to how it looks in the anime, with dramatic Nen effects. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### leorio_max_hatsu
```
Pixel art sprite animation strip of Leorio Paradinight from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall young man with short spiky black hair and small round tinted glasses, wearing a dark blue business suit with a loose tie, carrying a briefcase; tall, average build. 7 frames in one horizontal row: their strongest technique, Doctor's Fury, at full power, with huge Nen effects. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### leorio_win
```
Pixel art sprite animation strip of Leorio Paradinight from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall young man with short spiky black hair and small round tinted glasses, wearing a dark blue business suit with a loose tie, carrying a briefcase; tall, average build. 6 frames in one horizontal row: a victory pose in character. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### leorio_portrait
```
Pixel art bust portrait of Leorio Paradinight from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall young man with short spiky black hair and small round tinted glasses, wearing a dark blue business suit with a loose tie, carrying a briefcase. Head and shoulders, three-quarter view facing right, for a fighting game character select screen. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Portrait aspect ratio 2:3. Flat pure magenta (#FF00FF) background, no text.
```

### leorio_face_icon
```
Tiny pixel art face icon of Leorio Paradinight from the 2011 Hunter x Hunter anime, exactly matching the anime design, for a fighting game health bar. Face only, three-quarter view facing right, very readable at 32 by 24 pixels. Clean dark outlines, limited palette. Flat pure magenta (#FF00FF) background, no text.
```

### leorio_hatsu_cutin
```
Dramatic anime fighting game ultimate cut-in banner, pixel art, of Leorio Paradinight from the 2011 Hunter x Hunter anime, exactly matching the anime design: close-up of the face with an intense expression, Nen aura in the colour #9ee6a8 blazing around them, speed lines. Wide banner, aspect ratio 13:5. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading. No text.
```

---

## Hisoka

### hisoka_ref_sheet
```
Pixel art character model sheet of Hisoka Morow from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall lean man with slicked-up magenta hair and golden eyes, a star mark on one cheek and a teardrop mark on the other, wearing a pale jester-style top with card suit symbols and loose purple pants, holding playing cards; tall and lean. Show four views in one row: front, right side, back, three-quarter. Neutral standing pose. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading with 2-3 tones per colour, limited palette. Flat pure magenta (#FF00FF) background, no text, no shadows.
```

### hisoka_idle
```
Pixel art sprite animation strip of Hisoka Morow from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall lean man with slicked-up magenta hair and golden eyes, a star mark on one cheek and a teardrop mark on the other, wearing a pale jester-style top with card suit symbols and loose purple pants, holding playing cards; tall and lean. 6 frames in one horizontal row: fighting idle stance in their signature style, a gentle breathing bounce across the frames. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### hisoka_walk
```
Pixel art sprite animation strip of Hisoka Morow from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall lean man with slicked-up magenta hair and golden eyes, a star mark on one cheek and a teardrop mark on the other, wearing a pale jester-style top with card suit symbols and loose purple pants, holding playing cards; tall and lean. 8 frames in one horizontal row: walking forward in fighting stance, a full looping walk cycle. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### hisoka_dash
```
Pixel art sprite animation strip of Hisoka Morow from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall lean man with slicked-up magenta hair and golden eyes, a star mark on one cheek and a teardrop mark on the other, wearing a pale jester-style top with card suit symbols and loose purple pants, holding playing cards; tall and lean. 6 frames in one horizontal row: a fast forward dash, body leaning forward, small dust puffs at the feet. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### hisoka_jump
```
Pixel art sprite animation strip of Hisoka Morow from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall lean man with slicked-up magenta hair and golden eyes, a star mark on one cheek and a teardrop mark on the other, wearing a pale jester-style top with card suit symbols and loose purple pants, holding playing cards; tall and lean. 5 frames in one horizontal row: crouch before jump, leaving the ground, rising with knees tucked, peak of the jump, falling and landing. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### hisoka_crouch
```
Pixel art sprite animation strip of Hisoka Morow from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall lean man with slicked-up magenta hair and golden eyes, a star mark on one cheek and a teardrop mark on the other, wearing a pale jester-style top with card suit symbols and loose purple pants, holding playing cards; tall and lean. 3 frames in one horizontal row: going from standing into a low crouch, then holding a low crouching fighting stance. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### hisoka_block
```
Pixel art sprite animation strip of Hisoka Morow from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall lean man with slicked-up magenta hair and golden eyes, a star mark on one cheek and a teardrop mark on the other, wearing a pale jester-style top with card suit symbols and loose purple pants, holding playing cards; tall and lean. 4 frames in one horizontal row: two frames of a standing block with forearms raised, two frames of a crouching block. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### hisoka_hit
```
Pixel art sprite animation strip of Hisoka Morow from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall lean man with slicked-up magenta hair and golden eyes, a star mark on one cheek and a teardrop mark on the other, wearing a pale jester-style top with card suit symbols and loose purple pants, holding playing cards; tall and lean. 4 frames in one horizontal row: light hit recoil to the head, light hit recoil to the body, heavy hit recoil leaning far back, crouching hit recoil. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### hisoka_knockdown
```
Pixel art sprite animation strip of Hisoka Morow from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall lean man with slicked-up magenta hair and golden eyes, a star mark on one cheek and a teardrop mark on the other, wearing a pale jester-style top with card suit symbols and loose purple pants, holding playing cards; tall and lean. 7 frames in one horizontal row: launched backward through the air, falling, hitting the ground, lying on their back, then getting back up in three frames. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### hisoka_light_combo
```
Pixel art sprite animation strip of Hisoka Morow from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall lean man with slicked-up magenta hair and golden eyes, a star mark on one cheek and a teardrop mark on the other, wearing a pale jester-style top with card suit symbols and loose purple pants, holding playing cards; tall and lean. 9 frames in one horizontal row: three quick attacks: Card Flick (3 frames), Backhand (3 frames), Spin Kick (3 frames), with motion lines on the striking limb. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### hisoka_heavy
```
Pixel art sprite animation strip of Hisoka Morow from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall lean man with slicked-up magenta hair and golden eyes, a star mark on one cheek and a teardrop mark on the other, wearing a pale jester-style top with card suit symbols and loose purple pants, holding playing cards; tall and lean. 10 frames in one horizontal row: Card Slash with a big wind-up (5 frames), then Rising Card, a rising attack that launches upward (5 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### hisoka_heavy_forward
```
Pixel art sprite animation strip of Hisoka Morow from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall lean man with slicked-up magenta hair and golden eyes, a star mark on one cheek and a teardrop mark on the other, wearing a pale jester-style top with card suit symbols and loose purple pants, holding playing cards; tall and lean. 6 frames in one horizontal row: Lunging Slash: a stepping forward attack with long reach. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### hisoka_crouch_attacks
```
Pixel art sprite animation strip of Hisoka Morow from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall lean man with slicked-up magenta hair and golden eyes, a star mark on one cheek and a teardrop mark on the other, wearing a pale jester-style top with card suit symbols and loose purple pants, holding playing cards; tall and lean. 9 frames in one horizontal row: Low Card while crouching (4 frames), then Sweeping Kick along the floor (5 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### hisoka_air_attacks
```
Pixel art sprite animation strip of Hisoka Morow from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall lean man with slicked-up magenta hair and golden eyes, a star mark on one cheek and a teardrop mark on the other, wearing a pale jester-style top with card suit symbols and loose purple pants, holding playing cards; tall and lean. 8 frames in one horizontal row: all in mid-air: Air Card (4 frames), then Diving Kick coming down hard (4 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### hisoka_bungee_gum
```
Pixel art sprite animation strip of Hisoka Morow from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall lean man with slicked-up magenta hair and golden eyes, a star mark on one cheek and a teardrop mark on the other, wearing a pale jester-style top with card suit symbols and loose purple pants, holding playing cards; tall and lean. 4 frames in one horizontal row: performing Bungee Gum, one of their signature special moves, faithful to how it looks in the anime. A thrown or created attack is drawn leaving the body. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### hisoka_bungee_gum_projectile
```
Pixel art sprite animation strip of the Bungee Gum attack effect used by Hisoka Morow in the 2011 Hunter x Hunter anime, exactly matching the anime look. 4 frames in one horizontal row, the effect alone (no character), looping, seen from the side moving right. Nintendo DS anime fighting game pixel art style, clean dark outlines, limited palette. Flat pure magenta (#FF00FF) background, no text.
```

### hisoka_card_toss
```
Pixel art sprite animation strip of Hisoka Morow from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall lean man with slicked-up magenta hair and golden eyes, a star mark on one cheek and a teardrop mark on the other, wearing a pale jester-style top with card suit symbols and loose purple pants, holding playing cards; tall and lean. 4 frames in one horizontal row: performing Card Toss, one of their signature special moves, faithful to how it looks in the anime. A thrown or created attack is drawn leaving the body. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### hisoka_card_toss_projectile
```
Pixel art sprite animation strip of the Card Toss attack effect used by Hisoka Morow in the 2011 Hunter x Hunter anime, exactly matching the anime look. 4 frames in one horizontal row, the effect alone (no character), looping, seen from the side moving right. Nintendo DS anime fighting game pixel art style, clean dark outlines, limited palette. Flat pure magenta (#FF00FF) background, no text.
```

### hisoka_bungee_pull
```
Pixel art sprite animation strip of Hisoka Morow from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall lean man with slicked-up magenta hair and golden eyes, a star mark on one cheek and a teardrop mark on the other, wearing a pale jester-style top with card suit symbols and loose purple pants, holding playing cards; tall and lean. 4 frames in one horizontal row: performing Bungee Pull, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### hisoka_rising_card
```
Pixel art sprite animation strip of Hisoka Morow from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall lean man with slicked-up magenta hair and golden eyes, a star mark on one cheek and a teardrop mark on the other, wearing a pale jester-style top with card suit symbols and loose purple pants, holding playing cards; tall and lean. 5 frames in one horizontal row: performing Rising Card, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### hisoka_grab
```
Pixel art sprite animation strip of Hisoka Morow from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall lean man with slicked-up magenta hair and golden eyes, a star mark on one cheek and a teardrop mark on the other, wearing a pale jester-style top with card suit symbols and loose purple pants, holding playing cards; tall and lean. 6 frames in one horizontal row: Magician Grip: grabbing the opponent (not shown), pulling in, then throwing them. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### hisoka_dizzy
```
Pixel art sprite animation strip of Hisoka Morow from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall lean man with slicked-up magenta hair and golden eyes, a star mark on one cheek and a teardrop mark on the other, wearing a pale jester-style top with card suit symbols and loose purple pants, holding playing cards; tall and lean. 4 frames in one horizontal row: dazed after a guard crush, swaying on wobbly legs, small stars circling the head. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### hisoka_ren
```
Pixel art sprite animation strip of Hisoka Morow from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall lean man with slicked-up magenta hair and golden eyes, a star mark on one cheek and a teardrop mark on the other, wearing a pale jester-style top with card suit symbols and loose purple pants, holding playing cards; tall and lean. 4 frames in one horizontal row: charging Nen aura (Ren): a strong stance as a glowing aura flares up around the whole body in the colour #ff7ac8, pulsing bigger each frame. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### hisoka_ken
```
Pixel art sprite animation strip of Hisoka Morow from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall lean man with slicked-up magenta hair and golden eyes, a star mark on one cheek and a teardrop mark on the other, wearing a pale jester-style top with card suit symbols and loose purple pants, holding playing cards; tall and lean. 2 frames in one horizontal row: a calm guarded stance with a steady thin layer of Nen aura in the colour #ff7ac8 covering the whole body (Ken). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### hisoka_ko
```
Pixel art sprite animation strip of Hisoka Morow from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall lean man with slicked-up magenta hair and golden eyes, a star mark on one cheek and a teardrop mark on the other, wearing a pale jester-style top with card suit symbols and loose purple pants, holding playing cards; tall and lean. 6 frames in one horizontal row: Ko: Texture Surprise: gathering all their Nen into one strike, then a devastating blow with a blinding flash. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### hisoka_hatsu
```
Pixel art sprite animation strip of Hisoka Morow from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall lean man with slicked-up magenta hair and golden eyes, a star mark on one cheek and a teardrop mark on the other, wearing a pale jester-style top with card suit symbols and loose purple pants, holding playing cards; tall and lean. 6 frames in one horizontal row: their Hatsu, Bungee Gum: Snap, faithful to how it looks in the anime, with dramatic Nen effects. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### hisoka_max_hatsu
```
Pixel art sprite animation strip of Hisoka Morow from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall lean man with slicked-up magenta hair and golden eyes, a star mark on one cheek and a teardrop mark on the other, wearing a pale jester-style top with card suit symbols and loose purple pants, holding playing cards; tall and lean. 10 frames in one horizontal row: their strongest technique, Bungee Barrage, at full power, with huge Nen effects. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### hisoka_win
```
Pixel art sprite animation strip of Hisoka Morow from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall lean man with slicked-up magenta hair and golden eyes, a star mark on one cheek and a teardrop mark on the other, wearing a pale jester-style top with card suit symbols and loose purple pants, holding playing cards; tall and lean. 6 frames in one horizontal row: a victory pose in character. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### hisoka_portrait
```
Pixel art bust portrait of Hisoka Morow from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall lean man with slicked-up magenta hair and golden eyes, a star mark on one cheek and a teardrop mark on the other, wearing a pale jester-style top with card suit symbols and loose purple pants, holding playing cards. Head and shoulders, three-quarter view facing right, for a fighting game character select screen. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Portrait aspect ratio 2:3. Flat pure magenta (#FF00FF) background, no text.
```

### hisoka_face_icon
```
Tiny pixel art face icon of Hisoka Morow from the 2011 Hunter x Hunter anime, exactly matching the anime design, for a fighting game health bar. Face only, three-quarter view facing right, very readable at 32 by 24 pixels. Clean dark outlines, limited palette. Flat pure magenta (#FF00FF) background, no text.
```

### hisoka_hatsu_cutin
```
Dramatic anime fighting game ultimate cut-in banner, pixel art, of Hisoka Morow from the 2011 Hunter x Hunter anime, exactly matching the anime design: close-up of the face with an intense expression, Nen aura in the colour #ff7ac8 blazing around them, speed lines. Wide banner, aspect ratio 13:5. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading. No text.
```

---

## Chrollo

### chrollo_ref_sheet
```
Pixel art character model sheet of Chrollo Lucilfer from the 2011 Hunter x Hunter anime, exactly matching the anime design: a lean man with slicked-back black hair and a cross tattoo on his forehead, wearing a long black coat with a white fur collar, holding a closed book; average height, lean. Show four views in one row: front, right side, back, three-quarter. Neutral standing pose. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading with 2-3 tones per colour, limited palette. Flat pure magenta (#FF00FF) background, no text, no shadows.
```

### chrollo_idle
```
Pixel art sprite animation strip of Chrollo Lucilfer from the 2011 Hunter x Hunter anime, exactly matching the anime design: a lean man with slicked-back black hair and a cross tattoo on his forehead, wearing a long black coat with a white fur collar, holding a closed book; average height, lean. 6 frames in one horizontal row: fighting idle stance in their signature style, a gentle breathing bounce across the frames. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### chrollo_walk
```
Pixel art sprite animation strip of Chrollo Lucilfer from the 2011 Hunter x Hunter anime, exactly matching the anime design: a lean man with slicked-back black hair and a cross tattoo on his forehead, wearing a long black coat with a white fur collar, holding a closed book; average height, lean. 8 frames in one horizontal row: walking forward in fighting stance, a full looping walk cycle. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### chrollo_dash
```
Pixel art sprite animation strip of Chrollo Lucilfer from the 2011 Hunter x Hunter anime, exactly matching the anime design: a lean man with slicked-back black hair and a cross tattoo on his forehead, wearing a long black coat with a white fur collar, holding a closed book; average height, lean. 6 frames in one horizontal row: a fast forward dash, body leaning forward, small dust puffs at the feet. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### chrollo_jump
```
Pixel art sprite animation strip of Chrollo Lucilfer from the 2011 Hunter x Hunter anime, exactly matching the anime design: a lean man with slicked-back black hair and a cross tattoo on his forehead, wearing a long black coat with a white fur collar, holding a closed book; average height, lean. 5 frames in one horizontal row: crouch before jump, leaving the ground, rising with knees tucked, peak of the jump, falling and landing. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### chrollo_crouch
```
Pixel art sprite animation strip of Chrollo Lucilfer from the 2011 Hunter x Hunter anime, exactly matching the anime design: a lean man with slicked-back black hair and a cross tattoo on his forehead, wearing a long black coat with a white fur collar, holding a closed book; average height, lean. 3 frames in one horizontal row: going from standing into a low crouch, then holding a low crouching fighting stance. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### chrollo_block
```
Pixel art sprite animation strip of Chrollo Lucilfer from the 2011 Hunter x Hunter anime, exactly matching the anime design: a lean man with slicked-back black hair and a cross tattoo on his forehead, wearing a long black coat with a white fur collar, holding a closed book; average height, lean. 4 frames in one horizontal row: two frames of a standing block with forearms raised, two frames of a crouching block. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### chrollo_hit
```
Pixel art sprite animation strip of Chrollo Lucilfer from the 2011 Hunter x Hunter anime, exactly matching the anime design: a lean man with slicked-back black hair and a cross tattoo on his forehead, wearing a long black coat with a white fur collar, holding a closed book; average height, lean. 4 frames in one horizontal row: light hit recoil to the head, light hit recoil to the body, heavy hit recoil leaning far back, crouching hit recoil. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### chrollo_knockdown
```
Pixel art sprite animation strip of Chrollo Lucilfer from the 2011 Hunter x Hunter anime, exactly matching the anime design: a lean man with slicked-back black hair and a cross tattoo on his forehead, wearing a long black coat with a white fur collar, holding a closed book; average height, lean. 7 frames in one horizontal row: launched backward through the air, falling, hitting the ground, lying on their back, then getting back up in three frames. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### chrollo_light_combo
```
Pixel art sprite animation strip of Chrollo Lucilfer from the 2011 Hunter x Hunter anime, exactly matching the anime design: a lean man with slicked-back black hair and a cross tattoo on his forehead, wearing a long black coat with a white fur collar, holding a closed book; average height, lean. 9 frames in one horizontal row: three quick attacks: Quick Jab (3 frames), Elbow (3 frames), Roundhouse (3 frames), with motion lines on the striking limb. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### chrollo_heavy
```
Pixel art sprite animation strip of Chrollo Lucilfer from the 2011 Hunter x Hunter anime, exactly matching the anime design: a lean man with slicked-back black hair and a cross tattoo on his forehead, wearing a long black coat with a white fur collar, holding a closed book; average height, lean. 10 frames in one horizontal row: Benz Knife with a big wind-up (5 frames), then Rising Knee, a rising attack that launches upward (5 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### chrollo_heavy_forward
```
Pixel art sprite animation strip of Chrollo Lucilfer from the 2011 Hunter x Hunter anime, exactly matching the anime design: a lean man with slicked-back black hair and a cross tattoo on his forehead, wearing a long black coat with a white fur collar, holding a closed book; average height, lean. 6 frames in one horizontal row: Knife Lunge: a stepping forward attack with long reach. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### chrollo_crouch_attacks
```
Pixel art sprite animation strip of Chrollo Lucilfer from the 2011 Hunter x Hunter anime, exactly matching the anime design: a lean man with slicked-back black hair and a cross tattoo on his forehead, wearing a long black coat with a white fur collar, holding a closed book; average height, lean. 9 frames in one horizontal row: Low Kick while crouching (4 frames), then Sweep along the floor (5 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### chrollo_air_attacks
```
Pixel art sprite animation strip of Chrollo Lucilfer from the 2011 Hunter x Hunter anime, exactly matching the anime design: a lean man with slicked-back black hair and a cross tattoo on his forehead, wearing a long black coat with a white fur collar, holding a closed book; average height, lean. 8 frames in one horizontal row: all in mid-air: Air Knee (4 frames), then Axe Kick coming down hard (4 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### chrollo_skill_hunter
```
Pixel art sprite animation strip of Chrollo Lucilfer from the 2011 Hunter x Hunter anime, exactly matching the anime design: a lean man with slicked-back black hair and a cross tattoo on his forehead, wearing a long black coat with a white fur collar, holding a closed book; average height, lean. 5 frames in one horizontal row: performing Skill Hunter, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### chrollo_knife_rush
```
Pixel art sprite animation strip of Chrollo Lucilfer from the 2011 Hunter x Hunter anime, exactly matching the anime design: a lean man with slicked-back black hair and a cross tattoo on his forehead, wearing a long black coat with a white fur collar, holding a closed book; average height, lean. 5 frames in one horizontal row: performing Knife Rush, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### chrollo_rising_knife
```
Pixel art sprite animation strip of Chrollo Lucilfer from the 2011 Hunter x Hunter anime, exactly matching the anime design: a lean man with slicked-back black hair and a cross tattoo on his forehead, wearing a long black coat with a white fur collar, holding a closed book; average height, lean. 5 frames in one horizontal row: performing Rising Knife, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### chrollo_grab
```
Pixel art sprite animation strip of Chrollo Lucilfer from the 2011 Hunter x Hunter anime, exactly matching the anime design: a lean man with slicked-back black hair and a cross tattoo on his forehead, wearing a long black coat with a white fur collar, holding a closed book; average height, lean. 6 frames in one horizontal row: Phantom Grip: grabbing the opponent (not shown), pulling in, then throwing them. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### chrollo_dizzy
```
Pixel art sprite animation strip of Chrollo Lucilfer from the 2011 Hunter x Hunter anime, exactly matching the anime design: a lean man with slicked-back black hair and a cross tattoo on his forehead, wearing a long black coat with a white fur collar, holding a closed book; average height, lean. 4 frames in one horizontal row: dazed after a guard crush, swaying on wobbly legs, small stars circling the head. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### chrollo_ren
```
Pixel art sprite animation strip of Chrollo Lucilfer from the 2011 Hunter x Hunter anime, exactly matching the anime design: a lean man with slicked-back black hair and a cross tattoo on his forehead, wearing a long black coat with a white fur collar, holding a closed book; average height, lean. 4 frames in one horizontal row: charging Nen aura (Ren): a strong stance as a glowing aura flares up around the whole body in the colour #b0b8ff, pulsing bigger each frame. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### chrollo_ken
```
Pixel art sprite animation strip of Chrollo Lucilfer from the 2011 Hunter x Hunter anime, exactly matching the anime design: a lean man with slicked-back black hair and a cross tattoo on his forehead, wearing a long black coat with a white fur collar, holding a closed book; average height, lean. 2 frames in one horizontal row: a calm guarded stance with a steady thin layer of Nen aura in the colour #b0b8ff covering the whole body (Ken). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### chrollo_ko
```
Pixel art sprite animation strip of Chrollo Lucilfer from the 2011 Hunter x Hunter anime, exactly matching the anime design: a lean man with slicked-back black hair and a cross tattoo on his forehead, wearing a long black coat with a white fur collar, holding a closed book; average height, lean. 6 frames in one horizontal row: Ko: Order Stamp: gathering all their Nen into one strike, then a devastating blow with a blinding flash. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### chrollo_hatsu
```
Pixel art sprite animation strip of Chrollo Lucilfer from the 2011 Hunter x Hunter anime, exactly matching the anime design: a lean man with slicked-back black hair and a cross tattoo on his forehead, wearing a long black coat with a white fur collar, holding a closed book; average height, lean. 6 frames in one horizontal row: their Hatsu, Order Stamp, faithful to how it looks in the anime, with dramatic Nen effects. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### chrollo_max_hatsu
```
Pixel art sprite animation strip of Chrollo Lucilfer from the 2011 Hunter x Hunter anime, exactly matching the anime design: a lean man with slicked-back black hair and a cross tattoo on his forehead, wearing a long black coat with a white fur collar, holding a closed book; average height, lean. 7 frames in one horizontal row: their strongest technique, Sun and Moon, at full power, with huge Nen effects. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### chrollo_win
```
Pixel art sprite animation strip of Chrollo Lucilfer from the 2011 Hunter x Hunter anime, exactly matching the anime design: a lean man with slicked-back black hair and a cross tattoo on his forehead, wearing a long black coat with a white fur collar, holding a closed book; average height, lean. 6 frames in one horizontal row: a victory pose in character. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### chrollo_portrait
```
Pixel art bust portrait of Chrollo Lucilfer from the 2011 Hunter x Hunter anime, exactly matching the anime design: a lean man with slicked-back black hair and a cross tattoo on his forehead, wearing a long black coat with a white fur collar, holding a closed book. Head and shoulders, three-quarter view facing right, for a fighting game character select screen. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Portrait aspect ratio 2:3. Flat pure magenta (#FF00FF) background, no text.
```

### chrollo_face_icon
```
Tiny pixel art face icon of Chrollo Lucilfer from the 2011 Hunter x Hunter anime, exactly matching the anime design, for a fighting game health bar. Face only, three-quarter view facing right, very readable at 32 by 24 pixels. Clean dark outlines, limited palette. Flat pure magenta (#FF00FF) background, no text.
```

### chrollo_hatsu_cutin
```
Dramatic anime fighting game ultimate cut-in banner, pixel art, of Chrollo Lucilfer from the 2011 Hunter x Hunter anime, exactly matching the anime design: close-up of the face with an intense expression, Nen aura in the colour #b0b8ff blazing around them, speed lines. Wide banner, aspect ratio 13:5. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading. No text.
```

---

## Uvogin

### uvogin_ref_sheet
```
Pixel art character model sheet of Uvogin from the 2011 Hunter x Hunter anime, exactly matching the anime design: a giant, extremely muscular man with long wild brown hair, wearing rough animal-fur clothing with bare arms; a giant, very broad and heavy. Show four views in one row: front, right side, back, three-quarter. Neutral standing pose. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading with 2-3 tones per colour, limited palette. Flat pure magenta (#FF00FF) background, no text, no shadows.
```

### uvogin_idle
```
Pixel art sprite animation strip of Uvogin from the 2011 Hunter x Hunter anime, exactly matching the anime design: a giant, extremely muscular man with long wild brown hair, wearing rough animal-fur clothing with bare arms; a giant, very broad and heavy. 6 frames in one horizontal row: fighting idle stance in their signature style, a gentle breathing bounce across the frames. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### uvogin_walk
```
Pixel art sprite animation strip of Uvogin from the 2011 Hunter x Hunter anime, exactly matching the anime design: a giant, extremely muscular man with long wild brown hair, wearing rough animal-fur clothing with bare arms; a giant, very broad and heavy. 8 frames in one horizontal row: walking forward in fighting stance, a full looping walk cycle. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### uvogin_dash
```
Pixel art sprite animation strip of Uvogin from the 2011 Hunter x Hunter anime, exactly matching the anime design: a giant, extremely muscular man with long wild brown hair, wearing rough animal-fur clothing with bare arms; a giant, very broad and heavy. 6 frames in one horizontal row: a fast forward dash, body leaning forward, small dust puffs at the feet. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### uvogin_jump
```
Pixel art sprite animation strip of Uvogin from the 2011 Hunter x Hunter anime, exactly matching the anime design: a giant, extremely muscular man with long wild brown hair, wearing rough animal-fur clothing with bare arms; a giant, very broad and heavy. 5 frames in one horizontal row: crouch before jump, leaving the ground, rising with knees tucked, peak of the jump, falling and landing. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### uvogin_crouch
```
Pixel art sprite animation strip of Uvogin from the 2011 Hunter x Hunter anime, exactly matching the anime design: a giant, extremely muscular man with long wild brown hair, wearing rough animal-fur clothing with bare arms; a giant, very broad and heavy. 3 frames in one horizontal row: going from standing into a low crouch, then holding a low crouching fighting stance. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### uvogin_block
```
Pixel art sprite animation strip of Uvogin from the 2011 Hunter x Hunter anime, exactly matching the anime design: a giant, extremely muscular man with long wild brown hair, wearing rough animal-fur clothing with bare arms; a giant, very broad and heavy. 4 frames in one horizontal row: two frames of a standing block with forearms raised, two frames of a crouching block. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### uvogin_hit
```
Pixel art sprite animation strip of Uvogin from the 2011 Hunter x Hunter anime, exactly matching the anime design: a giant, extremely muscular man with long wild brown hair, wearing rough animal-fur clothing with bare arms; a giant, very broad and heavy. 4 frames in one horizontal row: light hit recoil to the head, light hit recoil to the body, heavy hit recoil leaning far back, crouching hit recoil. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### uvogin_knockdown
```
Pixel art sprite animation strip of Uvogin from the 2011 Hunter x Hunter anime, exactly matching the anime design: a giant, extremely muscular man with long wild brown hair, wearing rough animal-fur clothing with bare arms; a giant, very broad and heavy. 7 frames in one horizontal row: launched backward through the air, falling, hitting the ground, lying on their back, then getting back up in three frames. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### uvogin_light_combo
```
Pixel art sprite animation strip of Uvogin from the 2011 Hunter x Hunter anime, exactly matching the anime design: a giant, extremely muscular man with long wild brown hair, wearing rough animal-fur clothing with bare arms; a giant, very broad and heavy. 9 frames in one horizontal row: three quick attacks: Hammer Jab (3 frames), Backfist (3 frames), Stomp Kick (3 frames), with motion lines on the striking limb. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### uvogin_heavy
```
Pixel art sprite animation strip of Uvogin from the 2011 Hunter x Hunter anime, exactly matching the anime design: a giant, extremely muscular man with long wild brown hair, wearing rough animal-fur clothing with bare arms; a giant, very broad and heavy. 10 frames in one horizontal row: Big Punch with a big wind-up (5 frames), then Mountain Uppercut, a rising attack that launches upward (5 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### uvogin_heavy_forward
```
Pixel art sprite animation strip of Uvogin from the 2011 Hunter x Hunter anime, exactly matching the anime design: a giant, extremely muscular man with long wild brown hair, wearing rough animal-fur clothing with bare arms; a giant, very broad and heavy. 6 frames in one horizontal row: Charging Punch: a stepping forward attack with long reach. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### uvogin_crouch_attacks
```
Pixel art sprite animation strip of Uvogin from the 2011 Hunter x Hunter anime, exactly matching the anime design: a giant, extremely muscular man with long wild brown hair, wearing rough animal-fur clothing with bare arms; a giant, very broad and heavy. 9 frames in one horizontal row: Low Punch while crouching (4 frames), then Ground Pound along the floor (5 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### uvogin_air_attacks
```
Pixel art sprite animation strip of Uvogin from the 2011 Hunter x Hunter anime, exactly matching the anime design: a giant, extremely muscular man with long wild brown hair, wearing rough animal-fur clothing with bare arms; a giant, very broad and heavy. 8 frames in one horizontal row: all in mid-air: Air Elbow (4 frames), then Body Drop coming down hard (4 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### uvogin_roar
```
Pixel art sprite animation strip of Uvogin from the 2011 Hunter x Hunter anime, exactly matching the anime design: a giant, extremely muscular man with long wild brown hair, wearing rough animal-fur clothing with bare arms; a giant, very broad and heavy. 4 frames in one horizontal row: performing Roar, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### uvogin_bull_charge
```
Pixel art sprite animation strip of Uvogin from the 2011 Hunter x Hunter anime, exactly matching the anime design: a giant, extremely muscular man with long wild brown hair, wearing rough animal-fur clothing with bare arms; a giant, very broad and heavy. 5 frames in one horizontal row: performing Bull Charge, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### uvogin_rock_breaker
```
Pixel art sprite animation strip of Uvogin from the 2011 Hunter x Hunter anime, exactly matching the anime design: a giant, extremely muscular man with long wild brown hair, wearing rough animal-fur clothing with bare arms; a giant, very broad and heavy. 5 frames in one horizontal row: performing Rock Breaker, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### uvogin_grab
```
Pixel art sprite animation strip of Uvogin from the 2011 Hunter x Hunter anime, exactly matching the anime design: a giant, extremely muscular man with long wild brown hair, wearing rough animal-fur clothing with bare arms; a giant, very broad and heavy. 6 frames in one horizontal row: Bear Hug: grabbing the opponent (not shown), pulling in, then throwing them. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### uvogin_dizzy
```
Pixel art sprite animation strip of Uvogin from the 2011 Hunter x Hunter anime, exactly matching the anime design: a giant, extremely muscular man with long wild brown hair, wearing rough animal-fur clothing with bare arms; a giant, very broad and heavy. 4 frames in one horizontal row: dazed after a guard crush, swaying on wobbly legs, small stars circling the head. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### uvogin_ren
```
Pixel art sprite animation strip of Uvogin from the 2011 Hunter x Hunter anime, exactly matching the anime design: a giant, extremely muscular man with long wild brown hair, wearing rough animal-fur clothing with bare arms; a giant, very broad and heavy. 4 frames in one horizontal row: charging Nen aura (Ren): a strong stance as a glowing aura flares up around the whole body in the colour #ffb35a, pulsing bigger each frame. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### uvogin_ken
```
Pixel art sprite animation strip of Uvogin from the 2011 Hunter x Hunter anime, exactly matching the anime design: a giant, extremely muscular man with long wild brown hair, wearing rough animal-fur clothing with bare arms; a giant, very broad and heavy. 2 frames in one horizontal row: a calm guarded stance with a steady thin layer of Nen aura in the colour #ffb35a covering the whole body (Ken). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### uvogin_ko
```
Pixel art sprite animation strip of Uvogin from the 2011 Hunter x Hunter anime, exactly matching the anime design: a giant, extremely muscular man with long wild brown hair, wearing rough animal-fur clothing with bare arms; a giant, very broad and heavy. 6 frames in one horizontal row: Ko: Big Bang: gathering all their Nen into one strike, then a devastating blow with a blinding flash. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### uvogin_hatsu
```
Pixel art sprite animation strip of Uvogin from the 2011 Hunter x Hunter anime, exactly matching the anime design: a giant, extremely muscular man with long wild brown hair, wearing rough animal-fur clothing with bare arms; a giant, very broad and heavy. 7 frames in one horizontal row: their Hatsu, Big Bang Impact, faithful to how it looks in the anime, with dramatic Nen effects. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### uvogin_max_hatsu
```
Pixel art sprite animation strip of Uvogin from the 2011 Hunter x Hunter anime, exactly matching the anime design: a giant, extremely muscular man with long wild brown hair, wearing rough animal-fur clothing with bare arms; a giant, very broad and heavy. 7 frames in one horizontal row: their strongest technique, Big Bang Impact: Full Power, at full power, with huge Nen effects. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### uvogin_win
```
Pixel art sprite animation strip of Uvogin from the 2011 Hunter x Hunter anime, exactly matching the anime design: a giant, extremely muscular man with long wild brown hair, wearing rough animal-fur clothing with bare arms; a giant, very broad and heavy. 6 frames in one horizontal row: a victory pose in character. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### uvogin_portrait
```
Pixel art bust portrait of Uvogin from the 2011 Hunter x Hunter anime, exactly matching the anime design: a giant, extremely muscular man with long wild brown hair, wearing rough animal-fur clothing with bare arms. Head and shoulders, three-quarter view facing right, for a fighting game character select screen. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Portrait aspect ratio 2:3. Flat pure magenta (#FF00FF) background, no text.
```

### uvogin_face_icon
```
Tiny pixel art face icon of Uvogin from the 2011 Hunter x Hunter anime, exactly matching the anime design, for a fighting game health bar. Face only, three-quarter view facing right, very readable at 32 by 24 pixels. Clean dark outlines, limited palette. Flat pure magenta (#FF00FF) background, no text.
```

### uvogin_hatsu_cutin
```
Dramatic anime fighting game ultimate cut-in banner, pixel art, of Uvogin from the 2011 Hunter x Hunter anime, exactly matching the anime design: close-up of the face with an intense expression, Nen aura in the colour #ffb35a blazing around them, speed lines. Wide banner, aspect ratio 13:5. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading. No text.
```

---

## Netero

### netero_ref_sheet
```
Pixel art character model sheet of Isaac Netero from the 2011 Hunter x Hunter anime, exactly matching the anime design: a small elderly man, bald with a long white beard and a small topknot, wearing a white martial arts shirt with a black kanji for heart on it, loose pants and sandals; short and wiry. Show four views in one row: front, right side, back, three-quarter. Neutral standing pose. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading with 2-3 tones per colour, limited palette. Flat pure magenta (#FF00FF) background, no text, no shadows.
```

### netero_idle
```
Pixel art sprite animation strip of Isaac Netero from the 2011 Hunter x Hunter anime, exactly matching the anime design: a small elderly man, bald with a long white beard and a small topknot, wearing a white martial arts shirt with a black kanji for heart on it, loose pants and sandals; short and wiry. 6 frames in one horizontal row: fighting idle stance in their signature style, a gentle breathing bounce across the frames. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### netero_walk
```
Pixel art sprite animation strip of Isaac Netero from the 2011 Hunter x Hunter anime, exactly matching the anime design: a small elderly man, bald with a long white beard and a small topknot, wearing a white martial arts shirt with a black kanji for heart on it, loose pants and sandals; short and wiry. 8 frames in one horizontal row: walking forward in fighting stance, a full looping walk cycle. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### netero_dash
```
Pixel art sprite animation strip of Isaac Netero from the 2011 Hunter x Hunter anime, exactly matching the anime design: a small elderly man, bald with a long white beard and a small topknot, wearing a white martial arts shirt with a black kanji for heart on it, loose pants and sandals; short and wiry. 6 frames in one horizontal row: a fast forward dash, body leaning forward, small dust puffs at the feet. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### netero_jump
```
Pixel art sprite animation strip of Isaac Netero from the 2011 Hunter x Hunter anime, exactly matching the anime design: a small elderly man, bald with a long white beard and a small topknot, wearing a white martial arts shirt with a black kanji for heart on it, loose pants and sandals; short and wiry. 5 frames in one horizontal row: crouch before jump, leaving the ground, rising with knees tucked, peak of the jump, falling and landing. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### netero_crouch
```
Pixel art sprite animation strip of Isaac Netero from the 2011 Hunter x Hunter anime, exactly matching the anime design: a small elderly man, bald with a long white beard and a small topknot, wearing a white martial arts shirt with a black kanji for heart on it, loose pants and sandals; short and wiry. 3 frames in one horizontal row: going from standing into a low crouch, then holding a low crouching fighting stance. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### netero_block
```
Pixel art sprite animation strip of Isaac Netero from the 2011 Hunter x Hunter anime, exactly matching the anime design: a small elderly man, bald with a long white beard and a small topknot, wearing a white martial arts shirt with a black kanji for heart on it, loose pants and sandals; short and wiry. 4 frames in one horizontal row: two frames of a standing block with forearms raised, two frames of a crouching block. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### netero_hit
```
Pixel art sprite animation strip of Isaac Netero from the 2011 Hunter x Hunter anime, exactly matching the anime design: a small elderly man, bald with a long white beard and a small topknot, wearing a white martial arts shirt with a black kanji for heart on it, loose pants and sandals; short and wiry. 4 frames in one horizontal row: light hit recoil to the head, light hit recoil to the body, heavy hit recoil leaning far back, crouching hit recoil. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### netero_knockdown
```
Pixel art sprite animation strip of Isaac Netero from the 2011 Hunter x Hunter anime, exactly matching the anime design: a small elderly man, bald with a long white beard and a small topknot, wearing a white martial arts shirt with a black kanji for heart on it, loose pants and sandals; short and wiry. 7 frames in one horizontal row: launched backward through the air, falling, hitting the ground, lying on their back, then getting back up in three frames. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### netero_light_combo
```
Pixel art sprite animation strip of Isaac Netero from the 2011 Hunter x Hunter anime, exactly matching the anime design: a small elderly man, bald with a long white beard and a small topknot, wearing a white martial arts shirt with a black kanji for heart on it, loose pants and sandals; short and wiry. 9 frames in one horizontal row: three quick attacks: Palm Tap (3 frames), Palm Strike (3 frames), Kannon Kick (3 frames), with motion lines on the striking limb. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### netero_heavy
```
Pixel art sprite animation strip of Isaac Netero from the 2011 Hunter x Hunter anime, exactly matching the anime design: a small elderly man, bald with a long white beard and a small topknot, wearing a white martial arts shirt with a black kanji for heart on it, loose pants and sandals; short and wiry. 10 frames in one horizontal row: Thousand Palm with a big wind-up (5 frames), then Rising Palm, a rising attack that launches upward (5 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### netero_heavy_forward
```
Pixel art sprite animation strip of Isaac Netero from the 2011 Hunter x Hunter anime, exactly matching the anime design: a small elderly man, bald with a long white beard and a small topknot, wearing a white martial arts shirt with a black kanji for heart on it, loose pants and sandals; short and wiry. 6 frames in one horizontal row: Gliding Palm: a stepping forward attack with long reach. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### netero_crouch_attacks
```
Pixel art sprite animation strip of Isaac Netero from the 2011 Hunter x Hunter anime, exactly matching the anime design: a small elderly man, bald with a long white beard and a small topknot, wearing a white martial arts shirt with a black kanji for heart on it, loose pants and sandals; short and wiry. 9 frames in one horizontal row: Low Palm while crouching (4 frames), then Sweeping Palm along the floor (5 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### netero_air_attacks
```
Pixel art sprite animation strip of Isaac Netero from the 2011 Hunter x Hunter anime, exactly matching the anime design: a small elderly man, bald with a long white beard and a small topknot, wearing a white martial arts shirt with a black kanji for heart on it, loose pants and sandals; short and wiry. 8 frames in one horizontal row: all in mid-air: Air Palm (4 frames), then Falling Palm coming down hard (4 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### netero_kannon_palm
```
Pixel art sprite animation strip of Isaac Netero from the 2011 Hunter x Hunter anime, exactly matching the anime design: a small elderly man, bald with a long white beard and a small topknot, wearing a white martial arts shirt with a black kanji for heart on it, loose pants and sandals; short and wiry. 5 frames in one horizontal row: performing Kannon Palm, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### netero_ninety_nine_hands
```
Pixel art sprite animation strip of Isaac Netero from the 2011 Hunter x Hunter anime, exactly matching the anime design: a small elderly man, bald with a long white beard and a small topknot, wearing a white martial arts shirt with a black kanji for heart on it, loose pants and sandals; short and wiry. 7 frames in one horizontal row: performing Ninety-Nine Hands, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### netero_rising_kannon
```
Pixel art sprite animation strip of Isaac Netero from the 2011 Hunter x Hunter anime, exactly matching the anime design: a small elderly man, bald with a long white beard and a small topknot, wearing a white martial arts shirt with a black kanji for heart on it, loose pants and sandals; short and wiry. 5 frames in one horizontal row: performing Rising Kannon, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### netero_grab
```
Pixel art sprite animation strip of Isaac Netero from the 2011 Hunter x Hunter anime, exactly matching the anime design: a small elderly man, bald with a long white beard and a small topknot, wearing a white martial arts shirt with a black kanji for heart on it, loose pants and sandals; short and wiry. 6 frames in one horizontal row: Monk Grip: grabbing the opponent (not shown), pulling in, then throwing them. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### netero_dizzy
```
Pixel art sprite animation strip of Isaac Netero from the 2011 Hunter x Hunter anime, exactly matching the anime design: a small elderly man, bald with a long white beard and a small topknot, wearing a white martial arts shirt with a black kanji for heart on it, loose pants and sandals; short and wiry. 4 frames in one horizontal row: dazed after a guard crush, swaying on wobbly legs, small stars circling the head. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### netero_ren
```
Pixel art sprite animation strip of Isaac Netero from the 2011 Hunter x Hunter anime, exactly matching the anime design: a small elderly man, bald with a long white beard and a small topknot, wearing a white martial arts shirt with a black kanji for heart on it, loose pants and sandals; short and wiry. 4 frames in one horizontal row: charging Nen aura (Ren): a strong stance as a glowing aura flares up around the whole body in the colour #ffe9a8, pulsing bigger each frame. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### netero_ken
```
Pixel art sprite animation strip of Isaac Netero from the 2011 Hunter x Hunter anime, exactly matching the anime design: a small elderly man, bald with a long white beard and a small topknot, wearing a white martial arts shirt with a black kanji for heart on it, loose pants and sandals; short and wiry. 2 frames in one horizontal row: a calm guarded stance with a steady thin layer of Nen aura in the colour #ffe9a8 covering the whole body (Ken). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### netero_ko
```
Pixel art sprite animation strip of Isaac Netero from the 2011 Hunter x Hunter anime, exactly matching the anime design: a small elderly man, bald with a long white beard and a small topknot, wearing a white martial arts shirt with a black kanji for heart on it, loose pants and sandals; short and wiry. 6 frames in one horizontal row: Ko: First Hand: gathering all their Nen into one strike, then a devastating blow with a blinding flash. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### netero_hatsu
```
Pixel art sprite animation strip of Isaac Netero from the 2011 Hunter x Hunter anime, exactly matching the anime design: a small elderly man, bald with a long white beard and a small topknot, wearing a white martial arts shirt with a black kanji for heart on it, loose pants and sandals; short and wiry. 5 frames in one horizontal row: their Hatsu, Hyakushiki Kannon: First Hand, faithful to how it looks in the anime, with dramatic Nen effects. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### netero_max_hatsu
```
Pixel art sprite animation strip of Isaac Netero from the 2011 Hunter x Hunter anime, exactly matching the anime design: a small elderly man, bald with a long white beard and a small topknot, wearing a white martial arts shirt with a black kanji for heart on it, loose pants and sandals; short and wiry. 8 frames in one horizontal row: their strongest technique, Zero Hand, at full power, with huge Nen effects. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### netero_win
```
Pixel art sprite animation strip of Isaac Netero from the 2011 Hunter x Hunter anime, exactly matching the anime design: a small elderly man, bald with a long white beard and a small topknot, wearing a white martial arts shirt with a black kanji for heart on it, loose pants and sandals; short and wiry. 6 frames in one horizontal row: a victory pose in character. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### netero_portrait
```
Pixel art bust portrait of Isaac Netero from the 2011 Hunter x Hunter anime, exactly matching the anime design: a small elderly man, bald with a long white beard and a small topknot, wearing a white martial arts shirt with a black kanji for heart on it, loose pants and sandals. Head and shoulders, three-quarter view facing right, for a fighting game character select screen. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Portrait aspect ratio 2:3. Flat pure magenta (#FF00FF) background, no text.
```

### netero_face_icon
```
Tiny pixel art face icon of Isaac Netero from the 2011 Hunter x Hunter anime, exactly matching the anime design, for a fighting game health bar. Face only, three-quarter view facing right, very readable at 32 by 24 pixels. Clean dark outlines, limited palette. Flat pure magenta (#FF00FF) background, no text.
```

### netero_hatsu_cutin
```
Dramatic anime fighting game ultimate cut-in banner, pixel art, of Isaac Netero from the 2011 Hunter x Hunter anime, exactly matching the anime design: close-up of the face with an intense expression, Nen aura in the colour #ffe9a8 blazing around them, speed lines. Wide banner, aspect ratio 13:5. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading. No text.
```

---

## New stages

### stage_trick_tower
```
Pixel art 2D fighting game stage background of the rooftop of Trick Tower from the 2011 Hunter x Hunter anime Hunter Exam arc, exactly matching the anime's look: a flat round stone rooftop high above the clouds with low battlements at the edge, hidden trapdoors in the floor, a dusk sky in orange and purple with distant mountains. Side-on view with a flat floor running across the bottom fifth of the image, nobody in the scene. Wide format 16:9, designed to scroll horizontally. Nintendo DS anime fighting game pixel art style, clean outlines, limited palette. No text.
```

### stage_yorknew
```
Pixel art 2D fighting game stage background of York New City at night from the 2011 Hunter x Hunter anime, exactly matching the anime's look: a wide city street with tall skyscrapers full of lit windows, street lights, a starry dark blue night sky. Side-on view with a flat floor running across the bottom fifth of the image, nobody in the scene. Wide format 16:9, designed to scroll horizontally. Nintendo DS anime fighting game pixel art style, clean outlines, limited palette. No text.
```

### stage_whale_island
```
Pixel art 2D fighting game stage background of the shore of Whale Island from the 2011 Hunter x Hunter anime, exactly matching the anime's look: a sunny sandy beach, calm blue sea with a small distant island, palm trees, bright blue sky with white clouds. Side-on view with a flat floor running across the bottom fifth of the image, nobody in the scene. Wide format 16:9, designed to scroll horizontally. Nintendo DS anime fighting game pixel art style, clean outlines, limited palette. No text.
```

### stage_palace
```
Pixel art 2D fighting game stage background of the courtyard of the East Gorteau royal palace at night from the 2011 Hunter x Hunter anime Chimera Ant arc, exactly matching the anime's look: a marble courtyard floor, a large palace with domes behind a wall with lanterns, a full moon in a dark sky. Side-on view with a flat floor running across the bottom fifth of the image, nobody in the scene. Wide format 16:9, designed to scroll horizontally. Nintendo DS anime fighting game pixel art style, clean outlines, limited palette. No text.
```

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
