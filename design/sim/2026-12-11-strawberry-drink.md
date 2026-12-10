# Sim: S1 "a drink for every berry", regrow 15 or 5, and the hive price
**Date:** 2026-12-11 · **By:** simulator · **For:** game designer, PM, KC · **Source:** [first-hour crops proposal](../proposals/2026-12-11-first-hour-crops.md), follow-up S1 and its three sim questions
**Model:** the **built** game (`src/game/`, `content.ts` at `e4fbb81`: onion 14 💧, lettuce 7, carrot 20). The drink rule, strawberry numbers and hive price are patched **in the sim only**.
**Reproduce:** `npm install`, then `npx tsx tools/firsthour.ts S1` (hour 1) and `DAY=1 npx tsx tools/firsthour.ts S1` (day 1), ~10 s each. Sensitivity: `DRINK=4` or `HIVE_COST=94` in front of a single option, e.g. `DRINK=4 DAY=1 npx tsx tools/firsthour.ts S1-d5-s34`.

## Answer
**Go on S1, with a drink of 5 💧 (not 6), regrow 15 min, seed 34 and hive 90.** At 6 💧 nobody's best plan includes a strawberry: it loses 6–20% in every profile. At 5 💧 it ties for the 30-min and hourly checkers and is best for nobody. 4 💧 makes it the solved pick again, so 5 is the floor. Hive 95 doesn't work (it's 1 🪙 short, see 3); 90 does, but only for a player who builds before replanting.

## 1. Drink 6 or 5: planted by someone, best for no one? (day 1, 16 waking hours)
Best strawberry plan ÷ best plan without one (regrow 15, pick 47, seed 34). Above 1.05 = solved pick; 0.95–1.05 = a real choice.
| profile | best without 🍓 | no drink (old) | drink 7 | **6** | **5** | 4 |
|---|---|---|---|---|---|---|
| checks every 5 min (upper bound) | 3,547 | 3.75× | 0.70 | 0.80 | 0.93 | 1.11 |
| checks every 30 min | 3,262 | 2.24× | 0.75 | 0.83 | **0.99** | 1.19 |
| active: hourly | 3,136 | 1.30× | 0.68 | 0.94 | 0.94 | 1.03 |
| regular: every 3 h | 1,667 | 1.13× | 0.80 | 0.80 | 0.80 | 0.80 |
| casual: start, then +8 h | 492 | never planted | — | — | — | — |
- **The drink removes the free fill.** The old 2–4× edge is gone at any drink of 5 or more. "A 🍓 on every spare plot" is now the worst fruit plan for the regular player (516 vs 1,667).
- **At 5 💧** (47 🪙 per drink = 9.4 🪙/💧): between pumpkin/onion/melon (8.9–9.0) and the day's top crop, potato (10.0). Rollouts call the strawberry a co-best pick at 0:30 for the 30-min checker, and it's never a strict win.
- **At 6 💧** (7.8 🪙/💧, below every day-1 crop): no rollout ever picks it. That's the "cute but never best" risk the proposal named.
- Regular and casual: one strawberry, picked once per visit, can't pay back its seed. With 2–6 visits a day it's not their crop under any drink. (The regular profile is noisy, ±15%.)

**For every fruit, at the rule's half of the regrow row's water:** 🍓 7.8 · 🫐 8.4 · 🍇 8.4 · 🍒 8.9 · 🍎 9.1 · 🍋 9.4 🪙/💧. Each one lands 6–8% under a crop on its own row (net of seed). So the rule is consistent, but none of the later fruits can be tested here: they need Soil 3+ and aren't reachable on day 1.

## 2. With a drink, 15-min or 5-min regrow? (day 1, seed 34; same ratio as above)
| profile | regrow 15 · pick 47 · drink 6 | regrow 15 · drink 5 | regrow 5 · pick 33 · drink 4 (rule) | regrow 5 · drink 3 |
|---|---|---|---|---|
| every 5 min | 0.80 | 0.93 | 0.86 | **1.08** |
| every 30 min | 0.83 | 0.99 | 0.92 | **1.05** |
| hourly | 0.94 | 0.94 | 0.89 | 0.91 |
**15 min is better.** Anyone who checks every 15 min or less often picks once per visit either way, so the bigger pick (47) is pure gain for them. With the 5-min regrow, each 💧 of drink is a 25% step, and the rule's 4 💧 sits one 💧 from solved. With 15 min, the steps are finer (6 → 5 → 4), so it can be tuned. It also fits the "patient" identity. A 5-min checker who fills spare plots with strawberries has them waiting for water for 10–13 plant-hours a day. Whatever the cue looks like, it'll be seen a lot (artist: it must not read as sad).

## 3. Seed 34, hive 95 or 90: does a priciest-seed player get the hive on time?
Hive opens at (h:mm). "Non-climber" = the best-🪙-per-💧 saver. Seed 34, drink 6. Hour-1 profiles above the line, day-1 profiles below.
| profile | non-climber | priciest seed, replants first (100 / 95 / 90) | priciest seed, builds first: 100 | 95 | **90** |
|---|---|---|---|---|---|
| stays and taps | 0:08 | 0:11 | 0:11 | 0:11 | **0:06** |
| every 5 min | 0:10 | 0:15 | 0:15 | 0:15 | **0:10** |
| every 30 min | 0:30 | 1:30 | 1:30 | 1:30 | **0:30** |
| plays 10 min, leaves | 0:08 | 1:10 | 1:10 | 1:10 | **0:06** |
| hourly | 2:00 | 2:00 | 2:00 | 2:00 | **1:00** |
| regular, every 3 h | 6:00 | none on day 1 | 6:00 | 6:00 | **3:00** |
- **95 changes nothing.** The first pumpkin sells for 95, and the climber has 0 🪙 besides. The game refuses a build that leaves 0 🪙 with an empty plot ("Keep enough coins for a seed first!"). Any price up to **94** works; 90 leaves 5 🪙 of slack, as the designer guessed.
- **At 90, a climber who taps the hive when it lights up gets it at the same time as a non-climber or earlier**, in every profile.
- **A climber who replants first is late at any of the three prices.** The replant (a 🎃 for 24, or now a 🍈 melon for 60) eats the hive money. Seed 34 takes the strawberry out of that trap (the 10-min leaver now gets a hive at all: 1:10 vs never), but **the melon steps in** for the 30-min checker, who builds 1 h late. The 🍈 is now the priciest start seed it can water. It's not a coin loss (that player's 2-hour value is the highest, 455 vs 355); the bees just come later.

## Surprises
1. Hive 95 fails by exactly 1 🪙, because of the "keep a seed" guard. Tuning a price to one policy's coin count is as fragile as the designer warned.
2. Drink 6 and drink 5 give the hourly player the same value: their water isn't the limit, plot time and visits are. Only the 5- and 30-min checkers feel the drink.
3. Replanting before building, not the price, is what delays a climber's hive. That's a rails/UX question for the PM (for example, the hive is lit the moment the first pumpkin sells).

## Erratum ([first-hour Option A re-check](2026-12-11-first-hour-option-a.md))
That report offered "hive 100 → 95" as enough for the faster climb. It isn't: I missed the build guard that keeps 1 🪙 for a seed. The price needs to be 94 or lower (90 recommended), and it only helps a player who builds before replanting.

## Assumptions
- C1: The drink is a separate 2-s tap, and every policy waters a waiting fruit first whenever the tank has enough. A smarter player could skip low-value drinks, so the bots slightly undervalue fruit. That's one more reason 5 is the floor.
- C2: A fruit still in the ground at the end counts as one pick, as in B2. Water left counts 0. Honey counts 5 🪙.
- C3: Day 1 = 16 waking hours. Sleep isn't modelled (nothing is lost overnight), and neither is research past Bees/Soil/Water 1. The friends' 2 💧 watering isn't exercised (no friends on day 1).
- C4: New policies: *berries* (a 🍓 on every free plot it can plant, else the saver) and *ladderB* (priciest seed, but builds the hive the moment it's affordable). The plain *ladder* replants first, as before.
- C5: Hour 1 shows nothing new: no profile can afford 34 🪙 plus 12 💧 before 0:30, so the strawberry only shows up on day 1.

## Recommendation for sign-off (you and KC decide)
**Go:** S1 for the strawberry at **regrow 15 min · pick 47 · drink 5 💧 · seed 34**. **Hive 100 → 90.** Later fruits keep the rule (half the regrow row's water) as `[PLACEHOLDER]` until a later-stage sim can reach them. Strawberry 5 is a named exception for its early neighbours, not a new rule.
**Fallback:** if play shows the strawberry is what everyone plants, go to **drink 6** (best for no one, 6–20% behind). Never go below 5 (at 4 it's solved again, 1.03–1.19×). If KC prefers the hive at 100, accept that climbers get it late and hand the build-before-replant cue to the PM.
**Limits:** bots don't feel the pleasure of a friend that stays, or the chore of a second tap. They can't say whether a tie at 0.94–0.99 is "planted" by people. That's a playtest question.
