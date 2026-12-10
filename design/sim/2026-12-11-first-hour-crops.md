# Sim: first-hour crop picks (#49, open question #32)
**Date:** 2026-12-11 · **By:** simulator · **For:** game designer, PM, KC · **Source:** [crop-mix brief](../briefs/2026-12-10-crop-mix-pacing-review.md) (first-hour stage), KC feedback #49
**Model:** the **built** game (`src/game/`, `content.ts` as of `2b38663`; D35 start: 1 🪙, 24 💧, no seed). Fruit and herbs out unless said.
**Reproduce:** `npm install`, then `npx tsx tools/firsthour.ts` (~2 s; `npx tsx tools/firsthour.ts base` for one option; `VERBOSE=1` prints every rollout)

**Question:** in the first hour, per profile, which crops are ever the best pick, and when does each stop being one? Is lettuce dominated everywhere? Which numbers-only changes give every early crop a role?

## Answer
**Water, not coins, runs the first hour.** The 24 💧 tank is gone by **3–4 min for every profile**; after that the hour brings 20 💧 (+5 every 15 min), about 2½ pumpkins. Coins stop binding around **8 min** (first 🎃). From then on the only question is 🪙 per 💧, and that ranking is strict, so each early crop is best only while coins are short in the first session. **Lettuce is dominated everywhere** (the sunflower's exact twin in coins, plus honey). **The real top of hour 1 is the onion, not the pumpkin.** **No crop-number change I tried gives lettuce and carrot a lasting role;** each one only moves the dead pick. That's the "numbers can't do it" case in #32, so it goes to the game designer.

## Net 🪙 per 💧 (sell − seed), as built
🫜 3 · 🥬 4 · 🌻 4 (8 if fed to bees, at 1 🍯 = 5 🪙) · 🥕 4.3 · 🫛 6.5 · 🎃 8.9 · 🍈 9.0 · 🥔 10.0 · **🧅 12.6** (a "light" 1 h crop, start seed, 42 🪙)

## When each crop is the best pick (all profiles share the first 5 min)
| crop | best pick when | stops |
|---|---|---|
| 🫜 radish | the first plant (1 🪙) | ~0:10, never again except 1 💧 leftovers |
| 🥬 lettuce | never strictly: ties 🌻 at 2–4 🪙 (0:10–0:35) | dominated by 🌻 (same numbers + honey) |
| 🌻 sunflower | the 2–4 🪙 step; after the hive, the honey crop (8/💧 to bees) | sold for coins: never after 0:35 |
| 🥕 carrot | only while the tank lasts and coins are short (0:35–~3:00), as the fastest 5 🪙 crop for a tapper | 💧 binds: 🫛 makes the same 13 🪙 on 2 💧 |
| 🫛 peas | the 5 🪙 step, then 2 💧 leftovers all hour | — (small role) |
| 🎃 pumpkin | from 24 🪙 (~2:45); needed for the hive | once 42 🪙 and 10 💧: 🧅 beats it |
| 🧅 onion | from 42 🪙, for **every** profile that saves 10 💧 | not in hour 1 |

## Per profile (best of 4 named policies; garden value at 2:00 in 🪙)
| profile | water binds | 1st 🎃 · hive | planted 5–60 min | value: best · KC's ladder |
|---|---|---|---|---|
| stays and taps | 3:40 | 7:45 · 7:47 | 🫛4 🌻8 (honey), then waits | 359 · 244 |
| checks every 5 min | 3:40 | 10:00 · 10:02 | 🫛4 🌻8 | 359 · 244 |
| checks every 30 min | 3:40 | 30:00 · 1:30 | 🧅1 🫛1 | 548 · 548 |
| plays 10 min, leaves | 3:40 | 7:45 · 7:47 | 🌻2 | 346 · 346 |
Policies: *ladder* (priciest seed that fits now, KC's), *perWater* (best 🪙/💧 that fits now), *saver* (best 🪙/💧 you can afford, waits for the 💧), *perVisit* (best 🪙 per plot-minute to your next visit). perVisit (carrots, radishes) is last for every profile: plot time never binds. Rollouts (try each crop at each planting moment, play on) agree: after ~4 min most moments are "wait" or ties within 2 🪙. The crop barely matters because there's almost no water to choose with.

## Numbers-only options tested (garden value at 2:00, stay / 5 min / 30 min / leave)
| option | value | what happens |
|---|---|---|
| as built | 359 / 359 / 548 / 346 | above |
| **A** flat climb: radish sells 4→8, lettuce 6→10, carrot 18→30, peas 18→22 (net 7 · 8 · 8.3 · 8.5) | 508 / 508 / 464 / 410 | coins never bind, so everyone jumps to 🧅/🍈 sooner; the **hive slips to ~1:06** (coins go to onion seeds); early crops planted *less* |
| A, no onion (diagnostic) | — | the 🍈 melon takes the onion's place; same story |
| **L** lettuce seed 2→1, sells 6→8 (7/💧) | — | lettuce becomes the 1 💧 crop all hour, but beats peas (2 lettuces 14 > peas 13): **peas die instead** |
| **R** lettuce seed 2→1; carrot sells 18→20 | 430 / 430 / 551 / 331 | lettuce replaces the radish as the opener: **radish dies instead** |
| **W** start water 24→80 (not a crop number) | 1110 / 1108 / 952 / 952 | ~3× value; water binds later, but per-water still wins: 🧅 ×2 for all; no early-crop roles |

## Surprises
1. **The onion is the solved pick of the first hour**, not the pumpkin. It's a start seed at 42 🪙, "light" (×1.4 🪙 per 💧 vs its row), 12.6/💧 vs pumpkin 8.9. KC's pumpkin loop is the second-best plan. The 30-min checker, the only base bot that put its water into onions in hour 1, ends with the highest value (548 vs 359 for the stayer). In every option with more coins (A, W), every profile's best policy switches to onions.
2. Making early crops richer (A) speeds the jump to the top. Coins arrive faster, so the pumpkin and hive steps get skipped for onions. It does the opposite of what we want.
3. "Light" variants (peas, onion) beat their neighbours whenever water binds, which is all of hour 1. A "thirsty" crop is never the pick then.
4. 🍓 strawberry is a start seed too (68 🪙, 12 💧, then 33 🪙 every 5 min with no water). The bots never had 68 🪙 and 12 💧 at once, so it wasn't planted. By hand it's worth ~3× an onion per 💧 for a 5-minute checker. Worth a designer look: is "start" its intended unlock?

## Assumptions
A1 Every first session lasts ≥5 min (c5/c30 then visit on the mark, staying while something is ≤30 s away). A2 The leaver plays 0–10 min and 70–80 min. A3 Honey is wanted only for Bees 1 / Soil 1 / Water 1 (5 🍯 each); flowers go to bees until then. A4 Every policy grows a pumpkin first (hive gate); builds come after planting: the hive, then plots, never the well (its size never binds). A5 Value at 2:00 = coins + builds + seeds + 🍯×5 + crops in the ground at full price, water left = 0. Picks are judged on moments before 60:00. A6 One tap = 2 s. Deterministic: no random number touches money.

## Options for the designer (you and KC decide)
- **O1, try first (numbers):** bring the onion into line, so the top of hour 1 is the pumpkin → melon climb the rows intend. Either onion `[10 → 14 💧]` (≈9.0/💧, melon's rate) or onion unlocks later (Soil 1). It's a nerf to a long crop: D27 forbids nerfing short crops only, but check with KC. It doesn't save lettuce or carrot; it removes the solved pick.
- **O2:** remove the twins at no cost. Lettuce ≠ sunflower and carrot ≠ peas (R's numbers or similar), and accept they're **opening rungs** for the first ~3 min. That's KC's open question on #32: is retiring OK if they come back later (friends, line seeds)?
- **O3 (for the game designer, not numbers):** lasting roles for short crops need a second limit that binds after minute 5 (plot time, attention, a per-crop need). One resource can only make one ranking.
- **Don't:** flat-climb raises (A) or a bigger start tank (W) alone. Both make the jump to the top faster.

**Sensitivity:** the water finding holds at a start tank of 80 (W); it would take ~4× today's hour-1 water before plot time binds for a tapper (a stayer on carrots uses ~4 💧/min per plot). Onion stays on top unless its 🪙/💧 drops ~30%.
**Limits:** bots don't feel waiting or enjoy fast taps. KC's "5 things unlock really fast" is a feel the model can't score. The rollouts judge one choice with the policy playing on, not perfect play.
