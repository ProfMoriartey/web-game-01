# Art prompts

Every art piece in the game has an entry here: a unique name, where it is used, its status, and a prompt ready to paste into an image model.

Using ComfyUI with an anime checkpoint instead of a chat image model? Use the tag-based prompts in [`COMFYUI_PROMPTS.md`](COMFYUI_PROMPTS.md): same pieces and frame counts, one image per frame. The status and slicing tables below still apply.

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
| Kortopi | 42 px | Very short, round |
| Kalluto | 47 px | Short, slim child |
| Bisky | 48 px | Short, small |
| Feitan | 50 px | Short, slim |
| Machi | 54 px | Short, slim |
| Shizuku | 55 px | Short, slim |
| Neferpitou | 60 px | Average, slim and agile |
| Shalnark | 63 px | Average, slim |
| Bonolenov | 64 px | Average, sturdy |
| Meruem | 64 px | Average, lean but powerful |
| Nobunaga | 65 px | Average, lean |
| Pakunoda | 66 px | Tall, slim |
| Phinks | 67 px | Tall, athletic |
| Shaiapouf | 68 px | Tall, slender |
| Franklin | 92 px | Giant, very broad |
| Youpi | 98 px | Giant, very broad and heavy |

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
| nobunaga_idle | 6 | idle | `--fps 6 --loop` |
| nobunaga_walk | 8 | walk | `--fps 10 --loop` |
| nobunaga_dash | 6 | dash | `--fps 14 --loop` |
| nobunaga_jump | 5 | jump | `--range 1-4` |
| nobunaga_jump | 5 | backdash | `--range 2-4` |
| nobunaga_crouch | 3 | crouch | `--range 3-3` |
| nobunaga_block | 4 | guard / guardLow | `--range 1-2` / `--range 3-4` |
| nobunaga_hit | 4 | hit / thrown | `--range 1-2` / `--range 3-3` |
| nobunaga_knockdown | 7 | launched / down / getup | `--range 1-3` / `--range 4-4` / `--range 5-7` |
| nobunaga_light_combo | 9 | lightA / lightB / lightC | `--range 1-3` / `--range 4-6` / `--range 7-9` |
| nobunaga_heavy | 10 | heavy / heavyUp | `--range 1-5` / `--range 6-10` |
| nobunaga_heavy_forward | 6 | heavyFwd |  |
| nobunaga_crouch_attacks | 9 | crouchLight / crouchHeavy | `--range 1-4` / `--range 5-9` |
| nobunaga_air_attacks | 8 | airLight / airHeavy | `--range 1-4` / `--range 5-8` |
| nobunaga_iai_draw | 5 | specialN |  |
| nobunaga_lunging_cut | 5 | specialF |  |
| nobunaga_iai_flash | 5 | specialB |  |
| nobunaga_rising_draw | 5 | specialU |  |
| nobunaga_en_iai_stance | 4 | specialD |  |
| nobunaga_grab | 6 | grab / grabBack | (both the same strip) |
| nobunaga_dizzy | 4 | dizzy | `--fps 4 --loop` |
| nobunaga_ren | 4 | ren | `--fps 8 --loop` |
| nobunaga_ken | 2 | ken | `--range 1-1` |
| nobunaga_ko | 6 | ko |  |
| nobunaga_hatsu | 5 | hatsu |  |
| nobunaga_max_hatsu | 9 | maxHatsu |  |
| nobunaga_win | 6 | win | `--fps 6 --loop` |
| feitan_idle | 6 | idle | `--fps 6 --loop` |
| feitan_walk | 8 | walk | `--fps 10 --loop` |
| feitan_dash | 6 | dash | `--fps 14 --loop` |
| feitan_jump | 5 | jump | `--range 1-4` |
| feitan_jump | 5 | backdash | `--range 2-4` |
| feitan_crouch | 3 | crouch | `--range 3-3` |
| feitan_block | 4 | guard / guardLow | `--range 1-2` / `--range 3-4` |
| feitan_hit | 4 | hit / thrown | `--range 1-2` / `--range 3-3` |
| feitan_knockdown | 7 | launched / down / getup | `--range 1-3` / `--range 4-4` / `--range 5-7` |
| feitan_light_combo | 9 | lightA / lightB / lightC | `--range 1-3` / `--range 4-6` / `--range 7-9` |
| feitan_heavy | 10 | heavy / heavyUp | `--range 1-5` / `--range 6-10` |
| feitan_heavy_forward | 6 | heavyFwd |  |
| feitan_crouch_attacks | 9 | crouchLight / crouchHeavy | `--range 1-4` / `--range 5-9` |
| feitan_air_attacks | 8 | airLight / airHeavy | `--range 1-4` / `--range 5-8` |
| feitan_umbrella_gun | 4 | specialN |  |
| feitan_umbrella_gun_projectile | 4 | specialN_projectile | `--projectile --fps 12 --loop` |
| feitan_shadow_step | 5 | specialF |  |
| feitan_pain_packer_payback | 5 | specialB |  |
| feitan_rising_blade | 5 | specialU |  |
| feitan_pain_packer | 4 | specialD |  |
| feitan_grab | 6 | grab / grabBack | (both the same strip) |
| feitan_dizzy | 4 | dizzy | `--fps 4 --loop` |
| feitan_ren | 4 | ren | `--fps 8 --loop` |
| feitan_ken | 2 | ken | `--range 1-1` |
| feitan_ko | 6 | ko |  |
| feitan_hatsu | 4 | hatsu |  |
| feitan_max_hatsu | 7 | maxHatsu |  |
| feitan_win | 6 | win | `--fps 6 --loop` |
| machi_idle | 6 | idle | `--fps 6 --loop` |
| machi_walk | 8 | walk | `--fps 10 --loop` |
| machi_dash | 6 | dash | `--fps 14 --loop` |
| machi_jump | 5 | jump | `--range 1-4` |
| machi_jump | 5 | backdash | `--range 2-4` |
| machi_crouch | 3 | crouch | `--range 3-3` |
| machi_block | 4 | guard / guardLow | `--range 1-2` / `--range 3-4` |
| machi_hit | 4 | hit / thrown | `--range 1-2` / `--range 3-3` |
| machi_knockdown | 7 | launched / down / getup | `--range 1-3` / `--range 4-4` / `--range 5-7` |
| machi_light_combo | 9 | lightA / lightB / lightC | `--range 1-3` / `--range 4-6` / `--range 7-9` |
| machi_heavy | 10 | heavy / heavyUp | `--range 1-5` / `--range 6-10` |
| machi_heavy_forward | 6 | heavyFwd |  |
| machi_crouch_attacks | 9 | crouchLight / crouchHeavy | `--range 1-4` / `--range 5-9` |
| machi_air_attacks | 8 | airLight / airHeavy | `--range 1-4` / `--range 5-8` |
| machi_nen_thread | 4 | specialN |  |
| machi_nen_thread_projectile | 4 | specialN_projectile | `--projectile --fps 12 --loop` |
| machi_thread_lash | 5 | specialF |  |
| machi_thread_pull | 4 | specialB |  |
| machi_rising_kick | 5 | specialU |  |
| machi_grab | 6 | grab / grabBack | (both the same strip) |
| machi_dizzy | 4 | dizzy | `--fps 4 --loop` |
| machi_ren | 4 | ren | `--fps 8 --loop` |
| machi_ken | 2 | ken | `--range 1-1` |
| machi_ko | 6 | ko |  |
| machi_hatsu | 4 | hatsu |  |
| machi_max_hatsu | 5 | maxHatsu |  |
| machi_win | 6 | win | `--fps 6 --loop` |
| phinks_idle | 6 | idle | `--fps 6 --loop` |
| phinks_walk | 8 | walk | `--fps 10 --loop` |
| phinks_dash | 6 | dash | `--fps 14 --loop` |
| phinks_jump | 5 | jump | `--range 1-4` |
| phinks_jump | 5 | backdash | `--range 2-4` |
| phinks_crouch | 3 | crouch | `--range 3-3` |
| phinks_block | 4 | guard / guardLow | `--range 1-2` / `--range 3-4` |
| phinks_hit | 4 | hit / thrown | `--range 1-2` / `--range 3-3` |
| phinks_knockdown | 7 | launched / down / getup | `--range 1-3` / `--range 4-4` / `--range 5-7` |
| phinks_light_combo | 9 | lightA / lightB / lightC | `--range 1-3` / `--range 4-6` / `--range 7-9` |
| phinks_heavy | 10 | heavy / heavyUp | `--range 1-5` / `--range 6-10` |
| phinks_heavy_forward | 6 | heavyFwd |  |
| phinks_crouch_attacks | 9 | crouchLight / crouchHeavy | `--range 1-4` / `--range 5-9` |
| phinks_air_attacks | 8 | airLight / airHeavy | `--range 1-4` / `--range 5-8` |
| phinks_straight_punch | 5 | specialN |  |
| phinks_dashing_hook | 5 | specialF |  |
| phinks_rising_uppercut | 5 | specialU |  |
| phinks_arm_spin | 6 | specialD |  |
| phinks_grab | 6 | grab / grabBack | (both the same strip) |
| phinks_dizzy | 4 | dizzy | `--fps 4 --loop` |
| phinks_ren | 4 | ren | `--fps 8 --loop` |
| phinks_ken | 2 | ken | `--range 1-1` |
| phinks_ko | 6 | ko |  |
| phinks_hatsu | 6 | hatsu |  |
| phinks_max_hatsu | 7 | maxHatsu |  |
| phinks_win | 6 | win | `--fps 6 --loop` |
| shalnark_idle | 6 | idle | `--fps 6 --loop` |
| shalnark_walk | 8 | walk | `--fps 10 --loop` |
| shalnark_dash | 6 | dash | `--fps 14 --loop` |
| shalnark_jump | 5 | jump | `--range 1-4` |
| shalnark_jump | 5 | backdash | `--range 2-4` |
| shalnark_crouch | 3 | crouch | `--range 3-3` |
| shalnark_block | 4 | guard / guardLow | `--range 1-2` / `--range 3-4` |
| shalnark_hit | 4 | hit / thrown | `--range 1-2` / `--range 3-3` |
| shalnark_knockdown | 7 | launched / down / getup | `--range 1-3` / `--range 4-4` / `--range 5-7` |
| shalnark_light_combo | 9 | lightA / lightB / lightC | `--range 1-3` / `--range 4-6` / `--range 7-9` |
| shalnark_heavy | 10 | heavy / heavyUp | `--range 1-5` / `--range 6-10` |
| shalnark_heavy_forward | 6 | heavyFwd |  |
| shalnark_crouch_attacks | 9 | crouchLight / crouchHeavy | `--range 1-4` / `--range 5-9` |
| shalnark_air_attacks | 8 | airLight / airHeavy | `--range 1-4` / `--range 5-8` |
| shalnark_antenna_throw | 4 | specialN |  |
| shalnark_antenna_throw_projectile | 4 | specialN_projectile | `--projectile --fps 12 --loop` |
| shalnark_phone_strike | 5 | specialF |  |
| shalnark_black_voice_come | 4 | specialB |  |
| shalnark_rising_kick | 5 | specialU |  |
| shalnark_grab | 6 | grab / grabBack | (both the same strip) |
| shalnark_dizzy | 4 | dizzy | `--fps 4 --loop` |
| shalnark_ren | 4 | ren | `--fps 8 --loop` |
| shalnark_ken | 2 | ken | `--range 1-1` |
| shalnark_ko | 6 | ko |  |
| shalnark_hatsu | 6 | hatsu |  |
| shalnark_max_hatsu | 6 | maxHatsu |  |
| shalnark_win | 6 | win | `--fps 6 --loop` |
| franklin_idle | 6 | idle | `--fps 6 --loop` |
| franklin_walk | 8 | walk | `--fps 10 --loop` |
| franklin_dash | 6 | dash | `--fps 14 --loop` |
| franklin_jump | 5 | jump | `--range 1-4` |
| franklin_jump | 5 | backdash | `--range 2-4` |
| franklin_crouch | 3 | crouch | `--range 3-3` |
| franklin_block | 4 | guard / guardLow | `--range 1-2` / `--range 3-4` |
| franklin_hit | 4 | hit / thrown | `--range 1-2` / `--range 3-3` |
| franklin_knockdown | 7 | launched / down / getup | `--range 1-3` / `--range 4-4` / `--range 5-7` |
| franklin_light_combo | 9 | lightA / lightB / lightC | `--range 1-3` / `--range 4-6` / `--range 7-9` |
| franklin_heavy | 10 | heavy / heavyUp | `--range 1-5` / `--range 6-10` |
| franklin_heavy_forward | 6 | heavyFwd |  |
| franklin_crouch_attacks | 9 | crouchLight / crouchHeavy | `--range 1-4` / `--range 5-9` |
| franklin_air_attacks | 8 | airLight / airHeavy | `--range 1-4` / `--range 5-8` |
| franklin_double_machine_gun | 4 | specialN |  |
| franklin_double_machine_gun_projectile | 4 | specialN_projectile | `--projectile --fps 12 --loop` |
| franklin_finger_spread | 4 | specialF |  |
| franklin_finger_spread_projectile | 4 | specialF_projectile | `--projectile --fps 12 --loop` |
| franklin_rising_hammer | 5 | specialU |  |
| franklin_grab | 6 | grab / grabBack | (both the same strip) |
| franklin_dizzy | 4 | dizzy | `--fps 4 --loop` |
| franklin_ren | 4 | ren | `--fps 8 --loop` |
| franklin_ken | 2 | ken | `--range 1-1` |
| franklin_ko | 6 | ko |  |
| franklin_hatsu | 4 | hatsu |  |
| franklin_max_hatsu | 8 | maxHatsu |  |
| franklin_win | 6 | win | `--fps 6 --loop` |
| shizuku_idle | 6 | idle | `--fps 6 --loop` |
| shizuku_walk | 8 | walk | `--fps 10 --loop` |
| shizuku_dash | 6 | dash | `--fps 14 --loop` |
| shizuku_jump | 5 | jump | `--range 1-4` |
| shizuku_jump | 5 | backdash | `--range 2-4` |
| shizuku_crouch | 3 | crouch | `--range 3-3` |
| shizuku_block | 4 | guard / guardLow | `--range 1-2` / `--range 3-4` |
| shizuku_hit | 4 | hit / thrown | `--range 1-2` / `--range 3-3` |
| shizuku_knockdown | 7 | launched / down / getup | `--range 1-3` / `--range 4-4` / `--range 5-7` |
| shizuku_light_combo | 9 | lightA / lightB / lightC | `--range 1-3` / `--range 4-6` / `--range 7-9` |
| shizuku_heavy | 10 | heavy / heavyUp | `--range 1-5` / `--range 6-10` |
| shizuku_heavy_forward | 6 | heavyFwd |  |
| shizuku_crouch_attacks | 9 | crouchLight / crouchHeavy | `--range 1-4` / `--range 5-9` |
| shizuku_air_attacks | 8 | airLight / airHeavy | `--range 1-4` / `--range 5-8` |
| shizuku_blinky_inhale | 5 | specialN |  |
| shizuku_blinky_charge | 5 | specialF |  |
| shizuku_rising_swing | 5 | specialU |  |
| shizuku_grab | 6 | grab / grabBack | (both the same strip) |
| shizuku_dizzy | 4 | dizzy | `--fps 4 --loop` |
| shizuku_ren | 4 | ren | `--fps 8 --loop` |
| shizuku_ken | 2 | ken | `--range 1-1` |
| shizuku_ko | 6 | ko |  |
| shizuku_hatsu | 6 | hatsu |  |
| shizuku_max_hatsu | 7 | maxHatsu |  |
| shizuku_win | 6 | win | `--fps 6 --loop` |
| pakunoda_idle | 6 | idle | `--fps 6 --loop` |
| pakunoda_walk | 8 | walk | `--fps 10 --loop` |
| pakunoda_dash | 6 | dash | `--fps 14 --loop` |
| pakunoda_jump | 5 | jump | `--range 1-4` |
| pakunoda_jump | 5 | backdash | `--range 2-4` |
| pakunoda_crouch | 3 | crouch | `--range 3-3` |
| pakunoda_block | 4 | guard / guardLow | `--range 1-2` / `--range 3-4` |
| pakunoda_hit | 4 | hit / thrown | `--range 1-2` / `--range 3-3` |
| pakunoda_knockdown | 7 | launched / down / getup | `--range 1-3` / `--range 4-4` / `--range 5-7` |
| pakunoda_light_combo | 9 | lightA / lightB / lightC | `--range 1-3` / `--range 4-6` / `--range 7-9` |
| pakunoda_heavy | 10 | heavy / heavyUp | `--range 1-5` / `--range 6-10` |
| pakunoda_heavy_forward | 6 | heavyFwd |  |
| pakunoda_crouch_attacks | 9 | crouchLight / crouchHeavy | `--range 1-4` / `--range 5-9` |
| pakunoda_air_attacks | 8 | airLight / airHeavy | `--range 1-4` / `--range 5-8` |
| pakunoda_revolver_shot | 4 | specialN |  |
| pakunoda_revolver_shot_projectile | 4 | specialN_projectile | `--projectile --fps 12 --loop` |
| pakunoda_heel_rush | 5 | specialF |  |
| pakunoda_rising_kick | 5 | specialU |  |
| pakunoda_grab | 6 | grab / grabBack | (both the same strip) |
| pakunoda_dizzy | 4 | dizzy | `--fps 4 --loop` |
| pakunoda_ren | 4 | ren | `--fps 8 --loop` |
| pakunoda_ken | 2 | ken | `--range 1-1` |
| pakunoda_ko | 6 | ko |  |
| pakunoda_hatsu | 4 | hatsu |  |
| pakunoda_max_hatsu | 5 | maxHatsu |  |
| pakunoda_win | 6 | win | `--fps 6 --loop` |
| bonolenov_idle | 6 | idle | `--fps 6 --loop` |
| bonolenov_walk | 8 | walk | `--fps 10 --loop` |
| bonolenov_dash | 6 | dash | `--fps 14 --loop` |
| bonolenov_jump | 5 | jump | `--range 1-4` |
| bonolenov_jump | 5 | backdash | `--range 2-4` |
| bonolenov_crouch | 3 | crouch | `--range 3-3` |
| bonolenov_block | 4 | guard / guardLow | `--range 1-2` / `--range 3-4` |
| bonolenov_hit | 4 | hit / thrown | `--range 1-2` / `--range 3-3` |
| bonolenov_knockdown | 7 | launched / down / getup | `--range 1-3` / `--range 4-4` / `--range 5-7` |
| bonolenov_light_combo | 9 | lightA / lightB / lightC | `--range 1-3` / `--range 4-6` / `--range 7-9` |
| bonolenov_heavy | 10 | heavy / heavyUp | `--range 1-5` / `--range 6-10` |
| bonolenov_heavy_forward | 6 | heavyFwd |  |
| bonolenov_crouch_attacks | 9 | crouchLight / crouchHeavy | `--range 1-4` / `--range 5-9` |
| bonolenov_air_attacks | 8 | airLight / airHeavy | `--range 1-4` / `--range 5-8` |
| bonolenov_battle_cantabile_mars | 4 | specialN |  |
| bonolenov_battle_cantabile_mars_projectile | 4 | specialN_projectile | `--projectile --fps 12 --loop` |
| bonolenov_spinning_dance | 5 | specialF |  |
| bonolenov_rising_kick | 5 | specialU |  |
| bonolenov_battle_cantabile_prelude | 5 | specialD |  |
| bonolenov_grab | 6 | grab / grabBack | (both the same strip) |
| bonolenov_dizzy | 4 | dizzy | `--fps 4 --loop` |
| bonolenov_ren | 4 | ren | `--fps 8 --loop` |
| bonolenov_ken | 2 | ken | `--range 1-1` |
| bonolenov_ko | 6 | ko |  |
| bonolenov_hatsu | 6 | hatsu |  |
| bonolenov_max_hatsu | 8 | maxHatsu |  |
| bonolenov_win | 6 | win | `--fps 6 --loop` |
| kortopi_idle | 6 | idle | `--fps 6 --loop` |
| kortopi_walk | 8 | walk | `--fps 10 --loop` |
| kortopi_dash | 6 | dash | `--fps 14 --loop` |
| kortopi_jump | 5 | jump | `--range 1-4` |
| kortopi_jump | 5 | backdash | `--range 2-4` |
| kortopi_crouch | 3 | crouch | `--range 3-3` |
| kortopi_block | 4 | guard / guardLow | `--range 1-2` / `--range 3-4` |
| kortopi_hit | 4 | hit / thrown | `--range 1-2` / `--range 3-3` |
| kortopi_knockdown | 7 | launched / down / getup | `--range 1-3` / `--range 4-4` / `--range 5-7` |
| kortopi_light_combo | 9 | lightA / lightB / lightC | `--range 1-3` / `--range 4-6` / `--range 7-9` |
| kortopi_heavy | 10 | heavy / heavyUp | `--range 1-5` / `--range 6-10` |
| kortopi_heavy_forward | 6 | heavyFwd |  |
| kortopi_crouch_attacks | 9 | crouchLight / crouchHeavy | `--range 1-4` / `--range 5-9` |
| kortopi_air_attacks | 8 | airLight / airHeavy | `--range 1-4` / `--range 5-8` |
| kortopi_gallery_fake | 5 | specialN |  |
| kortopi_hairball_roll | 5 | specialF |  |
| kortopi_rising_headbutt | 5 | specialU |  |
| kortopi_grab | 6 | grab / grabBack | (both the same strip) |
| kortopi_dizzy | 4 | dizzy | `--fps 4 --loop` |
| kortopi_ren | 4 | ren | `--fps 8 --loop` |
| kortopi_ken | 2 | ken | `--range 1-1` |
| kortopi_ko | 6 | ko |  |
| kortopi_hatsu | 4 | hatsu |  |
| kortopi_max_hatsu | 5 | maxHatsu |  |
| kortopi_win | 6 | win | `--fps 6 --loop` |
| kalluto_idle | 6 | idle | `--fps 6 --loop` |
| kalluto_walk | 8 | walk | `--fps 10 --loop` |
| kalluto_dash | 6 | dash | `--fps 14 --loop` |
| kalluto_jump | 5 | jump | `--range 1-4` |
| kalluto_jump | 5 | backdash | `--range 2-4` |
| kalluto_crouch | 3 | crouch | `--range 3-3` |
| kalluto_block | 4 | guard / guardLow | `--range 1-2` / `--range 3-4` |
| kalluto_hit | 4 | hit / thrown | `--range 1-2` / `--range 3-3` |
| kalluto_knockdown | 7 | launched / down / getup | `--range 1-3` / `--range 4-4` / `--range 5-7` |
| kalluto_light_combo | 9 | lightA / lightB / lightC | `--range 1-3` / `--range 4-6` / `--range 7-9` |
| kalluto_heavy | 10 | heavy / heavyUp | `--range 1-5` / `--range 6-10` |
| kalluto_heavy_forward | 6 | heavyFwd |  |
| kalluto_crouch_attacks | 9 | crouchLight / crouchHeavy | `--range 1-4` / `--range 5-9` |
| kalluto_air_attacks | 8 | airLight / airHeavy | `--range 1-4` / `--range 5-8` |
| kalluto_paper_shower | 4 | specialN |  |
| kalluto_paper_shower_projectile | 4 | specialN_projectile | `--projectile --fps 12 --loop` |
| kalluto_fan_cutter | 5 | specialF |  |
| kalluto_paper_spiral | 5 | specialU |  |
| kalluto_grab | 6 | grab / grabBack | (both the same strip) |
| kalluto_dizzy | 4 | dizzy | `--fps 4 --loop` |
| kalluto_ren | 4 | ren | `--fps 8 --loop` |
| kalluto_ken | 2 | ken | `--range 1-1` |
| kalluto_ko | 6 | ko |  |
| kalluto_hatsu | 4 | hatsu |  |
| kalluto_max_hatsu | 5 | maxHatsu |  |
| kalluto_win | 6 | win | `--fps 6 --loop` |
| pitou_idle | 6 | idle | `--fps 6 --loop` |
| pitou_walk | 8 | walk | `--fps 10 --loop` |
| pitou_dash | 6 | dash | `--fps 14 --loop` |
| pitou_jump | 5 | jump | `--range 1-4` |
| pitou_jump | 5 | backdash | `--range 2-4` |
| pitou_crouch | 3 | crouch | `--range 3-3` |
| pitou_block | 4 | guard / guardLow | `--range 1-2` / `--range 3-4` |
| pitou_hit | 4 | hit / thrown | `--range 1-2` / `--range 3-3` |
| pitou_knockdown | 7 | launched / down / getup | `--range 1-3` / `--range 4-4` / `--range 5-7` |
| pitou_light_combo | 9 | lightA / lightB / lightC | `--range 1-3` / `--range 4-6` / `--range 7-9` |
| pitou_heavy | 10 | heavy / heavyUp | `--range 1-5` / `--range 6-10` |
| pitou_heavy_forward | 6 | heavyFwd |  |
| pitou_crouch_attacks | 9 | crouchLight / crouchHeavy | `--range 1-4` / `--range 5-9` |
| pitou_air_attacks | 8 | airLight / airHeavy | `--range 1-4` / `--range 5-8` |
| pitou_claw_lunge | 5 | specialN |  |
| pitou_pounce | 5 | specialF |  |
| pitou_rising_claw | 5 | specialU |  |
| pitou_grab | 6 | grab / grabBack | (both the same strip) |
| pitou_dizzy | 4 | dizzy | `--fps 4 --loop` |
| pitou_ren | 4 | ren | `--fps 8 --loop` |
| pitou_ken | 2 | ken | `--range 1-1` |
| pitou_ko | 6 | ko |  |
| pitou_hatsu | 4 | hatsu |  |
| pitou_max_hatsu | 6 | maxHatsu |  |
| pitou_win | 6 | win | `--fps 6 --loop` |
| pouf_idle | 6 | idle | `--fps 6 --loop` |
| pouf_walk | 8 | walk | `--fps 10 --loop` |
| pouf_dash | 6 | dash | `--fps 14 --loop` |
| pouf_jump | 5 | jump | `--range 1-4` |
| pouf_jump | 5 | backdash | `--range 2-4` |
| pouf_crouch | 3 | crouch | `--range 3-3` |
| pouf_block | 4 | guard / guardLow | `--range 1-2` / `--range 3-4` |
| pouf_hit | 4 | hit / thrown | `--range 1-2` / `--range 3-3` |
| pouf_knockdown | 7 | launched / down / getup | `--range 1-3` / `--range 4-4` / `--range 5-7` |
| pouf_light_combo | 9 | lightA / lightB / lightC | `--range 1-3` / `--range 4-6` / `--range 7-9` |
| pouf_heavy | 10 | heavy / heavyUp | `--range 1-5` / `--range 6-10` |
| pouf_heavy_forward | 6 | heavyFwd |  |
| pouf_crouch_attacks | 9 | crouchLight / crouchHeavy | `--range 1-4` / `--range 5-9` |
| pouf_air_attacks | 8 | airLight / airHeavy | `--range 1-4` / `--range 5-8` |
| pouf_beelzebub_swarm | 4 | specialN |  |
| pouf_beelzebub_swarm_projectile | 4 | specialN_projectile | `--projectile --fps 12 --loop` |
| pouf_wing_dash | 5 | specialF |  |
| pouf_spiritual_message_answer | 5 | specialB |  |
| pouf_rising_wings | 5 | specialU |  |
| pouf_spiritual_message | 4 | specialD |  |
| pouf_grab | 6 | grab / grabBack | (both the same strip) |
| pouf_dizzy | 4 | dizzy | `--fps 4 --loop` |
| pouf_ren | 4 | ren | `--fps 8 --loop` |
| pouf_ken | 2 | ken | `--range 1-1` |
| pouf_ko | 6 | ko |  |
| pouf_hatsu | 4 | hatsu |  |
| pouf_max_hatsu | 7 | maxHatsu |  |
| pouf_win | 6 | win | `--fps 6 --loop` |
| youpi_idle | 6 | idle | `--fps 6 --loop` |
| youpi_walk | 8 | walk | `--fps 10 --loop` |
| youpi_dash | 6 | dash | `--fps 14 --loop` |
| youpi_jump | 5 | jump | `--range 1-4` |
| youpi_jump | 5 | backdash | `--range 2-4` |
| youpi_crouch | 3 | crouch | `--range 3-3` |
| youpi_block | 4 | guard / guardLow | `--range 1-2` / `--range 3-4` |
| youpi_hit | 4 | hit / thrown | `--range 1-2` / `--range 3-3` |
| youpi_knockdown | 7 | launched / down / getup | `--range 1-3` / `--range 4-4` / `--range 5-7` |
| youpi_light_combo | 9 | lightA / lightB / lightC | `--range 1-3` / `--range 4-6` / `--range 7-9` |
| youpi_heavy | 10 | heavy / heavyUp | `--range 1-5` / `--range 6-10` |
| youpi_heavy_forward | 6 | heavyFwd |  |
| youpi_crouch_attacks | 9 | crouchLight / crouchHeavy | `--range 1-4` / `--range 5-9` |
| youpi_air_attacks | 8 | airLight / airHeavy | `--range 1-4` / `--range 5-8` |
| youpi_rage_burst | 4 | specialN |  |
| youpi_body_charge | 5 | specialF |  |
| youpi_rising_fist | 5 | specialU |  |
| youpi_grab | 6 | grab / grabBack | (both the same strip) |
| youpi_dizzy | 4 | dizzy | `--fps 4 --loop` |
| youpi_ren | 4 | ren | `--fps 8 --loop` |
| youpi_ken | 2 | ken | `--range 1-1` |
| youpi_ko | 6 | ko |  |
| youpi_hatsu | 5 | hatsu |  |
| youpi_max_hatsu | 7 | maxHatsu |  |
| youpi_win | 6 | win | `--fps 6 --loop` |
| meruem_idle | 6 | idle | `--fps 6 --loop` |
| meruem_walk | 8 | walk | `--fps 10 --loop` |
| meruem_dash | 6 | dash | `--fps 14 --loop` |
| meruem_jump | 5 | jump | `--range 1-4` |
| meruem_jump | 5 | backdash | `--range 2-4` |
| meruem_crouch | 3 | crouch | `--range 3-3` |
| meruem_block | 4 | guard / guardLow | `--range 1-2` / `--range 3-4` |
| meruem_hit | 4 | hit / thrown | `--range 1-2` / `--range 3-3` |
| meruem_knockdown | 7 | launched / down / getup | `--range 1-3` / `--range 4-4` / `--range 5-7` |
| meruem_light_combo | 9 | lightA / lightB / lightC | `--range 1-3` / `--range 4-6` / `--range 7-9` |
| meruem_heavy | 10 | heavy / heavyUp | `--range 1-5` / `--range 6-10` |
| meruem_heavy_forward | 6 | heavyFwd |  |
| meruem_crouch_attacks | 9 | crouchLight / crouchHeavy | `--range 1-4` / `--range 5-9` |
| meruem_air_attacks | 8 | airLight / airHeavy | `--range 1-4` / `--range 5-8` |
| meruem_tail_strike | 5 | specialN |  |
| meruem_royal_advance | 5 | specialF |  |
| meruem_rising_tail | 5 | specialU |  |
| meruem_grab | 6 | grab / grabBack | (both the same strip) |
| meruem_dizzy | 4 | dizzy | `--fps 4 --loop` |
| meruem_ren | 4 | ren | `--fps 8 --loop` |
| meruem_ken | 2 | ken | `--range 1-1` |
| meruem_ko | 6 | ko |  |
| meruem_hatsu | 4 | hatsu |  |
| meruem_max_hatsu | 9 | maxHatsu |  |
| meruem_win | 6 | win | `--fps 6 --loop` |
| bisky_idle | 6 | idle | `--fps 6 --loop` |
| bisky_walk | 8 | walk | `--fps 10 --loop` |
| bisky_dash | 6 | dash | `--fps 14 --loop` |
| bisky_jump | 5 | jump | `--range 1-4` |
| bisky_jump | 5 | backdash | `--range 2-4` |
| bisky_crouch | 3 | crouch | `--range 3-3` |
| bisky_block | 4 | guard / guardLow | `--range 1-2` / `--range 3-4` |
| bisky_hit | 4 | hit / thrown | `--range 1-2` / `--range 3-3` |
| bisky_knockdown | 7 | launched / down / getup | `--range 1-3` / `--range 4-4` / `--range 5-7` |
| bisky_light_combo | 9 | lightA / lightB / lightC | `--range 1-3` / `--range 4-6` / `--range 7-9` |
| bisky_heavy | 10 | heavy / heavyUp | `--range 1-5` / `--range 6-10` |
| bisky_heavy_forward | 6 | heavyFwd |  |
| bisky_crouch_attacks | 9 | crouchLight / crouchHeavy | `--range 1-4` / `--range 5-9` |
| bisky_air_attacks | 8 | airLight / airHeavy | `--range 1-4` / `--range 5-8` |
| bisky_palm_blast | 5 | specialN |  |
| bisky_dashing_fist | 5 | specialF |  |
| bisky_rising_fist | 5 | specialU |  |
| bisky_grab | 6 | grab / grabBack | (both the same strip) |
| bisky_dizzy | 4 | dizzy | `--fps 4 --loop` |
| bisky_ren | 4 | ren | `--fps 8 --loop` |
| bisky_ken | 2 | ken | `--range 1-1` |
| bisky_ko | 6 | ko |  |
| bisky_hatsu | 4 | hatsu |  |
| bisky_max_hatsu | 7 | maxHatsu |  |
| bisky_win | 6 | win | `--fps 6 --loop` |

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
| nobunaga_ref_sheet | Nobunaga model sheet, reference for all Nobunaga art | M8 | todo |
| nobunaga_idle | Nobunaga idle loop | M8 | todo |
| nobunaga_walk | Nobunaga walk loop | M8 | todo |
| nobunaga_dash | Nobunaga forward dash | M8 | todo |
| nobunaga_jump | Nobunaga jump arc | M8 | todo |
| nobunaga_crouch | Nobunaga crouch | M8 | todo |
| nobunaga_block | Nobunaga standing and crouching block | M8 | todo |
| nobunaga_hit | Nobunaga hit reactions | M8 | todo |
| nobunaga_knockdown | Nobunaga knockdown and get-up | M8 | todo |
| nobunaga_light_combo | Nobunaga light attacks | M8 | todo |
| nobunaga_heavy | Nobunaga heavy attacks | M8 | todo |
| nobunaga_heavy_forward | Nobunaga forward heavy | M8 | todo |
| nobunaga_crouch_attacks | Nobunaga crouching attacks | M8 | todo |
| nobunaga_air_attacks | Nobunaga air attacks | M8 | todo |
| nobunaga_iai_draw | Nobunaga special: Iai Draw | M8 | todo |
| nobunaga_lunging_cut | Nobunaga special: Lunging Cut | M8 | todo |
| nobunaga_iai_flash | Nobunaga special: Iai Flash | M8 | todo |
| nobunaga_rising_draw | Nobunaga special: Rising Draw | M8 | todo |
| nobunaga_en_iai_stance | Nobunaga special: En: Iai Stance | M8 | todo |
| nobunaga_grab | Nobunaga grab and throw | M8 | todo |
| nobunaga_dizzy | Nobunaga dizzy | M8 | todo |
| nobunaga_ren | Nobunaga charging aura (Ren) | M8 | todo |
| nobunaga_ken | Nobunaga aura guard (Ken) | M8 | todo |
| nobunaga_ko | Nobunaga Ko strike | M8 | todo |
| nobunaga_hatsu | Nobunaga Hatsu | M8 | todo |
| nobunaga_max_hatsu | Nobunaga Max Hatsu | M8 | todo |
| nobunaga_win | Nobunaga victory pose | M8 | todo |
| nobunaga_portrait | Nobunaga character select portrait | M8 | todo |
| nobunaga_face_icon | Nobunaga health bar icon | M8 | todo |
| nobunaga_hatsu_cutin | Nobunaga ultimate cut-in | M8 | todo |
| feitan_ref_sheet | Feitan model sheet, reference for all Feitan art | M8 | todo |
| feitan_idle | Feitan idle loop | M8 | todo |
| feitan_walk | Feitan walk loop | M8 | todo |
| feitan_dash | Feitan forward dash | M8 | todo |
| feitan_jump | Feitan jump arc | M8 | todo |
| feitan_crouch | Feitan crouch | M8 | todo |
| feitan_block | Feitan standing and crouching block | M8 | todo |
| feitan_hit | Feitan hit reactions | M8 | todo |
| feitan_knockdown | Feitan knockdown and get-up | M8 | todo |
| feitan_light_combo | Feitan light attacks | M8 | todo |
| feitan_heavy | Feitan heavy attacks | M8 | todo |
| feitan_heavy_forward | Feitan forward heavy | M8 | todo |
| feitan_crouch_attacks | Feitan crouching attacks | M8 | todo |
| feitan_air_attacks | Feitan air attacks | M8 | todo |
| feitan_umbrella_gun | Feitan special: Umbrella Gun | M8 | todo |
| feitan_umbrella_gun_projectile | Feitan Umbrella Gun effect | M8 | todo |
| feitan_shadow_step | Feitan special: Shadow Step | M8 | todo |
| feitan_pain_packer_payback | Feitan special: Pain Packer: Payback | M8 | todo |
| feitan_rising_blade | Feitan special: Rising Blade | M8 | todo |
| feitan_pain_packer | Feitan special: Pain Packer | M8 | todo |
| feitan_grab | Feitan grab and throw | M8 | todo |
| feitan_dizzy | Feitan dizzy | M8 | todo |
| feitan_ren | Feitan charging aura (Ren) | M8 | todo |
| feitan_ken | Feitan aura guard (Ken) | M8 | todo |
| feitan_ko | Feitan Ko strike | M8 | todo |
| feitan_hatsu | Feitan Hatsu | M8 | todo |
| feitan_max_hatsu | Feitan Max Hatsu | M8 | todo |
| feitan_win | Feitan victory pose | M8 | todo |
| feitan_portrait | Feitan character select portrait | M8 | todo |
| feitan_face_icon | Feitan health bar icon | M8 | todo |
| feitan_hatsu_cutin | Feitan ultimate cut-in | M8 | todo |
| machi_ref_sheet | Machi model sheet, reference for all Machi art | M8 | todo |
| machi_idle | Machi idle loop | M8 | todo |
| machi_walk | Machi walk loop | M8 | todo |
| machi_dash | Machi forward dash | M8 | todo |
| machi_jump | Machi jump arc | M8 | todo |
| machi_crouch | Machi crouch | M8 | todo |
| machi_block | Machi standing and crouching block | M8 | todo |
| machi_hit | Machi hit reactions | M8 | todo |
| machi_knockdown | Machi knockdown and get-up | M8 | todo |
| machi_light_combo | Machi light attacks | M8 | todo |
| machi_heavy | Machi heavy attacks | M8 | todo |
| machi_heavy_forward | Machi forward heavy | M8 | todo |
| machi_crouch_attacks | Machi crouching attacks | M8 | todo |
| machi_air_attacks | Machi air attacks | M8 | todo |
| machi_nen_thread | Machi special: Nen Thread | M8 | todo |
| machi_nen_thread_projectile | Machi Nen Thread effect | M8 | todo |
| machi_thread_lash | Machi special: Thread Lash | M8 | todo |
| machi_thread_pull | Machi special: Thread Pull | M8 | todo |
| machi_rising_kick | Machi special: Rising Kick | M8 | todo |
| machi_grab | Machi grab and throw | M8 | todo |
| machi_dizzy | Machi dizzy | M8 | todo |
| machi_ren | Machi charging aura (Ren) | M8 | todo |
| machi_ken | Machi aura guard (Ken) | M8 | todo |
| machi_ko | Machi Ko strike | M8 | todo |
| machi_hatsu | Machi Hatsu | M8 | todo |
| machi_max_hatsu | Machi Max Hatsu | M8 | todo |
| machi_win | Machi victory pose | M8 | todo |
| machi_portrait | Machi character select portrait | M8 | todo |
| machi_face_icon | Machi health bar icon | M8 | todo |
| machi_hatsu_cutin | Machi ultimate cut-in | M8 | todo |
| phinks_ref_sheet | Phinks model sheet, reference for all Phinks art | M8 | todo |
| phinks_idle | Phinks idle loop | M8 | todo |
| phinks_walk | Phinks walk loop | M8 | todo |
| phinks_dash | Phinks forward dash | M8 | todo |
| phinks_jump | Phinks jump arc | M8 | todo |
| phinks_crouch | Phinks crouch | M8 | todo |
| phinks_block | Phinks standing and crouching block | M8 | todo |
| phinks_hit | Phinks hit reactions | M8 | todo |
| phinks_knockdown | Phinks knockdown and get-up | M8 | todo |
| phinks_light_combo | Phinks light attacks | M8 | todo |
| phinks_heavy | Phinks heavy attacks | M8 | todo |
| phinks_heavy_forward | Phinks forward heavy | M8 | todo |
| phinks_crouch_attacks | Phinks crouching attacks | M8 | todo |
| phinks_air_attacks | Phinks air attacks | M8 | todo |
| phinks_straight_punch | Phinks special: Straight Punch | M8 | todo |
| phinks_dashing_hook | Phinks special: Dashing Hook | M8 | todo |
| phinks_rising_uppercut | Phinks special: Rising Uppercut | M8 | todo |
| phinks_arm_spin | Phinks special: Arm Spin | M8 | todo |
| phinks_grab | Phinks grab and throw | M8 | todo |
| phinks_dizzy | Phinks dizzy | M8 | todo |
| phinks_ren | Phinks charging aura (Ren) | M8 | todo |
| phinks_ken | Phinks aura guard (Ken) | M8 | todo |
| phinks_ko | Phinks Ko strike | M8 | todo |
| phinks_hatsu | Phinks Hatsu | M8 | todo |
| phinks_max_hatsu | Phinks Max Hatsu | M8 | todo |
| phinks_win | Phinks victory pose | M8 | todo |
| phinks_portrait | Phinks character select portrait | M8 | todo |
| phinks_face_icon | Phinks health bar icon | M8 | todo |
| phinks_hatsu_cutin | Phinks ultimate cut-in | M8 | todo |
| shalnark_ref_sheet | Shalnark model sheet, reference for all Shalnark art | M8 | todo |
| shalnark_idle | Shalnark idle loop | M8 | todo |
| shalnark_walk | Shalnark walk loop | M8 | todo |
| shalnark_dash | Shalnark forward dash | M8 | todo |
| shalnark_jump | Shalnark jump arc | M8 | todo |
| shalnark_crouch | Shalnark crouch | M8 | todo |
| shalnark_block | Shalnark standing and crouching block | M8 | todo |
| shalnark_hit | Shalnark hit reactions | M8 | todo |
| shalnark_knockdown | Shalnark knockdown and get-up | M8 | todo |
| shalnark_light_combo | Shalnark light attacks | M8 | todo |
| shalnark_heavy | Shalnark heavy attacks | M8 | todo |
| shalnark_heavy_forward | Shalnark forward heavy | M8 | todo |
| shalnark_crouch_attacks | Shalnark crouching attacks | M8 | todo |
| shalnark_air_attacks | Shalnark air attacks | M8 | todo |
| shalnark_antenna_throw | Shalnark special: Antenna Throw | M8 | todo |
| shalnark_antenna_throw_projectile | Shalnark Antenna Throw effect | M8 | todo |
| shalnark_phone_strike | Shalnark special: Phone Strike | M8 | todo |
| shalnark_black_voice_come | Shalnark special: Black Voice: Come | M8 | todo |
| shalnark_rising_kick | Shalnark special: Rising Kick | M8 | todo |
| shalnark_grab | Shalnark grab and throw | M8 | todo |
| shalnark_dizzy | Shalnark dizzy | M8 | todo |
| shalnark_ren | Shalnark charging aura (Ren) | M8 | todo |
| shalnark_ken | Shalnark aura guard (Ken) | M8 | todo |
| shalnark_ko | Shalnark Ko strike | M8 | todo |
| shalnark_hatsu | Shalnark Hatsu | M8 | todo |
| shalnark_max_hatsu | Shalnark Max Hatsu | M8 | todo |
| shalnark_win | Shalnark victory pose | M8 | todo |
| shalnark_portrait | Shalnark character select portrait | M8 | todo |
| shalnark_face_icon | Shalnark health bar icon | M8 | todo |
| shalnark_hatsu_cutin | Shalnark ultimate cut-in | M8 | todo |
| franklin_ref_sheet | Franklin model sheet, reference for all Franklin art | M8 | todo |
| franklin_idle | Franklin idle loop | M8 | todo |
| franklin_walk | Franklin walk loop | M8 | todo |
| franklin_dash | Franklin forward dash | M8 | todo |
| franklin_jump | Franklin jump arc | M8 | todo |
| franklin_crouch | Franklin crouch | M8 | todo |
| franklin_block | Franklin standing and crouching block | M8 | todo |
| franklin_hit | Franklin hit reactions | M8 | todo |
| franklin_knockdown | Franklin knockdown and get-up | M8 | todo |
| franklin_light_combo | Franklin light attacks | M8 | todo |
| franklin_heavy | Franklin heavy attacks | M8 | todo |
| franklin_heavy_forward | Franklin forward heavy | M8 | todo |
| franklin_crouch_attacks | Franklin crouching attacks | M8 | todo |
| franklin_air_attacks | Franklin air attacks | M8 | todo |
| franklin_double_machine_gun | Franklin special: Double Machine Gun | M8 | todo |
| franklin_double_machine_gun_projectile | Franklin Double Machine Gun effect | M8 | todo |
| franklin_finger_spread | Franklin special: Finger Spread | M8 | todo |
| franklin_finger_spread_projectile | Franklin Finger Spread effect | M8 | todo |
| franklin_rising_hammer | Franklin special: Rising Hammer | M8 | todo |
| franklin_grab | Franklin grab and throw | M8 | todo |
| franklin_dizzy | Franklin dizzy | M8 | todo |
| franklin_ren | Franklin charging aura (Ren) | M8 | todo |
| franklin_ken | Franklin aura guard (Ken) | M8 | todo |
| franklin_ko | Franklin Ko strike | M8 | todo |
| franklin_hatsu | Franklin Hatsu | M8 | todo |
| franklin_max_hatsu | Franklin Max Hatsu | M8 | todo |
| franklin_win | Franklin victory pose | M8 | todo |
| franklin_portrait | Franklin character select portrait | M8 | todo |
| franklin_face_icon | Franklin health bar icon | M8 | todo |
| franklin_hatsu_cutin | Franklin ultimate cut-in | M8 | todo |
| shizuku_ref_sheet | Shizuku model sheet, reference for all Shizuku art | M8 | todo |
| shizuku_idle | Shizuku idle loop | M8 | todo |
| shizuku_walk | Shizuku walk loop | M8 | todo |
| shizuku_dash | Shizuku forward dash | M8 | todo |
| shizuku_jump | Shizuku jump arc | M8 | todo |
| shizuku_crouch | Shizuku crouch | M8 | todo |
| shizuku_block | Shizuku standing and crouching block | M8 | todo |
| shizuku_hit | Shizuku hit reactions | M8 | todo |
| shizuku_knockdown | Shizuku knockdown and get-up | M8 | todo |
| shizuku_light_combo | Shizuku light attacks | M8 | todo |
| shizuku_heavy | Shizuku heavy attacks | M8 | todo |
| shizuku_heavy_forward | Shizuku forward heavy | M8 | todo |
| shizuku_crouch_attacks | Shizuku crouching attacks | M8 | todo |
| shizuku_air_attacks | Shizuku air attacks | M8 | todo |
| shizuku_blinky_inhale | Shizuku special: Blinky: Inhale | M8 | todo |
| shizuku_blinky_charge | Shizuku special: Blinky Charge | M8 | todo |
| shizuku_rising_swing | Shizuku special: Rising Swing | M8 | todo |
| shizuku_grab | Shizuku grab and throw | M8 | todo |
| shizuku_dizzy | Shizuku dizzy | M8 | todo |
| shizuku_ren | Shizuku charging aura (Ren) | M8 | todo |
| shizuku_ken | Shizuku aura guard (Ken) | M8 | todo |
| shizuku_ko | Shizuku Ko strike | M8 | todo |
| shizuku_hatsu | Shizuku Hatsu | M8 | todo |
| shizuku_max_hatsu | Shizuku Max Hatsu | M8 | todo |
| shizuku_win | Shizuku victory pose | M8 | todo |
| shizuku_portrait | Shizuku character select portrait | M8 | todo |
| shizuku_face_icon | Shizuku health bar icon | M8 | todo |
| shizuku_hatsu_cutin | Shizuku ultimate cut-in | M8 | todo |
| pakunoda_ref_sheet | Pakunoda model sheet, reference for all Pakunoda art | M8 | todo |
| pakunoda_idle | Pakunoda idle loop | M8 | todo |
| pakunoda_walk | Pakunoda walk loop | M8 | todo |
| pakunoda_dash | Pakunoda forward dash | M8 | todo |
| pakunoda_jump | Pakunoda jump arc | M8 | todo |
| pakunoda_crouch | Pakunoda crouch | M8 | todo |
| pakunoda_block | Pakunoda standing and crouching block | M8 | todo |
| pakunoda_hit | Pakunoda hit reactions | M8 | todo |
| pakunoda_knockdown | Pakunoda knockdown and get-up | M8 | todo |
| pakunoda_light_combo | Pakunoda light attacks | M8 | todo |
| pakunoda_heavy | Pakunoda heavy attacks | M8 | todo |
| pakunoda_heavy_forward | Pakunoda forward heavy | M8 | todo |
| pakunoda_crouch_attacks | Pakunoda crouching attacks | M8 | todo |
| pakunoda_air_attacks | Pakunoda air attacks | M8 | todo |
| pakunoda_revolver_shot | Pakunoda special: Revolver Shot | M8 | todo |
| pakunoda_revolver_shot_projectile | Pakunoda Revolver Shot effect | M8 | todo |
| pakunoda_heel_rush | Pakunoda special: Heel Rush | M8 | todo |
| pakunoda_rising_kick | Pakunoda special: Rising Kick | M8 | todo |
| pakunoda_grab | Pakunoda grab and throw | M8 | todo |
| pakunoda_dizzy | Pakunoda dizzy | M8 | todo |
| pakunoda_ren | Pakunoda charging aura (Ren) | M8 | todo |
| pakunoda_ken | Pakunoda aura guard (Ken) | M8 | todo |
| pakunoda_ko | Pakunoda Ko strike | M8 | todo |
| pakunoda_hatsu | Pakunoda Hatsu | M8 | todo |
| pakunoda_max_hatsu | Pakunoda Max Hatsu | M8 | todo |
| pakunoda_win | Pakunoda victory pose | M8 | todo |
| pakunoda_portrait | Pakunoda character select portrait | M8 | todo |
| pakunoda_face_icon | Pakunoda health bar icon | M8 | todo |
| pakunoda_hatsu_cutin | Pakunoda ultimate cut-in | M8 | todo |
| bonolenov_ref_sheet | Bonolenov model sheet, reference for all Bonolenov art | M8 | todo |
| bonolenov_idle | Bonolenov idle loop | M8 | todo |
| bonolenov_walk | Bonolenov walk loop | M8 | todo |
| bonolenov_dash | Bonolenov forward dash | M8 | todo |
| bonolenov_jump | Bonolenov jump arc | M8 | todo |
| bonolenov_crouch | Bonolenov crouch | M8 | todo |
| bonolenov_block | Bonolenov standing and crouching block | M8 | todo |
| bonolenov_hit | Bonolenov hit reactions | M8 | todo |
| bonolenov_knockdown | Bonolenov knockdown and get-up | M8 | todo |
| bonolenov_light_combo | Bonolenov light attacks | M8 | todo |
| bonolenov_heavy | Bonolenov heavy attacks | M8 | todo |
| bonolenov_heavy_forward | Bonolenov forward heavy | M8 | todo |
| bonolenov_crouch_attacks | Bonolenov crouching attacks | M8 | todo |
| bonolenov_air_attacks | Bonolenov air attacks | M8 | todo |
| bonolenov_battle_cantabile_mars | Bonolenov special: Battle Cantabile: Mars | M8 | todo |
| bonolenov_battle_cantabile_mars_projectile | Bonolenov Battle Cantabile: Mars effect | M8 | todo |
| bonolenov_spinning_dance | Bonolenov special: Spinning Dance | M8 | todo |
| bonolenov_rising_kick | Bonolenov special: Rising Kick | M8 | todo |
| bonolenov_battle_cantabile_prelude | Bonolenov special: Battle Cantabile: Prelude | M8 | todo |
| bonolenov_grab | Bonolenov grab and throw | M8 | todo |
| bonolenov_dizzy | Bonolenov dizzy | M8 | todo |
| bonolenov_ren | Bonolenov charging aura (Ren) | M8 | todo |
| bonolenov_ken | Bonolenov aura guard (Ken) | M8 | todo |
| bonolenov_ko | Bonolenov Ko strike | M8 | todo |
| bonolenov_hatsu | Bonolenov Hatsu | M8 | todo |
| bonolenov_max_hatsu | Bonolenov Max Hatsu | M8 | todo |
| bonolenov_win | Bonolenov victory pose | M8 | todo |
| bonolenov_portrait | Bonolenov character select portrait | M8 | todo |
| bonolenov_face_icon | Bonolenov health bar icon | M8 | todo |
| bonolenov_hatsu_cutin | Bonolenov ultimate cut-in | M8 | todo |
| kortopi_ref_sheet | Kortopi model sheet, reference for all Kortopi art | M8 | todo |
| kortopi_idle | Kortopi idle loop | M8 | todo |
| kortopi_walk | Kortopi walk loop | M8 | todo |
| kortopi_dash | Kortopi forward dash | M8 | todo |
| kortopi_jump | Kortopi jump arc | M8 | todo |
| kortopi_crouch | Kortopi crouch | M8 | todo |
| kortopi_block | Kortopi standing and crouching block | M8 | todo |
| kortopi_hit | Kortopi hit reactions | M8 | todo |
| kortopi_knockdown | Kortopi knockdown and get-up | M8 | todo |
| kortopi_light_combo | Kortopi light attacks | M8 | todo |
| kortopi_heavy | Kortopi heavy attacks | M8 | todo |
| kortopi_heavy_forward | Kortopi forward heavy | M8 | todo |
| kortopi_crouch_attacks | Kortopi crouching attacks | M8 | todo |
| kortopi_air_attacks | Kortopi air attacks | M8 | todo |
| kortopi_gallery_fake | Kortopi special: Gallery Fake | M8 | todo |
| kortopi_hairball_roll | Kortopi special: Hairball Roll | M8 | todo |
| kortopi_rising_headbutt | Kortopi special: Rising Headbutt | M8 | todo |
| kortopi_grab | Kortopi grab and throw | M8 | todo |
| kortopi_dizzy | Kortopi dizzy | M8 | todo |
| kortopi_ren | Kortopi charging aura (Ren) | M8 | todo |
| kortopi_ken | Kortopi aura guard (Ken) | M8 | todo |
| kortopi_ko | Kortopi Ko strike | M8 | todo |
| kortopi_hatsu | Kortopi Hatsu | M8 | todo |
| kortopi_max_hatsu | Kortopi Max Hatsu | M8 | todo |
| kortopi_win | Kortopi victory pose | M8 | todo |
| kortopi_portrait | Kortopi character select portrait | M8 | todo |
| kortopi_face_icon | Kortopi health bar icon | M8 | todo |
| kortopi_hatsu_cutin | Kortopi ultimate cut-in | M8 | todo |
| kalluto_ref_sheet | Kalluto model sheet, reference for all Kalluto art | M8 | todo |
| kalluto_idle | Kalluto idle loop | M8 | todo |
| kalluto_walk | Kalluto walk loop | M8 | todo |
| kalluto_dash | Kalluto forward dash | M8 | todo |
| kalluto_jump | Kalluto jump arc | M8 | todo |
| kalluto_crouch | Kalluto crouch | M8 | todo |
| kalluto_block | Kalluto standing and crouching block | M8 | todo |
| kalluto_hit | Kalluto hit reactions | M8 | todo |
| kalluto_knockdown | Kalluto knockdown and get-up | M8 | todo |
| kalluto_light_combo | Kalluto light attacks | M8 | todo |
| kalluto_heavy | Kalluto heavy attacks | M8 | todo |
| kalluto_heavy_forward | Kalluto forward heavy | M8 | todo |
| kalluto_crouch_attacks | Kalluto crouching attacks | M8 | todo |
| kalluto_air_attacks | Kalluto air attacks | M8 | todo |
| kalluto_paper_shower | Kalluto special: Paper Shower | M8 | todo |
| kalluto_paper_shower_projectile | Kalluto Paper Shower effect | M8 | todo |
| kalluto_fan_cutter | Kalluto special: Fan Cutter | M8 | todo |
| kalluto_paper_spiral | Kalluto special: Paper Spiral | M8 | todo |
| kalluto_grab | Kalluto grab and throw | M8 | todo |
| kalluto_dizzy | Kalluto dizzy | M8 | todo |
| kalluto_ren | Kalluto charging aura (Ren) | M8 | todo |
| kalluto_ken | Kalluto aura guard (Ken) | M8 | todo |
| kalluto_ko | Kalluto Ko strike | M8 | todo |
| kalluto_hatsu | Kalluto Hatsu | M8 | todo |
| kalluto_max_hatsu | Kalluto Max Hatsu | M8 | todo |
| kalluto_win | Kalluto victory pose | M8 | todo |
| kalluto_portrait | Kalluto character select portrait | M8 | todo |
| kalluto_face_icon | Kalluto health bar icon | M8 | todo |
| kalluto_hatsu_cutin | Kalluto ultimate cut-in | M8 | todo |
| pitou_ref_sheet | Neferpitou model sheet, reference for all Neferpitou art | M8 | todo |
| pitou_idle | Neferpitou idle loop | M8 | todo |
| pitou_walk | Neferpitou walk loop | M8 | todo |
| pitou_dash | Neferpitou forward dash | M8 | todo |
| pitou_jump | Neferpitou jump arc | M8 | todo |
| pitou_crouch | Neferpitou crouch | M8 | todo |
| pitou_block | Neferpitou standing and crouching block | M8 | todo |
| pitou_hit | Neferpitou hit reactions | M8 | todo |
| pitou_knockdown | Neferpitou knockdown and get-up | M8 | todo |
| pitou_light_combo | Neferpitou light attacks | M8 | todo |
| pitou_heavy | Neferpitou heavy attacks | M8 | todo |
| pitou_heavy_forward | Neferpitou forward heavy | M8 | todo |
| pitou_crouch_attacks | Neferpitou crouching attacks | M8 | todo |
| pitou_air_attacks | Neferpitou air attacks | M8 | todo |
| pitou_claw_lunge | Neferpitou special: Claw Lunge | M8 | todo |
| pitou_pounce | Neferpitou special: Pounce | M8 | todo |
| pitou_rising_claw | Neferpitou special: Rising Claw | M8 | todo |
| pitou_grab | Neferpitou grab and throw | M8 | todo |
| pitou_dizzy | Neferpitou dizzy | M8 | todo |
| pitou_ren | Neferpitou charging aura (Ren) | M8 | todo |
| pitou_ken | Neferpitou aura guard (Ken) | M8 | todo |
| pitou_ko | Neferpitou Ko strike | M8 | todo |
| pitou_hatsu | Neferpitou Hatsu | M8 | todo |
| pitou_max_hatsu | Neferpitou Max Hatsu | M8 | todo |
| pitou_win | Neferpitou victory pose | M8 | todo |
| pitou_portrait | Neferpitou character select portrait | M8 | todo |
| pitou_face_icon | Neferpitou health bar icon | M8 | todo |
| pitou_hatsu_cutin | Neferpitou ultimate cut-in | M8 | todo |
| pouf_ref_sheet | Shaiapouf model sheet, reference for all Shaiapouf art | M8 | todo |
| pouf_idle | Shaiapouf idle loop | M8 | todo |
| pouf_walk | Shaiapouf walk loop | M8 | todo |
| pouf_dash | Shaiapouf forward dash | M8 | todo |
| pouf_jump | Shaiapouf jump arc | M8 | todo |
| pouf_crouch | Shaiapouf crouch | M8 | todo |
| pouf_block | Shaiapouf standing and crouching block | M8 | todo |
| pouf_hit | Shaiapouf hit reactions | M8 | todo |
| pouf_knockdown | Shaiapouf knockdown and get-up | M8 | todo |
| pouf_light_combo | Shaiapouf light attacks | M8 | todo |
| pouf_heavy | Shaiapouf heavy attacks | M8 | todo |
| pouf_heavy_forward | Shaiapouf forward heavy | M8 | todo |
| pouf_crouch_attacks | Shaiapouf crouching attacks | M8 | todo |
| pouf_air_attacks | Shaiapouf air attacks | M8 | todo |
| pouf_beelzebub_swarm | Shaiapouf special: Beelzebub Swarm | M8 | todo |
| pouf_beelzebub_swarm_projectile | Shaiapouf Beelzebub Swarm effect | M8 | todo |
| pouf_wing_dash | Shaiapouf special: Wing Dash | M8 | todo |
| pouf_spiritual_message_answer | Shaiapouf special: Spiritual Message: Answer | M8 | todo |
| pouf_rising_wings | Shaiapouf special: Rising Wings | M8 | todo |
| pouf_spiritual_message | Shaiapouf special: Spiritual Message | M8 | todo |
| pouf_grab | Shaiapouf grab and throw | M8 | todo |
| pouf_dizzy | Shaiapouf dizzy | M8 | todo |
| pouf_ren | Shaiapouf charging aura (Ren) | M8 | todo |
| pouf_ken | Shaiapouf aura guard (Ken) | M8 | todo |
| pouf_ko | Shaiapouf Ko strike | M8 | todo |
| pouf_hatsu | Shaiapouf Hatsu | M8 | todo |
| pouf_max_hatsu | Shaiapouf Max Hatsu | M8 | todo |
| pouf_win | Shaiapouf victory pose | M8 | todo |
| pouf_portrait | Shaiapouf character select portrait | M8 | todo |
| pouf_face_icon | Shaiapouf health bar icon | M8 | todo |
| pouf_hatsu_cutin | Shaiapouf ultimate cut-in | M8 | todo |
| youpi_ref_sheet | Youpi model sheet, reference for all Youpi art | M8 | todo |
| youpi_idle | Youpi idle loop | M8 | todo |
| youpi_walk | Youpi walk loop | M8 | todo |
| youpi_dash | Youpi forward dash | M8 | todo |
| youpi_jump | Youpi jump arc | M8 | todo |
| youpi_crouch | Youpi crouch | M8 | todo |
| youpi_block | Youpi standing and crouching block | M8 | todo |
| youpi_hit | Youpi hit reactions | M8 | todo |
| youpi_knockdown | Youpi knockdown and get-up | M8 | todo |
| youpi_light_combo | Youpi light attacks | M8 | todo |
| youpi_heavy | Youpi heavy attacks | M8 | todo |
| youpi_heavy_forward | Youpi forward heavy | M8 | todo |
| youpi_crouch_attacks | Youpi crouching attacks | M8 | todo |
| youpi_air_attacks | Youpi air attacks | M8 | todo |
| youpi_rage_burst | Youpi special: Rage Burst | M8 | todo |
| youpi_body_charge | Youpi special: Body Charge | M8 | todo |
| youpi_rising_fist | Youpi special: Rising Fist | M8 | todo |
| youpi_grab | Youpi grab and throw | M8 | todo |
| youpi_dizzy | Youpi dizzy | M8 | todo |
| youpi_ren | Youpi charging aura (Ren) | M8 | todo |
| youpi_ken | Youpi aura guard (Ken) | M8 | todo |
| youpi_ko | Youpi Ko strike | M8 | todo |
| youpi_hatsu | Youpi Hatsu | M8 | todo |
| youpi_max_hatsu | Youpi Max Hatsu | M8 | todo |
| youpi_win | Youpi victory pose | M8 | todo |
| youpi_portrait | Youpi character select portrait | M8 | todo |
| youpi_face_icon | Youpi health bar icon | M8 | todo |
| youpi_hatsu_cutin | Youpi ultimate cut-in | M8 | todo |
| meruem_ref_sheet | Meruem model sheet, reference for all Meruem art | M8 | todo |
| meruem_idle | Meruem idle loop | M8 | todo |
| meruem_walk | Meruem walk loop | M8 | todo |
| meruem_dash | Meruem forward dash | M8 | todo |
| meruem_jump | Meruem jump arc | M8 | todo |
| meruem_crouch | Meruem crouch | M8 | todo |
| meruem_block | Meruem standing and crouching block | M8 | todo |
| meruem_hit | Meruem hit reactions | M8 | todo |
| meruem_knockdown | Meruem knockdown and get-up | M8 | todo |
| meruem_light_combo | Meruem light attacks | M8 | todo |
| meruem_heavy | Meruem heavy attacks | M8 | todo |
| meruem_heavy_forward | Meruem forward heavy | M8 | todo |
| meruem_crouch_attacks | Meruem crouching attacks | M8 | todo |
| meruem_air_attacks | Meruem air attacks | M8 | todo |
| meruem_tail_strike | Meruem special: Tail Strike | M8 | todo |
| meruem_royal_advance | Meruem special: Royal Advance | M8 | todo |
| meruem_rising_tail | Meruem special: Rising Tail | M8 | todo |
| meruem_grab | Meruem grab and throw | M8 | todo |
| meruem_dizzy | Meruem dizzy | M8 | todo |
| meruem_ren | Meruem charging aura (Ren) | M8 | todo |
| meruem_ken | Meruem aura guard (Ken) | M8 | todo |
| meruem_ko | Meruem Ko strike | M8 | todo |
| meruem_hatsu | Meruem Hatsu | M8 | todo |
| meruem_max_hatsu | Meruem Max Hatsu | M8 | todo |
| meruem_win | Meruem victory pose | M8 | todo |
| meruem_portrait | Meruem character select portrait | M8 | todo |
| meruem_face_icon | Meruem health bar icon | M8 | todo |
| meruem_hatsu_cutin | Meruem ultimate cut-in | M8 | todo |
| bisky_ref_sheet | Bisky model sheet, reference for all Bisky art | M8 | todo |
| bisky_idle | Bisky idle loop | M8 | todo |
| bisky_walk | Bisky walk loop | M8 | todo |
| bisky_dash | Bisky forward dash | M8 | todo |
| bisky_jump | Bisky jump arc | M8 | todo |
| bisky_crouch | Bisky crouch | M8 | todo |
| bisky_block | Bisky standing and crouching block | M8 | todo |
| bisky_hit | Bisky hit reactions | M8 | todo |
| bisky_knockdown | Bisky knockdown and get-up | M8 | todo |
| bisky_light_combo | Bisky light attacks | M8 | todo |
| bisky_heavy | Bisky heavy attacks | M8 | todo |
| bisky_heavy_forward | Bisky forward heavy | M8 | todo |
| bisky_crouch_attacks | Bisky crouching attacks | M8 | todo |
| bisky_air_attacks | Bisky air attacks | M8 | todo |
| bisky_palm_blast | Bisky special: Palm Blast | M8 | todo |
| bisky_dashing_fist | Bisky special: Dashing Fist | M8 | todo |
| bisky_rising_fist | Bisky special: Rising Fist | M8 | todo |
| bisky_grab | Bisky grab and throw | M8 | todo |
| bisky_dizzy | Bisky dizzy | M8 | todo |
| bisky_ren | Bisky charging aura (Ren) | M8 | todo |
| bisky_ken | Bisky aura guard (Ken) | M8 | todo |
| bisky_ko | Bisky Ko strike | M8 | todo |
| bisky_hatsu | Bisky Hatsu | M8 | todo |
| bisky_max_hatsu | Bisky Max Hatsu | M8 | todo |
| bisky_win | Bisky victory pose | M8 | todo |
| bisky_portrait | Bisky character select portrait | M8 | todo |
| bisky_face_icon | Bisky health bar icon | M8 | todo |
| bisky_hatsu_cutin | Bisky ultimate cut-in | M8 | todo |
| stage_meteor_city | Meteor City stage background | M8 | todo |
| stage_hideout | Phantom Troupe hideout stage background | M8 | todo |
| stage_greed_island | Greed Island stage background | M8 | todo |
| stage_ant_nest | Chimera Ant nest stage background | M8 | todo |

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

---

## Nobunaga

### nobunaga_ref_sheet
```
Pixel art character model sheet of Nobunaga Hazama from the 2011 Hunter x Hunter anime, exactly matching the anime design: a lean man with long black hair tied up in a samurai topknot and a stubbly beard, wearing a dark grey samurai-style kimono top, loose hakama trousers and sandals, a katana in its sheath at his hip; average height, lean. Show four views in one row: front, right side, back, three-quarter. Neutral standing pose. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading with 2-3 tones per colour, limited palette. Flat pure magenta (#FF00FF) background, no text, no shadows.
```

### nobunaga_idle
```
Pixel art sprite animation strip of Nobunaga Hazama from the 2011 Hunter x Hunter anime, exactly matching the anime design: a lean man with long black hair tied up in a samurai topknot and a stubbly beard, wearing a dark grey samurai-style kimono top, loose hakama trousers and sandals, a katana in its sheath at his hip; average height, lean. 6 frames in one horizontal row: fighting idle stance in their signature style, a gentle breathing bounce across the frames. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### nobunaga_walk
```
Pixel art sprite animation strip of Nobunaga Hazama from the 2011 Hunter x Hunter anime, exactly matching the anime design: a lean man with long black hair tied up in a samurai topknot and a stubbly beard, wearing a dark grey samurai-style kimono top, loose hakama trousers and sandals, a katana in its sheath at his hip; average height, lean. 8 frames in one horizontal row: walking forward in fighting stance, a full looping walk cycle. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### nobunaga_dash
```
Pixel art sprite animation strip of Nobunaga Hazama from the 2011 Hunter x Hunter anime, exactly matching the anime design: a lean man with long black hair tied up in a samurai topknot and a stubbly beard, wearing a dark grey samurai-style kimono top, loose hakama trousers and sandals, a katana in its sheath at his hip; average height, lean. 6 frames in one horizontal row: a fast forward dash, body leaning forward, small dust puffs at the feet. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### nobunaga_jump
```
Pixel art sprite animation strip of Nobunaga Hazama from the 2011 Hunter x Hunter anime, exactly matching the anime design: a lean man with long black hair tied up in a samurai topknot and a stubbly beard, wearing a dark grey samurai-style kimono top, loose hakama trousers and sandals, a katana in its sheath at his hip; average height, lean. 5 frames in one horizontal row: crouch before jump, leaving the ground, rising with knees tucked, peak of the jump, falling and landing. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### nobunaga_crouch
```
Pixel art sprite animation strip of Nobunaga Hazama from the 2011 Hunter x Hunter anime, exactly matching the anime design: a lean man with long black hair tied up in a samurai topknot and a stubbly beard, wearing a dark grey samurai-style kimono top, loose hakama trousers and sandals, a katana in its sheath at his hip; average height, lean. 3 frames in one horizontal row: going from standing into a low crouch, then holding a low crouching fighting stance. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### nobunaga_block
```
Pixel art sprite animation strip of Nobunaga Hazama from the 2011 Hunter x Hunter anime, exactly matching the anime design: a lean man with long black hair tied up in a samurai topknot and a stubbly beard, wearing a dark grey samurai-style kimono top, loose hakama trousers and sandals, a katana in its sheath at his hip; average height, lean. 4 frames in one horizontal row: two frames of a standing block with forearms raised, two frames of a crouching block. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### nobunaga_hit
```
Pixel art sprite animation strip of Nobunaga Hazama from the 2011 Hunter x Hunter anime, exactly matching the anime design: a lean man with long black hair tied up in a samurai topknot and a stubbly beard, wearing a dark grey samurai-style kimono top, loose hakama trousers and sandals, a katana in its sheath at his hip; average height, lean. 4 frames in one horizontal row: light hit recoil to the head, light hit recoil to the body, heavy hit recoil leaning far back, crouching hit recoil. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### nobunaga_knockdown
```
Pixel art sprite animation strip of Nobunaga Hazama from the 2011 Hunter x Hunter anime, exactly matching the anime design: a lean man with long black hair tied up in a samurai topknot and a stubbly beard, wearing a dark grey samurai-style kimono top, loose hakama trousers and sandals, a katana in its sheath at his hip; average height, lean. 7 frames in one horizontal row: launched backward through the air, falling, hitting the ground, lying on their back, then getting back up in three frames. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### nobunaga_light_combo
```
Pixel art sprite animation strip of Nobunaga Hazama from the 2011 Hunter x Hunter anime, exactly matching the anime design: a lean man with long black hair tied up in a samurai topknot and a stubbly beard, wearing a dark grey samurai-style kimono top, loose hakama trousers and sandals, a katana in its sheath at his hip; average height, lean. 9 frames in one horizontal row: three quick attacks: Pommel Jab (3 frames), Quick Cut (3 frames), Sweeping Cut (3 frames), with motion lines on the striking limb. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### nobunaga_heavy
```
Pixel art sprite animation strip of Nobunaga Hazama from the 2011 Hunter x Hunter anime, exactly matching the anime design: a lean man with long black hair tied up in a samurai topknot and a stubbly beard, wearing a dark grey samurai-style kimono top, loose hakama trousers and sandals, a katana in its sheath at his hip; average height, lean. 10 frames in one horizontal row: Overhead Cut with a big wind-up (5 frames), then Rising Cut, a rising attack that launches upward (5 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### nobunaga_heavy_forward
```
Pixel art sprite animation strip of Nobunaga Hazama from the 2011 Hunter x Hunter anime, exactly matching the anime design: a lean man with long black hair tied up in a samurai topknot and a stubbly beard, wearing a dark grey samurai-style kimono top, loose hakama trousers and sandals, a katana in its sheath at his hip; average height, lean. 6 frames in one horizontal row: Stepping Thrust: a stepping forward attack with long reach. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### nobunaga_crouch_attacks
```
Pixel art sprite animation strip of Nobunaga Hazama from the 2011 Hunter x Hunter anime, exactly matching the anime design: a lean man with long black hair tied up in a samurai topknot and a stubbly beard, wearing a dark grey samurai-style kimono top, loose hakama trousers and sandals, a katana in its sheath at his hip; average height, lean. 9 frames in one horizontal row: Low Cut while crouching (4 frames), then Leg Sweep Cut along the floor (5 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### nobunaga_air_attacks
```
Pixel art sprite animation strip of Nobunaga Hazama from the 2011 Hunter x Hunter anime, exactly matching the anime design: a lean man with long black hair tied up in a samurai topknot and a stubbly beard, wearing a dark grey samurai-style kimono top, loose hakama trousers and sandals, a katana in its sheath at his hip; average height, lean. 8 frames in one horizontal row: all in mid-air: Air Cut (4 frames), then Falling Cut coming down hard (4 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### nobunaga_iai_draw
```
Pixel art sprite animation strip of Nobunaga Hazama from the 2011 Hunter x Hunter anime, exactly matching the anime design: a lean man with long black hair tied up in a samurai topknot and a stubbly beard, wearing a dark grey samurai-style kimono top, loose hakama trousers and sandals, a katana in its sheath at his hip; average height, lean. 5 frames in one horizontal row: performing Iai Draw, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### nobunaga_lunging_cut
```
Pixel art sprite animation strip of Nobunaga Hazama from the 2011 Hunter x Hunter anime, exactly matching the anime design: a lean man with long black hair tied up in a samurai topknot and a stubbly beard, wearing a dark grey samurai-style kimono top, loose hakama trousers and sandals, a katana in its sheath at his hip; average height, lean. 5 frames in one horizontal row: performing Lunging Cut, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### nobunaga_iai_flash
```
Pixel art sprite animation strip of Nobunaga Hazama from the 2011 Hunter x Hunter anime, exactly matching the anime design: a lean man with long black hair tied up in a samurai topknot and a stubbly beard, wearing a dark grey samurai-style kimono top, loose hakama trousers and sandals, a katana in its sheath at his hip; average height, lean. 5 frames in one horizontal row: performing Iai Flash, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### nobunaga_rising_draw
```
Pixel art sprite animation strip of Nobunaga Hazama from the 2011 Hunter x Hunter anime, exactly matching the anime design: a lean man with long black hair tied up in a samurai topknot and a stubbly beard, wearing a dark grey samurai-style kimono top, loose hakama trousers and sandals, a katana in its sheath at his hip; average height, lean. 5 frames in one horizontal row: performing Rising Draw, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### nobunaga_en_iai_stance
```
Pixel art sprite animation strip of Nobunaga Hazama from the 2011 Hunter x Hunter anime, exactly matching the anime design: a lean man with long black hair tied up in a samurai topknot and a stubbly beard, wearing a dark grey samurai-style kimono top, loose hakama trousers and sandals, a katana in its sheath at his hip; average height, lean. 4 frames in one horizontal row: performing En: Iai Stance, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### nobunaga_grab
```
Pixel art sprite animation strip of Nobunaga Hazama from the 2011 Hunter x Hunter anime, exactly matching the anime design: a lean man with long black hair tied up in a samurai topknot and a stubbly beard, wearing a dark grey samurai-style kimono top, loose hakama trousers and sandals, a katana in its sheath at his hip; average height, lean. 6 frames in one horizontal row: Hilt Grab: grabbing the opponent (not shown), pulling in, then throwing them. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### nobunaga_dizzy
```
Pixel art sprite animation strip of Nobunaga Hazama from the 2011 Hunter x Hunter anime, exactly matching the anime design: a lean man with long black hair tied up in a samurai topknot and a stubbly beard, wearing a dark grey samurai-style kimono top, loose hakama trousers and sandals, a katana in its sheath at his hip; average height, lean. 4 frames in one horizontal row: dazed after a guard crush, swaying on wobbly legs, small stars circling the head. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### nobunaga_ren
```
Pixel art sprite animation strip of Nobunaga Hazama from the 2011 Hunter x Hunter anime, exactly matching the anime design: a lean man with long black hair tied up in a samurai topknot and a stubbly beard, wearing a dark grey samurai-style kimono top, loose hakama trousers and sandals, a katana in its sheath at his hip; average height, lean. 4 frames in one horizontal row: charging Nen aura (Ren): a strong stance as a glowing aura flares up around the whole body in the colour #a8c8ff, pulsing bigger each frame. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### nobunaga_ken
```
Pixel art sprite animation strip of Nobunaga Hazama from the 2011 Hunter x Hunter anime, exactly matching the anime design: a lean man with long black hair tied up in a samurai topknot and a stubbly beard, wearing a dark grey samurai-style kimono top, loose hakama trousers and sandals, a katana in its sheath at his hip; average height, lean. 2 frames in one horizontal row: a calm guarded stance with a steady thin layer of Nen aura in the colour #a8c8ff covering the whole body (Ken). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### nobunaga_ko
```
Pixel art sprite animation strip of Nobunaga Hazama from the 2011 Hunter x Hunter anime, exactly matching the anime design: a lean man with long black hair tied up in a samurai topknot and a stubbly beard, wearing a dark grey samurai-style kimono top, loose hakama trousers and sandals, a katana in its sheath at his hip; average height, lean. 6 frames in one horizontal row: Ko: Single Cut: gathering all their Nen into one strike, then a devastating blow with a blinding flash. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### nobunaga_hatsu
```
Pixel art sprite animation strip of Nobunaga Hazama from the 2011 Hunter x Hunter anime, exactly matching the anime design: a lean man with long black hair tied up in a samurai topknot and a stubbly beard, wearing a dark grey samurai-style kimono top, loose hakama trousers and sandals, a katana in its sheath at his hip; average height, lean. 5 frames in one horizontal row: their Hatsu, En: Ten-Foot Circle, faithful to how it looks in the anime, with dramatic Nen effects. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### nobunaga_max_hatsu
```
Pixel art sprite animation strip of Nobunaga Hazama from the 2011 Hunter x Hunter anime, exactly matching the anime design: a lean man with long black hair tied up in a samurai topknot and a stubbly beard, wearing a dark grey samurai-style kimono top, loose hakama trousers and sandals, a katana in its sheath at his hip; average height, lean. 9 frames in one horizontal row: their strongest technique, Thousand Cuts, at full power, with huge Nen effects. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### nobunaga_win
```
Pixel art sprite animation strip of Nobunaga Hazama from the 2011 Hunter x Hunter anime, exactly matching the anime design: a lean man with long black hair tied up in a samurai topknot and a stubbly beard, wearing a dark grey samurai-style kimono top, loose hakama trousers and sandals, a katana in its sheath at his hip; average height, lean. 6 frames in one horizontal row: a victory pose in character. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### nobunaga_portrait
```
Pixel art bust portrait of Nobunaga Hazama from the 2011 Hunter x Hunter anime, exactly matching the anime design: a lean man with long black hair tied up in a samurai topknot and a stubbly beard, wearing a dark grey samurai-style kimono top, loose hakama trousers and sandals, a katana in its sheath at his hip. Head and shoulders, three-quarter view facing right, for a fighting game character select screen. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Portrait aspect ratio 2:3. Flat pure magenta (#FF00FF) background, no text.
```

### nobunaga_face_icon
```
Tiny pixel art face icon of Nobunaga Hazama from the 2011 Hunter x Hunter anime, exactly matching the anime design, for a fighting game health bar. Face only, three-quarter view facing right, very readable at 32 by 24 pixels. Clean dark outlines, limited palette. Flat pure magenta (#FF00FF) background, no text.
```

### nobunaga_hatsu_cutin
```
Dramatic anime fighting game ultimate cut-in banner, pixel art, of Nobunaga Hazama from the 2011 Hunter x Hunter anime, exactly matching the anime design: close-up of the face with an intense expression, Nen aura in the colour #a8c8ff blazing around them, speed lines. Wide banner, aspect ratio 13:5. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading. No text.
```

---

## Feitan

### feitan_ref_sheet
```
Pixel art character model sheet of Feitan Portor from the 2011 Hunter x Hunter anime, exactly matching the anime design: a short, slim young man with straight black hair and narrow eyes, the lower half of his face hidden by a high black collar with a skull pattern, wearing a long black coat and carrying an umbrella with a hidden blade; short and slim. Show four views in one row: front, right side, back, three-quarter. Neutral standing pose. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading with 2-3 tones per colour, limited palette. Flat pure magenta (#FF00FF) background, no text, no shadows.
```

### feitan_idle
```
Pixel art sprite animation strip of Feitan Portor from the 2011 Hunter x Hunter anime, exactly matching the anime design: a short, slim young man with straight black hair and narrow eyes, the lower half of his face hidden by a high black collar with a skull pattern, wearing a long black coat and carrying an umbrella with a hidden blade; short and slim. 6 frames in one horizontal row: fighting idle stance in their signature style, a gentle breathing bounce across the frames. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### feitan_walk
```
Pixel art sprite animation strip of Feitan Portor from the 2011 Hunter x Hunter anime, exactly matching the anime design: a short, slim young man with straight black hair and narrow eyes, the lower half of his face hidden by a high black collar with a skull pattern, wearing a long black coat and carrying an umbrella with a hidden blade; short and slim. 8 frames in one horizontal row: walking forward in fighting stance, a full looping walk cycle. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### feitan_dash
```
Pixel art sprite animation strip of Feitan Portor from the 2011 Hunter x Hunter anime, exactly matching the anime design: a short, slim young man with straight black hair and narrow eyes, the lower half of his face hidden by a high black collar with a skull pattern, wearing a long black coat and carrying an umbrella with a hidden blade; short and slim. 6 frames in one horizontal row: a fast forward dash, body leaning forward, small dust puffs at the feet. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### feitan_jump
```
Pixel art sprite animation strip of Feitan Portor from the 2011 Hunter x Hunter anime, exactly matching the anime design: a short, slim young man with straight black hair and narrow eyes, the lower half of his face hidden by a high black collar with a skull pattern, wearing a long black coat and carrying an umbrella with a hidden blade; short and slim. 5 frames in one horizontal row: crouch before jump, leaving the ground, rising with knees tucked, peak of the jump, falling and landing. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### feitan_crouch
```
Pixel art sprite animation strip of Feitan Portor from the 2011 Hunter x Hunter anime, exactly matching the anime design: a short, slim young man with straight black hair and narrow eyes, the lower half of his face hidden by a high black collar with a skull pattern, wearing a long black coat and carrying an umbrella with a hidden blade; short and slim. 3 frames in one horizontal row: going from standing into a low crouch, then holding a low crouching fighting stance. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### feitan_block
```
Pixel art sprite animation strip of Feitan Portor from the 2011 Hunter x Hunter anime, exactly matching the anime design: a short, slim young man with straight black hair and narrow eyes, the lower half of his face hidden by a high black collar with a skull pattern, wearing a long black coat and carrying an umbrella with a hidden blade; short and slim. 4 frames in one horizontal row: two frames of a standing block with forearms raised, two frames of a crouching block. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### feitan_hit
```
Pixel art sprite animation strip of Feitan Portor from the 2011 Hunter x Hunter anime, exactly matching the anime design: a short, slim young man with straight black hair and narrow eyes, the lower half of his face hidden by a high black collar with a skull pattern, wearing a long black coat and carrying an umbrella with a hidden blade; short and slim. 4 frames in one horizontal row: light hit recoil to the head, light hit recoil to the body, heavy hit recoil leaning far back, crouching hit recoil. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### feitan_knockdown
```
Pixel art sprite animation strip of Feitan Portor from the 2011 Hunter x Hunter anime, exactly matching the anime design: a short, slim young man with straight black hair and narrow eyes, the lower half of his face hidden by a high black collar with a skull pattern, wearing a long black coat and carrying an umbrella with a hidden blade; short and slim. 7 frames in one horizontal row: launched backward through the air, falling, hitting the ground, lying on their back, then getting back up in three frames. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### feitan_light_combo
```
Pixel art sprite animation strip of Feitan Portor from the 2011 Hunter x Hunter anime, exactly matching the anime design: a short, slim young man with straight black hair and narrow eyes, the lower half of his face hidden by a high black collar with a skull pattern, wearing a long black coat and carrying an umbrella with a hidden blade; short and slim. 9 frames in one horizontal row: three quick attacks: Quick Jab (3 frames), Blade Flick (3 frames), Spinning Kick (3 frames), with motion lines on the striking limb. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### feitan_heavy
```
Pixel art sprite animation strip of Feitan Portor from the 2011 Hunter x Hunter anime, exactly matching the anime design: a short, slim young man with straight black hair and narrow eyes, the lower half of his face hidden by a high black collar with a skull pattern, wearing a long black coat and carrying an umbrella with a hidden blade; short and slim. 10 frames in one horizontal row: Umbrella Stab with a big wind-up (5 frames), then Rising Blade, a rising attack that launches upward (5 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### feitan_heavy_forward
```
Pixel art sprite animation strip of Feitan Portor from the 2011 Hunter x Hunter anime, exactly matching the anime design: a short, slim young man with straight black hair and narrow eyes, the lower half of his face hidden by a high black collar with a skull pattern, wearing a long black coat and carrying an umbrella with a hidden blade; short and slim. 6 frames in one horizontal row: Lunging Stab: a stepping forward attack with long reach. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### feitan_crouch_attacks
```
Pixel art sprite animation strip of Feitan Portor from the 2011 Hunter x Hunter anime, exactly matching the anime design: a short, slim young man with straight black hair and narrow eyes, the lower half of his face hidden by a high black collar with a skull pattern, wearing a long black coat and carrying an umbrella with a hidden blade; short and slim. 9 frames in one horizontal row: Low Cut while crouching (4 frames), then Shadow Sweep along the floor (5 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### feitan_air_attacks
```
Pixel art sprite animation strip of Feitan Portor from the 2011 Hunter x Hunter anime, exactly matching the anime design: a short, slim young man with straight black hair and narrow eyes, the lower half of his face hidden by a high black collar with a skull pattern, wearing a long black coat and carrying an umbrella with a hidden blade; short and slim. 8 frames in one horizontal row: all in mid-air: Air Knee (4 frames), then Diving Blade coming down hard (4 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### feitan_umbrella_gun
```
Pixel art sprite animation strip of Feitan Portor from the 2011 Hunter x Hunter anime, exactly matching the anime design: a short, slim young man with straight black hair and narrow eyes, the lower half of his face hidden by a high black collar with a skull pattern, wearing a long black coat and carrying an umbrella with a hidden blade; short and slim. 4 frames in one horizontal row: performing Umbrella Gun, one of their signature special moves, faithful to how it looks in the anime. A thrown or created attack is drawn leaving the body. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### feitan_umbrella_gun_projectile
```
Pixel art sprite animation strip of the Umbrella Gun attack effect used by Feitan Portor in the 2011 Hunter x Hunter anime, exactly matching the anime look. 4 frames in one horizontal row, the effect alone (no character), looping, seen from the side moving right. Nintendo DS anime fighting game pixel art style, clean dark outlines, limited palette. Flat pure magenta (#FF00FF) background, no text.
```

### feitan_shadow_step
```
Pixel art sprite animation strip of Feitan Portor from the 2011 Hunter x Hunter anime, exactly matching the anime design: a short, slim young man with straight black hair and narrow eyes, the lower half of his face hidden by a high black collar with a skull pattern, wearing a long black coat and carrying an umbrella with a hidden blade; short and slim. 5 frames in one horizontal row: performing Shadow Step, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### feitan_pain_packer_payback
```
Pixel art sprite animation strip of Feitan Portor from the 2011 Hunter x Hunter anime, exactly matching the anime design: a short, slim young man with straight black hair and narrow eyes, the lower half of his face hidden by a high black collar with a skull pattern, wearing a long black coat and carrying an umbrella with a hidden blade; short and slim. 5 frames in one horizontal row: performing Pain Packer: Payback, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### feitan_rising_blade
```
Pixel art sprite animation strip of Feitan Portor from the 2011 Hunter x Hunter anime, exactly matching the anime design: a short, slim young man with straight black hair and narrow eyes, the lower half of his face hidden by a high black collar with a skull pattern, wearing a long black coat and carrying an umbrella with a hidden blade; short and slim. 5 frames in one horizontal row: performing Rising Blade, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### feitan_pain_packer
```
Pixel art sprite animation strip of Feitan Portor from the 2011 Hunter x Hunter anime, exactly matching the anime design: a short, slim young man with straight black hair and narrow eyes, the lower half of his face hidden by a high black collar with a skull pattern, wearing a long black coat and carrying an umbrella with a hidden blade; short and slim. 4 frames in one horizontal row: performing Pain Packer, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### feitan_grab
```
Pixel art sprite animation strip of Feitan Portor from the 2011 Hunter x Hunter anime, exactly matching the anime design: a short, slim young man with straight black hair and narrow eyes, the lower half of his face hidden by a high black collar with a skull pattern, wearing a long black coat and carrying an umbrella with a hidden blade; short and slim. 6 frames in one horizontal row: Wrist Lock: grabbing the opponent (not shown), pulling in, then throwing them. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### feitan_dizzy
```
Pixel art sprite animation strip of Feitan Portor from the 2011 Hunter x Hunter anime, exactly matching the anime design: a short, slim young man with straight black hair and narrow eyes, the lower half of his face hidden by a high black collar with a skull pattern, wearing a long black coat and carrying an umbrella with a hidden blade; short and slim. 4 frames in one horizontal row: dazed after a guard crush, swaying on wobbly legs, small stars circling the head. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### feitan_ren
```
Pixel art sprite animation strip of Feitan Portor from the 2011 Hunter x Hunter anime, exactly matching the anime design: a short, slim young man with straight black hair and narrow eyes, the lower half of his face hidden by a high black collar with a skull pattern, wearing a long black coat and carrying an umbrella with a hidden blade; short and slim. 4 frames in one horizontal row: charging Nen aura (Ren): a strong stance as a glowing aura flares up around the whole body in the colour #ff6a3a, pulsing bigger each frame. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### feitan_ken
```
Pixel art sprite animation strip of Feitan Portor from the 2011 Hunter x Hunter anime, exactly matching the anime design: a short, slim young man with straight black hair and narrow eyes, the lower half of his face hidden by a high black collar with a skull pattern, wearing a long black coat and carrying an umbrella with a hidden blade; short and slim. 2 frames in one horizontal row: a calm guarded stance with a steady thin layer of Nen aura in the colour #ff6a3a covering the whole body (Ken). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### feitan_ko
```
Pixel art sprite animation strip of Feitan Portor from the 2011 Hunter x Hunter anime, exactly matching the anime design: a short, slim young man with straight black hair and narrow eyes, the lower half of his face hidden by a high black collar with a skull pattern, wearing a long black coat and carrying an umbrella with a hidden blade; short and slim. 6 frames in one horizontal row: Ko: Blade Rush: gathering all their Nen into one strike, then a devastating blow with a blinding flash. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### feitan_hatsu
```
Pixel art sprite animation strip of Feitan Portor from the 2011 Hunter x Hunter anime, exactly matching the anime design: a short, slim young man with straight black hair and narrow eyes, the lower half of his face hidden by a high black collar with a skull pattern, wearing a long black coat and carrying an umbrella with a hidden blade; short and slim. 4 frames in one horizontal row: their Hatsu, Umbrella Barrage, faithful to how it looks in the anime, with dramatic Nen effects. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### feitan_max_hatsu
```
Pixel art sprite animation strip of Feitan Portor from the 2011 Hunter x Hunter anime, exactly matching the anime design: a short, slim young man with straight black hair and narrow eyes, the lower half of his face hidden by a high black collar with a skull pattern, wearing a long black coat and carrying an umbrella with a hidden blade; short and slim. 7 frames in one horizontal row: their strongest technique, Pain Packer: Rising Sun, at full power, with huge Nen effects. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### feitan_win
```
Pixel art sprite animation strip of Feitan Portor from the 2011 Hunter x Hunter anime, exactly matching the anime design: a short, slim young man with straight black hair and narrow eyes, the lower half of his face hidden by a high black collar with a skull pattern, wearing a long black coat and carrying an umbrella with a hidden blade; short and slim. 6 frames in one horizontal row: a victory pose in character. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### feitan_portrait
```
Pixel art bust portrait of Feitan Portor from the 2011 Hunter x Hunter anime, exactly matching the anime design: a short, slim young man with straight black hair and narrow eyes, the lower half of his face hidden by a high black collar with a skull pattern, wearing a long black coat and carrying an umbrella with a hidden blade. Head and shoulders, three-quarter view facing right, for a fighting game character select screen. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Portrait aspect ratio 2:3. Flat pure magenta (#FF00FF) background, no text.
```

### feitan_face_icon
```
Tiny pixel art face icon of Feitan Portor from the 2011 Hunter x Hunter anime, exactly matching the anime design, for a fighting game health bar. Face only, three-quarter view facing right, very readable at 32 by 24 pixels. Clean dark outlines, limited palette. Flat pure magenta (#FF00FF) background, no text.
```

### feitan_hatsu_cutin
```
Dramatic anime fighting game ultimate cut-in banner, pixel art, of Feitan Portor from the 2011 Hunter x Hunter anime, exactly matching the anime design: close-up of the face with an intense expression, Nen aura in the colour #ff6a3a blazing around them, speed lines. Wide banner, aspect ratio 13:5. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading. No text.
```

---

## Machi

### machi_ref_sheet
```
Pixel art character model sheet of Machi Komacine from the 2011 Hunter x Hunter anime, exactly matching the anime design: a young woman with pink hair tied in a high ponytail and a cool stern expression, wearing a dark ninja-style outfit with a short wrapped top, a sash belt and fitted trousers, glowing Nen threads spun from her fingertips; short, slim. Show four views in one row: front, right side, back, three-quarter. Neutral standing pose. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading with 2-3 tones per colour, limited palette. Flat pure magenta (#FF00FF) background, no text, no shadows.
```

### machi_idle
```
Pixel art sprite animation strip of Machi Komacine from the 2011 Hunter x Hunter anime, exactly matching the anime design: a young woman with pink hair tied in a high ponytail and a cool stern expression, wearing a dark ninja-style outfit with a short wrapped top, a sash belt and fitted trousers, glowing Nen threads spun from her fingertips; short, slim. 6 frames in one horizontal row: fighting idle stance in their signature style, a gentle breathing bounce across the frames. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### machi_walk
```
Pixel art sprite animation strip of Machi Komacine from the 2011 Hunter x Hunter anime, exactly matching the anime design: a young woman with pink hair tied in a high ponytail and a cool stern expression, wearing a dark ninja-style outfit with a short wrapped top, a sash belt and fitted trousers, glowing Nen threads spun from her fingertips; short, slim. 8 frames in one horizontal row: walking forward in fighting stance, a full looping walk cycle. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### machi_dash
```
Pixel art sprite animation strip of Machi Komacine from the 2011 Hunter x Hunter anime, exactly matching the anime design: a young woman with pink hair tied in a high ponytail and a cool stern expression, wearing a dark ninja-style outfit with a short wrapped top, a sash belt and fitted trousers, glowing Nen threads spun from her fingertips; short, slim. 6 frames in one horizontal row: a fast forward dash, body leaning forward, small dust puffs at the feet. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### machi_jump
```
Pixel art sprite animation strip of Machi Komacine from the 2011 Hunter x Hunter anime, exactly matching the anime design: a young woman with pink hair tied in a high ponytail and a cool stern expression, wearing a dark ninja-style outfit with a short wrapped top, a sash belt and fitted trousers, glowing Nen threads spun from her fingertips; short, slim. 5 frames in one horizontal row: crouch before jump, leaving the ground, rising with knees tucked, peak of the jump, falling and landing. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### machi_crouch
```
Pixel art sprite animation strip of Machi Komacine from the 2011 Hunter x Hunter anime, exactly matching the anime design: a young woman with pink hair tied in a high ponytail and a cool stern expression, wearing a dark ninja-style outfit with a short wrapped top, a sash belt and fitted trousers, glowing Nen threads spun from her fingertips; short, slim. 3 frames in one horizontal row: going from standing into a low crouch, then holding a low crouching fighting stance. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### machi_block
```
Pixel art sprite animation strip of Machi Komacine from the 2011 Hunter x Hunter anime, exactly matching the anime design: a young woman with pink hair tied in a high ponytail and a cool stern expression, wearing a dark ninja-style outfit with a short wrapped top, a sash belt and fitted trousers, glowing Nen threads spun from her fingertips; short, slim. 4 frames in one horizontal row: two frames of a standing block with forearms raised, two frames of a crouching block. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### machi_hit
```
Pixel art sprite animation strip of Machi Komacine from the 2011 Hunter x Hunter anime, exactly matching the anime design: a young woman with pink hair tied in a high ponytail and a cool stern expression, wearing a dark ninja-style outfit with a short wrapped top, a sash belt and fitted trousers, glowing Nen threads spun from her fingertips; short, slim. 4 frames in one horizontal row: light hit recoil to the head, light hit recoil to the body, heavy hit recoil leaning far back, crouching hit recoil. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### machi_knockdown
```
Pixel art sprite animation strip of Machi Komacine from the 2011 Hunter x Hunter anime, exactly matching the anime design: a young woman with pink hair tied in a high ponytail and a cool stern expression, wearing a dark ninja-style outfit with a short wrapped top, a sash belt and fitted trousers, glowing Nen threads spun from her fingertips; short, slim. 7 frames in one horizontal row: launched backward through the air, falling, hitting the ground, lying on their back, then getting back up in three frames. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### machi_light_combo
```
Pixel art sprite animation strip of Machi Komacine from the 2011 Hunter x Hunter anime, exactly matching the anime design: a young woman with pink hair tied in a high ponytail and a cool stern expression, wearing a dark ninja-style outfit with a short wrapped top, a sash belt and fitted trousers, glowing Nen threads spun from her fingertips; short, slim. 9 frames in one horizontal row: three quick attacks: Jab (3 frames), Palm (3 frames), High Kick (3 frames), with motion lines on the striking limb. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### machi_heavy
```
Pixel art sprite animation strip of Machi Komacine from the 2011 Hunter x Hunter anime, exactly matching the anime design: a young woman with pink hair tied in a high ponytail and a cool stern expression, wearing a dark ninja-style outfit with a short wrapped top, a sash belt and fitted trousers, glowing Nen threads spun from her fingertips; short, slim. 10 frames in one horizontal row: Thread Strike with a big wind-up (5 frames), then Rising Kick, a rising attack that launches upward (5 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### machi_heavy_forward
```
Pixel art sprite animation strip of Machi Komacine from the 2011 Hunter x Hunter anime, exactly matching the anime design: a young woman with pink hair tied in a high ponytail and a cool stern expression, wearing a dark ninja-style outfit with a short wrapped top, a sash belt and fitted trousers, glowing Nen threads spun from her fingertips; short, slim. 6 frames in one horizontal row: Stepping Kick: a stepping forward attack with long reach. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### machi_crouch_attacks
```
Pixel art sprite animation strip of Machi Komacine from the 2011 Hunter x Hunter anime, exactly matching the anime design: a young woman with pink hair tied in a high ponytail and a cool stern expression, wearing a dark ninja-style outfit with a short wrapped top, a sash belt and fitted trousers, glowing Nen threads spun from her fingertips; short, slim. 9 frames in one horizontal row: Low Kick while crouching (4 frames), then Sweep along the floor (5 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### machi_air_attacks
```
Pixel art sprite animation strip of Machi Komacine from the 2011 Hunter x Hunter anime, exactly matching the anime design: a young woman with pink hair tied in a high ponytail and a cool stern expression, wearing a dark ninja-style outfit with a short wrapped top, a sash belt and fitted trousers, glowing Nen threads spun from her fingertips; short, slim. 8 frames in one horizontal row: all in mid-air: Air Kick (4 frames), then Falling Heel coming down hard (4 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### machi_nen_thread
```
Pixel art sprite animation strip of Machi Komacine from the 2011 Hunter x Hunter anime, exactly matching the anime design: a young woman with pink hair tied in a high ponytail and a cool stern expression, wearing a dark ninja-style outfit with a short wrapped top, a sash belt and fitted trousers, glowing Nen threads spun from her fingertips; short, slim. 4 frames in one horizontal row: performing Nen Thread, one of their signature special moves, faithful to how it looks in the anime. A thrown or created attack is drawn leaving the body. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### machi_nen_thread_projectile
```
Pixel art sprite animation strip of the Nen Thread attack effect used by Machi Komacine in the 2011 Hunter x Hunter anime, exactly matching the anime look. 4 frames in one horizontal row, the effect alone (no character), looping, seen from the side moving right. Nintendo DS anime fighting game pixel art style, clean dark outlines, limited palette. Flat pure magenta (#FF00FF) background, no text.
```

### machi_thread_lash
```
Pixel art sprite animation strip of Machi Komacine from the 2011 Hunter x Hunter anime, exactly matching the anime design: a young woman with pink hair tied in a high ponytail and a cool stern expression, wearing a dark ninja-style outfit with a short wrapped top, a sash belt and fitted trousers, glowing Nen threads spun from her fingertips; short, slim. 5 frames in one horizontal row: performing Thread Lash, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### machi_thread_pull
```
Pixel art sprite animation strip of Machi Komacine from the 2011 Hunter x Hunter anime, exactly matching the anime design: a young woman with pink hair tied in a high ponytail and a cool stern expression, wearing a dark ninja-style outfit with a short wrapped top, a sash belt and fitted trousers, glowing Nen threads spun from her fingertips; short, slim. 4 frames in one horizontal row: performing Thread Pull, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### machi_rising_kick
```
Pixel art sprite animation strip of Machi Komacine from the 2011 Hunter x Hunter anime, exactly matching the anime design: a young woman with pink hair tied in a high ponytail and a cool stern expression, wearing a dark ninja-style outfit with a short wrapped top, a sash belt and fitted trousers, glowing Nen threads spun from her fingertips; short, slim. 5 frames in one horizontal row: performing Rising Kick, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### machi_grab
```
Pixel art sprite animation strip of Machi Komacine from the 2011 Hunter x Hunter anime, exactly matching the anime design: a young woman with pink hair tied in a high ponytail and a cool stern expression, wearing a dark ninja-style outfit with a short wrapped top, a sash belt and fitted trousers, glowing Nen threads spun from her fingertips; short, slim. 6 frames in one horizontal row: Thread Bind: grabbing the opponent (not shown), pulling in, then throwing them. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### machi_dizzy
```
Pixel art sprite animation strip of Machi Komacine from the 2011 Hunter x Hunter anime, exactly matching the anime design: a young woman with pink hair tied in a high ponytail and a cool stern expression, wearing a dark ninja-style outfit with a short wrapped top, a sash belt and fitted trousers, glowing Nen threads spun from her fingertips; short, slim. 4 frames in one horizontal row: dazed after a guard crush, swaying on wobbly legs, small stars circling the head. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### machi_ren
```
Pixel art sprite animation strip of Machi Komacine from the 2011 Hunter x Hunter anime, exactly matching the anime design: a young woman with pink hair tied in a high ponytail and a cool stern expression, wearing a dark ninja-style outfit with a short wrapped top, a sash belt and fitted trousers, glowing Nen threads spun from her fingertips; short, slim. 4 frames in one horizontal row: charging Nen aura (Ren): a strong stance as a glowing aura flares up around the whole body in the colour #ffb0d8, pulsing bigger each frame. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### machi_ken
```
Pixel art sprite animation strip of Machi Komacine from the 2011 Hunter x Hunter anime, exactly matching the anime design: a young woman with pink hair tied in a high ponytail and a cool stern expression, wearing a dark ninja-style outfit with a short wrapped top, a sash belt and fitted trousers, glowing Nen threads spun from her fingertips; short, slim. 2 frames in one horizontal row: a calm guarded stance with a steady thin layer of Nen aura in the colour #ffb0d8 covering the whole body (Ken). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### machi_ko
```
Pixel art sprite animation strip of Machi Komacine from the 2011 Hunter x Hunter anime, exactly matching the anime design: a young woman with pink hair tied in a high ponytail and a cool stern expression, wearing a dark ninja-style outfit with a short wrapped top, a sash belt and fitted trousers, glowing Nen threads spun from her fingertips; short, slim. 6 frames in one horizontal row: Ko: Needle Strike: gathering all their Nen into one strike, then a devastating blow with a blinding flash. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### machi_hatsu
```
Pixel art sprite animation strip of Machi Komacine from the 2011 Hunter x Hunter anime, exactly matching the anime design: a young woman with pink hair tied in a high ponytail and a cool stern expression, wearing a dark ninja-style outfit with a short wrapped top, a sash belt and fitted trousers, glowing Nen threads spun from her fingertips; short, slim. 4 frames in one horizontal row: their Hatsu, Nen Stitch, faithful to how it looks in the anime, with dramatic Nen effects. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### machi_max_hatsu
```
Pixel art sprite animation strip of Machi Komacine from the 2011 Hunter x Hunter anime, exactly matching the anime design: a young woman with pink hair tied in a high ponytail and a cool stern expression, wearing a dark ninja-style outfit with a short wrapped top, a sash belt and fitted trousers, glowing Nen threads spun from her fingertips; short, slim. 5 frames in one horizontal row: their strongest technique, Thread Net, at full power, with huge Nen effects. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### machi_win
```
Pixel art sprite animation strip of Machi Komacine from the 2011 Hunter x Hunter anime, exactly matching the anime design: a young woman with pink hair tied in a high ponytail and a cool stern expression, wearing a dark ninja-style outfit with a short wrapped top, a sash belt and fitted trousers, glowing Nen threads spun from her fingertips; short, slim. 6 frames in one horizontal row: a victory pose in character. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### machi_portrait
```
Pixel art bust portrait of Machi Komacine from the 2011 Hunter x Hunter anime, exactly matching the anime design: a young woman with pink hair tied in a high ponytail and a cool stern expression, wearing a dark ninja-style outfit with a short wrapped top, a sash belt and fitted trousers, glowing Nen threads spun from her fingertips. Head and shoulders, three-quarter view facing right, for a fighting game character select screen. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Portrait aspect ratio 2:3. Flat pure magenta (#FF00FF) background, no text.
```

### machi_face_icon
```
Tiny pixel art face icon of Machi Komacine from the 2011 Hunter x Hunter anime, exactly matching the anime design, for a fighting game health bar. Face only, three-quarter view facing right, very readable at 32 by 24 pixels. Clean dark outlines, limited palette. Flat pure magenta (#FF00FF) background, no text.
```

### machi_hatsu_cutin
```
Dramatic anime fighting game ultimate cut-in banner, pixel art, of Machi Komacine from the 2011 Hunter x Hunter anime, exactly matching the anime design: close-up of the face with an intense expression, Nen aura in the colour #ffb0d8 blazing around them, speed lines. Wide banner, aspect ratio 13:5. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading. No text.
```

---

## Phinks

### phinks_ref_sheet
```
Pixel art character model sheet of Phinks Magcub from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall muscular man with short blond hair, no eyebrows and a squinting scowl, wearing a dark tracksuit jacket and trousers with white stripes; tall, athletic. Show four views in one row: front, right side, back, three-quarter. Neutral standing pose. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading with 2-3 tones per colour, limited palette. Flat pure magenta (#FF00FF) background, no text, no shadows.
```

### phinks_idle
```
Pixel art sprite animation strip of Phinks Magcub from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall muscular man with short blond hair, no eyebrows and a squinting scowl, wearing a dark tracksuit jacket and trousers with white stripes; tall, athletic. 6 frames in one horizontal row: fighting idle stance in their signature style, a gentle breathing bounce across the frames. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### phinks_walk
```
Pixel art sprite animation strip of Phinks Magcub from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall muscular man with short blond hair, no eyebrows and a squinting scowl, wearing a dark tracksuit jacket and trousers with white stripes; tall, athletic. 8 frames in one horizontal row: walking forward in fighting stance, a full looping walk cycle. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### phinks_dash
```
Pixel art sprite animation strip of Phinks Magcub from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall muscular man with short blond hair, no eyebrows and a squinting scowl, wearing a dark tracksuit jacket and trousers with white stripes; tall, athletic. 6 frames in one horizontal row: a fast forward dash, body leaning forward, small dust puffs at the feet. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### phinks_jump
```
Pixel art sprite animation strip of Phinks Magcub from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall muscular man with short blond hair, no eyebrows and a squinting scowl, wearing a dark tracksuit jacket and trousers with white stripes; tall, athletic. 5 frames in one horizontal row: crouch before jump, leaving the ground, rising with knees tucked, peak of the jump, falling and landing. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### phinks_crouch
```
Pixel art sprite animation strip of Phinks Magcub from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall muscular man with short blond hair, no eyebrows and a squinting scowl, wearing a dark tracksuit jacket and trousers with white stripes; tall, athletic. 3 frames in one horizontal row: going from standing into a low crouch, then holding a low crouching fighting stance. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### phinks_block
```
Pixel art sprite animation strip of Phinks Magcub from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall muscular man with short blond hair, no eyebrows and a squinting scowl, wearing a dark tracksuit jacket and trousers with white stripes; tall, athletic. 4 frames in one horizontal row: two frames of a standing block with forearms raised, two frames of a crouching block. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### phinks_hit
```
Pixel art sprite animation strip of Phinks Magcub from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall muscular man with short blond hair, no eyebrows and a squinting scowl, wearing a dark tracksuit jacket and trousers with white stripes; tall, athletic. 4 frames in one horizontal row: light hit recoil to the head, light hit recoil to the body, heavy hit recoil leaning far back, crouching hit recoil. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### phinks_knockdown
```
Pixel art sprite animation strip of Phinks Magcub from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall muscular man with short blond hair, no eyebrows and a squinting scowl, wearing a dark tracksuit jacket and trousers with white stripes; tall, athletic. 7 frames in one horizontal row: launched backward through the air, falling, hitting the ground, lying on their back, then getting back up in three frames. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### phinks_light_combo
```
Pixel art sprite animation strip of Phinks Magcub from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall muscular man with short blond hair, no eyebrows and a squinting scowl, wearing a dark tracksuit jacket and trousers with white stripes; tall, athletic. 9 frames in one horizontal row: three quick attacks: Jab (3 frames), Hook (3 frames), Knee (3 frames), with motion lines on the striking limb. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### phinks_heavy
```
Pixel art sprite animation strip of Phinks Magcub from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall muscular man with short blond hair, no eyebrows and a squinting scowl, wearing a dark tracksuit jacket and trousers with white stripes; tall, athletic. 10 frames in one horizontal row: Haymaker with a big wind-up (5 frames), then Uppercut, a rising attack that launches upward (5 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### phinks_heavy_forward
```
Pixel art sprite animation strip of Phinks Magcub from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall muscular man with short blond hair, no eyebrows and a squinting scowl, wearing a dark tracksuit jacket and trousers with white stripes; tall, athletic. 6 frames in one horizontal row: Stepping Hook: a stepping forward attack with long reach. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### phinks_crouch_attacks
```
Pixel art sprite animation strip of Phinks Magcub from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall muscular man with short blond hair, no eyebrows and a squinting scowl, wearing a dark tracksuit jacket and trousers with white stripes; tall, athletic. 9 frames in one horizontal row: Low Jab while crouching (4 frames), then Low Sweep along the floor (5 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### phinks_air_attacks
```
Pixel art sprite animation strip of Phinks Magcub from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall muscular man with short blond hair, no eyebrows and a squinting scowl, wearing a dark tracksuit jacket and trousers with white stripes; tall, athletic. 8 frames in one horizontal row: all in mid-air: Air Knee (4 frames), then Hammer Fist coming down hard (4 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### phinks_straight_punch
```
Pixel art sprite animation strip of Phinks Magcub from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall muscular man with short blond hair, no eyebrows and a squinting scowl, wearing a dark tracksuit jacket and trousers with white stripes; tall, athletic. 5 frames in one horizontal row: performing Straight Punch, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### phinks_dashing_hook
```
Pixel art sprite animation strip of Phinks Magcub from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall muscular man with short blond hair, no eyebrows and a squinting scowl, wearing a dark tracksuit jacket and trousers with white stripes; tall, athletic. 5 frames in one horizontal row: performing Dashing Hook, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### phinks_rising_uppercut
```
Pixel art sprite animation strip of Phinks Magcub from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall muscular man with short blond hair, no eyebrows and a squinting scowl, wearing a dark tracksuit jacket and trousers with white stripes; tall, athletic. 5 frames in one horizontal row: performing Rising Uppercut, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### phinks_arm_spin
```
Pixel art sprite animation strip of Phinks Magcub from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall muscular man with short blond hair, no eyebrows and a squinting scowl, wearing a dark tracksuit jacket and trousers with white stripes; tall, athletic. 6 frames in one horizontal row: performing Arm Spin, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### phinks_grab
```
Pixel art sprite animation strip of Phinks Magcub from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall muscular man with short blond hair, no eyebrows and a squinting scowl, wearing a dark tracksuit jacket and trousers with white stripes; tall, athletic. 6 frames in one horizontal row: Collar Grab: grabbing the opponent (not shown), pulling in, then throwing them. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### phinks_dizzy
```
Pixel art sprite animation strip of Phinks Magcub from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall muscular man with short blond hair, no eyebrows and a squinting scowl, wearing a dark tracksuit jacket and trousers with white stripes; tall, athletic. 4 frames in one horizontal row: dazed after a guard crush, swaying on wobbly legs, small stars circling the head. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### phinks_ren
```
Pixel art sprite animation strip of Phinks Magcub from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall muscular man with short blond hair, no eyebrows and a squinting scowl, wearing a dark tracksuit jacket and trousers with white stripes; tall, athletic. 4 frames in one horizontal row: charging Nen aura (Ren): a strong stance as a glowing aura flares up around the whole body in the colour #ffd28a, pulsing bigger each frame. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### phinks_ken
```
Pixel art sprite animation strip of Phinks Magcub from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall muscular man with short blond hair, no eyebrows and a squinting scowl, wearing a dark tracksuit jacket and trousers with white stripes; tall, athletic. 2 frames in one horizontal row: a calm guarded stance with a steady thin layer of Nen aura in the colour #ffd28a covering the whole body (Ken). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### phinks_ko
```
Pixel art sprite animation strip of Phinks Magcub from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall muscular man with short blond hair, no eyebrows and a squinting scowl, wearing a dark tracksuit jacket and trousers with white stripes; tall, athletic. 6 frames in one horizontal row: Ko: Ripper Cyclotron: gathering all their Nen into one strike, then a devastating blow with a blinding flash. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### phinks_hatsu
```
Pixel art sprite animation strip of Phinks Magcub from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall muscular man with short blond hair, no eyebrows and a squinting scowl, wearing a dark tracksuit jacket and trousers with white stripes; tall, athletic. 6 frames in one horizontal row: their Hatsu, Ripper Cyclotron, faithful to how it looks in the anime, with dramatic Nen effects. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### phinks_max_hatsu
```
Pixel art sprite animation strip of Phinks Magcub from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall muscular man with short blond hair, no eyebrows and a squinting scowl, wearing a dark tracksuit jacket and trousers with white stripes; tall, athletic. 7 frames in one horizontal row: their strongest technique, Ripper Cyclotron: Full Spin, at full power, with huge Nen effects. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### phinks_win
```
Pixel art sprite animation strip of Phinks Magcub from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall muscular man with short blond hair, no eyebrows and a squinting scowl, wearing a dark tracksuit jacket and trousers with white stripes; tall, athletic. 6 frames in one horizontal row: a victory pose in character. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### phinks_portrait
```
Pixel art bust portrait of Phinks Magcub from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall muscular man with short blond hair, no eyebrows and a squinting scowl, wearing a dark tracksuit jacket and trousers with white stripes. Head and shoulders, three-quarter view facing right, for a fighting game character select screen. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Portrait aspect ratio 2:3. Flat pure magenta (#FF00FF) background, no text.
```

### phinks_face_icon
```
Tiny pixel art face icon of Phinks Magcub from the 2011 Hunter x Hunter anime, exactly matching the anime design, for a fighting game health bar. Face only, three-quarter view facing right, very readable at 32 by 24 pixels. Clean dark outlines, limited palette. Flat pure magenta (#FF00FF) background, no text.
```

### phinks_hatsu_cutin
```
Dramatic anime fighting game ultimate cut-in banner, pixel art, of Phinks Magcub from the 2011 Hunter x Hunter anime, exactly matching the anime design: close-up of the face with an intense expression, Nen aura in the colour #ffd28a blazing around them, speed lines. Wide banner, aspect ratio 13:5. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading. No text.
```

---

## Shalnark

### shalnark_ref_sheet
```
Pixel art character model sheet of Shalnark from the 2011 Hunter x Hunter anime, exactly matching the anime design: a friendly-looking young man with short blond hair and large green eyes, wearing a green jacket and brown trousers, holding a mobile phone with a small antenna; average height, slim. Show four views in one row: front, right side, back, three-quarter. Neutral standing pose. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading with 2-3 tones per colour, limited palette. Flat pure magenta (#FF00FF) background, no text, no shadows.
```

### shalnark_idle
```
Pixel art sprite animation strip of Shalnark from the 2011 Hunter x Hunter anime, exactly matching the anime design: a friendly-looking young man with short blond hair and large green eyes, wearing a green jacket and brown trousers, holding a mobile phone with a small antenna; average height, slim. 6 frames in one horizontal row: fighting idle stance in their signature style, a gentle breathing bounce across the frames. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### shalnark_walk
```
Pixel art sprite animation strip of Shalnark from the 2011 Hunter x Hunter anime, exactly matching the anime design: a friendly-looking young man with short blond hair and large green eyes, wearing a green jacket and brown trousers, holding a mobile phone with a small antenna; average height, slim. 8 frames in one horizontal row: walking forward in fighting stance, a full looping walk cycle. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### shalnark_dash
```
Pixel art sprite animation strip of Shalnark from the 2011 Hunter x Hunter anime, exactly matching the anime design: a friendly-looking young man with short blond hair and large green eyes, wearing a green jacket and brown trousers, holding a mobile phone with a small antenna; average height, slim. 6 frames in one horizontal row: a fast forward dash, body leaning forward, small dust puffs at the feet. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### shalnark_jump
```
Pixel art sprite animation strip of Shalnark from the 2011 Hunter x Hunter anime, exactly matching the anime design: a friendly-looking young man with short blond hair and large green eyes, wearing a green jacket and brown trousers, holding a mobile phone with a small antenna; average height, slim. 5 frames in one horizontal row: crouch before jump, leaving the ground, rising with knees tucked, peak of the jump, falling and landing. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### shalnark_crouch
```
Pixel art sprite animation strip of Shalnark from the 2011 Hunter x Hunter anime, exactly matching the anime design: a friendly-looking young man with short blond hair and large green eyes, wearing a green jacket and brown trousers, holding a mobile phone with a small antenna; average height, slim. 3 frames in one horizontal row: going from standing into a low crouch, then holding a low crouching fighting stance. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### shalnark_block
```
Pixel art sprite animation strip of Shalnark from the 2011 Hunter x Hunter anime, exactly matching the anime design: a friendly-looking young man with short blond hair and large green eyes, wearing a green jacket and brown trousers, holding a mobile phone with a small antenna; average height, slim. 4 frames in one horizontal row: two frames of a standing block with forearms raised, two frames of a crouching block. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### shalnark_hit
```
Pixel art sprite animation strip of Shalnark from the 2011 Hunter x Hunter anime, exactly matching the anime design: a friendly-looking young man with short blond hair and large green eyes, wearing a green jacket and brown trousers, holding a mobile phone with a small antenna; average height, slim. 4 frames in one horizontal row: light hit recoil to the head, light hit recoil to the body, heavy hit recoil leaning far back, crouching hit recoil. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### shalnark_knockdown
```
Pixel art sprite animation strip of Shalnark from the 2011 Hunter x Hunter anime, exactly matching the anime design: a friendly-looking young man with short blond hair and large green eyes, wearing a green jacket and brown trousers, holding a mobile phone with a small antenna; average height, slim. 7 frames in one horizontal row: launched backward through the air, falling, hitting the ground, lying on their back, then getting back up in three frames. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### shalnark_light_combo
```
Pixel art sprite animation strip of Shalnark from the 2011 Hunter x Hunter anime, exactly matching the anime design: a friendly-looking young man with short blond hair and large green eyes, wearing a green jacket and brown trousers, holding a mobile phone with a small antenna; average height, slim. 9 frames in one horizontal row: three quick attacks: Jab (3 frames), Elbow (3 frames), Side Kick (3 frames), with motion lines on the striking limb. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### shalnark_heavy
```
Pixel art sprite animation strip of Shalnark from the 2011 Hunter x Hunter anime, exactly matching the anime design: a friendly-looking young man with short blond hair and large green eyes, wearing a green jacket and brown trousers, holding a mobile phone with a small antenna; average height, slim. 10 frames in one horizontal row: Phone Bash with a big wind-up (5 frames), then Rising Knee, a rising attack that launches upward (5 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### shalnark_heavy_forward
```
Pixel art sprite animation strip of Shalnark from the 2011 Hunter x Hunter anime, exactly matching the anime design: a friendly-looking young man with short blond hair and large green eyes, wearing a green jacket and brown trousers, holding a mobile phone with a small antenna; average height, slim. 6 frames in one horizontal row: Stepping Kick: a stepping forward attack with long reach. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### shalnark_crouch_attacks
```
Pixel art sprite animation strip of Shalnark from the 2011 Hunter x Hunter anime, exactly matching the anime design: a friendly-looking young man with short blond hair and large green eyes, wearing a green jacket and brown trousers, holding a mobile phone with a small antenna; average height, slim. 9 frames in one horizontal row: Low Kick while crouching (4 frames), then Sweep along the floor (5 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### shalnark_air_attacks
```
Pixel art sprite animation strip of Shalnark from the 2011 Hunter x Hunter anime, exactly matching the anime design: a friendly-looking young man with short blond hair and large green eyes, wearing a green jacket and brown trousers, holding a mobile phone with a small antenna; average height, slim. 8 frames in one horizontal row: all in mid-air: Air Kick (4 frames), then Axe Kick coming down hard (4 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### shalnark_antenna_throw
```
Pixel art sprite animation strip of Shalnark from the 2011 Hunter x Hunter anime, exactly matching the anime design: a friendly-looking young man with short blond hair and large green eyes, wearing a green jacket and brown trousers, holding a mobile phone with a small antenna; average height, slim. 4 frames in one horizontal row: performing Antenna Throw, one of their signature special moves, faithful to how it looks in the anime. A thrown or created attack is drawn leaving the body. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### shalnark_antenna_throw_projectile
```
Pixel art sprite animation strip of the Antenna Throw attack effect used by Shalnark in the 2011 Hunter x Hunter anime, exactly matching the anime look. 4 frames in one horizontal row, the effect alone (no character), looping, seen from the side moving right. Nintendo DS anime fighting game pixel art style, clean dark outlines, limited palette. Flat pure magenta (#FF00FF) background, no text.
```

### shalnark_phone_strike
```
Pixel art sprite animation strip of Shalnark from the 2011 Hunter x Hunter anime, exactly matching the anime design: a friendly-looking young man with short blond hair and large green eyes, wearing a green jacket and brown trousers, holding a mobile phone with a small antenna; average height, slim. 5 frames in one horizontal row: performing Phone Strike, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### shalnark_black_voice_come
```
Pixel art sprite animation strip of Shalnark from the 2011 Hunter x Hunter anime, exactly matching the anime design: a friendly-looking young man with short blond hair and large green eyes, wearing a green jacket and brown trousers, holding a mobile phone with a small antenna; average height, slim. 4 frames in one horizontal row: performing Black Voice: Come, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### shalnark_rising_kick
```
Pixel art sprite animation strip of Shalnark from the 2011 Hunter x Hunter anime, exactly matching the anime design: a friendly-looking young man with short blond hair and large green eyes, wearing a green jacket and brown trousers, holding a mobile phone with a small antenna; average height, slim. 5 frames in one horizontal row: performing Rising Kick, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### shalnark_grab
```
Pixel art sprite animation strip of Shalnark from the 2011 Hunter x Hunter anime, exactly matching the anime design: a friendly-looking young man with short blond hair and large green eyes, wearing a green jacket and brown trousers, holding a mobile phone with a small antenna; average height, slim. 6 frames in one horizontal row: Antenna Grip: grabbing the opponent (not shown), pulling in, then throwing them. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### shalnark_dizzy
```
Pixel art sprite animation strip of Shalnark from the 2011 Hunter x Hunter anime, exactly matching the anime design: a friendly-looking young man with short blond hair and large green eyes, wearing a green jacket and brown trousers, holding a mobile phone with a small antenna; average height, slim. 4 frames in one horizontal row: dazed after a guard crush, swaying on wobbly legs, small stars circling the head. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### shalnark_ren
```
Pixel art sprite animation strip of Shalnark from the 2011 Hunter x Hunter anime, exactly matching the anime design: a friendly-looking young man with short blond hair and large green eyes, wearing a green jacket and brown trousers, holding a mobile phone with a small antenna; average height, slim. 4 frames in one horizontal row: charging Nen aura (Ren): a strong stance as a glowing aura flares up around the whole body in the colour #9affd0, pulsing bigger each frame. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### shalnark_ken
```
Pixel art sprite animation strip of Shalnark from the 2011 Hunter x Hunter anime, exactly matching the anime design: a friendly-looking young man with short blond hair and large green eyes, wearing a green jacket and brown trousers, holding a mobile phone with a small antenna; average height, slim. 2 frames in one horizontal row: a calm guarded stance with a steady thin layer of Nen aura in the colour #9affd0 covering the whole body (Ken). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### shalnark_ko
```
Pixel art sprite animation strip of Shalnark from the 2011 Hunter x Hunter anime, exactly matching the anime design: a friendly-looking young man with short blond hair and large green eyes, wearing a green jacket and brown trousers, holding a mobile phone with a small antenna; average height, slim. 6 frames in one horizontal row: Ko: Antenna Stab: gathering all their Nen into one strike, then a devastating blow with a blinding flash. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### shalnark_hatsu
```
Pixel art sprite animation strip of Shalnark from the 2011 Hunter x Hunter anime, exactly matching the anime design: a friendly-looking young man with short blond hair and large green eyes, wearing a green jacket and brown trousers, holding a mobile phone with a small antenna; average height, slim. 6 frames in one horizontal row: their Hatsu, Black Voice: Command, faithful to how it looks in the anime, with dramatic Nen effects. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### shalnark_max_hatsu
```
Pixel art sprite animation strip of Shalnark from the 2011 Hunter x Hunter anime, exactly matching the anime design: a friendly-looking young man with short blond hair and large green eyes, wearing a green jacket and brown trousers, holding a mobile phone with a small antenna; average height, slim. 6 frames in one horizontal row: their strongest technique, Auto Pilot, at full power, with huge Nen effects. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### shalnark_win
```
Pixel art sprite animation strip of Shalnark from the 2011 Hunter x Hunter anime, exactly matching the anime design: a friendly-looking young man with short blond hair and large green eyes, wearing a green jacket and brown trousers, holding a mobile phone with a small antenna; average height, slim. 6 frames in one horizontal row: a victory pose in character. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### shalnark_portrait
```
Pixel art bust portrait of Shalnark from the 2011 Hunter x Hunter anime, exactly matching the anime design: a friendly-looking young man with short blond hair and large green eyes, wearing a green jacket and brown trousers, holding a mobile phone with a small antenna. Head and shoulders, three-quarter view facing right, for a fighting game character select screen. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Portrait aspect ratio 2:3. Flat pure magenta (#FF00FF) background, no text.
```

### shalnark_face_icon
```
Tiny pixel art face icon of Shalnark from the 2011 Hunter x Hunter anime, exactly matching the anime design, for a fighting game health bar. Face only, three-quarter view facing right, very readable at 32 by 24 pixels. Clean dark outlines, limited palette. Flat pure magenta (#FF00FF) background, no text.
```

### shalnark_hatsu_cutin
```
Dramatic anime fighting game ultimate cut-in banner, pixel art, of Shalnark from the 2011 Hunter x Hunter anime, exactly matching the anime design: close-up of the face with an intense expression, Nen aura in the colour #9affd0 blazing around them, speed lines. Wide banner, aspect ratio 13:5. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading. No text.
```

---

## Franklin

### franklin_ref_sheet
```
Pixel art character model sheet of Franklin Bordeau from the 2011 Hunter x Hunter anime, exactly matching the anime design: a giant, very broad man with a long face covered in stitched scars, stretched earlobes and a stern look, wearing a long dark coat, his fingertips able to fire Nen bullets; a giant, very broad. Show four views in one row: front, right side, back, three-quarter. Neutral standing pose. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading with 2-3 tones per colour, limited palette. Flat pure magenta (#FF00FF) background, no text, no shadows.
```

### franklin_idle
```
Pixel art sprite animation strip of Franklin Bordeau from the 2011 Hunter x Hunter anime, exactly matching the anime design: a giant, very broad man with a long face covered in stitched scars, stretched earlobes and a stern look, wearing a long dark coat, his fingertips able to fire Nen bullets; a giant, very broad. 6 frames in one horizontal row: fighting idle stance in their signature style, a gentle breathing bounce across the frames. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### franklin_walk
```
Pixel art sprite animation strip of Franklin Bordeau from the 2011 Hunter x Hunter anime, exactly matching the anime design: a giant, very broad man with a long face covered in stitched scars, stretched earlobes and a stern look, wearing a long dark coat, his fingertips able to fire Nen bullets; a giant, very broad. 8 frames in one horizontal row: walking forward in fighting stance, a full looping walk cycle. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### franklin_dash
```
Pixel art sprite animation strip of Franklin Bordeau from the 2011 Hunter x Hunter anime, exactly matching the anime design: a giant, very broad man with a long face covered in stitched scars, stretched earlobes and a stern look, wearing a long dark coat, his fingertips able to fire Nen bullets; a giant, very broad. 6 frames in one horizontal row: a fast forward dash, body leaning forward, small dust puffs at the feet. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### franklin_jump
```
Pixel art sprite animation strip of Franklin Bordeau from the 2011 Hunter x Hunter anime, exactly matching the anime design: a giant, very broad man with a long face covered in stitched scars, stretched earlobes and a stern look, wearing a long dark coat, his fingertips able to fire Nen bullets; a giant, very broad. 5 frames in one horizontal row: crouch before jump, leaving the ground, rising with knees tucked, peak of the jump, falling and landing. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### franklin_crouch
```
Pixel art sprite animation strip of Franklin Bordeau from the 2011 Hunter x Hunter anime, exactly matching the anime design: a giant, very broad man with a long face covered in stitched scars, stretched earlobes and a stern look, wearing a long dark coat, his fingertips able to fire Nen bullets; a giant, very broad. 3 frames in one horizontal row: going from standing into a low crouch, then holding a low crouching fighting stance. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### franklin_block
```
Pixel art sprite animation strip of Franklin Bordeau from the 2011 Hunter x Hunter anime, exactly matching the anime design: a giant, very broad man with a long face covered in stitched scars, stretched earlobes and a stern look, wearing a long dark coat, his fingertips able to fire Nen bullets; a giant, very broad. 4 frames in one horizontal row: two frames of a standing block with forearms raised, two frames of a crouching block. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### franklin_hit
```
Pixel art sprite animation strip of Franklin Bordeau from the 2011 Hunter x Hunter anime, exactly matching the anime design: a giant, very broad man with a long face covered in stitched scars, stretched earlobes and a stern look, wearing a long dark coat, his fingertips able to fire Nen bullets; a giant, very broad. 4 frames in one horizontal row: light hit recoil to the head, light hit recoil to the body, heavy hit recoil leaning far back, crouching hit recoil. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### franklin_knockdown
```
Pixel art sprite animation strip of Franklin Bordeau from the 2011 Hunter x Hunter anime, exactly matching the anime design: a giant, very broad man with a long face covered in stitched scars, stretched earlobes and a stern look, wearing a long dark coat, his fingertips able to fire Nen bullets; a giant, very broad. 7 frames in one horizontal row: launched backward through the air, falling, hitting the ground, lying on their back, then getting back up in three frames. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### franklin_light_combo
```
Pixel art sprite animation strip of Franklin Bordeau from the 2011 Hunter x Hunter anime, exactly matching the anime design: a giant, very broad man with a long face covered in stitched scars, stretched earlobes and a stern look, wearing a long dark coat, his fingertips able to fire Nen bullets; a giant, very broad. 9 frames in one horizontal row: three quick attacks: Heavy Jab (3 frames), Backhand (3 frames), Big Kick (3 frames), with motion lines on the striking limb. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### franklin_heavy
```
Pixel art sprite animation strip of Franklin Bordeau from the 2011 Hunter x Hunter anime, exactly matching the anime design: a giant, very broad man with a long face covered in stitched scars, stretched earlobes and a stern look, wearing a long dark coat, his fingertips able to fire Nen bullets; a giant, very broad. 10 frames in one horizontal row: Hammer Punch with a big wind-up (5 frames), then Rising Hammer, a rising attack that launches upward (5 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### franklin_heavy_forward
```
Pixel art sprite animation strip of Franklin Bordeau from the 2011 Hunter x Hunter anime, exactly matching the anime design: a giant, very broad man with a long face covered in stitched scars, stretched earlobes and a stern look, wearing a long dark coat, his fingertips able to fire Nen bullets; a giant, very broad. 6 frames in one horizontal row: Stepping Punch: a stepping forward attack with long reach. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### franklin_crouch_attacks
```
Pixel art sprite animation strip of Franklin Bordeau from the 2011 Hunter x Hunter anime, exactly matching the anime design: a giant, very broad man with a long face covered in stitched scars, stretched earlobes and a stern look, wearing a long dark coat, his fingertips able to fire Nen bullets; a giant, very broad. 9 frames in one horizontal row: Low Punch while crouching (4 frames), then Ground Slam along the floor (5 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### franklin_air_attacks
```
Pixel art sprite animation strip of Franklin Bordeau from the 2011 Hunter x Hunter anime, exactly matching the anime design: a giant, very broad man with a long face covered in stitched scars, stretched earlobes and a stern look, wearing a long dark coat, his fingertips able to fire Nen bullets; a giant, very broad. 8 frames in one horizontal row: all in mid-air: Air Elbow (4 frames), then Body Drop coming down hard (4 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### franklin_double_machine_gun
```
Pixel art sprite animation strip of Franklin Bordeau from the 2011 Hunter x Hunter anime, exactly matching the anime design: a giant, very broad man with a long face covered in stitched scars, stretched earlobes and a stern look, wearing a long dark coat, his fingertips able to fire Nen bullets; a giant, very broad. 4 frames in one horizontal row: performing Double Machine Gun, one of their signature special moves, faithful to how it looks in the anime. A thrown or created attack is drawn leaving the body. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### franklin_double_machine_gun_projectile
```
Pixel art sprite animation strip of the Double Machine Gun attack effect used by Franklin Bordeau in the 2011 Hunter x Hunter anime, exactly matching the anime look. 4 frames in one horizontal row, the effect alone (no character), looping, seen from the side moving right. Nintendo DS anime fighting game pixel art style, clean dark outlines, limited palette. Flat pure magenta (#FF00FF) background, no text.
```

### franklin_finger_spread
```
Pixel art sprite animation strip of Franklin Bordeau from the 2011 Hunter x Hunter anime, exactly matching the anime design: a giant, very broad man with a long face covered in stitched scars, stretched earlobes and a stern look, wearing a long dark coat, his fingertips able to fire Nen bullets; a giant, very broad. 4 frames in one horizontal row: performing Finger Spread, one of their signature special moves, faithful to how it looks in the anime. A thrown or created attack is drawn leaving the body. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### franklin_finger_spread_projectile
```
Pixel art sprite animation strip of the Finger Spread attack effect used by Franklin Bordeau in the 2011 Hunter x Hunter anime, exactly matching the anime look. 4 frames in one horizontal row, the effect alone (no character), looping, seen from the side moving right. Nintendo DS anime fighting game pixel art style, clean dark outlines, limited palette. Flat pure magenta (#FF00FF) background, no text.
```

### franklin_rising_hammer
```
Pixel art sprite animation strip of Franklin Bordeau from the 2011 Hunter x Hunter anime, exactly matching the anime design: a giant, very broad man with a long face covered in stitched scars, stretched earlobes and a stern look, wearing a long dark coat, his fingertips able to fire Nen bullets; a giant, very broad. 5 frames in one horizontal row: performing Rising Hammer, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### franklin_grab
```
Pixel art sprite animation strip of Franklin Bordeau from the 2011 Hunter x Hunter anime, exactly matching the anime design: a giant, very broad man with a long face covered in stitched scars, stretched earlobes and a stern look, wearing a long dark coat, his fingertips able to fire Nen bullets; a giant, very broad. 6 frames in one horizontal row: Giant Grip: grabbing the opponent (not shown), pulling in, then throwing them. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### franklin_dizzy
```
Pixel art sprite animation strip of Franklin Bordeau from the 2011 Hunter x Hunter anime, exactly matching the anime design: a giant, very broad man with a long face covered in stitched scars, stretched earlobes and a stern look, wearing a long dark coat, his fingertips able to fire Nen bullets; a giant, very broad. 4 frames in one horizontal row: dazed after a guard crush, swaying on wobbly legs, small stars circling the head. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### franklin_ren
```
Pixel art sprite animation strip of Franklin Bordeau from the 2011 Hunter x Hunter anime, exactly matching the anime design: a giant, very broad man with a long face covered in stitched scars, stretched earlobes and a stern look, wearing a long dark coat, his fingertips able to fire Nen bullets; a giant, very broad. 4 frames in one horizontal row: charging Nen aura (Ren): a strong stance as a glowing aura flares up around the whole body in the colour #ff9a5a, pulsing bigger each frame. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### franklin_ken
```
Pixel art sprite animation strip of Franklin Bordeau from the 2011 Hunter x Hunter anime, exactly matching the anime design: a giant, very broad man with a long face covered in stitched scars, stretched earlobes and a stern look, wearing a long dark coat, his fingertips able to fire Nen bullets; a giant, very broad. 2 frames in one horizontal row: a calm guarded stance with a steady thin layer of Nen aura in the colour #ff9a5a covering the whole body (Ken). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### franklin_ko
```
Pixel art sprite animation strip of Franklin Bordeau from the 2011 Hunter x Hunter anime, exactly matching the anime design: a giant, very broad man with a long face covered in stitched scars, stretched earlobes and a stern look, wearing a long dark coat, his fingertips able to fire Nen bullets; a giant, very broad. 6 frames in one horizontal row: Ko: Point-Blank Burst: gathering all their Nen into one strike, then a devastating blow with a blinding flash. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### franklin_hatsu
```
Pixel art sprite animation strip of Franklin Bordeau from the 2011 Hunter x Hunter anime, exactly matching the anime design: a giant, very broad man with a long face covered in stitched scars, stretched earlobes and a stern look, wearing a long dark coat, his fingertips able to fire Nen bullets; a giant, very broad. 4 frames in one horizontal row: their Hatsu, Double Machine Gun: Barrage, faithful to how it looks in the anime, with dramatic Nen effects. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### franklin_max_hatsu
```
Pixel art sprite animation strip of Franklin Bordeau from the 2011 Hunter x Hunter anime, exactly matching the anime design: a giant, very broad man with a long face covered in stitched scars, stretched earlobes and a stern look, wearing a long dark coat, his fingertips able to fire Nen bullets; a giant, very broad. 8 frames in one horizontal row: their strongest technique, Double Machine Gun: Full Release, at full power, with huge Nen effects. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### franklin_win
```
Pixel art sprite animation strip of Franklin Bordeau from the 2011 Hunter x Hunter anime, exactly matching the anime design: a giant, very broad man with a long face covered in stitched scars, stretched earlobes and a stern look, wearing a long dark coat, his fingertips able to fire Nen bullets; a giant, very broad. 6 frames in one horizontal row: a victory pose in character. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### franklin_portrait
```
Pixel art bust portrait of Franklin Bordeau from the 2011 Hunter x Hunter anime, exactly matching the anime design: a giant, very broad man with a long face covered in stitched scars, stretched earlobes and a stern look, wearing a long dark coat, his fingertips able to fire Nen bullets. Head and shoulders, three-quarter view facing right, for a fighting game character select screen. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Portrait aspect ratio 2:3. Flat pure magenta (#FF00FF) background, no text.
```

### franklin_face_icon
```
Tiny pixel art face icon of Franklin Bordeau from the 2011 Hunter x Hunter anime, exactly matching the anime design, for a fighting game health bar. Face only, three-quarter view facing right, very readable at 32 by 24 pixels. Clean dark outlines, limited palette. Flat pure magenta (#FF00FF) background, no text.
```

### franklin_hatsu_cutin
```
Dramatic anime fighting game ultimate cut-in banner, pixel art, of Franklin Bordeau from the 2011 Hunter x Hunter anime, exactly matching the anime design: close-up of the face with an intense expression, Nen aura in the colour #ff9a5a blazing around them, speed lines. Wide banner, aspect ratio 13:5. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading. No text.
```

---

## Shizuku

### shizuku_ref_sheet
```
Pixel art character model sheet of Shizuku Murasaki from the 2011 Hunter x Hunter anime, exactly matching the anime design: a young woman with short black bob-cut hair and round glasses, wearing a black turtleneck top and dark trousers, holding Blinky, her conjured vacuum cleaner with a cartoon face; short, slim. Show four views in one row: front, right side, back, three-quarter. Neutral standing pose. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading with 2-3 tones per colour, limited palette. Flat pure magenta (#FF00FF) background, no text, no shadows.
```

### shizuku_idle
```
Pixel art sprite animation strip of Shizuku Murasaki from the 2011 Hunter x Hunter anime, exactly matching the anime design: a young woman with short black bob-cut hair and round glasses, wearing a black turtleneck top and dark trousers, holding Blinky, her conjured vacuum cleaner with a cartoon face; short, slim. 6 frames in one horizontal row: fighting idle stance in their signature style, a gentle breathing bounce across the frames. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### shizuku_walk
```
Pixel art sprite animation strip of Shizuku Murasaki from the 2011 Hunter x Hunter anime, exactly matching the anime design: a young woman with short black bob-cut hair and round glasses, wearing a black turtleneck top and dark trousers, holding Blinky, her conjured vacuum cleaner with a cartoon face; short, slim. 8 frames in one horizontal row: walking forward in fighting stance, a full looping walk cycle. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### shizuku_dash
```
Pixel art sprite animation strip of Shizuku Murasaki from the 2011 Hunter x Hunter anime, exactly matching the anime design: a young woman with short black bob-cut hair and round glasses, wearing a black turtleneck top and dark trousers, holding Blinky, her conjured vacuum cleaner with a cartoon face; short, slim. 6 frames in one horizontal row: a fast forward dash, body leaning forward, small dust puffs at the feet. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### shizuku_jump
```
Pixel art sprite animation strip of Shizuku Murasaki from the 2011 Hunter x Hunter anime, exactly matching the anime design: a young woman with short black bob-cut hair and round glasses, wearing a black turtleneck top and dark trousers, holding Blinky, her conjured vacuum cleaner with a cartoon face; short, slim. 5 frames in one horizontal row: crouch before jump, leaving the ground, rising with knees tucked, peak of the jump, falling and landing. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### shizuku_crouch
```
Pixel art sprite animation strip of Shizuku Murasaki from the 2011 Hunter x Hunter anime, exactly matching the anime design: a young woman with short black bob-cut hair and round glasses, wearing a black turtleneck top and dark trousers, holding Blinky, her conjured vacuum cleaner with a cartoon face; short, slim. 3 frames in one horizontal row: going from standing into a low crouch, then holding a low crouching fighting stance. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### shizuku_block
```
Pixel art sprite animation strip of Shizuku Murasaki from the 2011 Hunter x Hunter anime, exactly matching the anime design: a young woman with short black bob-cut hair and round glasses, wearing a black turtleneck top and dark trousers, holding Blinky, her conjured vacuum cleaner with a cartoon face; short, slim. 4 frames in one horizontal row: two frames of a standing block with forearms raised, two frames of a crouching block. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### shizuku_hit
```
Pixel art sprite animation strip of Shizuku Murasaki from the 2011 Hunter x Hunter anime, exactly matching the anime design: a young woman with short black bob-cut hair and round glasses, wearing a black turtleneck top and dark trousers, holding Blinky, her conjured vacuum cleaner with a cartoon face; short, slim. 4 frames in one horizontal row: light hit recoil to the head, light hit recoil to the body, heavy hit recoil leaning far back, crouching hit recoil. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### shizuku_knockdown
```
Pixel art sprite animation strip of Shizuku Murasaki from the 2011 Hunter x Hunter anime, exactly matching the anime design: a young woman with short black bob-cut hair and round glasses, wearing a black turtleneck top and dark trousers, holding Blinky, her conjured vacuum cleaner with a cartoon face; short, slim. 7 frames in one horizontal row: launched backward through the air, falling, hitting the ground, lying on their back, then getting back up in three frames. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### shizuku_light_combo
```
Pixel art sprite animation strip of Shizuku Murasaki from the 2011 Hunter x Hunter anime, exactly matching the anime design: a young woman with short black bob-cut hair and round glasses, wearing a black turtleneck top and dark trousers, holding Blinky, her conjured vacuum cleaner with a cartoon face; short, slim. 9 frames in one horizontal row: three quick attacks: Nozzle Jab (3 frames), Hose Swing (3 frames), Kick (3 frames), with motion lines on the striking limb. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### shizuku_heavy
```
Pixel art sprite animation strip of Shizuku Murasaki from the 2011 Hunter x Hunter anime, exactly matching the anime design: a young woman with short black bob-cut hair and round glasses, wearing a black turtleneck top and dark trousers, holding Blinky, her conjured vacuum cleaner with a cartoon face; short, slim. 10 frames in one horizontal row: Blinky Swing with a big wind-up (5 frames), then Rising Swing, a rising attack that launches upward (5 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### shizuku_heavy_forward
```
Pixel art sprite animation strip of Shizuku Murasaki from the 2011 Hunter x Hunter anime, exactly matching the anime design: a young woman with short black bob-cut hair and round glasses, wearing a black turtleneck top and dark trousers, holding Blinky, her conjured vacuum cleaner with a cartoon face; short, slim. 6 frames in one horizontal row: Stepping Swing: a stepping forward attack with long reach. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### shizuku_crouch_attacks
```
Pixel art sprite animation strip of Shizuku Murasaki from the 2011 Hunter x Hunter anime, exactly matching the anime design: a young woman with short black bob-cut hair and round glasses, wearing a black turtleneck top and dark trousers, holding Blinky, her conjured vacuum cleaner with a cartoon face; short, slim. 9 frames in one horizontal row: Low Nozzle while crouching (4 frames), then Floor Sweep along the floor (5 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### shizuku_air_attacks
```
Pixel art sprite animation strip of Shizuku Murasaki from the 2011 Hunter x Hunter anime, exactly matching the anime design: a young woman with short black bob-cut hair and round glasses, wearing a black turtleneck top and dark trousers, holding Blinky, her conjured vacuum cleaner with a cartoon face; short, slim. 8 frames in one horizontal row: all in mid-air: Air Kick (4 frames), then Falling Swing coming down hard (4 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### shizuku_blinky_inhale
```
Pixel art sprite animation strip of Shizuku Murasaki from the 2011 Hunter x Hunter anime, exactly matching the anime design: a young woman with short black bob-cut hair and round glasses, wearing a black turtleneck top and dark trousers, holding Blinky, her conjured vacuum cleaner with a cartoon face; short, slim. 5 frames in one horizontal row: performing Blinky: Inhale, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### shizuku_blinky_charge
```
Pixel art sprite animation strip of Shizuku Murasaki from the 2011 Hunter x Hunter anime, exactly matching the anime design: a young woman with short black bob-cut hair and round glasses, wearing a black turtleneck top and dark trousers, holding Blinky, her conjured vacuum cleaner with a cartoon face; short, slim. 5 frames in one horizontal row: performing Blinky Charge, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### shizuku_rising_swing
```
Pixel art sprite animation strip of Shizuku Murasaki from the 2011 Hunter x Hunter anime, exactly matching the anime design: a young woman with short black bob-cut hair and round glasses, wearing a black turtleneck top and dark trousers, holding Blinky, her conjured vacuum cleaner with a cartoon face; short, slim. 5 frames in one horizontal row: performing Rising Swing, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### shizuku_grab
```
Pixel art sprite animation strip of Shizuku Murasaki from the 2011 Hunter x Hunter anime, exactly matching the anime design: a young woman with short black bob-cut hair and round glasses, wearing a black turtleneck top and dark trousers, holding Blinky, her conjured vacuum cleaner with a cartoon face; short, slim. 6 frames in one horizontal row: Hose Wrap: grabbing the opponent (not shown), pulling in, then throwing them. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### shizuku_dizzy
```
Pixel art sprite animation strip of Shizuku Murasaki from the 2011 Hunter x Hunter anime, exactly matching the anime design: a young woman with short black bob-cut hair and round glasses, wearing a black turtleneck top and dark trousers, holding Blinky, her conjured vacuum cleaner with a cartoon face; short, slim. 4 frames in one horizontal row: dazed after a guard crush, swaying on wobbly legs, small stars circling the head. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### shizuku_ren
```
Pixel art sprite animation strip of Shizuku Murasaki from the 2011 Hunter x Hunter anime, exactly matching the anime design: a young woman with short black bob-cut hair and round glasses, wearing a black turtleneck top and dark trousers, holding Blinky, her conjured vacuum cleaner with a cartoon face; short, slim. 4 frames in one horizontal row: charging Nen aura (Ren): a strong stance as a glowing aura flares up around the whole body in the colour #d8b0ff, pulsing bigger each frame. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### shizuku_ken
```
Pixel art sprite animation strip of Shizuku Murasaki from the 2011 Hunter x Hunter anime, exactly matching the anime design: a young woman with short black bob-cut hair and round glasses, wearing a black turtleneck top and dark trousers, holding Blinky, her conjured vacuum cleaner with a cartoon face; short, slim. 2 frames in one horizontal row: a calm guarded stance with a steady thin layer of Nen aura in the colour #d8b0ff covering the whole body (Ken). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### shizuku_ko
```
Pixel art sprite animation strip of Shizuku Murasaki from the 2011 Hunter x Hunter anime, exactly matching the anime design: a young woman with short black bob-cut hair and round glasses, wearing a black turtleneck top and dark trousers, holding Blinky, her conjured vacuum cleaner with a cartoon face; short, slim. 6 frames in one horizontal row: Ko: Blinky Smash: gathering all their Nen into one strike, then a devastating blow with a blinding flash. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### shizuku_hatsu
```
Pixel art sprite animation strip of Shizuku Murasaki from the 2011 Hunter x Hunter anime, exactly matching the anime design: a young woman with short black bob-cut hair and round glasses, wearing a black turtleneck top and dark trousers, holding Blinky, her conjured vacuum cleaner with a cartoon face; short, slim. 6 frames in one horizontal row: their Hatsu, Blinky: Full Suction, faithful to how it looks in the anime, with dramatic Nen effects. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### shizuku_max_hatsu
```
Pixel art sprite animation strip of Shizuku Murasaki from the 2011 Hunter x Hunter anime, exactly matching the anime design: a young woman with short black bob-cut hair and round glasses, wearing a black turtleneck top and dark trousers, holding Blinky, her conjured vacuum cleaner with a cartoon face; short, slim. 7 frames in one horizontal row: their strongest technique, Blinky: Swallow Whole, at full power, with huge Nen effects. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### shizuku_win
```
Pixel art sprite animation strip of Shizuku Murasaki from the 2011 Hunter x Hunter anime, exactly matching the anime design: a young woman with short black bob-cut hair and round glasses, wearing a black turtleneck top and dark trousers, holding Blinky, her conjured vacuum cleaner with a cartoon face; short, slim. 6 frames in one horizontal row: a victory pose in character. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### shizuku_portrait
```
Pixel art bust portrait of Shizuku Murasaki from the 2011 Hunter x Hunter anime, exactly matching the anime design: a young woman with short black bob-cut hair and round glasses, wearing a black turtleneck top and dark trousers, holding Blinky, her conjured vacuum cleaner with a cartoon face. Head and shoulders, three-quarter view facing right, for a fighting game character select screen. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Portrait aspect ratio 2:3. Flat pure magenta (#FF00FF) background, no text.
```

### shizuku_face_icon
```
Tiny pixel art face icon of Shizuku Murasaki from the 2011 Hunter x Hunter anime, exactly matching the anime design, for a fighting game health bar. Face only, three-quarter view facing right, very readable at 32 by 24 pixels. Clean dark outlines, limited palette. Flat pure magenta (#FF00FF) background, no text.
```

### shizuku_hatsu_cutin
```
Dramatic anime fighting game ultimate cut-in banner, pixel art, of Shizuku Murasaki from the 2011 Hunter x Hunter anime, exactly matching the anime design: close-up of the face with an intense expression, Nen aura in the colour #d8b0ff blazing around them, speed lines. Wide banner, aspect ratio 13:5. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading. No text.
```

---

## Pakunoda

### pakunoda_ref_sheet
```
Pixel art character model sheet of Pakunoda from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall woman with light blonde hair, wearing a dark business suit with a jacket and long skirt, holding a revolver; tall, slim. Show four views in one row: front, right side, back, three-quarter. Neutral standing pose. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading with 2-3 tones per colour, limited palette. Flat pure magenta (#FF00FF) background, no text, no shadows.
```

### pakunoda_idle
```
Pixel art sprite animation strip of Pakunoda from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall woman with light blonde hair, wearing a dark business suit with a jacket and long skirt, holding a revolver; tall, slim. 6 frames in one horizontal row: fighting idle stance in their signature style, a gentle breathing bounce across the frames. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pakunoda_walk
```
Pixel art sprite animation strip of Pakunoda from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall woman with light blonde hair, wearing a dark business suit with a jacket and long skirt, holding a revolver; tall, slim. 8 frames in one horizontal row: walking forward in fighting stance, a full looping walk cycle. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pakunoda_dash
```
Pixel art sprite animation strip of Pakunoda from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall woman with light blonde hair, wearing a dark business suit with a jacket and long skirt, holding a revolver; tall, slim. 6 frames in one horizontal row: a fast forward dash, body leaning forward, small dust puffs at the feet. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pakunoda_jump
```
Pixel art sprite animation strip of Pakunoda from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall woman with light blonde hair, wearing a dark business suit with a jacket and long skirt, holding a revolver; tall, slim. 5 frames in one horizontal row: crouch before jump, leaving the ground, rising with knees tucked, peak of the jump, falling and landing. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pakunoda_crouch
```
Pixel art sprite animation strip of Pakunoda from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall woman with light blonde hair, wearing a dark business suit with a jacket and long skirt, holding a revolver; tall, slim. 3 frames in one horizontal row: going from standing into a low crouch, then holding a low crouching fighting stance. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pakunoda_block
```
Pixel art sprite animation strip of Pakunoda from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall woman with light blonde hair, wearing a dark business suit with a jacket and long skirt, holding a revolver; tall, slim. 4 frames in one horizontal row: two frames of a standing block with forearms raised, two frames of a crouching block. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pakunoda_hit
```
Pixel art sprite animation strip of Pakunoda from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall woman with light blonde hair, wearing a dark business suit with a jacket and long skirt, holding a revolver; tall, slim. 4 frames in one horizontal row: light hit recoil to the head, light hit recoil to the body, heavy hit recoil leaning far back, crouching hit recoil. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pakunoda_knockdown
```
Pixel art sprite animation strip of Pakunoda from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall woman with light blonde hair, wearing a dark business suit with a jacket and long skirt, holding a revolver; tall, slim. 7 frames in one horizontal row: launched backward through the air, falling, hitting the ground, lying on their back, then getting back up in three frames. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pakunoda_light_combo
```
Pixel art sprite animation strip of Pakunoda from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall woman with light blonde hair, wearing a dark business suit with a jacket and long skirt, holding a revolver; tall, slim. 9 frames in one horizontal row: three quick attacks: Jab (3 frames), Pistol Whip (3 frames), High Kick (3 frames), with motion lines on the striking limb. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pakunoda_heavy
```
Pixel art sprite animation strip of Pakunoda from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall woman with light blonde hair, wearing a dark business suit with a jacket and long skirt, holding a revolver; tall, slim. 10 frames in one horizontal row: Heel Drop with a big wind-up (5 frames), then Rising Kick, a rising attack that launches upward (5 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pakunoda_heavy_forward
```
Pixel art sprite animation strip of Pakunoda from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall woman with light blonde hair, wearing a dark business suit with a jacket and long skirt, holding a revolver; tall, slim. 6 frames in one horizontal row: Stepping Kick: a stepping forward attack with long reach. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pakunoda_crouch_attacks
```
Pixel art sprite animation strip of Pakunoda from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall woman with light blonde hair, wearing a dark business suit with a jacket and long skirt, holding a revolver; tall, slim. 9 frames in one horizontal row: Low Kick while crouching (4 frames), then Sweep along the floor (5 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pakunoda_air_attacks
```
Pixel art sprite animation strip of Pakunoda from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall woman with light blonde hair, wearing a dark business suit with a jacket and long skirt, holding a revolver; tall, slim. 8 frames in one horizontal row: all in mid-air: Air Kick (4 frames), then Falling Heel coming down hard (4 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pakunoda_revolver_shot
```
Pixel art sprite animation strip of Pakunoda from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall woman with light blonde hair, wearing a dark business suit with a jacket and long skirt, holding a revolver; tall, slim. 4 frames in one horizontal row: performing Revolver Shot, one of their signature special moves, faithful to how it looks in the anime. A thrown or created attack is drawn leaving the body. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pakunoda_revolver_shot_projectile
```
Pixel art sprite animation strip of the Revolver Shot attack effect used by Pakunoda in the 2011 Hunter x Hunter anime, exactly matching the anime look. 4 frames in one horizontal row, the effect alone (no character), looping, seen from the side moving right. Nintendo DS anime fighting game pixel art style, clean dark outlines, limited palette. Flat pure magenta (#FF00FF) background, no text.
```

### pakunoda_heel_rush
```
Pixel art sprite animation strip of Pakunoda from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall woman with light blonde hair, wearing a dark business suit with a jacket and long skirt, holding a revolver; tall, slim. 5 frames in one horizontal row: performing Heel Rush, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pakunoda_rising_kick
```
Pixel art sprite animation strip of Pakunoda from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall woman with light blonde hair, wearing a dark business suit with a jacket and long skirt, holding a revolver; tall, slim. 5 frames in one horizontal row: performing Rising Kick, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pakunoda_grab
```
Pixel art sprite animation strip of Pakunoda from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall woman with light blonde hair, wearing a dark business suit with a jacket and long skirt, holding a revolver; tall, slim. 6 frames in one horizontal row: Memory Read: grabbing the opponent (not shown), pulling in, then throwing them. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pakunoda_dizzy
```
Pixel art sprite animation strip of Pakunoda from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall woman with light blonde hair, wearing a dark business suit with a jacket and long skirt, holding a revolver; tall, slim. 4 frames in one horizontal row: dazed after a guard crush, swaying on wobbly legs, small stars circling the head. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pakunoda_ren
```
Pixel art sprite animation strip of Pakunoda from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall woman with light blonde hair, wearing a dark business suit with a jacket and long skirt, holding a revolver; tall, slim. 4 frames in one horizontal row: charging Nen aura (Ren): a strong stance as a glowing aura flares up around the whole body in the colour #ffe0a0, pulsing bigger each frame. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pakunoda_ken
```
Pixel art sprite animation strip of Pakunoda from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall woman with light blonde hair, wearing a dark business suit with a jacket and long skirt, holding a revolver; tall, slim. 2 frames in one horizontal row: a calm guarded stance with a steady thin layer of Nen aura in the colour #ffe0a0 covering the whole body (Ken). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pakunoda_ko
```
Pixel art sprite animation strip of Pakunoda from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall woman with light blonde hair, wearing a dark business suit with a jacket and long skirt, holding a revolver; tall, slim. 6 frames in one horizontal row: Ko: Point-Blank Shot: gathering all their Nen into one strike, then a devastating blow with a blinding flash. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pakunoda_hatsu
```
Pixel art sprite animation strip of Pakunoda from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall woman with light blonde hair, wearing a dark business suit with a jacket and long skirt, holding a revolver; tall, slim. 4 frames in one horizontal row: their Hatsu, Memory Bomb, faithful to how it looks in the anime, with dramatic Nen effects. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pakunoda_max_hatsu
```
Pixel art sprite animation strip of Pakunoda from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall woman with light blonde hair, wearing a dark business suit with a jacket and long skirt, holding a revolver; tall, slim. 5 frames in one horizontal row: their strongest technique, Memory Bomb: Six Bullets, at full power, with huge Nen effects. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pakunoda_win
```
Pixel art sprite animation strip of Pakunoda from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall woman with light blonde hair, wearing a dark business suit with a jacket and long skirt, holding a revolver; tall, slim. 6 frames in one horizontal row: a victory pose in character. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pakunoda_portrait
```
Pixel art bust portrait of Pakunoda from the 2011 Hunter x Hunter anime, exactly matching the anime design: a tall woman with light blonde hair, wearing a dark business suit with a jacket and long skirt, holding a revolver. Head and shoulders, three-quarter view facing right, for a fighting game character select screen. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Portrait aspect ratio 2:3. Flat pure magenta (#FF00FF) background, no text.
```

### pakunoda_face_icon
```
Tiny pixel art face icon of Pakunoda from the 2011 Hunter x Hunter anime, exactly matching the anime design, for a fighting game health bar. Face only, three-quarter view facing right, very readable at 32 by 24 pixels. Clean dark outlines, limited palette. Flat pure magenta (#FF00FF) background, no text.
```

### pakunoda_hatsu_cutin
```
Dramatic anime fighting game ultimate cut-in banner, pixel art, of Pakunoda from the 2011 Hunter x Hunter anime, exactly matching the anime design: close-up of the face with an intense expression, Nen aura in the colour #ffe0a0 blazing around them, speed lines. Wide banner, aspect ratio 13:5. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading. No text.
```

---

## Bonolenov

### bonolenov_ref_sheet
```
Pixel art character model sheet of Bonolenov Ndongo from the 2011 Hunter x Hunter anime, exactly matching the anime design: a man wrapped in bandages from head to toe, his body covered in small holes that make music when he moves, only his eyes visible; average height, sturdy. Show four views in one row: front, right side, back, three-quarter. Neutral standing pose. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading with 2-3 tones per colour, limited palette. Flat pure magenta (#FF00FF) background, no text, no shadows.
```

### bonolenov_idle
```
Pixel art sprite animation strip of Bonolenov Ndongo from the 2011 Hunter x Hunter anime, exactly matching the anime design: a man wrapped in bandages from head to toe, his body covered in small holes that make music when he moves, only his eyes visible; average height, sturdy. 6 frames in one horizontal row: fighting idle stance in their signature style, a gentle breathing bounce across the frames. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### bonolenov_walk
```
Pixel art sprite animation strip of Bonolenov Ndongo from the 2011 Hunter x Hunter anime, exactly matching the anime design: a man wrapped in bandages from head to toe, his body covered in small holes that make music when he moves, only his eyes visible; average height, sturdy. 8 frames in one horizontal row: walking forward in fighting stance, a full looping walk cycle. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### bonolenov_dash
```
Pixel art sprite animation strip of Bonolenov Ndongo from the 2011 Hunter x Hunter anime, exactly matching the anime design: a man wrapped in bandages from head to toe, his body covered in small holes that make music when he moves, only his eyes visible; average height, sturdy. 6 frames in one horizontal row: a fast forward dash, body leaning forward, small dust puffs at the feet. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### bonolenov_jump
```
Pixel art sprite animation strip of Bonolenov Ndongo from the 2011 Hunter x Hunter anime, exactly matching the anime design: a man wrapped in bandages from head to toe, his body covered in small holes that make music when he moves, only his eyes visible; average height, sturdy. 5 frames in one horizontal row: crouch before jump, leaving the ground, rising with knees tucked, peak of the jump, falling and landing. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### bonolenov_crouch
```
Pixel art sprite animation strip of Bonolenov Ndongo from the 2011 Hunter x Hunter anime, exactly matching the anime design: a man wrapped in bandages from head to toe, his body covered in small holes that make music when he moves, only his eyes visible; average height, sturdy. 3 frames in one horizontal row: going from standing into a low crouch, then holding a low crouching fighting stance. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### bonolenov_block
```
Pixel art sprite animation strip of Bonolenov Ndongo from the 2011 Hunter x Hunter anime, exactly matching the anime design: a man wrapped in bandages from head to toe, his body covered in small holes that make music when he moves, only his eyes visible; average height, sturdy. 4 frames in one horizontal row: two frames of a standing block with forearms raised, two frames of a crouching block. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### bonolenov_hit
```
Pixel art sprite animation strip of Bonolenov Ndongo from the 2011 Hunter x Hunter anime, exactly matching the anime design: a man wrapped in bandages from head to toe, his body covered in small holes that make music when he moves, only his eyes visible; average height, sturdy. 4 frames in one horizontal row: light hit recoil to the head, light hit recoil to the body, heavy hit recoil leaning far back, crouching hit recoil. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### bonolenov_knockdown
```
Pixel art sprite animation strip of Bonolenov Ndongo from the 2011 Hunter x Hunter anime, exactly matching the anime design: a man wrapped in bandages from head to toe, his body covered in small holes that make music when he moves, only his eyes visible; average height, sturdy. 7 frames in one horizontal row: launched backward through the air, falling, hitting the ground, lying on their back, then getting back up in three frames. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### bonolenov_light_combo
```
Pixel art sprite animation strip of Bonolenov Ndongo from the 2011 Hunter x Hunter anime, exactly matching the anime design: a man wrapped in bandages from head to toe, his body covered in small holes that make music when he moves, only his eyes visible; average height, sturdy. 9 frames in one horizontal row: three quick attacks: Jab (3 frames), Spin Palm (3 frames), Dance Kick (3 frames), with motion lines on the striking limb. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### bonolenov_heavy
```
Pixel art sprite animation strip of Bonolenov Ndongo from the 2011 Hunter x Hunter anime, exactly matching the anime design: a man wrapped in bandages from head to toe, his body covered in small holes that make music when he moves, only his eyes visible; average height, sturdy. 10 frames in one horizontal row: Drum Strike with a big wind-up (5 frames), then Rising Kick, a rising attack that launches upward (5 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### bonolenov_heavy_forward
```
Pixel art sprite animation strip of Bonolenov Ndongo from the 2011 Hunter x Hunter anime, exactly matching the anime design: a man wrapped in bandages from head to toe, his body covered in small holes that make music when he moves, only his eyes visible; average height, sturdy. 6 frames in one horizontal row: Stepping Kick: a stepping forward attack with long reach. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### bonolenov_crouch_attacks
```
Pixel art sprite animation strip of Bonolenov Ndongo from the 2011 Hunter x Hunter anime, exactly matching the anime design: a man wrapped in bandages from head to toe, his body covered in small holes that make music when he moves, only his eyes visible; average height, sturdy. 9 frames in one horizontal row: Low Kick while crouching (4 frames), then Spinning Sweep along the floor (5 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### bonolenov_air_attacks
```
Pixel art sprite animation strip of Bonolenov Ndongo from the 2011 Hunter x Hunter anime, exactly matching the anime design: a man wrapped in bandages from head to toe, his body covered in small holes that make music when he moves, only his eyes visible; average height, sturdy. 8 frames in one horizontal row: all in mid-air: Air Kick (4 frames), then Falling Kick coming down hard (4 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### bonolenov_battle_cantabile_mars
```
Pixel art sprite animation strip of Bonolenov Ndongo from the 2011 Hunter x Hunter anime, exactly matching the anime design: a man wrapped in bandages from head to toe, his body covered in small holes that make music when he moves, only his eyes visible; average height, sturdy. 4 frames in one horizontal row: performing Battle Cantabile: Mars, one of their signature special moves, faithful to how it looks in the anime. A thrown or created attack is drawn leaving the body. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### bonolenov_battle_cantabile_mars_projectile
```
Pixel art sprite animation strip of the Battle Cantabile: Mars attack effect used by Bonolenov Ndongo in the 2011 Hunter x Hunter anime, exactly matching the anime look. 4 frames in one horizontal row, the effect alone (no character), looping, seen from the side moving right. Nintendo DS anime fighting game pixel art style, clean dark outlines, limited palette. Flat pure magenta (#FF00FF) background, no text.
```

### bonolenov_spinning_dance
```
Pixel art sprite animation strip of Bonolenov Ndongo from the 2011 Hunter x Hunter anime, exactly matching the anime design: a man wrapped in bandages from head to toe, his body covered in small holes that make music when he moves, only his eyes visible; average height, sturdy. 5 frames in one horizontal row: performing Spinning Dance, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### bonolenov_rising_kick
```
Pixel art sprite animation strip of Bonolenov Ndongo from the 2011 Hunter x Hunter anime, exactly matching the anime design: a man wrapped in bandages from head to toe, his body covered in small holes that make music when he moves, only his eyes visible; average height, sturdy. 5 frames in one horizontal row: performing Rising Kick, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### bonolenov_battle_cantabile_prelude
```
Pixel art sprite animation strip of Bonolenov Ndongo from the 2011 Hunter x Hunter anime, exactly matching the anime design: a man wrapped in bandages from head to toe, his body covered in small holes that make music when he moves, only his eyes visible; average height, sturdy. 5 frames in one horizontal row: performing Battle Cantabile: Prelude, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### bonolenov_grab
```
Pixel art sprite animation strip of Bonolenov Ndongo from the 2011 Hunter x Hunter anime, exactly matching the anime design: a man wrapped in bandages from head to toe, his body covered in small holes that make music when he moves, only his eyes visible; average height, sturdy. 6 frames in one horizontal row: Bandage Bind: grabbing the opponent (not shown), pulling in, then throwing them. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### bonolenov_dizzy
```
Pixel art sprite animation strip of Bonolenov Ndongo from the 2011 Hunter x Hunter anime, exactly matching the anime design: a man wrapped in bandages from head to toe, his body covered in small holes that make music when he moves, only his eyes visible; average height, sturdy. 4 frames in one horizontal row: dazed after a guard crush, swaying on wobbly legs, small stars circling the head. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### bonolenov_ren
```
Pixel art sprite animation strip of Bonolenov Ndongo from the 2011 Hunter x Hunter anime, exactly matching the anime design: a man wrapped in bandages from head to toe, his body covered in small holes that make music when he moves, only his eyes visible; average height, sturdy. 4 frames in one horizontal row: charging Nen aura (Ren): a strong stance as a glowing aura flares up around the whole body in the colour #c0a0ff, pulsing bigger each frame. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### bonolenov_ken
```
Pixel art sprite animation strip of Bonolenov Ndongo from the 2011 Hunter x Hunter anime, exactly matching the anime design: a man wrapped in bandages from head to toe, his body covered in small holes that make music when he moves, only his eyes visible; average height, sturdy. 2 frames in one horizontal row: a calm guarded stance with a steady thin layer of Nen aura in the colour #c0a0ff covering the whole body (Ken). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### bonolenov_ko
```
Pixel art sprite animation strip of Bonolenov Ndongo from the 2011 Hunter x Hunter anime, exactly matching the anime design: a man wrapped in bandages from head to toe, his body covered in small holes that make music when he moves, only his eyes visible; average height, sturdy. 6 frames in one horizontal row: Ko: Drum Strike: gathering all their Nen into one strike, then a devastating blow with a blinding flash. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### bonolenov_hatsu
```
Pixel art sprite animation strip of Bonolenov Ndongo from the 2011 Hunter x Hunter anime, exactly matching the anime design: a man wrapped in bandages from head to toe, his body covered in small holes that make music when he moves, only his eyes visible; average height, sturdy. 6 frames in one horizontal row: their Hatsu, Battle Cantabile: Jupiter, faithful to how it looks in the anime, with dramatic Nen effects. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### bonolenov_max_hatsu
```
Pixel art sprite animation strip of Bonolenov Ndongo from the 2011 Hunter x Hunter anime, exactly matching the anime design: a man wrapped in bandages from head to toe, his body covered in small holes that make music when he moves, only his eyes visible; average height, sturdy. 8 frames in one horizontal row: their strongest technique, Battle Cantabile: Grand Finale, at full power, with huge Nen effects. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### bonolenov_win
```
Pixel art sprite animation strip of Bonolenov Ndongo from the 2011 Hunter x Hunter anime, exactly matching the anime design: a man wrapped in bandages from head to toe, his body covered in small holes that make music when he moves, only his eyes visible; average height, sturdy. 6 frames in one horizontal row: a victory pose in character. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### bonolenov_portrait
```
Pixel art bust portrait of Bonolenov Ndongo from the 2011 Hunter x Hunter anime, exactly matching the anime design: a man wrapped in bandages from head to toe, his body covered in small holes that make music when he moves, only his eyes visible. Head and shoulders, three-quarter view facing right, for a fighting game character select screen. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Portrait aspect ratio 2:3. Flat pure magenta (#FF00FF) background, no text.
```

### bonolenov_face_icon
```
Tiny pixel art face icon of Bonolenov Ndongo from the 2011 Hunter x Hunter anime, exactly matching the anime design, for a fighting game health bar. Face only, three-quarter view facing right, very readable at 32 by 24 pixels. Clean dark outlines, limited palette. Flat pure magenta (#FF00FF) background, no text.
```

### bonolenov_hatsu_cutin
```
Dramatic anime fighting game ultimate cut-in banner, pixel art, of Bonolenov Ndongo from the 2011 Hunter x Hunter anime, exactly matching the anime design: close-up of the face with an intense expression, Nen aura in the colour #c0a0ff blazing around them, speed lines. Wide banner, aspect ratio 13:5. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading. No text.
```

---

## Kortopi

### kortopi_ref_sheet
```
Pixel art character model sheet of Kortopi from the 2011 Hunter x Hunter anime, exactly matching the anime design: a very short figure completely covered in long shaggy grey hair reaching the floor, a single eye visible through the hair, small bare hands and feet; very short and round. Show four views in one row: front, right side, back, three-quarter. Neutral standing pose. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading with 2-3 tones per colour, limited palette. Flat pure magenta (#FF00FF) background, no text, no shadows.
```

### kortopi_idle
```
Pixel art sprite animation strip of Kortopi from the 2011 Hunter x Hunter anime, exactly matching the anime design: a very short figure completely covered in long shaggy grey hair reaching the floor, a single eye visible through the hair, small bare hands and feet; very short and round. 6 frames in one horizontal row: fighting idle stance in their signature style, a gentle breathing bounce across the frames. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kortopi_walk
```
Pixel art sprite animation strip of Kortopi from the 2011 Hunter x Hunter anime, exactly matching the anime design: a very short figure completely covered in long shaggy grey hair reaching the floor, a single eye visible through the hair, small bare hands and feet; very short and round. 8 frames in one horizontal row: walking forward in fighting stance, a full looping walk cycle. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kortopi_dash
```
Pixel art sprite animation strip of Kortopi from the 2011 Hunter x Hunter anime, exactly matching the anime design: a very short figure completely covered in long shaggy grey hair reaching the floor, a single eye visible through the hair, small bare hands and feet; very short and round. 6 frames in one horizontal row: a fast forward dash, body leaning forward, small dust puffs at the feet. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kortopi_jump
```
Pixel art sprite animation strip of Kortopi from the 2011 Hunter x Hunter anime, exactly matching the anime design: a very short figure completely covered in long shaggy grey hair reaching the floor, a single eye visible through the hair, small bare hands and feet; very short and round. 5 frames in one horizontal row: crouch before jump, leaving the ground, rising with knees tucked, peak of the jump, falling and landing. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kortopi_crouch
```
Pixel art sprite animation strip of Kortopi from the 2011 Hunter x Hunter anime, exactly matching the anime design: a very short figure completely covered in long shaggy grey hair reaching the floor, a single eye visible through the hair, small bare hands and feet; very short and round. 3 frames in one horizontal row: going from standing into a low crouch, then holding a low crouching fighting stance. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kortopi_block
```
Pixel art sprite animation strip of Kortopi from the 2011 Hunter x Hunter anime, exactly matching the anime design: a very short figure completely covered in long shaggy grey hair reaching the floor, a single eye visible through the hair, small bare hands and feet; very short and round. 4 frames in one horizontal row: two frames of a standing block with forearms raised, two frames of a crouching block. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kortopi_hit
```
Pixel art sprite animation strip of Kortopi from the 2011 Hunter x Hunter anime, exactly matching the anime design: a very short figure completely covered in long shaggy grey hair reaching the floor, a single eye visible through the hair, small bare hands and feet; very short and round. 4 frames in one horizontal row: light hit recoil to the head, light hit recoil to the body, heavy hit recoil leaning far back, crouching hit recoil. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kortopi_knockdown
```
Pixel art sprite animation strip of Kortopi from the 2011 Hunter x Hunter anime, exactly matching the anime design: a very short figure completely covered in long shaggy grey hair reaching the floor, a single eye visible through the hair, small bare hands and feet; very short and round. 7 frames in one horizontal row: launched backward through the air, falling, hitting the ground, lying on their back, then getting back up in three frames. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kortopi_light_combo
```
Pixel art sprite animation strip of Kortopi from the 2011 Hunter x Hunter anime, exactly matching the anime design: a very short figure completely covered in long shaggy grey hair reaching the floor, a single eye visible through the hair, small bare hands and feet; very short and round. 9 frames in one horizontal row: three quick attacks: Hair Swipe (3 frames), Headbutt (3 frames), Rolling Bump (3 frames), with motion lines on the striking limb. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kortopi_heavy
```
Pixel art sprite animation strip of Kortopi from the 2011 Hunter x Hunter anime, exactly matching the anime design: a very short figure completely covered in long shaggy grey hair reaching the floor, a single eye visible through the hair, small bare hands and feet; very short and round. 10 frames in one horizontal row: Body Slam with a big wind-up (5 frames), then Rising Headbutt, a rising attack that launches upward (5 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kortopi_heavy_forward
```
Pixel art sprite animation strip of Kortopi from the 2011 Hunter x Hunter anime, exactly matching the anime design: a very short figure completely covered in long shaggy grey hair reaching the floor, a single eye visible through the hair, small bare hands and feet; very short and round. 6 frames in one horizontal row: Rolling Charge: a stepping forward attack with long reach. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kortopi_crouch_attacks
```
Pixel art sprite animation strip of Kortopi from the 2011 Hunter x Hunter anime, exactly matching the anime design: a very short figure completely covered in long shaggy grey hair reaching the floor, a single eye visible through the hair, small bare hands and feet; very short and round. 9 frames in one horizontal row: Low Swipe while crouching (4 frames), then Hair Sweep along the floor (5 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kortopi_air_attacks
```
Pixel art sprite animation strip of Kortopi from the 2011 Hunter x Hunter anime, exactly matching the anime design: a very short figure completely covered in long shaggy grey hair reaching the floor, a single eye visible through the hair, small bare hands and feet; very short and round. 8 frames in one horizontal row: all in mid-air: Air Bump (4 frames), then Falling Slam coming down hard (4 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kortopi_gallery_fake
```
Pixel art sprite animation strip of Kortopi from the 2011 Hunter x Hunter anime, exactly matching the anime design: a very short figure completely covered in long shaggy grey hair reaching the floor, a single eye visible through the hair, small bare hands and feet; very short and round. 5 frames in one horizontal row: performing Gallery Fake, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kortopi_hairball_roll
```
Pixel art sprite animation strip of Kortopi from the 2011 Hunter x Hunter anime, exactly matching the anime design: a very short figure completely covered in long shaggy grey hair reaching the floor, a single eye visible through the hair, small bare hands and feet; very short and round. 5 frames in one horizontal row: performing Hairball Roll, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kortopi_rising_headbutt
```
Pixel art sprite animation strip of Kortopi from the 2011 Hunter x Hunter anime, exactly matching the anime design: a very short figure completely covered in long shaggy grey hair reaching the floor, a single eye visible through the hair, small bare hands and feet; very short and round. 5 frames in one horizontal row: performing Rising Headbutt, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kortopi_grab
```
Pixel art sprite animation strip of Kortopi from the 2011 Hunter x Hunter anime, exactly matching the anime design: a very short figure completely covered in long shaggy grey hair reaching the floor, a single eye visible through the hair, small bare hands and feet; very short and round. 6 frames in one horizontal row: Hair Grab: grabbing the opponent (not shown), pulling in, then throwing them. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kortopi_dizzy
```
Pixel art sprite animation strip of Kortopi from the 2011 Hunter x Hunter anime, exactly matching the anime design: a very short figure completely covered in long shaggy grey hair reaching the floor, a single eye visible through the hair, small bare hands and feet; very short and round. 4 frames in one horizontal row: dazed after a guard crush, swaying on wobbly legs, small stars circling the head. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kortopi_ren
```
Pixel art sprite animation strip of Kortopi from the 2011 Hunter x Hunter anime, exactly matching the anime design: a very short figure completely covered in long shaggy grey hair reaching the floor, a single eye visible through the hair, small bare hands and feet; very short and round. 4 frames in one horizontal row: charging Nen aura (Ren): a strong stance as a glowing aura flares up around the whole body in the colour #b0ffb0, pulsing bigger each frame. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kortopi_ken
```
Pixel art sprite animation strip of Kortopi from the 2011 Hunter x Hunter anime, exactly matching the anime design: a very short figure completely covered in long shaggy grey hair reaching the floor, a single eye visible through the hair, small bare hands and feet; very short and round. 2 frames in one horizontal row: a calm guarded stance with a steady thin layer of Nen aura in the colour #b0ffb0 covering the whole body (Ken). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kortopi_ko
```
Pixel art sprite animation strip of Kortopi from the 2011 Hunter x Hunter anime, exactly matching the anime design: a very short figure completely covered in long shaggy grey hair reaching the floor, a single eye visible through the hair, small bare hands and feet; very short and round. 6 frames in one horizontal row: Ko: Gallery Strike: gathering all their Nen into one strike, then a devastating blow with a blinding flash. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kortopi_hatsu
```
Pixel art sprite animation strip of Kortopi from the 2011 Hunter x Hunter anime, exactly matching the anime design: a very short figure completely covered in long shaggy grey hair reaching the floor, a single eye visible through the hair, small bare hands and feet; very short and round. 4 frames in one horizontal row: their Hatsu, Gallery Fake: Copies, faithful to how it looks in the anime, with dramatic Nen effects. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kortopi_max_hatsu
```
Pixel art sprite animation strip of Kortopi from the 2011 Hunter x Hunter anime, exactly matching the anime design: a very short figure completely covered in long shaggy grey hair reaching the floor, a single eye visible through the hair, small bare hands and feet; very short and round. 5 frames in one horizontal row: their strongest technique, Gallery Fake: Mass Copies, at full power, with huge Nen effects. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kortopi_win
```
Pixel art sprite animation strip of Kortopi from the 2011 Hunter x Hunter anime, exactly matching the anime design: a very short figure completely covered in long shaggy grey hair reaching the floor, a single eye visible through the hair, small bare hands and feet; very short and round. 6 frames in one horizontal row: a victory pose in character. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kortopi_portrait
```
Pixel art bust portrait of Kortopi from the 2011 Hunter x Hunter anime, exactly matching the anime design: a very short figure completely covered in long shaggy grey hair reaching the floor, a single eye visible through the hair, small bare hands and feet. Head and shoulders, three-quarter view facing right, for a fighting game character select screen. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Portrait aspect ratio 2:3. Flat pure magenta (#FF00FF) background, no text.
```

### kortopi_face_icon
```
Tiny pixel art face icon of Kortopi from the 2011 Hunter x Hunter anime, exactly matching the anime design, for a fighting game health bar. Face only, three-quarter view facing right, very readable at 32 by 24 pixels. Clean dark outlines, limited palette. Flat pure magenta (#FF00FF) background, no text.
```

### kortopi_hatsu_cutin
```
Dramatic anime fighting game ultimate cut-in banner, pixel art, of Kortopi from the 2011 Hunter x Hunter anime, exactly matching the anime design: close-up of the face with an intense expression, Nen aura in the colour #b0ffb0 blazing around them, speed lines. Wide banner, aspect ratio 13:5. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading. No text.
```

---

## Kalluto

### kalluto_ref_sheet
```
Pixel art character model sheet of Kalluto Zoldyck from the 2011 Hunter x Hunter anime, exactly matching the anime design: a small child with a straight black bob cut and a calm face, wearing a patterned purple kimono and wooden sandals, holding a paper fan; short, slim. Show four views in one row: front, right side, back, three-quarter. Neutral standing pose. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading with 2-3 tones per colour, limited palette. Flat pure magenta (#FF00FF) background, no text, no shadows.
```

### kalluto_idle
```
Pixel art sprite animation strip of Kalluto Zoldyck from the 2011 Hunter x Hunter anime, exactly matching the anime design: a small child with a straight black bob cut and a calm face, wearing a patterned purple kimono and wooden sandals, holding a paper fan; short, slim. 6 frames in one horizontal row: fighting idle stance in their signature style, a gentle breathing bounce across the frames. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kalluto_walk
```
Pixel art sprite animation strip of Kalluto Zoldyck from the 2011 Hunter x Hunter anime, exactly matching the anime design: a small child with a straight black bob cut and a calm face, wearing a patterned purple kimono and wooden sandals, holding a paper fan; short, slim. 8 frames in one horizontal row: walking forward in fighting stance, a full looping walk cycle. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kalluto_dash
```
Pixel art sprite animation strip of Kalluto Zoldyck from the 2011 Hunter x Hunter anime, exactly matching the anime design: a small child with a straight black bob cut and a calm face, wearing a patterned purple kimono and wooden sandals, holding a paper fan; short, slim. 6 frames in one horizontal row: a fast forward dash, body leaning forward, small dust puffs at the feet. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kalluto_jump
```
Pixel art sprite animation strip of Kalluto Zoldyck from the 2011 Hunter x Hunter anime, exactly matching the anime design: a small child with a straight black bob cut and a calm face, wearing a patterned purple kimono and wooden sandals, holding a paper fan; short, slim. 5 frames in one horizontal row: crouch before jump, leaving the ground, rising with knees tucked, peak of the jump, falling and landing. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kalluto_crouch
```
Pixel art sprite animation strip of Kalluto Zoldyck from the 2011 Hunter x Hunter anime, exactly matching the anime design: a small child with a straight black bob cut and a calm face, wearing a patterned purple kimono and wooden sandals, holding a paper fan; short, slim. 3 frames in one horizontal row: going from standing into a low crouch, then holding a low crouching fighting stance. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kalluto_block
```
Pixel art sprite animation strip of Kalluto Zoldyck from the 2011 Hunter x Hunter anime, exactly matching the anime design: a small child with a straight black bob cut and a calm face, wearing a patterned purple kimono and wooden sandals, holding a paper fan; short, slim. 4 frames in one horizontal row: two frames of a standing block with forearms raised, two frames of a crouching block. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kalluto_hit
```
Pixel art sprite animation strip of Kalluto Zoldyck from the 2011 Hunter x Hunter anime, exactly matching the anime design: a small child with a straight black bob cut and a calm face, wearing a patterned purple kimono and wooden sandals, holding a paper fan; short, slim. 4 frames in one horizontal row: light hit recoil to the head, light hit recoil to the body, heavy hit recoil leaning far back, crouching hit recoil. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kalluto_knockdown
```
Pixel art sprite animation strip of Kalluto Zoldyck from the 2011 Hunter x Hunter anime, exactly matching the anime design: a small child with a straight black bob cut and a calm face, wearing a patterned purple kimono and wooden sandals, holding a paper fan; short, slim. 7 frames in one horizontal row: launched backward through the air, falling, hitting the ground, lying on their back, then getting back up in three frames. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kalluto_light_combo
```
Pixel art sprite animation strip of Kalluto Zoldyck from the 2011 Hunter x Hunter anime, exactly matching the anime design: a small child with a straight black bob cut and a calm face, wearing a patterned purple kimono and wooden sandals, holding a paper fan; short, slim. 9 frames in one horizontal row: three quick attacks: Fan Tap (3 frames), Fan Slash (3 frames), Spin Kick (3 frames), with motion lines on the striking limb. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kalluto_heavy
```
Pixel art sprite animation strip of Kalluto Zoldyck from the 2011 Hunter x Hunter anime, exactly matching the anime design: a small child with a straight black bob cut and a calm face, wearing a patterned purple kimono and wooden sandals, holding a paper fan; short, slim. 10 frames in one horizontal row: Fan Sweep with a big wind-up (5 frames), then Rising Fan, a rising attack that launches upward (5 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kalluto_heavy_forward
```
Pixel art sprite animation strip of Kalluto Zoldyck from the 2011 Hunter x Hunter anime, exactly matching the anime design: a small child with a straight black bob cut and a calm face, wearing a patterned purple kimono and wooden sandals, holding a paper fan; short, slim. 6 frames in one horizontal row: Stepping Slash: a stepping forward attack with long reach. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kalluto_crouch_attacks
```
Pixel art sprite animation strip of Kalluto Zoldyck from the 2011 Hunter x Hunter anime, exactly matching the anime design: a small child with a straight black bob cut and a calm face, wearing a patterned purple kimono and wooden sandals, holding a paper fan; short, slim. 9 frames in one horizontal row: Low Fan while crouching (4 frames), then Low Sweep along the floor (5 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kalluto_air_attacks
```
Pixel art sprite animation strip of Kalluto Zoldyck from the 2011 Hunter x Hunter anime, exactly matching the anime design: a small child with a straight black bob cut and a calm face, wearing a patterned purple kimono and wooden sandals, holding a paper fan; short, slim. 8 frames in one horizontal row: all in mid-air: Air Fan (4 frames), then Falling Fan coming down hard (4 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kalluto_paper_shower
```
Pixel art sprite animation strip of Kalluto Zoldyck from the 2011 Hunter x Hunter anime, exactly matching the anime design: a small child with a straight black bob cut and a calm face, wearing a patterned purple kimono and wooden sandals, holding a paper fan; short, slim. 4 frames in one horizontal row: performing Paper Shower, one of their signature special moves, faithful to how it looks in the anime. A thrown or created attack is drawn leaving the body. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kalluto_paper_shower_projectile
```
Pixel art sprite animation strip of the Paper Shower attack effect used by Kalluto Zoldyck in the 2011 Hunter x Hunter anime, exactly matching the anime look. 4 frames in one horizontal row, the effect alone (no character), looping, seen from the side moving right. Nintendo DS anime fighting game pixel art style, clean dark outlines, limited palette. Flat pure magenta (#FF00FF) background, no text.
```

### kalluto_fan_cutter
```
Pixel art sprite animation strip of Kalluto Zoldyck from the 2011 Hunter x Hunter anime, exactly matching the anime design: a small child with a straight black bob cut and a calm face, wearing a patterned purple kimono and wooden sandals, holding a paper fan; short, slim. 5 frames in one horizontal row: performing Fan Cutter, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kalluto_paper_spiral
```
Pixel art sprite animation strip of Kalluto Zoldyck from the 2011 Hunter x Hunter anime, exactly matching the anime design: a small child with a straight black bob cut and a calm face, wearing a patterned purple kimono and wooden sandals, holding a paper fan; short, slim. 5 frames in one horizontal row: performing Paper Spiral, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kalluto_grab
```
Pixel art sprite animation strip of Kalluto Zoldyck from the 2011 Hunter x Hunter anime, exactly matching the anime design: a small child with a straight black bob cut and a calm face, wearing a patterned purple kimono and wooden sandals, holding a paper fan; short, slim. 6 frames in one horizontal row: Paper Bind: grabbing the opponent (not shown), pulling in, then throwing them. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kalluto_dizzy
```
Pixel art sprite animation strip of Kalluto Zoldyck from the 2011 Hunter x Hunter anime, exactly matching the anime design: a small child with a straight black bob cut and a calm face, wearing a patterned purple kimono and wooden sandals, holding a paper fan; short, slim. 4 frames in one horizontal row: dazed after a guard crush, swaying on wobbly legs, small stars circling the head. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kalluto_ren
```
Pixel art sprite animation strip of Kalluto Zoldyck from the 2011 Hunter x Hunter anime, exactly matching the anime design: a small child with a straight black bob cut and a calm face, wearing a patterned purple kimono and wooden sandals, holding a paper fan; short, slim. 4 frames in one horizontal row: charging Nen aura (Ren): a strong stance as a glowing aura flares up around the whole body in the colour #e6d0ff, pulsing bigger each frame. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kalluto_ken
```
Pixel art sprite animation strip of Kalluto Zoldyck from the 2011 Hunter x Hunter anime, exactly matching the anime design: a small child with a straight black bob cut and a calm face, wearing a patterned purple kimono and wooden sandals, holding a paper fan; short, slim. 2 frames in one horizontal row: a calm guarded stance with a steady thin layer of Nen aura in the colour #e6d0ff covering the whole body (Ken). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kalluto_ko
```
Pixel art sprite animation strip of Kalluto Zoldyck from the 2011 Hunter x Hunter anime, exactly matching the anime design: a small child with a straight black bob cut and a calm face, wearing a patterned purple kimono and wooden sandals, holding a paper fan; short, slim. 6 frames in one horizontal row: Ko: Fan Cut: gathering all their Nen into one strike, then a devastating blow with a blinding flash. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kalluto_hatsu
```
Pixel art sprite animation strip of Kalluto Zoldyck from the 2011 Hunter x Hunter anime, exactly matching the anime design: a small child with a straight black bob cut and a calm face, wearing a patterned purple kimono and wooden sandals, holding a paper fan; short, slim. 4 frames in one horizontal row: their Hatsu, Dancing Paper, faithful to how it looks in the anime, with dramatic Nen effects. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kalluto_max_hatsu
```
Pixel art sprite animation strip of Kalluto Zoldyck from the 2011 Hunter x Hunter anime, exactly matching the anime design: a small child with a straight black bob cut and a calm face, wearing a patterned purple kimono and wooden sandals, holding a paper fan; short, slim. 5 frames in one horizontal row: their strongest technique, Paper Storm, at full power, with huge Nen effects. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kalluto_win
```
Pixel art sprite animation strip of Kalluto Zoldyck from the 2011 Hunter x Hunter anime, exactly matching the anime design: a small child with a straight black bob cut and a calm face, wearing a patterned purple kimono and wooden sandals, holding a paper fan; short, slim. 6 frames in one horizontal row: a victory pose in character. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### kalluto_portrait
```
Pixel art bust portrait of Kalluto Zoldyck from the 2011 Hunter x Hunter anime, exactly matching the anime design: a small child with a straight black bob cut and a calm face, wearing a patterned purple kimono and wooden sandals, holding a paper fan. Head and shoulders, three-quarter view facing right, for a fighting game character select screen. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Portrait aspect ratio 2:3. Flat pure magenta (#FF00FF) background, no text.
```

### kalluto_face_icon
```
Tiny pixel art face icon of Kalluto Zoldyck from the 2011 Hunter x Hunter anime, exactly matching the anime design, for a fighting game health bar. Face only, three-quarter view facing right, very readable at 32 by 24 pixels. Clean dark outlines, limited palette. Flat pure magenta (#FF00FF) background, no text.
```

### kalluto_hatsu_cutin
```
Dramatic anime fighting game ultimate cut-in banner, pixel art, of Kalluto Zoldyck from the 2011 Hunter x Hunter anime, exactly matching the anime design: close-up of the face with an intense expression, Nen aura in the colour #e6d0ff blazing around them, speed lines. Wide banner, aspect ratio 13:5. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading. No text.
```

---

## Neferpitou

### pitou_ref_sheet
```
Pixel art character model sheet of Neferpitou from the 2011 Hunter x Hunter anime, exactly matching the anime design: a slim cat-like Chimera Ant royal guard with short wavy white hair, cat ears, red eyes and a long cat tail, wearing a white top and dark shorts; average height, slim and agile. Show four views in one row: front, right side, back, three-quarter. Neutral standing pose. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading with 2-3 tones per colour, limited palette. Flat pure magenta (#FF00FF) background, no text, no shadows.
```

### pitou_idle
```
Pixel art sprite animation strip of Neferpitou from the 2011 Hunter x Hunter anime, exactly matching the anime design: a slim cat-like Chimera Ant royal guard with short wavy white hair, cat ears, red eyes and a long cat tail, wearing a white top and dark shorts; average height, slim and agile. 6 frames in one horizontal row: fighting idle stance in their signature style, a gentle breathing bounce across the frames. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pitou_walk
```
Pixel art sprite animation strip of Neferpitou from the 2011 Hunter x Hunter anime, exactly matching the anime design: a slim cat-like Chimera Ant royal guard with short wavy white hair, cat ears, red eyes and a long cat tail, wearing a white top and dark shorts; average height, slim and agile. 8 frames in one horizontal row: walking forward in fighting stance, a full looping walk cycle. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pitou_dash
```
Pixel art sprite animation strip of Neferpitou from the 2011 Hunter x Hunter anime, exactly matching the anime design: a slim cat-like Chimera Ant royal guard with short wavy white hair, cat ears, red eyes and a long cat tail, wearing a white top and dark shorts; average height, slim and agile. 6 frames in one horizontal row: a fast forward dash, body leaning forward, small dust puffs at the feet. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pitou_jump
```
Pixel art sprite animation strip of Neferpitou from the 2011 Hunter x Hunter anime, exactly matching the anime design: a slim cat-like Chimera Ant royal guard with short wavy white hair, cat ears, red eyes and a long cat tail, wearing a white top and dark shorts; average height, slim and agile. 5 frames in one horizontal row: crouch before jump, leaving the ground, rising with knees tucked, peak of the jump, falling and landing. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pitou_crouch
```
Pixel art sprite animation strip of Neferpitou from the 2011 Hunter x Hunter anime, exactly matching the anime design: a slim cat-like Chimera Ant royal guard with short wavy white hair, cat ears, red eyes and a long cat tail, wearing a white top and dark shorts; average height, slim and agile. 3 frames in one horizontal row: going from standing into a low crouch, then holding a low crouching fighting stance. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pitou_block
```
Pixel art sprite animation strip of Neferpitou from the 2011 Hunter x Hunter anime, exactly matching the anime design: a slim cat-like Chimera Ant royal guard with short wavy white hair, cat ears, red eyes and a long cat tail, wearing a white top and dark shorts; average height, slim and agile. 4 frames in one horizontal row: two frames of a standing block with forearms raised, two frames of a crouching block. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pitou_hit
```
Pixel art sprite animation strip of Neferpitou from the 2011 Hunter x Hunter anime, exactly matching the anime design: a slim cat-like Chimera Ant royal guard with short wavy white hair, cat ears, red eyes and a long cat tail, wearing a white top and dark shorts; average height, slim and agile. 4 frames in one horizontal row: light hit recoil to the head, light hit recoil to the body, heavy hit recoil leaning far back, crouching hit recoil. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pitou_knockdown
```
Pixel art sprite animation strip of Neferpitou from the 2011 Hunter x Hunter anime, exactly matching the anime design: a slim cat-like Chimera Ant royal guard with short wavy white hair, cat ears, red eyes and a long cat tail, wearing a white top and dark shorts; average height, slim and agile. 7 frames in one horizontal row: launched backward through the air, falling, hitting the ground, lying on their back, then getting back up in three frames. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pitou_light_combo
```
Pixel art sprite animation strip of Neferpitou from the 2011 Hunter x Hunter anime, exactly matching the anime design: a slim cat-like Chimera Ant royal guard with short wavy white hair, cat ears, red eyes and a long cat tail, wearing a white top and dark shorts; average height, slim and agile. 9 frames in one horizontal row: three quick attacks: Claw Jab (3 frames), Claw Swipe (3 frames), Spinning Kick (3 frames), with motion lines on the striking limb. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pitou_heavy
```
Pixel art sprite animation strip of Neferpitou from the 2011 Hunter x Hunter anime, exactly matching the anime design: a slim cat-like Chimera Ant royal guard with short wavy white hair, cat ears, red eyes and a long cat tail, wearing a white top and dark shorts; average height, slim and agile. 10 frames in one horizontal row: Double Claw with a big wind-up (5 frames), then Rising Claw, a rising attack that launches upward (5 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pitou_heavy_forward
```
Pixel art sprite animation strip of Neferpitou from the 2011 Hunter x Hunter anime, exactly matching the anime design: a slim cat-like Chimera Ant royal guard with short wavy white hair, cat ears, red eyes and a long cat tail, wearing a white top and dark shorts; average height, slim and agile. 6 frames in one horizontal row: Lunging Claw: a stepping forward attack with long reach. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pitou_crouch_attacks
```
Pixel art sprite animation strip of Neferpitou from the 2011 Hunter x Hunter anime, exactly matching the anime design: a slim cat-like Chimera Ant royal guard with short wavy white hair, cat ears, red eyes and a long cat tail, wearing a white top and dark shorts; average height, slim and agile. 9 frames in one horizontal row: Low Claw while crouching (4 frames), then Tail Sweep along the floor (5 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pitou_air_attacks
```
Pixel art sprite animation strip of Neferpitou from the 2011 Hunter x Hunter anime, exactly matching the anime design: a slim cat-like Chimera Ant royal guard with short wavy white hair, cat ears, red eyes and a long cat tail, wearing a white top and dark shorts; average height, slim and agile. 8 frames in one horizontal row: all in mid-air: Air Claw (4 frames), then Diving Kick coming down hard (4 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pitou_claw_lunge
```
Pixel art sprite animation strip of Neferpitou from the 2011 Hunter x Hunter anime, exactly matching the anime design: a slim cat-like Chimera Ant royal guard with short wavy white hair, cat ears, red eyes and a long cat tail, wearing a white top and dark shorts; average height, slim and agile. 5 frames in one horizontal row: performing Claw Lunge, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pitou_pounce
```
Pixel art sprite animation strip of Neferpitou from the 2011 Hunter x Hunter anime, exactly matching the anime design: a slim cat-like Chimera Ant royal guard with short wavy white hair, cat ears, red eyes and a long cat tail, wearing a white top and dark shorts; average height, slim and agile. 5 frames in one horizontal row: performing Pounce, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pitou_rising_claw
```
Pixel art sprite animation strip of Neferpitou from the 2011 Hunter x Hunter anime, exactly matching the anime design: a slim cat-like Chimera Ant royal guard with short wavy white hair, cat ears, red eyes and a long cat tail, wearing a white top and dark shorts; average height, slim and agile. 5 frames in one horizontal row: performing Rising Claw, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pitou_grab
```
Pixel art sprite animation strip of Neferpitou from the 2011 Hunter x Hunter anime, exactly matching the anime design: a slim cat-like Chimera Ant royal guard with short wavy white hair, cat ears, red eyes and a long cat tail, wearing a white top and dark shorts; average height, slim and agile. 6 frames in one horizontal row: Cat Grip: grabbing the opponent (not shown), pulling in, then throwing them. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pitou_dizzy
```
Pixel art sprite animation strip of Neferpitou from the 2011 Hunter x Hunter anime, exactly matching the anime design: a slim cat-like Chimera Ant royal guard with short wavy white hair, cat ears, red eyes and a long cat tail, wearing a white top and dark shorts; average height, slim and agile. 4 frames in one horizontal row: dazed after a guard crush, swaying on wobbly legs, small stars circling the head. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pitou_ren
```
Pixel art sprite animation strip of Neferpitou from the 2011 Hunter x Hunter anime, exactly matching the anime design: a slim cat-like Chimera Ant royal guard with short wavy white hair, cat ears, red eyes and a long cat tail, wearing a white top and dark shorts; average height, slim and agile. 4 frames in one horizontal row: charging Nen aura (Ren): a strong stance as a glowing aura flares up around the whole body in the colour #d8a0ff, pulsing bigger each frame. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pitou_ken
```
Pixel art sprite animation strip of Neferpitou from the 2011 Hunter x Hunter anime, exactly matching the anime design: a slim cat-like Chimera Ant royal guard with short wavy white hair, cat ears, red eyes and a long cat tail, wearing a white top and dark shorts; average height, slim and agile. 2 frames in one horizontal row: a calm guarded stance with a steady thin layer of Nen aura in the colour #d8a0ff covering the whole body (Ken). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pitou_ko
```
Pixel art sprite animation strip of Neferpitou from the 2011 Hunter x Hunter anime, exactly matching the anime design: a slim cat-like Chimera Ant royal guard with short wavy white hair, cat ears, red eyes and a long cat tail, wearing a white top and dark shorts; average height, slim and agile. 6 frames in one horizontal row: Ko: Cat Strike: gathering all their Nen into one strike, then a devastating blow with a blinding flash. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pitou_hatsu
```
Pixel art sprite animation strip of Neferpitou from the 2011 Hunter x Hunter anime, exactly matching the anime design: a slim cat-like Chimera Ant royal guard with short wavy white hair, cat ears, red eyes and a long cat tail, wearing a white top and dark shorts; average height, slim and agile. 4 frames in one horizontal row: their Hatsu, Doctor Blythe, faithful to how it looks in the anime, with dramatic Nen effects. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pitou_max_hatsu
```
Pixel art sprite animation strip of Neferpitou from the 2011 Hunter x Hunter anime, exactly matching the anime design: a slim cat-like Chimera Ant royal guard with short wavy white hair, cat ears, red eyes and a long cat tail, wearing a white top and dark shorts; average height, slim and agile. 6 frames in one horizontal row: their strongest technique, Terpsichora, at full power, with huge Nen effects. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pitou_win
```
Pixel art sprite animation strip of Neferpitou from the 2011 Hunter x Hunter anime, exactly matching the anime design: a slim cat-like Chimera Ant royal guard with short wavy white hair, cat ears, red eyes and a long cat tail, wearing a white top and dark shorts; average height, slim and agile. 6 frames in one horizontal row: a victory pose in character. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pitou_portrait
```
Pixel art bust portrait of Neferpitou from the 2011 Hunter x Hunter anime, exactly matching the anime design: a slim cat-like Chimera Ant royal guard with short wavy white hair, cat ears, red eyes and a long cat tail, wearing a white top and dark shorts. Head and shoulders, three-quarter view facing right, for a fighting game character select screen. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Portrait aspect ratio 2:3. Flat pure magenta (#FF00FF) background, no text.
```

### pitou_face_icon
```
Tiny pixel art face icon of Neferpitou from the 2011 Hunter x Hunter anime, exactly matching the anime design, for a fighting game health bar. Face only, three-quarter view facing right, very readable at 32 by 24 pixels. Clean dark outlines, limited palette. Flat pure magenta (#FF00FF) background, no text.
```

### pitou_hatsu_cutin
```
Dramatic anime fighting game ultimate cut-in banner, pixel art, of Neferpitou from the 2011 Hunter x Hunter anime, exactly matching the anime design: close-up of the face with an intense expression, Nen aura in the colour #d8a0ff blazing around them, speed lines. Wide banner, aspect ratio 13:5. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading. No text.
```

---

## Shaiapouf

### pouf_ref_sheet
```
Pixel art character model sheet of Shaiapouf from the 2011 Hunter x Hunter anime, exactly matching the anime design: an elegant Chimera Ant royal guard with long wavy blond hair, antennae and butterfly-like wings on his back, wearing a white suit; tall, slender. Show four views in one row: front, right side, back, three-quarter. Neutral standing pose. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading with 2-3 tones per colour, limited palette. Flat pure magenta (#FF00FF) background, no text, no shadows.
```

### pouf_idle
```
Pixel art sprite animation strip of Shaiapouf from the 2011 Hunter x Hunter anime, exactly matching the anime design: an elegant Chimera Ant royal guard with long wavy blond hair, antennae and butterfly-like wings on his back, wearing a white suit; tall, slender. 6 frames in one horizontal row: fighting idle stance in their signature style, a gentle breathing bounce across the frames. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pouf_walk
```
Pixel art sprite animation strip of Shaiapouf from the 2011 Hunter x Hunter anime, exactly matching the anime design: an elegant Chimera Ant royal guard with long wavy blond hair, antennae and butterfly-like wings on his back, wearing a white suit; tall, slender. 8 frames in one horizontal row: walking forward in fighting stance, a full looping walk cycle. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pouf_dash
```
Pixel art sprite animation strip of Shaiapouf from the 2011 Hunter x Hunter anime, exactly matching the anime design: an elegant Chimera Ant royal guard with long wavy blond hair, antennae and butterfly-like wings on his back, wearing a white suit; tall, slender. 6 frames in one horizontal row: a fast forward dash, body leaning forward, small dust puffs at the feet. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pouf_jump
```
Pixel art sprite animation strip of Shaiapouf from the 2011 Hunter x Hunter anime, exactly matching the anime design: an elegant Chimera Ant royal guard with long wavy blond hair, antennae and butterfly-like wings on his back, wearing a white suit; tall, slender. 5 frames in one horizontal row: crouch before jump, leaving the ground, rising with knees tucked, peak of the jump, falling and landing. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pouf_crouch
```
Pixel art sprite animation strip of Shaiapouf from the 2011 Hunter x Hunter anime, exactly matching the anime design: an elegant Chimera Ant royal guard with long wavy blond hair, antennae and butterfly-like wings on his back, wearing a white suit; tall, slender. 3 frames in one horizontal row: going from standing into a low crouch, then holding a low crouching fighting stance. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pouf_block
```
Pixel art sprite animation strip of Shaiapouf from the 2011 Hunter x Hunter anime, exactly matching the anime design: an elegant Chimera Ant royal guard with long wavy blond hair, antennae and butterfly-like wings on his back, wearing a white suit; tall, slender. 4 frames in one horizontal row: two frames of a standing block with forearms raised, two frames of a crouching block. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pouf_hit
```
Pixel art sprite animation strip of Shaiapouf from the 2011 Hunter x Hunter anime, exactly matching the anime design: an elegant Chimera Ant royal guard with long wavy blond hair, antennae and butterfly-like wings on his back, wearing a white suit; tall, slender. 4 frames in one horizontal row: light hit recoil to the head, light hit recoil to the body, heavy hit recoil leaning far back, crouching hit recoil. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pouf_knockdown
```
Pixel art sprite animation strip of Shaiapouf from the 2011 Hunter x Hunter anime, exactly matching the anime design: an elegant Chimera Ant royal guard with long wavy blond hair, antennae and butterfly-like wings on his back, wearing a white suit; tall, slender. 7 frames in one horizontal row: launched backward through the air, falling, hitting the ground, lying on their back, then getting back up in three frames. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pouf_light_combo
```
Pixel art sprite animation strip of Shaiapouf from the 2011 Hunter x Hunter anime, exactly matching the anime design: an elegant Chimera Ant royal guard with long wavy blond hair, antennae and butterfly-like wings on his back, wearing a white suit; tall, slender. 9 frames in one horizontal row: three quick attacks: Wing Flick (3 frames), Backhand (3 frames), High Kick (3 frames), with motion lines on the striking limb. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pouf_heavy
```
Pixel art sprite animation strip of Shaiapouf from the 2011 Hunter x Hunter anime, exactly matching the anime design: an elegant Chimera Ant royal guard with long wavy blond hair, antennae and butterfly-like wings on his back, wearing a white suit; tall, slender. 10 frames in one horizontal row: Wing Slash with a big wind-up (5 frames), then Rising Wing, a rising attack that launches upward (5 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pouf_heavy_forward
```
Pixel art sprite animation strip of Shaiapouf from the 2011 Hunter x Hunter anime, exactly matching the anime design: an elegant Chimera Ant royal guard with long wavy blond hair, antennae and butterfly-like wings on his back, wearing a white suit; tall, slender. 6 frames in one horizontal row: Gliding Slash: a stepping forward attack with long reach. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pouf_crouch_attacks
```
Pixel art sprite animation strip of Shaiapouf from the 2011 Hunter x Hunter anime, exactly matching the anime design: an elegant Chimera Ant royal guard with long wavy blond hair, antennae and butterfly-like wings on his back, wearing a white suit; tall, slender. 9 frames in one horizontal row: Low Kick while crouching (4 frames), then Sweep along the floor (5 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pouf_air_attacks
```
Pixel art sprite animation strip of Shaiapouf from the 2011 Hunter x Hunter anime, exactly matching the anime design: an elegant Chimera Ant royal guard with long wavy blond hair, antennae and butterfly-like wings on his back, wearing a white suit; tall, slender. 8 frames in one horizontal row: all in mid-air: Air Wing (4 frames), then Diving Wing coming down hard (4 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pouf_beelzebub_swarm
```
Pixel art sprite animation strip of Shaiapouf from the 2011 Hunter x Hunter anime, exactly matching the anime design: an elegant Chimera Ant royal guard with long wavy blond hair, antennae and butterfly-like wings on his back, wearing a white suit; tall, slender. 4 frames in one horizontal row: performing Beelzebub Swarm, one of their signature special moves, faithful to how it looks in the anime. A thrown or created attack is drawn leaving the body. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pouf_beelzebub_swarm_projectile
```
Pixel art sprite animation strip of the Beelzebub Swarm attack effect used by Shaiapouf in the 2011 Hunter x Hunter anime, exactly matching the anime look. 4 frames in one horizontal row, the effect alone (no character), looping, seen from the side moving right. Nintendo DS anime fighting game pixel art style, clean dark outlines, limited palette. Flat pure magenta (#FF00FF) background, no text.
```

### pouf_wing_dash
```
Pixel art sprite animation strip of Shaiapouf from the 2011 Hunter x Hunter anime, exactly matching the anime design: an elegant Chimera Ant royal guard with long wavy blond hair, antennae and butterfly-like wings on his back, wearing a white suit; tall, slender. 5 frames in one horizontal row: performing Wing Dash, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pouf_spiritual_message_answer
```
Pixel art sprite animation strip of Shaiapouf from the 2011 Hunter x Hunter anime, exactly matching the anime design: an elegant Chimera Ant royal guard with long wavy blond hair, antennae and butterfly-like wings on his back, wearing a white suit; tall, slender. 5 frames in one horizontal row: performing Spiritual Message: Answer, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pouf_rising_wings
```
Pixel art sprite animation strip of Shaiapouf from the 2011 Hunter x Hunter anime, exactly matching the anime design: an elegant Chimera Ant royal guard with long wavy blond hair, antennae and butterfly-like wings on his back, wearing a white suit; tall, slender. 5 frames in one horizontal row: performing Rising Wings, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pouf_spiritual_message
```
Pixel art sprite animation strip of Shaiapouf from the 2011 Hunter x Hunter anime, exactly matching the anime design: an elegant Chimera Ant royal guard with long wavy blond hair, antennae and butterfly-like wings on his back, wearing a white suit; tall, slender. 4 frames in one horizontal row: performing Spiritual Message, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pouf_grab
```
Pixel art sprite animation strip of Shaiapouf from the 2011 Hunter x Hunter anime, exactly matching the anime design: an elegant Chimera Ant royal guard with long wavy blond hair, antennae and butterfly-like wings on his back, wearing a white suit; tall, slender. 6 frames in one horizontal row: Wing Wrap: grabbing the opponent (not shown), pulling in, then throwing them. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pouf_dizzy
```
Pixel art sprite animation strip of Shaiapouf from the 2011 Hunter x Hunter anime, exactly matching the anime design: an elegant Chimera Ant royal guard with long wavy blond hair, antennae and butterfly-like wings on his back, wearing a white suit; tall, slender. 4 frames in one horizontal row: dazed after a guard crush, swaying on wobbly legs, small stars circling the head. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pouf_ren
```
Pixel art sprite animation strip of Shaiapouf from the 2011 Hunter x Hunter anime, exactly matching the anime design: an elegant Chimera Ant royal guard with long wavy blond hair, antennae and butterfly-like wings on his back, wearing a white suit; tall, slender. 4 frames in one horizontal row: charging Nen aura (Ren): a strong stance as a glowing aura flares up around the whole body in the colour #ffd0f0, pulsing bigger each frame. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pouf_ken
```
Pixel art sprite animation strip of Shaiapouf from the 2011 Hunter x Hunter anime, exactly matching the anime design: an elegant Chimera Ant royal guard with long wavy blond hair, antennae and butterfly-like wings on his back, wearing a white suit; tall, slender. 2 frames in one horizontal row: a calm guarded stance with a steady thin layer of Nen aura in the colour #ffd0f0 covering the whole body (Ken). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pouf_ko
```
Pixel art sprite animation strip of Shaiapouf from the 2011 Hunter x Hunter anime, exactly matching the anime design: an elegant Chimera Ant royal guard with long wavy blond hair, antennae and butterfly-like wings on his back, wearing a white suit; tall, slender. 6 frames in one horizontal row: Ko: Wing Strike: gathering all their Nen into one strike, then a devastating blow with a blinding flash. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pouf_hatsu
```
Pixel art sprite animation strip of Shaiapouf from the 2011 Hunter x Hunter anime, exactly matching the anime design: an elegant Chimera Ant royal guard with long wavy blond hair, antennae and butterfly-like wings on his back, wearing a white suit; tall, slender. 4 frames in one horizontal row: their Hatsu, Beelzebub: Clone Strike, faithful to how it looks in the anime, with dramatic Nen effects. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pouf_max_hatsu
```
Pixel art sprite animation strip of Shaiapouf from the 2011 Hunter x Hunter anime, exactly matching the anime design: an elegant Chimera Ant royal guard with long wavy blond hair, antennae and butterfly-like wings on his back, wearing a white suit; tall, slender. 7 frames in one horizontal row: their strongest technique, Cocoon of Scales, at full power, with huge Nen effects. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pouf_win
```
Pixel art sprite animation strip of Shaiapouf from the 2011 Hunter x Hunter anime, exactly matching the anime design: an elegant Chimera Ant royal guard with long wavy blond hair, antennae and butterfly-like wings on his back, wearing a white suit; tall, slender. 6 frames in one horizontal row: a victory pose in character. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### pouf_portrait
```
Pixel art bust portrait of Shaiapouf from the 2011 Hunter x Hunter anime, exactly matching the anime design: an elegant Chimera Ant royal guard with long wavy blond hair, antennae and butterfly-like wings on his back, wearing a white suit. Head and shoulders, three-quarter view facing right, for a fighting game character select screen. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Portrait aspect ratio 2:3. Flat pure magenta (#FF00FF) background, no text.
```

### pouf_face_icon
```
Tiny pixel art face icon of Shaiapouf from the 2011 Hunter x Hunter anime, exactly matching the anime design, for a fighting game health bar. Face only, three-quarter view facing right, very readable at 32 by 24 pixels. Clean dark outlines, limited palette. Flat pure magenta (#FF00FF) background, no text.
```

### pouf_hatsu_cutin
```
Dramatic anime fighting game ultimate cut-in banner, pixel art, of Shaiapouf from the 2011 Hunter x Hunter anime, exactly matching the anime design: close-up of the face with an intense expression, Nen aura in the colour #ffd0f0 blazing around them, speed lines. Wide banner, aspect ratio 13:5. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading. No text.
```

---

## Youpi

### youpi_ref_sheet
```
Pixel art character model sheet of Menthuthuyoupi from the 2011 Hunter x Hunter anime, exactly matching the anime design: a huge hulking Chimera Ant royal guard with a broad muscular body, small eyes, large ears and a wide mouth; a giant, very broad and heavy. Show four views in one row: front, right side, back, three-quarter. Neutral standing pose. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading with 2-3 tones per colour, limited palette. Flat pure magenta (#FF00FF) background, no text, no shadows.
```

### youpi_idle
```
Pixel art sprite animation strip of Menthuthuyoupi from the 2011 Hunter x Hunter anime, exactly matching the anime design: a huge hulking Chimera Ant royal guard with a broad muscular body, small eyes, large ears and a wide mouth; a giant, very broad and heavy. 6 frames in one horizontal row: fighting idle stance in their signature style, a gentle breathing bounce across the frames. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### youpi_walk
```
Pixel art sprite animation strip of Menthuthuyoupi from the 2011 Hunter x Hunter anime, exactly matching the anime design: a huge hulking Chimera Ant royal guard with a broad muscular body, small eyes, large ears and a wide mouth; a giant, very broad and heavy. 8 frames in one horizontal row: walking forward in fighting stance, a full looping walk cycle. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### youpi_dash
```
Pixel art sprite animation strip of Menthuthuyoupi from the 2011 Hunter x Hunter anime, exactly matching the anime design: a huge hulking Chimera Ant royal guard with a broad muscular body, small eyes, large ears and a wide mouth; a giant, very broad and heavy. 6 frames in one horizontal row: a fast forward dash, body leaning forward, small dust puffs at the feet. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### youpi_jump
```
Pixel art sprite animation strip of Menthuthuyoupi from the 2011 Hunter x Hunter anime, exactly matching the anime design: a huge hulking Chimera Ant royal guard with a broad muscular body, small eyes, large ears and a wide mouth; a giant, very broad and heavy. 5 frames in one horizontal row: crouch before jump, leaving the ground, rising with knees tucked, peak of the jump, falling and landing. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### youpi_crouch
```
Pixel art sprite animation strip of Menthuthuyoupi from the 2011 Hunter x Hunter anime, exactly matching the anime design: a huge hulking Chimera Ant royal guard with a broad muscular body, small eyes, large ears and a wide mouth; a giant, very broad and heavy. 3 frames in one horizontal row: going from standing into a low crouch, then holding a low crouching fighting stance. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### youpi_block
```
Pixel art sprite animation strip of Menthuthuyoupi from the 2011 Hunter x Hunter anime, exactly matching the anime design: a huge hulking Chimera Ant royal guard with a broad muscular body, small eyes, large ears and a wide mouth; a giant, very broad and heavy. 4 frames in one horizontal row: two frames of a standing block with forearms raised, two frames of a crouching block. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### youpi_hit
```
Pixel art sprite animation strip of Menthuthuyoupi from the 2011 Hunter x Hunter anime, exactly matching the anime design: a huge hulking Chimera Ant royal guard with a broad muscular body, small eyes, large ears and a wide mouth; a giant, very broad and heavy. 4 frames in one horizontal row: light hit recoil to the head, light hit recoil to the body, heavy hit recoil leaning far back, crouching hit recoil. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### youpi_knockdown
```
Pixel art sprite animation strip of Menthuthuyoupi from the 2011 Hunter x Hunter anime, exactly matching the anime design: a huge hulking Chimera Ant royal guard with a broad muscular body, small eyes, large ears and a wide mouth; a giant, very broad and heavy. 7 frames in one horizontal row: launched backward through the air, falling, hitting the ground, lying on their back, then getting back up in three frames. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### youpi_light_combo
```
Pixel art sprite animation strip of Menthuthuyoupi from the 2011 Hunter x Hunter anime, exactly matching the anime design: a huge hulking Chimera Ant royal guard with a broad muscular body, small eyes, large ears and a wide mouth; a giant, very broad and heavy. 9 frames in one horizontal row: three quick attacks: Hammer Jab (3 frames), Backfist (3 frames), Stomp (3 frames), with motion lines on the striking limb. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### youpi_heavy
```
Pixel art sprite animation strip of Menthuthuyoupi from the 2011 Hunter x Hunter anime, exactly matching the anime design: a huge hulking Chimera Ant royal guard with a broad muscular body, small eyes, large ears and a wide mouth; a giant, very broad and heavy. 10 frames in one horizontal row: Giant Fist with a big wind-up (5 frames), then Rising Fist, a rising attack that launches upward (5 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### youpi_heavy_forward
```
Pixel art sprite animation strip of Menthuthuyoupi from the 2011 Hunter x Hunter anime, exactly matching the anime design: a huge hulking Chimera Ant royal guard with a broad muscular body, small eyes, large ears and a wide mouth; a giant, very broad and heavy. 6 frames in one horizontal row: Charging Fist: a stepping forward attack with long reach. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### youpi_crouch_attacks
```
Pixel art sprite animation strip of Menthuthuyoupi from the 2011 Hunter x Hunter anime, exactly matching the anime design: a huge hulking Chimera Ant royal guard with a broad muscular body, small eyes, large ears and a wide mouth; a giant, very broad and heavy. 9 frames in one horizontal row: Low Fist while crouching (4 frames), then Ground Pound along the floor (5 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### youpi_air_attacks
```
Pixel art sprite animation strip of Menthuthuyoupi from the 2011 Hunter x Hunter anime, exactly matching the anime design: a huge hulking Chimera Ant royal guard with a broad muscular body, small eyes, large ears and a wide mouth; a giant, very broad and heavy. 8 frames in one horizontal row: all in mid-air: Air Elbow (4 frames), then Body Drop coming down hard (4 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### youpi_rage_burst
```
Pixel art sprite animation strip of Menthuthuyoupi from the 2011 Hunter x Hunter anime, exactly matching the anime design: a huge hulking Chimera Ant royal guard with a broad muscular body, small eyes, large ears and a wide mouth; a giant, very broad and heavy. 4 frames in one horizontal row: performing Rage Burst, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### youpi_body_charge
```
Pixel art sprite animation strip of Menthuthuyoupi from the 2011 Hunter x Hunter anime, exactly matching the anime design: a huge hulking Chimera Ant royal guard with a broad muscular body, small eyes, large ears and a wide mouth; a giant, very broad and heavy. 5 frames in one horizontal row: performing Body Charge, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### youpi_rising_fist
```
Pixel art sprite animation strip of Menthuthuyoupi from the 2011 Hunter x Hunter anime, exactly matching the anime design: a huge hulking Chimera Ant royal guard with a broad muscular body, small eyes, large ears and a wide mouth; a giant, very broad and heavy. 5 frames in one horizontal row: performing Rising Fist, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### youpi_grab
```
Pixel art sprite animation strip of Menthuthuyoupi from the 2011 Hunter x Hunter anime, exactly matching the anime design: a huge hulking Chimera Ant royal guard with a broad muscular body, small eyes, large ears and a wide mouth; a giant, very broad and heavy. 6 frames in one horizontal row: Crushing Grip: grabbing the opponent (not shown), pulling in, then throwing them. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### youpi_dizzy
```
Pixel art sprite animation strip of Menthuthuyoupi from the 2011 Hunter x Hunter anime, exactly matching the anime design: a huge hulking Chimera Ant royal guard with a broad muscular body, small eyes, large ears and a wide mouth; a giant, very broad and heavy. 4 frames in one horizontal row: dazed after a guard crush, swaying on wobbly legs, small stars circling the head. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### youpi_ren
```
Pixel art sprite animation strip of Menthuthuyoupi from the 2011 Hunter x Hunter anime, exactly matching the anime design: a huge hulking Chimera Ant royal guard with a broad muscular body, small eyes, large ears and a wide mouth; a giant, very broad and heavy. 4 frames in one horizontal row: charging Nen aura (Ren): a strong stance as a glowing aura flares up around the whole body in the colour #ff5a5a, pulsing bigger each frame. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### youpi_ken
```
Pixel art sprite animation strip of Menthuthuyoupi from the 2011 Hunter x Hunter anime, exactly matching the anime design: a huge hulking Chimera Ant royal guard with a broad muscular body, small eyes, large ears and a wide mouth; a giant, very broad and heavy. 2 frames in one horizontal row: a calm guarded stance with a steady thin layer of Nen aura in the colour #ff5a5a covering the whole body (Ken). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### youpi_ko
```
Pixel art sprite animation strip of Menthuthuyoupi from the 2011 Hunter x Hunter anime, exactly matching the anime design: a huge hulking Chimera Ant royal guard with a broad muscular body, small eyes, large ears and a wide mouth; a giant, very broad and heavy. 6 frames in one horizontal row: Ko: Giant Fist: gathering all their Nen into one strike, then a devastating blow with a blinding flash. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### youpi_hatsu
```
Pixel art sprite animation strip of Menthuthuyoupi from the 2011 Hunter x Hunter anime, exactly matching the anime design: a huge hulking Chimera Ant royal guard with a broad muscular body, small eyes, large ears and a wide mouth; a giant, very broad and heavy. 5 frames in one horizontal row: their Hatsu, Rage, faithful to how it looks in the anime, with dramatic Nen effects. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### youpi_max_hatsu
```
Pixel art sprite animation strip of Menthuthuyoupi from the 2011 Hunter x Hunter anime, exactly matching the anime design: a huge hulking Chimera Ant royal guard with a broad muscular body, small eyes, large ears and a wide mouth; a giant, very broad and heavy. 7 frames in one horizontal row: their strongest technique, Rage Blast, at full power, with huge Nen effects. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### youpi_win
```
Pixel art sprite animation strip of Menthuthuyoupi from the 2011 Hunter x Hunter anime, exactly matching the anime design: a huge hulking Chimera Ant royal guard with a broad muscular body, small eyes, large ears and a wide mouth; a giant, very broad and heavy. 6 frames in one horizontal row: a victory pose in character. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### youpi_portrait
```
Pixel art bust portrait of Menthuthuyoupi from the 2011 Hunter x Hunter anime, exactly matching the anime design: a huge hulking Chimera Ant royal guard with a broad muscular body, small eyes, large ears and a wide mouth. Head and shoulders, three-quarter view facing right, for a fighting game character select screen. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Portrait aspect ratio 2:3. Flat pure magenta (#FF00FF) background, no text.
```

### youpi_face_icon
```
Tiny pixel art face icon of Menthuthuyoupi from the 2011 Hunter x Hunter anime, exactly matching the anime design, for a fighting game health bar. Face only, three-quarter view facing right, very readable at 32 by 24 pixels. Clean dark outlines, limited palette. Flat pure magenta (#FF00FF) background, no text.
```

### youpi_hatsu_cutin
```
Dramatic anime fighting game ultimate cut-in banner, pixel art, of Menthuthuyoupi from the 2011 Hunter x Hunter anime, exactly matching the anime design: close-up of the face with an intense expression, Nen aura in the colour #ff5a5a blazing around them, speed lines. Wide banner, aspect ratio 13:5. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading. No text.
```

---

## Meruem

### meruem_ref_sheet
```
Pixel art character model sheet of Meruem from the 2011 Hunter x Hunter anime, exactly matching the anime design: the Chimera Ant King, a powerful humanoid with pale greenish skin, a hard green carapace covering the top of his head like a helmet, intense eyes and a long segmented tail with a sharp tip; average height, lean but powerful. Show four views in one row: front, right side, back, three-quarter. Neutral standing pose. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading with 2-3 tones per colour, limited palette. Flat pure magenta (#FF00FF) background, no text, no shadows.
```

### meruem_idle
```
Pixel art sprite animation strip of Meruem from the 2011 Hunter x Hunter anime, exactly matching the anime design: the Chimera Ant King, a powerful humanoid with pale greenish skin, a hard green carapace covering the top of his head like a helmet, intense eyes and a long segmented tail with a sharp tip; average height, lean but powerful. 6 frames in one horizontal row: fighting idle stance in their signature style, a gentle breathing bounce across the frames. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### meruem_walk
```
Pixel art sprite animation strip of Meruem from the 2011 Hunter x Hunter anime, exactly matching the anime design: the Chimera Ant King, a powerful humanoid with pale greenish skin, a hard green carapace covering the top of his head like a helmet, intense eyes and a long segmented tail with a sharp tip; average height, lean but powerful. 8 frames in one horizontal row: walking forward in fighting stance, a full looping walk cycle. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### meruem_dash
```
Pixel art sprite animation strip of Meruem from the 2011 Hunter x Hunter anime, exactly matching the anime design: the Chimera Ant King, a powerful humanoid with pale greenish skin, a hard green carapace covering the top of his head like a helmet, intense eyes and a long segmented tail with a sharp tip; average height, lean but powerful. 6 frames in one horizontal row: a fast forward dash, body leaning forward, small dust puffs at the feet. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### meruem_jump
```
Pixel art sprite animation strip of Meruem from the 2011 Hunter x Hunter anime, exactly matching the anime design: the Chimera Ant King, a powerful humanoid with pale greenish skin, a hard green carapace covering the top of his head like a helmet, intense eyes and a long segmented tail with a sharp tip; average height, lean but powerful. 5 frames in one horizontal row: crouch before jump, leaving the ground, rising with knees tucked, peak of the jump, falling and landing. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### meruem_crouch
```
Pixel art sprite animation strip of Meruem from the 2011 Hunter x Hunter anime, exactly matching the anime design: the Chimera Ant King, a powerful humanoid with pale greenish skin, a hard green carapace covering the top of his head like a helmet, intense eyes and a long segmented tail with a sharp tip; average height, lean but powerful. 3 frames in one horizontal row: going from standing into a low crouch, then holding a low crouching fighting stance. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### meruem_block
```
Pixel art sprite animation strip of Meruem from the 2011 Hunter x Hunter anime, exactly matching the anime design: the Chimera Ant King, a powerful humanoid with pale greenish skin, a hard green carapace covering the top of his head like a helmet, intense eyes and a long segmented tail with a sharp tip; average height, lean but powerful. 4 frames in one horizontal row: two frames of a standing block with forearms raised, two frames of a crouching block. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### meruem_hit
```
Pixel art sprite animation strip of Meruem from the 2011 Hunter x Hunter anime, exactly matching the anime design: the Chimera Ant King, a powerful humanoid with pale greenish skin, a hard green carapace covering the top of his head like a helmet, intense eyes and a long segmented tail with a sharp tip; average height, lean but powerful. 4 frames in one horizontal row: light hit recoil to the head, light hit recoil to the body, heavy hit recoil leaning far back, crouching hit recoil. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### meruem_knockdown
```
Pixel art sprite animation strip of Meruem from the 2011 Hunter x Hunter anime, exactly matching the anime design: the Chimera Ant King, a powerful humanoid with pale greenish skin, a hard green carapace covering the top of his head like a helmet, intense eyes and a long segmented tail with a sharp tip; average height, lean but powerful. 7 frames in one horizontal row: launched backward through the air, falling, hitting the ground, lying on their back, then getting back up in three frames. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### meruem_light_combo
```
Pixel art sprite animation strip of Meruem from the 2011 Hunter x Hunter anime, exactly matching the anime design: the Chimera Ant King, a powerful humanoid with pale greenish skin, a hard green carapace covering the top of his head like a helmet, intense eyes and a long segmented tail with a sharp tip; average height, lean but powerful. 9 frames in one horizontal row: three quick attacks: Quick Jab (3 frames), Palm Strike (3 frames), Tail Whip (3 frames), with motion lines on the striking limb. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### meruem_heavy
```
Pixel art sprite animation strip of Meruem from the 2011 Hunter x Hunter anime, exactly matching the anime design: the Chimera Ant King, a powerful humanoid with pale greenish skin, a hard green carapace covering the top of his head like a helmet, intense eyes and a long segmented tail with a sharp tip; average height, lean but powerful. 10 frames in one horizontal row: King's Fist with a big wind-up (5 frames), then Rising Tail, a rising attack that launches upward (5 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### meruem_heavy_forward
```
Pixel art sprite animation strip of Meruem from the 2011 Hunter x Hunter anime, exactly matching the anime design: the Chimera Ant King, a powerful humanoid with pale greenish skin, a hard green carapace covering the top of his head like a helmet, intense eyes and a long segmented tail with a sharp tip; average height, lean but powerful. 6 frames in one horizontal row: Tail Lunge: a stepping forward attack with long reach. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### meruem_crouch_attacks
```
Pixel art sprite animation strip of Meruem from the 2011 Hunter x Hunter anime, exactly matching the anime design: the Chimera Ant King, a powerful humanoid with pale greenish skin, a hard green carapace covering the top of his head like a helmet, intense eyes and a long segmented tail with a sharp tip; average height, lean but powerful. 9 frames in one horizontal row: Low Tail while crouching (4 frames), then Tail Sweep along the floor (5 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### meruem_air_attacks
```
Pixel art sprite animation strip of Meruem from the 2011 Hunter x Hunter anime, exactly matching the anime design: the Chimera Ant King, a powerful humanoid with pale greenish skin, a hard green carapace covering the top of his head like a helmet, intense eyes and a long segmented tail with a sharp tip; average height, lean but powerful. 8 frames in one horizontal row: all in mid-air: Air Kick (4 frames), then Falling Tail coming down hard (4 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### meruem_tail_strike
```
Pixel art sprite animation strip of Meruem from the 2011 Hunter x Hunter anime, exactly matching the anime design: the Chimera Ant King, a powerful humanoid with pale greenish skin, a hard green carapace covering the top of his head like a helmet, intense eyes and a long segmented tail with a sharp tip; average height, lean but powerful. 5 frames in one horizontal row: performing Tail Strike, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### meruem_royal_advance
```
Pixel art sprite animation strip of Meruem from the 2011 Hunter x Hunter anime, exactly matching the anime design: the Chimera Ant King, a powerful humanoid with pale greenish skin, a hard green carapace covering the top of his head like a helmet, intense eyes and a long segmented tail with a sharp tip; average height, lean but powerful. 5 frames in one horizontal row: performing Royal Advance, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### meruem_rising_tail
```
Pixel art sprite animation strip of Meruem from the 2011 Hunter x Hunter anime, exactly matching the anime design: the Chimera Ant King, a powerful humanoid with pale greenish skin, a hard green carapace covering the top of his head like a helmet, intense eyes and a long segmented tail with a sharp tip; average height, lean but powerful. 5 frames in one horizontal row: performing Rising Tail, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### meruem_grab
```
Pixel art sprite animation strip of Meruem from the 2011 Hunter x Hunter anime, exactly matching the anime design: the Chimera Ant King, a powerful humanoid with pale greenish skin, a hard green carapace covering the top of his head like a helmet, intense eyes and a long segmented tail with a sharp tip; average height, lean but powerful. 6 frames in one horizontal row: King's Grip: grabbing the opponent (not shown), pulling in, then throwing them. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### meruem_dizzy
```
Pixel art sprite animation strip of Meruem from the 2011 Hunter x Hunter anime, exactly matching the anime design: the Chimera Ant King, a powerful humanoid with pale greenish skin, a hard green carapace covering the top of his head like a helmet, intense eyes and a long segmented tail with a sharp tip; average height, lean but powerful. 4 frames in one horizontal row: dazed after a guard crush, swaying on wobbly legs, small stars circling the head. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### meruem_ren
```
Pixel art sprite animation strip of Meruem from the 2011 Hunter x Hunter anime, exactly matching the anime design: the Chimera Ant King, a powerful humanoid with pale greenish skin, a hard green carapace covering the top of his head like a helmet, intense eyes and a long segmented tail with a sharp tip; average height, lean but powerful. 4 frames in one horizontal row: charging Nen aura (Ren): a strong stance as a glowing aura flares up around the whole body in the colour #8affb0, pulsing bigger each frame. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### meruem_ken
```
Pixel art sprite animation strip of Meruem from the 2011 Hunter x Hunter anime, exactly matching the anime design: the Chimera Ant King, a powerful humanoid with pale greenish skin, a hard green carapace covering the top of his head like a helmet, intense eyes and a long segmented tail with a sharp tip; average height, lean but powerful. 2 frames in one horizontal row: a calm guarded stance with a steady thin layer of Nen aura in the colour #8affb0 covering the whole body (Ken). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### meruem_ko
```
Pixel art sprite animation strip of Meruem from the 2011 Hunter x Hunter anime, exactly matching the anime design: the Chimera Ant King, a powerful humanoid with pale greenish skin, a hard green carapace covering the top of his head like a helmet, intense eyes and a long segmented tail with a sharp tip; average height, lean but powerful. 6 frames in one horizontal row: Ko: Royal Fist: gathering all their Nen into one strike, then a devastating blow with a blinding flash. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### meruem_hatsu
```
Pixel art sprite animation strip of Meruem from the 2011 Hunter x Hunter anime, exactly matching the anime design: the Chimera Ant King, a powerful humanoid with pale greenish skin, a hard green carapace covering the top of his head like a helmet, intense eyes and a long segmented tail with a sharp tip; average height, lean but powerful. 4 frames in one horizontal row: their Hatsu, Aura Synthesis, faithful to how it looks in the anime, with dramatic Nen effects. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### meruem_max_hatsu
```
Pixel art sprite animation strip of Meruem from the 2011 Hunter x Hunter anime, exactly matching the anime design: the Chimera Ant King, a powerful humanoid with pale greenish skin, a hard green carapace covering the top of his head like a helmet, intense eyes and a long segmented tail with a sharp tip; average height, lean but powerful. 9 frames in one horizontal row: their strongest technique, Rage of the King, at full power, with huge Nen effects. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### meruem_win
```
Pixel art sprite animation strip of Meruem from the 2011 Hunter x Hunter anime, exactly matching the anime design: the Chimera Ant King, a powerful humanoid with pale greenish skin, a hard green carapace covering the top of his head like a helmet, intense eyes and a long segmented tail with a sharp tip; average height, lean but powerful. 6 frames in one horizontal row: a victory pose in character. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### meruem_portrait
```
Pixel art bust portrait of Meruem from the 2011 Hunter x Hunter anime, exactly matching the anime design: the Chimera Ant King, a powerful humanoid with pale greenish skin, a hard green carapace covering the top of his head like a helmet, intense eyes and a long segmented tail with a sharp tip. Head and shoulders, three-quarter view facing right, for a fighting game character select screen. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Portrait aspect ratio 2:3. Flat pure magenta (#FF00FF) background, no text.
```

### meruem_face_icon
```
Tiny pixel art face icon of Meruem from the 2011 Hunter x Hunter anime, exactly matching the anime design, for a fighting game health bar. Face only, three-quarter view facing right, very readable at 32 by 24 pixels. Clean dark outlines, limited palette. Flat pure magenta (#FF00FF) background, no text.
```

### meruem_hatsu_cutin
```
Dramatic anime fighting game ultimate cut-in banner, pixel art, of Meruem from the 2011 Hunter x Hunter anime, exactly matching the anime design: close-up of the face with an intense expression, Nen aura in the colour #8affb0 blazing around them, speed lines. Wide banner, aspect ratio 13:5. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading. No text.
```

---

## Bisky

### bisky_ref_sheet
```
Pixel art character model sheet of Biscuit Krueger from the 2011 Hunter x Hunter anime, exactly matching the anime design: a woman who looks like a small young girl, with long blonde hair in twin pigtails, wearing a frilly pink dress with ribbons; short, small. Show four views in one row: front, right side, back, three-quarter. Neutral standing pose. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading with 2-3 tones per colour, limited palette. Flat pure magenta (#FF00FF) background, no text, no shadows.
```

### bisky_idle
```
Pixel art sprite animation strip of Biscuit Krueger from the 2011 Hunter x Hunter anime, exactly matching the anime design: a woman who looks like a small young girl, with long blonde hair in twin pigtails, wearing a frilly pink dress with ribbons; short, small. 6 frames in one horizontal row: fighting idle stance in their signature style, a gentle breathing bounce across the frames. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### bisky_walk
```
Pixel art sprite animation strip of Biscuit Krueger from the 2011 Hunter x Hunter anime, exactly matching the anime design: a woman who looks like a small young girl, with long blonde hair in twin pigtails, wearing a frilly pink dress with ribbons; short, small. 8 frames in one horizontal row: walking forward in fighting stance, a full looping walk cycle. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### bisky_dash
```
Pixel art sprite animation strip of Biscuit Krueger from the 2011 Hunter x Hunter anime, exactly matching the anime design: a woman who looks like a small young girl, with long blonde hair in twin pigtails, wearing a frilly pink dress with ribbons; short, small. 6 frames in one horizontal row: a fast forward dash, body leaning forward, small dust puffs at the feet. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### bisky_jump
```
Pixel art sprite animation strip of Biscuit Krueger from the 2011 Hunter x Hunter anime, exactly matching the anime design: a woman who looks like a small young girl, with long blonde hair in twin pigtails, wearing a frilly pink dress with ribbons; short, small. 5 frames in one horizontal row: crouch before jump, leaving the ground, rising with knees tucked, peak of the jump, falling and landing. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### bisky_crouch
```
Pixel art sprite animation strip of Biscuit Krueger from the 2011 Hunter x Hunter anime, exactly matching the anime design: a woman who looks like a small young girl, with long blonde hair in twin pigtails, wearing a frilly pink dress with ribbons; short, small. 3 frames in one horizontal row: going from standing into a low crouch, then holding a low crouching fighting stance. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### bisky_block
```
Pixel art sprite animation strip of Biscuit Krueger from the 2011 Hunter x Hunter anime, exactly matching the anime design: a woman who looks like a small young girl, with long blonde hair in twin pigtails, wearing a frilly pink dress with ribbons; short, small. 4 frames in one horizontal row: two frames of a standing block with forearms raised, two frames of a crouching block. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### bisky_hit
```
Pixel art sprite animation strip of Biscuit Krueger from the 2011 Hunter x Hunter anime, exactly matching the anime design: a woman who looks like a small young girl, with long blonde hair in twin pigtails, wearing a frilly pink dress with ribbons; short, small. 4 frames in one horizontal row: light hit recoil to the head, light hit recoil to the body, heavy hit recoil leaning far back, crouching hit recoil. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### bisky_knockdown
```
Pixel art sprite animation strip of Biscuit Krueger from the 2011 Hunter x Hunter anime, exactly matching the anime design: a woman who looks like a small young girl, with long blonde hair in twin pigtails, wearing a frilly pink dress with ribbons; short, small. 7 frames in one horizontal row: launched backward through the air, falling, hitting the ground, lying on their back, then getting back up in three frames. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### bisky_light_combo
```
Pixel art sprite animation strip of Biscuit Krueger from the 2011 Hunter x Hunter anime, exactly matching the anime design: a woman who looks like a small young girl, with long blonde hair in twin pigtails, wearing a frilly pink dress with ribbons; short, small. 9 frames in one horizontal row: three quick attacks: Jab (3 frames), Palm (3 frames), Spin Kick (3 frames), with motion lines on the striking limb. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### bisky_heavy
```
Pixel art sprite animation strip of Biscuit Krueger from the 2011 Hunter x Hunter anime, exactly matching the anime design: a woman who looks like a small young girl, with long blonde hair in twin pigtails, wearing a frilly pink dress with ribbons; short, small. 10 frames in one horizontal row: Power Punch with a big wind-up (5 frames), then Uppercut, a rising attack that launches upward (5 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### bisky_heavy_forward
```
Pixel art sprite animation strip of Biscuit Krueger from the 2011 Hunter x Hunter anime, exactly matching the anime design: a woman who looks like a small young girl, with long blonde hair in twin pigtails, wearing a frilly pink dress with ribbons; short, small. 6 frames in one horizontal row: Stepping Punch: a stepping forward attack with long reach. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### bisky_crouch_attacks
```
Pixel art sprite animation strip of Biscuit Krueger from the 2011 Hunter x Hunter anime, exactly matching the anime design: a woman who looks like a small young girl, with long blonde hair in twin pigtails, wearing a frilly pink dress with ribbons; short, small. 9 frames in one horizontal row: Low Jab while crouching (4 frames), then Sweep along the floor (5 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### bisky_air_attacks
```
Pixel art sprite animation strip of Biscuit Krueger from the 2011 Hunter x Hunter anime, exactly matching the anime design: a woman who looks like a small young girl, with long blonde hair in twin pigtails, wearing a frilly pink dress with ribbons; short, small. 8 frames in one horizontal row: all in mid-air: Air Kick (4 frames), then Hammer Fist coming down hard (4 frames). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### bisky_palm_blast
```
Pixel art sprite animation strip of Biscuit Krueger from the 2011 Hunter x Hunter anime, exactly matching the anime design: a woman who looks like a small young girl, with long blonde hair in twin pigtails, wearing a frilly pink dress with ribbons; short, small. 5 frames in one horizontal row: performing Palm Blast, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### bisky_dashing_fist
```
Pixel art sprite animation strip of Biscuit Krueger from the 2011 Hunter x Hunter anime, exactly matching the anime design: a woman who looks like a small young girl, with long blonde hair in twin pigtails, wearing a frilly pink dress with ribbons; short, small. 5 frames in one horizontal row: performing Dashing Fist, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### bisky_rising_fist
```
Pixel art sprite animation strip of Biscuit Krueger from the 2011 Hunter x Hunter anime, exactly matching the anime design: a woman who looks like a small young girl, with long blonde hair in twin pigtails, wearing a frilly pink dress with ribbons; short, small. 5 frames in one horizontal row: performing Rising Fist, one of their signature special moves, faithful to how it looks in the anime. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### bisky_grab
```
Pixel art sprite animation strip of Biscuit Krueger from the 2011 Hunter x Hunter anime, exactly matching the anime design: a woman who looks like a small young girl, with long blonde hair in twin pigtails, wearing a frilly pink dress with ribbons; short, small. 6 frames in one horizontal row: Hidden Grip: grabbing the opponent (not shown), pulling in, then throwing them. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### bisky_dizzy
```
Pixel art sprite animation strip of Biscuit Krueger from the 2011 Hunter x Hunter anime, exactly matching the anime design: a woman who looks like a small young girl, with long blonde hair in twin pigtails, wearing a frilly pink dress with ribbons; short, small. 4 frames in one horizontal row: dazed after a guard crush, swaying on wobbly legs, small stars circling the head. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### bisky_ren
```
Pixel art sprite animation strip of Biscuit Krueger from the 2011 Hunter x Hunter anime, exactly matching the anime design: a woman who looks like a small young girl, with long blonde hair in twin pigtails, wearing a frilly pink dress with ribbons; short, small. 4 frames in one horizontal row: charging Nen aura (Ren): a strong stance as a glowing aura flares up around the whole body in the colour #ffd0e8, pulsing bigger each frame. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### bisky_ken
```
Pixel art sprite animation strip of Biscuit Krueger from the 2011 Hunter x Hunter anime, exactly matching the anime design: a woman who looks like a small young girl, with long blonde hair in twin pigtails, wearing a frilly pink dress with ribbons; short, small. 2 frames in one horizontal row: a calm guarded stance with a steady thin layer of Nen aura in the colour #ffd0e8 covering the whole body (Ken). Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### bisky_ko
```
Pixel art sprite animation strip of Biscuit Krueger from the 2011 Hunter x Hunter anime, exactly matching the anime design: a woman who looks like a small young girl, with long blonde hair in twin pigtails, wearing a frilly pink dress with ribbons; short, small. 6 frames in one horizontal row: Ko: Hidden Strength: gathering all their Nen into one strike, then a devastating blow with a blinding flash. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### bisky_hatsu
```
Pixel art sprite animation strip of Biscuit Krueger from the 2011 Hunter x Hunter anime, exactly matching the anime design: a woman who looks like a small young girl, with long blonde hair in twin pigtails, wearing a frilly pink dress with ribbons; short, small. 4 frames in one horizontal row: their Hatsu, Magical Esthetician, faithful to how it looks in the anime, with dramatic Nen effects. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### bisky_max_hatsu
```
Pixel art sprite animation strip of Biscuit Krueger from the 2011 Hunter x Hunter anime, exactly matching the anime design: a woman who looks like a small young girl, with long blonde hair in twin pigtails, wearing a frilly pink dress with ribbons; short, small. 7 frames in one horizontal row: their strongest technique, True Form, at full power, with huge Nen effects. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### bisky_win
```
Pixel art sprite animation strip of Biscuit Krueger from the 2011 Hunter x Hunter anime, exactly matching the anime design: a woman who looks like a small young girl, with long blonde hair in twin pigtails, wearing a frilly pink dress with ribbons; short, small. 6 frames in one horizontal row: a victory pose in character. Side view facing right. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Same scale and ground line. Flat pure magenta (#FF00FF) background, no text.
```

### bisky_portrait
```
Pixel art bust portrait of Biscuit Krueger from the 2011 Hunter x Hunter anime, exactly matching the anime design: a woman who looks like a small young girl, with long blonde hair in twin pigtails, wearing a frilly pink dress with ribbons. Head and shoulders, three-quarter view facing right, for a fighting game character select screen. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading, limited palette. Portrait aspect ratio 2:3. Flat pure magenta (#FF00FF) background, no text.
```

### bisky_face_icon
```
Tiny pixel art face icon of Biscuit Krueger from the 2011 Hunter x Hunter anime, exactly matching the anime design, for a fighting game health bar. Face only, three-quarter view facing right, very readable at 32 by 24 pixels. Clean dark outlines, limited palette. Flat pure magenta (#FF00FF) background, no text.
```

### bisky_hatsu_cutin
```
Dramatic anime fighting game ultimate cut-in banner, pixel art, of Biscuit Krueger from the 2011 Hunter x Hunter anime, exactly matching the anime design: close-up of the face with an intense expression, Nen aura in the colour #ffd0e8 blazing around them, speed lines. Wide banner, aspect ratio 13:5. Nintendo DS anime fighting game pixel art style, clean dark outlines, cel shading. No text.
```

---

## More stages

### stage_meteor_city
```
Pixel art 2D fighting game stage background of Meteor City from the 2011 Hunter x Hunter anime, exactly matching the anime's look: endless hills of junk and garbage under a hazy yellow-grey sky, crumbling concrete towers, old tyres and rusted car shells. Side-on view with a flat floor running across the bottom fifth of the image, nobody in the scene. Wide format 16:9, designed to scroll horizontally. Nintendo DS anime fighting game pixel art style, clean outlines, limited palette. No text.
```

### stage_hideout
```
Pixel art 2D fighting game stage background of the Phantom Troupe hideout from the 2011 Hunter x Hunter anime Yorknew City arc, exactly matching the anime's look: the inside of an abandoned ruined building, cracked concrete pillars, holes in the walls showing a night sky with the moon, rubble on the floor. Side-on view with a flat floor running across the bottom fifth of the image, nobody in the scene. Wide format 16:9, designed to scroll horizontally. Nintendo DS anime fighting game pixel art style, clean outlines, limited palette. No text.
```

### stage_greed_island
```
Pixel art 2D fighting game stage background of the grasslands of Greed Island from the 2011 Hunter x Hunter anime, exactly matching the anime's look: rolling green hills, a dirt path, scattered trees, rocky mountains in the distance and a bright blue sky with white clouds. Side-on view with a flat floor running across the bottom fifth of the image, nobody in the scene. Wide format 16:9, designed to scroll horizontally. Nintendo DS anime fighting game pixel art style, clean outlines, limited palette. No text.
```

### stage_ant_nest
```
Pixel art 2D fighting game stage background of the Chimera Ant nest in the NGL jungle from the 2011 Hunter x Hunter anime, exactly matching the anime's look: a dark dense jungle with hanging vines and huge tree trunks, a giant earthen ant nest mound towering in the background, a gloomy green dusk sky. Side-on view with a flat floor running across the bottom fifth of the image, nobody in the scene. Wide format 16:9, designed to scroll horizontally. Nintendo DS anime fighting game pixel art style, clean outlines, limited palette. No text.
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
