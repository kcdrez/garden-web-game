# Sim: first-session choices (Revision 1: the three-crop tutorial)
**Date:** 2026-12-09 · **By:** simulator · **For:** game designer, PM, KC · **Source:** [first-session choices](../proposals/2026-12-09-first-session-choices.md), runs 1, 4, 6 and Revision 1 T1–T5 (runs 2, 3, 5, 7 dropped by the revision)
**Model:** the **built** game (`src/game/`, main at `e6ec7e0`; the fruit drink now goes through the game's own `giveDrink`). Revision 1 is patched **in the sim only**: three tutorial seeds, a gift sunflower, the hive opening on its bloom, peas on the 2-min row (3 💧 · 28 🪙 · seed 7).
**Reproduce:** `npm install`, then `npx tsx tools/firsthour.ts tutorial` (T1–T5, ~5 s) and `npx tsx tools/firsthour.ts fork base` / `fork B` / `fork A3` (runs 1, 6, 4). Add `TANK=36`, `GIFT_WATER=1` or `TUT_GREEDY=1` for the checks below.

## Answer
**T3 passes the fork test. T4 doesn't, and lettuce can go: option (b).** After the tutorial, the policies stay within 2–8% of each other and different profiles prefer different ones. But crop by crop the only real rule is "spend water well": carrot wins for no one, and taking lettuce out costs at most 2%. **One flow problem:** anyone present at the pumpkin harvest has 0 💧, so the gift sunflower waits ~8 min for the next batch. A bigger tank doesn't fix that. Giving the gift 1 💧 does.

## T1–T2: the tutorial (7 profiles; tutorial on the rails unless noted)
| | stays | every 5 min | every 30 min | hourly | regular (3 h) | casual |
|---|---|---|---|---|---|---|
| 🎃 planted | 2:05 | 2:05 | 2:05 | 2:05 | 2:05 | 2:05 |
| tutorial ends (gift) | 0:07 | 0:10 | 0:30 | 1:00 | 3:00 | 8:00 |
| 🪙 / 💧 at the end | 104 / **0** | 104 / **0** | 104 / 10 | 104 / 20 | 104 / 60 | 104 / 160 |
| gift planted | **0:15** | **0:15** | 0:30 | 1:00 | 3:00 | 8:00 |
- **The rails hit the target** (pumpkin at 2:05; the radish spammer at 1:43). The pumpkin pays for the hive (104–110 🪙 ≥ 90). Everyone who checks in every 30 min or less often finishes the tutorial **on a return**, as the designer hoped.
- **The gift stalls for anyone who's there at the harvest.** During the pumpkin's 5 minutes, a player on the rails plants every last 💧. **Tanks of 28, 30, 36, 40 and 48 all still end at 0 💧**: a bigger tank just gets planted. With **the gift arriving with 1 💧** (`GIFT_WATER=1`), it's planted at once, it blooms 20 s later, and the hive is done at 0:17 instead of 0:25.
- **Plots first (plots 2–4 before the pumpkin) stalls for 30–45 min.** 100 🪙 of plots costs the water the pumpkin needs, so it's planted at 0:45 (tank 24) or 0:30 (tank 28–40), and on time only at a tank of 48. If the player plants whatever fits instead of waiting for 8 💧 (`TUT_GREEDY=1`), a 5-min checker **never finishes the tutorial** on day 1.

## T3: the fork after the tutorial (value = D27; best and runner-up at 2 h / day 1)
| profile | best at 2 h | best at day 1 | policies within 15% (2 h / day 1, of 7) | hive first vs plots first, day 1 |
|---|---|---|---|---|
| stays 2 h | pumpkins only (+2%) | pumpkins only (+2%) | 5 / 7 | hive +4% |
| every 5 min | pumpkins only (+2%) | pumpkins only (+8%) | 7 / 7 | hive +4% |
| every 30 min | KC's ladder (+3%) | pumpkins only (+7%) | 6 / 7 | hive +2% |
| 10 min, back later | pumpkins only (+3%) | plots first (+1%) | 4 / 5 | plots +1% |
| hourly | plots first (+2%) | hive first (0%) | 3 / 7 | hive +3% |
| regular (3 h) | tie | plots first (0%) | 7 / 5 | plots +4% |
| casual | tie | plots first (0%) | 7 / 3 | plots +57% (one visit after the tutorial) |
- **Fork test: pass.** At day 1 the best is never more than 8% ahead of the next one, and the winner splits by profile: frequent players do best putting coins and water into pumpkins and the hive; anyone who's away for hours does best with plots first.
- **Hive first vs plots first is a real fork:** within 4% for every profile but the casual one. Hive first gets the hive at 0:25 (stayer) instead of 1:42.
- **Strawberry first trails by 3–12% and is best for no one** (the same result as D54).
- **Watch:** at day 1, "pumpkins only" leads by 2–8% for every frequent profile. It's inside the band, but it's the one policy that's always near the top. The other designs I tried change little: hive 60 🪙 or a 5-min build only moves the best plan by about 1%, and the same policies win.
- **A real flow trap:** the hive only shows up 20 s after the gift is planted. A player who replants first has already spent the hive's coins (on KC's ladder, the regular player gets the hive at 6:10 and loses 37% of day 1). Hive first only works if the player holds the coins, so the screen should show the hive coming (PM/artist).

## T4: what gets planted in the hour after the tutorial
- **Planted:** 🌻 (the gift, plus 3–8 for Bees 1 with hive first), 🫛, 🥬 and 🎃 for every profile that's there. 🥕 shows up only for the stay-and-tap rule, or as a cheap seed while saving for the hive.
- **Carrot vs peas doesn't split by profile.** The stayer's "here now" rule (carrot, radish) loses 14% at 2 h to "spend water well" (peas, lettuce). For checkers both rules end up planting peas, within 2%. Water is the limit, so the crop that makes the most per 💧 wins.
- **Lettuce:** yes, it's planted after the hive (16–44 times a day on every water-wise policy), so the designer's literal test says keep it, (a). **But taking it out (b) changes the best day-1 plan by −2% to +1.5% for every profile.** Hive first even gains about 3% for the 5- and 30-min checkers. It's planted as a 1-💧 filler that sells for 1 🪙 more than a sunflower, which is the "which is 1 better" pick the designer named.

## T5: R16, notes and friends a check-in after the hive
Hive first: hive done → notes open (sittings in between): stayer 0:25 → 1:47 (same 2-h sitting, as built today), every 5 min 0:25 → 1:50 (17), every 30 min 0:40 → 3:00 (5), hourly 1:10 → 5:00 (4), regular 3:10 → next day. **Holds as well as it does today.** Only a 2-hour stayer sees both in one sitting.

## The earlier runs that were kept
- **Run 1, as built:** both doors run through the pumpkin and plant the same crops. KC's ladder gets the hive at 0:21–2:10 (never on day 1 for the regular player). Honey first vs coins first are within 0–4% at 2 h (hourly: 21%).
- **Run 6, B (plot 4 build 2 min):** gives exactly the same numbers as peas alone. From minute ~4 water is the limit, so an earlier plot sits empty. "Hive or plot 4" isn't a decision with a payoff.
- **Run 4, peas on the 2-min row:** carrot vs peas doesn't split by profile (as in T4); nothing dies.
- **Across all runs:** if you try every crop at each planting moment from minute 3 on, most moments have 4–6 picks within 5% of the best at 2 h. That's true in baseline too. A single pick barely matters, which is why the ladder feels like the only signal: price is the one difference you can see.

## Surprises
1. Water, not coins or plots, decides session 1 from about minute 4. That's why most forks come out "close in value" and why plot or tank tweaks do little.
2. A bigger tank can't fix the gift stall, because players plant whatever water they hold.
3. Lettuce gets planted a lot and is still not needed.

## Assumptions (for the designer)
- Value is D27: 1 🍯 = 5 🪙, builds count at cost, crops still in the ground count at full price. Notes aren't collected: they don't open until 1:37 or later.
- Honey is only wanted for Bees 1, Soil 1 and Water 1. After that, flowers are sold.
- The bloom is emulated by counting the first ready sunflower as harvested. "Hive first" and "pumpkins only" keep the bloom for the hive and save its coins from the tutorial's end; "plots first" sells it.
- Every policy plants the gift first. The strawberry only appears under "strawberry first". Day 1 is 16 waking hours; sleep loses nothing.
- Regular and casual players have 2–6 visits, so their gaps are noisy (±20%).
- A **sim fix**: the drink step now uses the game's `giveDrink`. I didn't re-check the old S1 report against it (that would have needed the old code side by side).

## Options for the designer (you and KC decide)
- **Hand off Revision 1 as written:** hive 90 🪙 / 10 min, tank 24, peas 2 min · 3 💧 · 28 🪙 · seed 7. The sim doesn't support changing the hive numbers.
- **Gift water: the gift sunflower comes with 1 💧** `[PLACEHOLDER]` (or the gardener plants it). Raising the tank doesn't do this job.
- **Lettuce: (b), out of the starting seeds.** It costs ≤2% for every profile, and the sunflower carries the sell-or-bees choice on its own. That's KC's call.
- **Plots during the tutorial:** for the PM. Either the rails point at the pumpkin before plot 4, or accept a 30–45 min stall for players who buy plots first.
- **Watch "pumpkins only"** in the next crop-mix stage. It's the pick that's always near the top for frequent players.

**Limits:** bots don't feel the 8-minute gift stall, the moment of a bee arriving, or boredom. They only show when things happen and what they're worth.

## 2026-12-10: D64, only plot 2 open during the tutorial (PM check)
**Question:** with plots 3–4 closed until the first 🎃 is harvested (only plot 2, 10 🪙, open), does the plots-first stall go away, when do players finish the tutorial and the hive, and does T3's fork still pass?
**Answer:** yes, the stall is gone for every profile, with or without `TUT_GREEDY=1`: the pumpkin goes in at 2:04, so the tutorial and hive times match the rails. T3 still passes: at day 1 the best plan leads the next by 4% at most.
Setup: D63 peas (2 min · 3 💧 · 28 🪙 · seed 7), lettuce out (D61), gift 🌻 with 1 💧, tank 24, hive 90 🪙 / 10 min. Option `T-p2` against the control `T-b` (plots 2–4 open).

| profile | 🎃 planted, plots first (T-b → T-p2) | greedy (T-b → T-p2) | tutorial ends | hive done |
|---|---|---|---|---|
| stays 2 h | 0:45 → **0:02** | 3:00 → **0:02** | 0:07 | 0:17 |
| every 5 min | 0:45 → **0:02** | never → **0:02** | 0:10 | 0:20 |
| every 30 min | 1:00 → **0:02** | 1:00 → **0:02** | 0:30 | 0:40 |
| 10 min, back later | 1:11 → **0:02** | 1:11 → **0:02** | 0:07 | 0:17 |
| hourly | 2:00 → **0:02** | 2:00 → **0:02** | 1:00 | 1:10 |
| regular (3 h) | 6:00 → **0:02** | 6:00 → **0:02** | 3:00 | 3:10 |
| casual | never → **0:02** | never → **0:02** | 8:00 | 8:10 |
Tutorial and hive times are for honey first after the tutorial, and they're the same for rails, spam (🎃 at 1:43) and plots first. The rails end the tutorial with **134 🪙** instead of 104, because the coins no longer go on plots 3–4.

**T3 fork (day 1, best vs next):** stays 2 h: pumpkins only +1% · every 5 min: pumpkins +4% · every 30 min: pumpkins +4% · 10 min, back later: KC's ladder +0% · hourly: pumpkins +2% · regular: hive first +0% · casual: plots first +0%. **Pass** (T-b had a top lead of 9%). Policies within 15% at day 1: 7/7/7/3/7/4/3.
- **Hive first vs plots first** at day 1: hive first is ahead by 6% (stays), 3% (5 min), 2% (30 min), 3% (hourly) and 6% (regular). For the casual player plots first is ahead by 73% (one visit after the tutorial, as before). The regular player flips from plots +4% to hive +6%.
- **Side effect: the ladder's flow trap eases for some players.** KC's ladder (priciest seed) still has the hive's coins when the bloom arrives. The 10-min-then-later player now gets the hive at 0:17 instead of 7:10, and the ladder is best for them at day 1. The regular player on the ladder still gets it at 6:10, so showing the hive coming is still needed.
- **Watch "pumpkins only":** it's best at day 1 for 4 of 7 profiles (by 1–4%), the same as under T-b.

**Assumption:** "only plot 2" means at most 2 plots owned until the first 🎃 is harvested. After that, plots 3–4 open on the normal unlock rules. Run: `GIFT_WATER=1 npx tsx tools/firsthour.ts tutorial T-p2`, and add `TUT_GREEDY=1` for the greedy run (about 2 s each).
