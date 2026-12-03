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
