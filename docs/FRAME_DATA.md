# Frame data

Written by `npm run frame-data` from `src/data/fighters/`; edit the data or use the editor, then run it again.

Frames are 1/60 s. **Startup** includes the first active frame (a jab with startup 6 hits on frame 6). **On hit / on block**: frames the attacker recovers before the defender (+ means the attacker can act first). **KD** = knockdown. `*` = the projectile appears on that frame (it still has to travel). Multi-hit moves list each hit's damage.

## Gon (Enhancer), 1000 health, 50 px tall

| Move | Name | Startup | Active | Recovery | Damage | Guard | On hit | On block |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| lightA | Jab | 6 | 3 | 8 | 30 | mid | +3 | -2 |
| lightB | Straight | 4 | 3 | 10 | 34 | mid | +3 | -3 |
| lightC | Front Kick | 8 | 8 | 8 | 50 | mid | +2 | -4 |
| heavy | Haymaker | 10 | 7 | 14 | 72 | mid | 0 | -7 |
| heavyFwd | Stepping Punch | 11 | 7 | 18 | 66 | mid | -5 | -12 |
| heavyUp | Rising Uppercut | 9 | 7 | 16 | 60 | mid | KD | -11 |
| crouchLight | Low Jab | 3 | 5 | 5 | 24 | low | +2 | -2 |
| crouchHeavy | Sweep | 7 | 7 | 16 | 62 | low | KD | -11 |
| airLight | Air Knee | 4 | 10 | 6 | 40 | high | 0 | -6 |
| airHeavy | Air Hammer | 6 | 7 | 8 | 64 | high | +3 | -3 |
| specialN | Jajanken: Paper (projectile) | 14* | - | 32 | 70 | mid | - | - |
| specialF | Jajanken: Rock | 13 | 6 | 20 | 110 | mid | KD | -10 |
| specialU | Rising Rock | 4 | 7 | 20 | 80 | mid | KD | -11 |
| grab | Grab | 5 | 5 | 16 | 110 | throw | throw | - |
| grabBack | Back Toss | 5 | 5 | 16 | 110 | throw | throw | - |
| ko | Ko: Rock (all stocks) | 17 | 6 | 26 | 90 | mid | KD | -14 |
| hatsu | Jajanken: Rock (1 stock) | 19 | 6 | 28 | 230 | mid | KD | -14 |
| maxHatsu | Jajanken Barrage (2 stock) | 19 | 26 | 26 | 70+70+240 | mid | KD | -28 |

## Killua (Transmuter), 1040 health, 51 px tall

| Move | Name | Startup | Active | Recovery | Damage | Guard | On hit | On block |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| lightA | Claw Swipe | 5 | 3 | 7 | 29 | mid | +3 | -2 |
| lightB | Backhand | 4 | 2 | 9 | 34 | mid | +4 | -2 |
| lightC | Spin Kick | 7 | 8 | 7 | 49 | mid | +2 | -4 |
| heavy | Hand Blade | 8 | 7 | 12 | 72 | mid | +1 | -6 |
| heavyFwd | Lunging Claw | 9 | 7 | 16 | 73 | mid | -4 | -11 |
| heavyUp | Flip Kick | 8 | 7 | 15 | 60 | mid | KD | -10 |
| crouchLight | Low Claw | 3 | 4 | 5 | 24 | low | +3 | -1 |
| crouchHeavy | Low Sweep | 6 | 7 | 15 | 63 | low | KD | -10 |
| airLight | Air Claw | 3 | 9 | 6 | 40 | high | 0 | -6 |
| airHeavy | Air Axe Kick | 5 | 7 | 8 | 64 | high | +2 | -4 |
| specialN | Yo-yo (projectile) | 9* | - | 29 | 34 x2 | mid | - | - |
| specialF | Lightning Dash | 6 | 5 | 16 | 105 | mid | KD | -7 |
| specialU | Thunder Rise | 4 | 7 | 19 | 81 | mid | KD | -10 |
| grab | Assassin Grip | 5 | 5 | 16 | 100 | throw | throw | - |
| grabBack | Over the Shoulder | 5 | 5 | 16 | 100 | throw | throw | - |
| ko | Ko: Lightning Palm (all stocks) | 15 | 6 | 24 | 80 | mid | KD | -12 |
| hatsu | Narukami (1 stock, projectile) | 19* | - | 50 | 70 x3 | mid | - | - |
| maxHatsu | Godspeed: Whirlwind (2 stock) | 11 | 29 | 24 | 50+50+50+200 | mid | KD | -29 |

## Kurapika (Conjurer), 1000 health, 62 px tall

| Move | Name | Startup | Active | Recovery | Damage | Guard | On hit | On block |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| lightA | Chain Jab | 6 | 3 | 8 | 36 | mid | +3 | -2 |
| lightB | Chain Snap | 4 | 3 | 10 | 41 | mid | +3 | -3 |
| lightC | Spinning Kick | 8 | 8 | 8 | 61 | mid | +2 | -4 |
| heavy | Chain Lash | 10 | 7 | 14 | 87 | mid | 0 | -7 |
| heavyFwd | Chain Sweep | 11 | 7 | 18 | 80 | mid | -5 | -12 |
| heavyUp | Rising Chain | 9 | 7 | 16 | 73 | mid | KD | -11 |
| crouchLight | Low Chain | 3 | 5 | 5 | 26 | low | +2 | -2 |
| crouchHeavy | Ground Chain | 7 | 7 | 16 | 75 | low | KD | -11 |
| airLight | Air Kick | 4 | 10 | 6 | 44 | high | 0 | -6 |
| airHeavy | Falling Chain | 6 | 7 | 8 | 70 | high | +3 | -3 |
| specialN | Dowsing Chain (projectile) | 11* | - | 31 | 55 | mid | - | - |
| specialF | Chain Strike | 11 | 7 | 14 | 109 | mid | KD | -7 |
| specialU | Holy Chain Rise | 4 | 7 | 20 | 86 | mid | KD | -11 |
| grab | Chain Bind | 5 | 5 | 16 | 105 | throw | throw | - |
| grabBack | Chain Toss | 5 | 5 | 16 | 105 | throw | throw | - |
| ko | Ko: Chain Hammer (all stocks) | 17 | 6 | 26 | 85 | mid | KD | -14 |
| hatsu | Emperor Time (1 stock) | 0 | - | 34 | - | - | - | - |
| maxHatsu | Chain Jail (2 stock) | 19 | 18 | 26 | 60+240 | mid | KD | -20 |

## Leorio (Emitter), 1000 health, 73 px tall

| Move | Name | Startup | Active | Recovery | Damage | Guard | On hit | On block |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| lightA | Jab | 7 | 3 | 8 | 32 | mid | +3 | -2 |
| lightB | Hook | 5 | 3 | 10 | 37 | mid | +3 | -3 |
| lightC | Front Kick | 9 | 8 | 8 | 54 | mid | +2 | -4 |
| heavy | Briefcase Swing | 11 | 7 | 14 | 78 | mid | 0 | -7 |
| heavyFwd | Stepping Hook | 12 | 7 | 18 | 71 | mid | -5 | -12 |
| heavyUp | Uppercut | 10 | 7 | 16 | 65 | mid | KD | -11 |
| crouchLight | Low Jab | 4 | 5 | 5 | 26 | low | +2 | -2 |
| crouchHeavy | Leg Sweep | 8 | 7 | 16 | 67 | low | KD | -11 |
| airLight | Air Knee | 5 | 10 | 6 | 43 | high | 0 | -6 |
| airHeavy | Briefcase Drop | 7 | 7 | 8 | 69 | high | +3 | -3 |
| specialN | Warp Punch (projectile) | 23* | - | 50 | 58 | mid | - | - |
| specialF | Briefcase Rush | 11 | 7 | 14 | 95 | mid | KD | -7 |
| specialU | Doctor Uppercut | 4 | 7 | 22 | 80 | mid | KD | -13 |
| grab | Collar Grab | 5 | 5 | 16 | 110 | throw | throw | - |
| grabBack | Shoulder Throw | 5 | 5 | 16 | 110 | throw | throw | - |
| ko | Ko: Warp Smash (all stocks) | 19 | 6 | 26 | 90 | mid | KD | -14 |
| hatsu | Warp Barrage (1 stock, projectile) | 15* | - | 44 | 80 x3 | mid | - | - |
| maxHatsu | Doctor's Fury (2 stock) | 19 | 14 | 28 | 80+280 | mid | KD | -18 |

## Bisky (Transmuter), 1080 health, 48 px tall

| Move | Name | Startup | Active | Recovery | Damage | Guard | On hit | On block |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| lightA | Jab | 5 | 3 | 8 | 36 | mid | +3 | -2 |
| lightB | Palm | 3 | 3 | 10 | 41 | mid | +3 | -3 |
| lightC | Spin Kick | 7 | 8 | 8 | 60 | mid | +2 | -4 |
| heavy | Power Punch | 9 | 7 | 14 | 86 | mid | 0 | -7 |
| heavyFwd | Stepping Punch | 10 | 7 | 18 | 79 | mid | -5 | -12 |
| heavyUp | Uppercut | 8 | 7 | 16 | 72 | mid | KD | -11 |
| crouchLight | Low Jab | 2 | 5 | 5 | 29 | low | +2 | -2 |
| crouchHeavy | Sweep | 6 | 7 | 16 | 74 | low | KD | -11 |
| airLight | Air Kick | 3 | 10 | 6 | 48 | high | 0 | -6 |
| airHeavy | Hammer Fist | 5 | 7 | 8 | 77 | high | +3 | -3 |
| specialN | Palm Blast | 10 | 7 | 14 | 92 | mid | KD | -7 |
| specialF | Dashing Fist | 11 | 7 | 14 | 88 | mid | KD | -7 |
| specialU | Rising Fist | 4 | 7 | 20 | 80 | mid | KD | -11 |
| grab | Hidden Grip | 5 | 5 | 16 | 110 | throw | throw | - |
| grabBack | Muscle Toss | 5 | 5 | 16 | 110 | throw | throw | - |
| ko | Ko: Hidden Strength (all stocks) | 16 | 6 | 26 | 85 | mid | KD | -14 |
| hatsu | Magical Esthetician (1 stock) | 0 | - | 36 | - | - | - | - |
| maxHatsu | True Form (2 stock, armor) | 21 | 6 | 34 | 300 | mid | KD | -16 |

## Netero (Enhancer), 960 health, 54 px tall

| Move | Name | Startup | Active | Recovery | Damage | Guard | On hit | On block |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| lightA | Palm Tap | 5 | 3 | 8 | 28 | mid | +3 | -2 |
| lightB | Palm Strike | 3 | 3 | 10 | 32 | mid | +3 | -3 |
| lightC | Kannon Kick | 7 | 8 | 8 | 48 | mid | +2 | -4 |
| heavy | Thousand Palm | 9 | 7 | 14 | 68 | mid | 0 | -7 |
| heavyFwd | Gliding Palm | 10 | 7 | 18 | 63 | mid | -5 | -12 |
| heavyUp | Rising Palm | 8 | 7 | 16 | 57 | mid | KD | -11 |
| crouchLight | Low Palm | 2 | 5 | 5 | 23 | low | +2 | -2 |
| crouchHeavy | Sweeping Palm | 6 | 7 | 16 | 59 | low | KD | -11 |
| airLight | Air Palm | 3 | 10 | 6 | 38 | high | 0 | -6 |
| airHeavy | Falling Palm | 5 | 7 | 8 | 61 | high | +3 | -3 |
| specialN | Kannon Palm | 8 | 7 | 14 | 70 | mid | -1 | -9 |
| specialF | Ninety-Nine Hands | 6 | 10 | 12 | 22+22+40 | mid | KD | -10 |
| specialU | Rising Kannon | 3 | 7 | 20 | 74 | mid | KD | -11 |
| grab | Monk Grip | 5 | 5 | 16 | 100 | throw | throw | - |
| grabBack | Mountain Toss | 5 | 5 | 16 | 100 | throw | throw | - |
| ko | Ko: First Hand (all stocks) | 15 | 6 | 26 | 85 | mid | KD | -14 |
| hatsu | Hyakushiki Kannon: First Hand (1 stock) | 5 | 7 | 24 | 240 | mid | KD | -11 |
| maxHatsu | Zero Hand (2 stock) | 11 | 20 | 30 | 70+70+300 | mid | KD | -26 |

## Chrollo (Specialist), 1000 health, 65 px tall

| Move | Name | Startup | Active | Recovery | Damage | Guard | On hit | On block |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| lightA | Quick Jab | 6 | 3 | 8 | 33 | mid | +3 | -2 |
| lightB | Elbow | 4 | 3 | 10 | 37 | mid | +3 | -3 |
| lightC | Roundhouse | 8 | 8 | 8 | 55 | mid | +2 | -4 |
| heavy | Benz Knife | 10 | 7 | 14 | 79 | mid | 0 | -7 |
| heavyFwd | Knife Lunge | 11 | 7 | 18 | 73 | mid | -5 | -12 |
| heavyUp | Rising Knee | 9 | 7 | 16 | 66 | mid | KD | -11 |
| crouchLight | Low Kick | 3 | 5 | 5 | 24 | low | +2 | -2 |
| crouchHeavy | Sweep | 7 | 7 | 16 | 68 | low | KD | -11 |
| airLight | Air Knee | 4 | 10 | 6 | 40 | high | 0 | -6 |
| airHeavy | Axe Kick | 6 | 7 | 8 | 64 | high | +3 | -3 |
| specialN | Skill Hunter | 11 | 7 | 12 | 60 | mid | -1 | -7 |
| specialF | Knife Rush | 10 | 7 | 14 | 97 | mid | KD | -7 |
| specialU | Rising Knife | 4 | 7 | 20 | 84 | mid | KD | -11 |
| grab | Phantom Grip | 5 | 5 | 16 | 105 | throw | throw | - |
| grabBack | Spider Toss | 5 | 5 | 16 | 105 | throw | throw | - |
| ko | Ko: Order Stamp (all stocks) | 17 | 6 | 26 | 88 | mid | KD | -14 |
| hatsu | Order Stamp (1 stock) | 13 | 18 | 20 | 40+200 | mid | KD | -18 |
| maxHatsu | Sun and Moon (2 stock) | 19 | 14 | 28 | 80+270 | mid | KD | -18 |

## Uvogin (Enhancer), 1120 health, 96 px tall

| Move | Name | Startup | Active | Recovery | Damage | Guard | On hit | On block |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| lightA | Hammer Jab | 8 | 3 | 8 | 34 | mid | +3 | -2 |
| lightB | Backfist | 6 | 3 | 10 | 39 | mid | +3 | -3 |
| lightC | Stomp Kick | 10 | 8 | 8 | 57 | mid | +2 | -4 |
| heavy | Big Punch | 12 | 7 | 14 | 83 | mid | 0 | -7 |
| heavyFwd | Charging Punch (armor) | 13 | 7 | 18 | 76 | mid | -5 | -12 |
| heavyUp | Mountain Uppercut | 11 | 7 | 16 | 69 | mid | KD | -11 |
| crouchLight | Low Punch | 5 | 5 | 5 | 27 | low | +2 | -2 |
| crouchHeavy | Ground Pound | 9 | 7 | 16 | 71 | low | KD | -11 |
| airLight | Air Elbow | 6 | 10 | 6 | 46 | high | 0 | -6 |
| airHeavy | Body Drop | 8 | 7 | 8 | 73 | high | +3 | -3 |
| specialN | Roar | 11 | 12 | 16 | 40 | mid | -10 | -16 |
| specialF | Bull Charge (armor) | 13 | 7 | 16 | 110 | mid | KD | -7 |
| specialU | Rock Breaker | 6 | 7 | 24 | 90 | mid | KD | -15 |
| grab | Bear Hug | 5 | 5 | 16 | 140 | throw | throw | - |
| grabBack | Giant Toss | 5 | 5 | 16 | 140 | throw | throw | - |
| ko | Ko: Big Bang (all stocks, armor) | 21 | 6 | 28 | 110 | mid | KD | -16 |
| hatsu | Big Bang Impact (1 stock, armor) | 21 | 6 | 30 | 270 | mid | KD | -16 |
| maxHatsu | Big Bang Impact: Full Power (2 stock) | 27 | 6 | 36 | 400 | mid | KD | -14 |

## Nobunaga (Enhancer), 1000 health, 65 px tall

| Move | Name | Startup | Active | Recovery | Damage | Guard | On hit | On block |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| lightA | Pommel Jab | 7 | 3 | 8 | 32 | mid | +3 | -2 |
| lightB | Quick Cut | 5 | 3 | 10 | 36 | mid | +3 | -3 |
| lightC | Sweeping Cut | 9 | 8 | 8 | 52 | mid | +2 | -4 |
| heavy | Overhead Cut | 11 | 7 | 14 | 76 | mid | 0 | -7 |
| heavyFwd | Stepping Thrust | 12 | 7 | 18 | 69 | mid | -5 | -12 |
| heavyUp | Rising Cut | 10 | 7 | 16 | 63 | mid | KD | -11 |
| crouchLight | Low Cut | 4 | 5 | 5 | 25 | low | +2 | -2 |
| crouchHeavy | Leg Sweep Cut | 8 | 7 | 16 | 65 | low | KD | -11 |
| airLight | Air Cut | 5 | 10 | 6 | 42 | high | 0 | -6 |
| airHeavy | Falling Cut | 7 | 7 | 8 | 67 | high | +3 | -3 |
| specialN | Iai Draw | 10 | 7 | 14 | 80 | mid | -1 | -9 |
| specialF | Lunging Cut | 11 | 7 | 14 | 88 | mid | KD | -7 |
| specialB | Iai Flash | 3 | 5 | 18 | 115 | mid | KD | -7 |
| specialU | Rising Draw | 4 | 7 | 20 | 76 | mid | KD | -11 |
| specialD | En: Iai Stance | 0 | - | 33 | - | - | - | - |
| grab | Hilt Grab | 5 | 5 | 16 | 100 | throw | throw | - |
| grabBack | Sword Toss | 5 | 5 | 16 | 100 | throw | throw | - |
| ko | Ko: Single Cut (all stocks) | 17 | 6 | 26 | 85 | mid | KD | -14 |
| hatsu | En: Ten-Foot Circle (1 stock) | 7 | 7 | 26 | 230 | mid | KD | -13 |
| maxHatsu | Thousand Cuts (2 stock) | 9 | 24 | 26 | 45+45+45+230 | mid | KD | -26 |

## Feitan (Transmuter), 1040 health, 50 px tall

| Move | Name | Startup | Active | Recovery | Damage | Guard | On hit | On block |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| lightA | Quick Jab | 5 | 3 | 8 | 32 | mid | +3 | -2 |
| lightB | Blade Flick | 3 | 3 | 10 | 36 | mid | +3 | -3 |
| lightC | Spinning Kick | 7 | 8 | 8 | 52 | mid | +2 | -4 |
| heavy | Umbrella Stab | 9 | 7 | 14 | 76 | mid | 0 | -7 |
| heavyFwd | Lunging Stab | 10 | 7 | 18 | 69 | mid | -5 | -12 |
| heavyUp | Rising Blade | 8 | 7 | 16 | 63 | mid | KD | -11 |
| crouchLight | Low Cut | 2 | 5 | 5 | 25 | low | +2 | -2 |
| crouchHeavy | Shadow Sweep | 6 | 7 | 16 | 65 | low | KD | -11 |
| airLight | Air Knee | 3 | 10 | 6 | 42 | high | 0 | -6 |
| airHeavy | Diving Blade | 5 | 7 | 8 | 67 | high | +3 | -3 |
| specialN | Umbrella Gun (projectile) | 6* | - | 25 | 40 | mid | - | - |
| specialF | Shadow Step | 9 | 7 | 14 | 82 | mid | KD | -7 |
| specialB | Pain Packer: Payback | 3 | 5 | 18 | 125 | mid | KD | -7 |
| specialU | Rising Blade | 4 | 7 | 20 | 76 | mid | KD | -11 |
| specialD | Pain Packer | 0 | - | 33 | - | - | - | - |
| grab | Wrist Lock | 5 | 5 | 16 | 96 | throw | throw | - |
| grabBack | Torture Toss | 5 | 5 | 16 | 96 | throw | throw | - |
| ko | Ko: Blade Rush (all stocks) | 15 | 6 | 26 | 85 | mid | KD | -14 |
| hatsu | Umbrella Barrage (1 stock, projectile) | 7* | - | 32 | 45 x4 | mid | - | - |
| maxHatsu | Pain Packer: Rising Sun (2 stock) | 17 | 18 | 30 | 60+60+220 | mid | KD | -24 |

## Machi (Transmuter), 1040 health, 54 px tall

| Move | Name | Startup | Active | Recovery | Damage | Guard | On hit | On block |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| lightA | Jab | 6 | 3 | 8 | 32 | mid | +3 | -2 |
| lightB | Palm | 4 | 3 | 10 | 37 | mid | +3 | -3 |
| lightC | High Kick | 8 | 8 | 8 | 54 | mid | +2 | -4 |
| heavy | Thread Strike | 10 | 7 | 14 | 78 | mid | 0 | -7 |
| heavyFwd | Stepping Kick | 11 | 7 | 18 | 71 | mid | -5 | -12 |
| heavyUp | Rising Kick | 9 | 7 | 16 | 65 | mid | KD | -11 |
| crouchLight | Low Kick | 3 | 5 | 5 | 26 | low | +2 | -2 |
| crouchHeavy | Sweep | 7 | 7 | 16 | 67 | low | KD | -11 |
| airLight | Air Kick | 4 | 10 | 6 | 43 | high | 0 | -6 |
| airHeavy | Falling Heel | 6 | 7 | 8 | 69 | high | +3 | -3 |
| specialN | Nen Thread (projectile) | 7* | - | 26 | 20 | mid | - | - |
| specialF | Thread Lash | 10 | 7 | 14 | 72 | mid | -1 | -9 |
| specialB | Thread Pull | 0 | - | 26 | - | - | - | - |
| specialU | Rising Kick | 4 | 7 | 20 | 76 | mid | KD | -11 |
| grab | Thread Bind | 5 | 5 | 16 | 100 | throw | throw | - |
| grabBack | Thread Toss | 5 | 5 | 16 | 100 | throw | throw | - |
| ko | Ko: Needle Strike (all stocks) | 16 | 6 | 26 | 85 | mid | KD | -14 |
| hatsu | Nen Stitch (1 stock) | 0 | - | 36 | - | - | - | - |
| maxHatsu | Thread Net (2 stock, projectile) | 15* | - | 52 | 60 x5 | mid | - | - |

## Phinks (Enhancer), 980 health, 67 px tall

| Move | Name | Startup | Active | Recovery | Damage | Guard | On hit | On block |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| lightA | Jab | 6 | 3 | 8 | 30 | mid | +3 | -2 |
| lightB | Hook | 4 | 3 | 10 | 34 | mid | +3 | -3 |
| lightC | Knee | 8 | 8 | 8 | 50 | mid | +2 | -4 |
| heavy | Haymaker | 10 | 7 | 14 | 72 | mid | 0 | -7 |
| heavyFwd | Stepping Hook | 11 | 7 | 18 | 66 | mid | -5 | -12 |
| heavyUp | Uppercut | 9 | 7 | 16 | 60 | mid | KD | -11 |
| crouchLight | Low Jab | 3 | 5 | 5 | 24 | low | +2 | -2 |
| crouchHeavy | Low Sweep | 7 | 7 | 16 | 62 | low | KD | -11 |
| airLight | Air Knee | 4 | 10 | 6 | 40 | high | 0 | -6 |
| airHeavy | Hammer Fist | 6 | 7 | 8 | 64 | high | +3 | -3 |
| specialN | Straight Punch | 10 | 7 | 14 | 92 | mid | KD | -7 |
| specialF | Dashing Hook | 11 | 7 | 14 | 88 | mid | KD | -7 |
| specialU | Rising Uppercut | 4 | 7 | 20 | 80 | mid | KD | -11 |
| specialD | Arm Spin | 0 | - | 36 | - | - | - | - |
| grab | Collar Grab | 5 | 5 | 16 | 115 | throw | throw | - |
| grabBack | Body Slam | 5 | 5 | 16 | 115 | throw | throw | - |
| ko | Ko: Ripper Cyclotron (all stocks) | 17 | 6 | 26 | 85 | mid | KD | -14 |
| hatsu | Ripper Cyclotron (1 stock) | 15 | 6 | 28 | 270 | mid | KD | -14 |
| maxHatsu | Ripper Cyclotron: Full Spin (2 stock, armor) | 25 | 6 | 36 | 390 | mid | KD | -18 |

## Shalnark (Manipulator), 1000 health, 63 px tall

| Move | Name | Startup | Active | Recovery | Damage | Guard | On hit | On block |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| lightA | Jab | 6 | 3 | 8 | 30 | mid | +3 | -2 |
| lightB | Elbow | 4 | 3 | 10 | 34 | mid | +3 | -3 |
| lightC | Side Kick | 8 | 8 | 8 | 50 | mid | +2 | -4 |
| heavy | Phone Bash | 10 | 7 | 14 | 72 | mid | 0 | -7 |
| heavyFwd | Stepping Kick | 11 | 7 | 18 | 66 | mid | -5 | -12 |
| heavyUp | Rising Knee | 9 | 7 | 16 | 60 | mid | KD | -11 |
| crouchLight | Low Kick | 3 | 5 | 5 | 24 | low | +2 | -2 |
| crouchHeavy | Sweep | 7 | 7 | 16 | 62 | low | KD | -11 |
| airLight | Air Kick | 4 | 10 | 6 | 40 | high | 0 | -6 |
| airHeavy | Axe Kick | 6 | 7 | 8 | 64 | high | +3 | -3 |
| specialN | Antenna Throw (projectile) | 6* | - | 25 | 25 | mid | - | - |
| specialF | Phone Strike | 11 | 7 | 14 | 86 | mid | KD | -7 |
| specialB | Black Voice: Come | 0 | - | 26 | - | - | - | - |
| specialU | Rising Kick | 4 | 7 | 20 | 76 | mid | KD | -11 |
| grab | Antenna Grip | 5 | 5 | 16 | 100 | throw | throw | - |
| grabBack | Puppet Toss | 5 | 5 | 16 | 100 | throw | throw | - |
| ko | Ko: Antenna Stab (all stocks) | 17 | 6 | 26 | 85 | mid | KD | -14 |
| hatsu | Black Voice: Command (1 stock) | 13 | 14 | 22 | 60+170 | mid | KD | -16 |
| maxHatsu | Auto Pilot (2 stock) | 15 | 8 | 32 | 240 | mid | KD | -16 |

## Franklin (Emitter), 1180 health, 92 px tall

| Move | Name | Startup | Active | Recovery | Damage | Guard | On hit | On block |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| lightA | Heavy Jab | 8 | 3 | 8 | 38 | mid | +3 | -2 |
| lightB | Backhand | 6 | 3 | 10 | 42 | mid | +3 | -3 |
| lightC | Big Kick | 10 | 8 | 8 | 62 | mid | +2 | -4 |
| heavy | Hammer Punch (armor) | 12 | 7 | 14 | 90 | mid | 0 | -7 |
| heavyFwd | Stepping Punch (armor) | 13 | 7 | 18 | 82 | mid | -5 | -12 |
| heavyUp | Rising Hammer | 11 | 7 | 16 | 75 | mid | KD | -11 |
| crouchLight | Low Punch | 5 | 5 | 5 | 30 | low | +2 | -2 |
| crouchHeavy | Ground Slam | 9 | 7 | 16 | 78 | low | KD | -11 |
| airLight | Air Elbow | 6 | 10 | 6 | 50 | high | 0 | -6 |
| airHeavy | Body Drop | 8 | 7 | 8 | 80 | high | +3 | -3 |
| specialN | Double Machine Gun (projectile) | 9* | - | 32 | 20 x5 | mid | - | - |
| specialF | Finger Spread (projectile) | 9* | - | 34 | 34 x3 | mid | - | - |
| specialU | Rising Hammer (armor) | 4 | 7 | 20 | 86 | mid | KD | -11 |
| grab | Giant Grip | 5 | 5 | 16 | 150 | throw | throw | - |
| grabBack | Giant Toss | 5 | 5 | 16 | 150 | throw | throw | - |
| ko | Ko: Point-Blank Burst (all stocks, armor) | 20 | 6 | 26 | 85 | mid | KD | -14 |
| hatsu | Double Machine Gun: Barrage (1 stock, armor, projectile) | 9* | - | 38 | 32 x8 | mid | - | - |
| maxHatsu | Double Machine Gun: Full Release (2 stock, armor) | 13 | 15 | 36 | 50+50+50+50+210 | mid | KD | -27 |

## Shizuku (Conjurer), 980 health, 55 px tall

| Move | Name | Startup | Active | Recovery | Damage | Guard | On hit | On block |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| lightA | Nozzle Jab | 7 | 3 | 8 | 30 | mid | +3 | -2 |
| lightB | Hose Swing | 5 | 3 | 10 | 34 | mid | +3 | -3 |
| lightC | Kick | 9 | 8 | 8 | 50 | mid | +2 | -4 |
| heavy | Blinky Swing | 11 | 7 | 14 | 72 | mid | 0 | -7 |
| heavyFwd | Stepping Swing | 12 | 7 | 18 | 66 | mid | -5 | -12 |
| heavyUp | Rising Swing | 10 | 7 | 16 | 60 | mid | KD | -11 |
| crouchLight | Low Nozzle | 4 | 5 | 5 | 24 | low | +2 | -2 |
| crouchHeavy | Floor Sweep | 8 | 7 | 16 | 62 | low | KD | -11 |
| airLight | Air Kick | 5 | 10 | 6 | 40 | high | 0 | -6 |
| airHeavy | Falling Swing | 7 | 7 | 8 | 64 | high | +3 | -3 |
| specialN | Blinky: Inhale | 7 | 12 | 16 | 30 | mid | -4 | -14 |
| specialF | Blinky Charge | 11 | 7 | 14 | 86 | mid | KD | -7 |
| specialU | Rising Swing | 4 | 7 | 20 | 76 | mid | KD | -11 |
| grab | Hose Wrap | 5 | 5 | 16 | 100 | throw | throw | - |
| grabBack | Vacuum Toss | 5 | 5 | 16 | 100 | throw | throw | - |
| ko | Ko: Blinky Smash (all stocks) | 17 | 6 | 26 | 85 | mid | KD | -14 |
| hatsu | Blinky: Full Suction (1 stock) | 7 | 22 | 22 | 40+180 | mid | KD | -24 |
| maxHatsu | Blinky: Swallow Whole (2 stock) | 9 | 26 | 28 | 50+280 | mid | KD | -30 |

## Pakunoda (Specialist), 1060 health, 66 px tall

| Move | Name | Startup | Active | Recovery | Damage | Guard | On hit | On block |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| lightA | Jab | 6 | 3 | 8 | 33 | mid | +3 | -2 |
| lightB | Pistol Whip | 4 | 3 | 10 | 37 | mid | +3 | -3 |
| lightC | High Kick | 8 | 8 | 8 | 55 | mid | +2 | -4 |
| heavy | Heel Drop | 10 | 7 | 14 | 79 | mid | 0 | -7 |
| heavyFwd | Stepping Kick | 11 | 7 | 18 | 73 | mid | -5 | -12 |
| heavyUp | Rising Kick | 9 | 7 | 16 | 66 | mid | KD | -11 |
| crouchLight | Low Kick | 3 | 5 | 5 | 26 | low | +2 | -2 |
| crouchHeavy | Sweep | 7 | 7 | 16 | 68 | low | KD | -11 |
| airLight | Air Kick | 4 | 10 | 6 | 44 | high | 0 | -6 |
| airHeavy | Falling Heel | 6 | 7 | 8 | 70 | high | +3 | -3 |
| specialN | Revolver Shot (projectile) | 7* | - | 26 | 56 | mid | - | - |
| specialF | Heel Rush | 11 | 7 | 14 | 88 | mid | KD | -7 |
| specialU | Rising Kick | 4 | 7 | 20 | 76 | mid | KD | -11 |
| grab | Memory Read | 5 | 5 | 16 | 105 | throw | throw | - |
| grabBack | Shoulder Toss | 5 | 5 | 16 | 105 | throw | throw | - |
| ko | Ko: Point-Blank Shot (all stocks) | 17 | 6 | 26 | 85 | mid | KD | -14 |
| hatsu | Memory Bomb (1 stock, projectile) | 9* | - | 36 | 80 x3 | mid | - | - |
| maxHatsu | Memory Bomb: Six Bullets (2 stock, projectile) | 11* | - | 46 | 58 x6 | mid | - | - |

## Bonolenov (Conjurer), 1000 health, 64 px tall

| Move | Name | Startup | Active | Recovery | Damage | Guard | On hit | On block |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| lightA | Jab | 6 | 3 | 8 | 30 | mid | +3 | -2 |
| lightB | Spin Palm | 4 | 3 | 10 | 34 | mid | +3 | -3 |
| lightC | Dance Kick | 8 | 8 | 8 | 50 | mid | +2 | -4 |
| heavy | Drum Strike | 10 | 7 | 14 | 72 | mid | 0 | -7 |
| heavyFwd | Stepping Kick | 11 | 7 | 18 | 66 | mid | -5 | -12 |
| heavyUp | Rising Kick | 9 | 7 | 16 | 60 | mid | KD | -11 |
| crouchLight | Low Kick | 3 | 5 | 5 | 24 | low | +2 | -2 |
| crouchHeavy | Spinning Sweep | 7 | 7 | 16 | 62 | low | KD | -11 |
| airLight | Air Kick | 4 | 10 | 6 | 40 | high | 0 | -6 |
| airHeavy | Falling Kick | 6 | 7 | 8 | 64 | high | +3 | -3 |
| specialN | Battle Cantabile: Mars (projectile) | 11* | - | 34 | 70 | mid | - | - |
| specialF | Spinning Dance | 11 | 7 | 14 | 86 | mid | KD | -7 |
| specialU | Rising Kick | 4 | 7 | 20 | 76 | mid | KD | -11 |
| specialD | Battle Cantabile: Prelude | 0 | - | 40 | - | - | - | - |
| grab | Bandage Bind | 5 | 5 | 16 | 100 | throw | throw | - |
| grabBack | Spin Toss | 5 | 5 | 16 | 100 | throw | throw | - |
| ko | Ko: Drum Strike (all stocks) | 17 | 6 | 26 | 85 | mid | KD | -14 |
| hatsu | Battle Cantabile: Jupiter (1 stock, armor) | 15 | 14 | 22 | 60+180 | mid | KD | -16 |
| maxHatsu | Battle Cantabile: Grand Finale (2 stock) | 9 | 22 | 28 | 50+50+50+230 | mid | KD | -26 |

## Kortopi (Conjurer), 1080 health, 42 px tall

| Move | Name | Startup | Active | Recovery | Damage | Guard | On hit | On block |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| lightA | Hair Swipe | 6 | 3 | 8 | 33 | mid | +3 | -2 |
| lightB | Headbutt | 4 | 3 | 10 | 37 | mid | +3 | -3 |
| lightC | Rolling Bump | 8 | 8 | 8 | 55 | mid | +2 | -4 |
| heavy | Body Slam | 10 | 7 | 14 | 79 | mid | 0 | -7 |
| heavyFwd | Rolling Charge | 11 | 7 | 18 | 73 | mid | -5 | -12 |
| heavyUp | Rising Headbutt | 9 | 7 | 16 | 66 | mid | KD | -11 |
| crouchLight | Low Swipe | 3 | 5 | 5 | 26 | low | +2 | -2 |
| crouchHeavy | Hair Sweep | 7 | 7 | 16 | 68 | low | KD | -11 |
| airLight | Air Bump | 4 | 10 | 6 | 44 | high | 0 | -6 |
| airHeavy | Falling Slam | 6 | 7 | 8 | 70 | high | +3 | -3 |
| specialN | Gallery Fake | 11 | 7 | 12 | 60 | mid | -1 | -7 |
| specialF | Hairball Roll | 11 | 7 | 14 | 86 | mid | KD | -7 |
| specialU | Rising Headbutt | 4 | 7 | 20 | 76 | mid | KD | -11 |
| grab | Hair Grab | 5 | 5 | 16 | 96 | throw | throw | - |
| grabBack | Hair Toss | 5 | 5 | 16 | 96 | throw | throw | - |
| ko | Ko: Gallery Strike (all stocks) | 17 | 6 | 26 | 85 | mid | KD | -14 |
| hatsu | Gallery Fake: Copies (1 stock, projectile) | 9* | - | 36 | 70 x3 | mid | - | - |
| maxHatsu | Gallery Fake: Mass Copies (2 stock, projectile) | 15* | - | 52 | 60 x5 | mid | - | - |

## Hisoka (Transmuter), 1000 health, 72 px tall

| Move | Name | Startup | Active | Recovery | Damage | Guard | On hit | On block |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| lightA | Card Flick | 5 | 3 | 8 | 32 | mid | +3 | -2 |
| lightB | Backhand | 3 | 3 | 10 | 36 | mid | +3 | -3 |
| lightC | Spin Kick | 7 | 8 | 8 | 53 | mid | +2 | -4 |
| heavy | Card Slash | 9 | 7 | 14 | 76 | mid | 0 | -7 |
| heavyFwd | Lunging Slash | 10 | 7 | 18 | 70 | mid | -5 | -12 |
| heavyUp | Rising Card | 8 | 7 | 16 | 64 | mid | KD | -11 |
| crouchLight | Low Card | 2 | 5 | 5 | 24 | low | +2 | -2 |
| crouchHeavy | Sweeping Kick | 6 | 7 | 16 | 66 | low | KD | -11 |
| airLight | Air Card | 3 | 10 | 6 | 40 | high | 0 | -6 |
| airHeavy | Diving Kick | 5 | 7 | 8 | 64 | high | +3 | -3 |
| specialN | Bungee Gum (projectile) | 7* | - | 26 | 20 | mid | - | - |
| specialF | Card Toss (projectile) | 6* | - | 25 | 48 | mid | - | - |
| specialB | Bungee Pull | 0 | - | 17 | - | - | - | - |
| specialU | Rising Card | 4 | 7 | 20 | 81 | mid | KD | -11 |
| grab | Magician Grip | 5 | 5 | 16 | 100 | throw | throw | - |
| grabBack | Card Trick Toss | 5 | 5 | 16 | 100 | throw | throw | - |
| ko | Ko: Texture Surprise (all stocks) | 17 | 6 | 26 | 85 | mid | KD | -14 |
| hatsu | Bungee Gum: Snap (1 stock) | 13 | 14 | 22 | 60+170 | mid | KD | -16 |
| maxHatsu | Bungee Barrage (2 stock) | 11 | 26 | 24 | 50+50+50+220 | mid | KD | -26 |

## Kalluto (Manipulator), 940 health, 47 px tall

| Move | Name | Startup | Active | Recovery | Damage | Guard | On hit | On block |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| lightA | Fan Tap | 6 | 3 | 8 | 30 | mid | +3 | -2 |
| lightB | Fan Slash | 4 | 3 | 10 | 34 | mid | +3 | -3 |
| lightC | Spin Kick | 8 | 8 | 8 | 50 | mid | +2 | -4 |
| heavy | Fan Sweep | 10 | 7 | 14 | 72 | mid | 0 | -7 |
| heavyFwd | Stepping Slash | 11 | 7 | 18 | 66 | mid | -5 | -12 |
| heavyUp | Rising Fan | 9 | 7 | 16 | 60 | mid | KD | -11 |
| crouchLight | Low Fan | 3 | 5 | 5 | 24 | low | +2 | -2 |
| crouchHeavy | Low Sweep | 7 | 7 | 16 | 62 | low | KD | -11 |
| airLight | Air Fan | 4 | 10 | 6 | 40 | high | 0 | -6 |
| airHeavy | Falling Fan | 6 | 7 | 8 | 64 | high | +3 | -3 |
| specialN | Paper Shower (projectile) | 7* | - | 28 | 22 x3 | mid | - | - |
| specialF | Fan Cutter | 10 | 7 | 14 | 80 | mid | -1 | -9 |
| specialU | Paper Spiral | 4 | 7 | 20 | 76 | mid | KD | -11 |
| grab | Paper Bind | 5 | 5 | 16 | 94 | throw | throw | - |
| grabBack | Fan Toss | 5 | 5 | 16 | 94 | throw | throw | - |
| ko | Ko: Fan Cut (all stocks) | 16 | 6 | 26 | 85 | mid | KD | -14 |
| hatsu | Dancing Paper (1 stock, projectile) | 15* | - | 38 | 45 x5 | mid | - | - |
| maxHatsu | Paper Storm (2 stock, projectile) | 15* | - | 52 | 46 x8 | mid | - | - |

## Neferpitou (Specialist), 1000 health, 60 px tall

| Move | Name | Startup | Active | Recovery | Damage | Guard | On hit | On block |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| lightA | Claw Jab | 5 | 3 | 8 | 32 | mid | +3 | -2 |
| lightB | Claw Swipe | 3 | 3 | 10 | 37 | mid | +3 | -3 |
| lightC | Spinning Kick | 7 | 8 | 8 | 54 | mid | +2 | -4 |
| heavy | Double Claw | 9 | 7 | 14 | 78 | mid | 0 | -7 |
| heavyFwd | Lunging Claw | 10 | 7 | 18 | 71 | mid | -5 | -12 |
| heavyUp | Rising Claw | 8 | 7 | 16 | 65 | mid | KD | -11 |
| crouchLight | Low Claw | 2 | 5 | 5 | 26 | low | +2 | -2 |
| crouchHeavy | Tail Sweep | 6 | 7 | 16 | 67 | low | KD | -11 |
| airLight | Air Claw | 3 | 10 | 6 | 43 | high | 0 | -6 |
| airHeavy | Diving Kick | 5 | 7 | 8 | 69 | high | +3 | -3 |
| specialN | Claw Lunge | 9 | 7 | 14 | 84 | mid | KD | -7 |
| specialF | Pounce | 7 | 12 | 14 | 90 | mid | KD | -12 |
| specialU | Rising Claw | 4 | 7 | 20 | 78 | mid | KD | -11 |
| grab | Cat Grip | 5 | 5 | 16 | 100 | throw | throw | - |
| grabBack | Pounce Toss | 5 | 5 | 16 | 100 | throw | throw | - |
| ko | Ko: Cat Strike (all stocks) | 15 | 6 | 26 | 85 | mid | KD | -14 |
| hatsu | Doctor Blythe (1 stock) | 0 | - | 36 | - | - | - | - |
| maxHatsu | Terpsichora (2 stock) | 13 | 7 | 30 | 240 | mid | KD | -13 |

## Shaiapouf (Manipulator), 1020 health, 68 px tall

| Move | Name | Startup | Active | Recovery | Damage | Guard | On hit | On block |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| lightA | Wing Flick | 6 | 3 | 8 | 30 | mid | +3 | -2 |
| lightB | Backhand | 4 | 3 | 10 | 34 | mid | +3 | -3 |
| lightC | High Kick | 8 | 8 | 8 | 50 | mid | +2 | -4 |
| heavy | Wing Slash | 10 | 7 | 14 | 72 | mid | 0 | -7 |
| heavyFwd | Gliding Slash | 11 | 7 | 18 | 66 | mid | -5 | -12 |
| heavyUp | Rising Wing | 9 | 7 | 16 | 60 | mid | KD | -11 |
| crouchLight | Low Kick | 3 | 5 | 5 | 24 | low | +2 | -2 |
| crouchHeavy | Sweep | 7 | 7 | 16 | 62 | low | KD | -11 |
| airLight | Air Wing | 4 | 10 | 6 | 40 | high | 0 | -6 |
| airHeavy | Diving Wing | 6 | 7 | 8 | 64 | high | +3 | -3 |
| specialN | Beelzebub Swarm (projectile) | 9* | - | 30 | 22 x4 | mid | - | - |
| specialF | Wing Dash | 11 | 7 | 14 | 86 | mid | KD | -7 |
| specialB | Spiritual Message: Answer | 3 | 5 | 18 | 120 | mid | KD | -7 |
| specialU | Rising Wings | 4 | 7 | 20 | 76 | mid | KD | -11 |
| specialD | Spiritual Message | 0 | - | 33 | - | - | - | - |
| grab | Wing Wrap | 5 | 5 | 16 | 100 | throw | throw | - |
| grabBack | Wing Toss | 5 | 5 | 16 | 100 | throw | throw | - |
| ko | Ko: Wing Strike (all stocks) | 17 | 6 | 26 | 85 | mid | KD | -14 |
| hatsu | Beelzebub: Clone Strike (1 stock, projectile) | 15* | - | 38 | 60 x3 | mid | - | - |
| maxHatsu | Cocoon of Scales (2 stock) | 11 | 22 | 28 | 55+55+230 | mid | KD | -26 |

## Youpi (Transmuter), 1120 health, 98 px tall

| Move | Name | Startup | Active | Recovery | Damage | Guard | On hit | On block |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| lightA | Hammer Jab | 8 | 3 | 8 | 34 | mid | +3 | -2 |
| lightB | Backfist | 6 | 3 | 10 | 39 | mid | +3 | -3 |
| lightC | Stomp | 10 | 8 | 8 | 57 | mid | +2 | -4 |
| heavy | Giant Fist (armor) | 12 | 7 | 14 | 83 | mid | 0 | -7 |
| heavyFwd | Charging Fist | 13 | 7 | 18 | 76 | mid | -5 | -12 |
| heavyUp | Rising Fist | 11 | 7 | 16 | 69 | mid | KD | -11 |
| crouchLight | Low Fist | 5 | 5 | 5 | 28 | low | +2 | -2 |
| crouchHeavy | Ground Pound | 9 | 7 | 16 | 71 | low | KD | -11 |
| airLight | Air Elbow | 6 | 10 | 6 | 46 | high | 0 | -6 |
| airHeavy | Body Drop | 8 | 7 | 8 | 74 | high | +3 | -3 |
| specialN | Rage Burst (armor) | 11 | 12 | 16 | 44 | mid | -10 | -16 |
| specialF | Body Charge (armor) | 13 | 7 | 16 | 108 | mid | KD | -7 |
| specialU | Rising Fist (armor) | 4 | 7 | 20 | 88 | mid | KD | -11 |
| grab | Crushing Grip | 5 | 5 | 16 | 160 | throw | throw | - |
| grabBack | Giant Slam | 5 | 5 | 16 | 160 | throw | throw | - |
| ko | Ko: Giant Fist (all stocks, armor) | 21 | 6 | 26 | 85 | mid | KD | -14 |
| hatsu | Rage (1 stock, armor) | 11 | 12 | 20 | 90 | mid | KD | -16 |
| maxHatsu | Rage Blast (2 stock, armor) | 27 | 6 | 36 | 390 | mid | KD | -18 |

## Meruem (Specialist), 1060 health, 64 px tall

| Move | Name | Startup | Active | Recovery | Damage | Guard | On hit | On block |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| lightA | Quick Jab | 5 | 3 | 8 | 32 | mid | +3 | -2 |
| lightB | Palm Strike | 3 | 3 | 10 | 36 | mid | +3 | -3 |
| lightC | Tail Whip | 7 | 8 | 8 | 52 | mid | +2 | -4 |
| heavy | King's Fist | 9 | 7 | 14 | 76 | mid | 0 | -7 |
| heavyFwd | Tail Lunge | 10 | 7 | 18 | 69 | mid | -5 | -12 |
| heavyUp | Rising Tail | 8 | 7 | 16 | 63 | mid | KD | -11 |
| crouchLight | Low Tail | 2 | 5 | 5 | 25 | low | +2 | -2 |
| crouchHeavy | Tail Sweep | 6 | 7 | 16 | 65 | low | KD | -11 |
| airLight | Air Kick | 3 | 10 | 6 | 42 | high | 0 | -6 |
| airHeavy | Falling Tail | 5 | 7 | 8 | 67 | high | +3 | -3 |
| specialN | Tail Strike | 9 | 7 | 14 | 82 | mid | -1 | -9 |
| specialF | Royal Advance | 9 | 7 | 14 | 92 | mid | KD | -7 |
| specialU | Rising Tail | 4 | 7 | 20 | 80 | mid | KD | -11 |
| grab | King's Grip | 5 | 5 | 16 | 110 | throw | throw | - |
| grabBack | Royal Toss | 5 | 5 | 16 | 110 | throw | throw | - |
| ko | Ko: Royal Fist (all stocks) | 15 | 6 | 26 | 85 | mid | KD | -14 |
| hatsu | Aura Synthesis (1 stock) | 0 | - | 34 | - | - | - | - |
| maxHatsu | Rage of the King (2 stock) | 9 | 24 | 28 | 55+55+55+250 | mid | KD | -28 |
