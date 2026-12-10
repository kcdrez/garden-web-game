# Sim: the pairing leg (D129)
**Date:** 2026-12-10 · **By:** simulator · **For:** game designer, PM, KC · **Source:** [pairing leg proposal](../proposals/2026-12-10-pairing-leg.md), "Simulator runs that would confirm it" (D129)
**Model:** the **built** game's economy (`src/game/` via `bplus-giftsize.ts`'s bot: well, plots, crops, research; no friends), days 0–60, casual (2/day) / regular (4/day) / active (hourly), 12 seeds, medians. The leg itself isn't built, so its timers are applied by hand on top.
**Reproduce:** `npm install`, then `npx tsx tools/progression/pairing-leg.ts` (~40 s).

## Answer
1. **Hybrid crop (1 h · 💧64 · 380): pass.** It's never the best plant for casual or regular players, and only rarely for active ones (3% of check-ins). From week 2, water is what runs out (92–100% of check-ins), and at 5.9 🪙 per 💧 the hybrid is the worst crop per water. The fallbacks aren't needed.
2. **Leg timeline: pass for a player who keeps eagerly** (day 7–10 / 21–24 / 50–54). It fails for a player who keeps one plant at a time: no rooted hybrid by day 60.
3. **S3's route split: fail.** The plot route wins in 12 of 12 seeds for every profile, every start day and every Meadow speed tried (1.25× / 1.5× / 2×, even 0.75×). The reason is that once water binds, a plot is worth almost nothing, while a kept plant's gifts are worth 32–64 💧-eq a day.

## 1. Hybrid crop, days 14–60
At each check-in: fill the plots with the water in hand (best mix, each crop ready by the next check-in). "Picked" means the best fill uses ≥1 hybrid if seeds were unlimited. "+🪙" is what one hybrid seed adds over the best shop fill (median / max).
| numbers | crop set | casual | regular | active |
|---|---|---|---|---|
| proposal 💧64 · 380 | built (no cucumber) | 0% · +0/0 | 2% · +0/95 | 3% · +0/200 |
| proposal | all veggies (cucumber, garlic…) | 0% | 0% | 3% · +0/200 |
| fallback 💧80 | all veggies | 0% | 0% | 3% · +0/200 |
| fallback sells 320 | all veggies | 0% | 0% | 3% · +0/140 |
- **Per unit, net of seed:** cucumber 528 🪙/h · 7.3 per 💧; melon 180 · 9.0; corn 143 · 9.5; potato 100 · 10.0; **hybrid 380 · 5.9** (with a free seed). It's sideways as designed: second per hour, last per water.
- **Backdrop:** water binds at 100% of casual and regular check-ins and 92% of active ones. Median 💧 per plot on arrival: casual 33, regular 20, active 7. The active player's 3% are check-ins with water to spare.
- At one seed per 12 h pairing, planting the hybrid adds a median **+0 🪙** over the best shop fill: its seed is worth more kept than sold. That fits "sell or keep".

## 2. Leg timeline (day, median; targets ~8 / ~22 / ~50)
| profile | Keep opens | 1st same-kind pairing | 1st hybrid pairing | crop ready | 1st rooted hybrid |
|---|---|---|---|---|---|
| casual, eager | 2.5 | 10.0 | 24.1 | 25.5 | 54.0 |
| regular, eager | 1.2 | 8.2 | 22.5 | 23.2 | 51.4 |
| active, eager | 0.2 | 7.2 | 21.3 | 22.0 | 50.1 |
| casual, one at a time | 2.5 | 17.0 | 38.5 | 39.5 | after day 60 |
| regular, one at a time | 1.2 | 15.4 | 36.5 | 37.2 | after day 60 |
| active, one at a time | 0.2 | 14.3 | 35.3 | 36.1 | after day 60 |
- "Eager" keeps 2 radishes when Keep opens and a pumpkin at the next check-in, so it uses 3 plots on day 1–3. A casual player has about 5 plots then. "One at a time" keeps one plant in a plot until it roots.
- The days come from the stage times, not the economy. Every day a player waits to keep pushes the whole leg back by a day.

## 3. S3: one seedling, plot vs Meadow (value by day 60, 💧-eq; upkeep 1 💧/h once rooted)
| profile · seedling | plot route (gifts in plot − plot's worth) | Meadow 1.25× / 1.5× / 2× | 1.5× + ½ gifts from Grown | 1× + ½ gifts all along | 1.5× + full gifts |
|---|---|---|---|---|---|
| casual · pumpkin d22 | 1744 (1064 − 0) | 454 / 260 / 0 | 876 | 1212 | **1996** |
| regular · pumpkin d22 | 1918 (1344 − 24) | 454 / 260 / 0 | 932 | 1352 | **2276** |
| active · pumpkin d22 | 1670 (1344 − 338) | 454 / 260 / 0 | 932 | 1352 | **2276** |
| regular · radish d8 | 2104 (336 − 0) | 1714 / 1660 / 1520 | 1840 | 1936 | **2188** |
- **The plot route wins 12/12 in every column except the last.** With full gifts, the Meadow wins 12/12 instead. Day-30 starts and the other profiles read the same.
- **Why:** a plot's marginal worth per day (best fill with P plots minus P − 1) is casual 0–1, regular 0–11, active 10–21 💧-eq. Gifts are 32–64. Plots bind only in the first ~4 days, before any seedling exists.

## Surprises
- **At the design upkeep (4 💧/h), a rooted plant drinks more than its gifts are worth** (96 against 48–64 💧-eq a day). Both routes go negative by day 60, so rooting *sooner* costs. That isn't this question, but it tilts any route choice. The test's 1 💧/h doesn't have this problem.

## Assumptions
L1 The built game is the backdrop (12 plots by about day 7, well flow 24–40/h), not D29's tree. · L2 The "all veggies" set adds every veggie in `content.ts` (cucumber, tomato, garlic…), because the built game keeps them locked. · L3 One harvest per plot per check-in (the bot doesn't stay to replant). The hybrid seed is free. · L4 Keep opens with notes (Soil 1 or Water 1 learned, D32). Rooted plants stay awake, and the clearing holds one pairing. · L5 A gift is 0.8 h of well flow every 12 h (the build), at every stage and in both routes. · L6 Value stops at day 60. The model doesn't count rooting sooner (earlier line seeds and pairings), the Meadow's look, or the bigger well of D29.

## Options for the designer (KC decides)
1. **Hybrid crop: no change.** Keep 1 h · 💧64 · 380.
2. **Timeline:** no change. If one-at-a-time keepers matter, the lever is a third kept plant early, not the times.
3. **S3, to make it a real split (pick one, then rerun):**
   - (a) **Meadow-raised plants give full gifts; the price is 1.5× time to Rooted.** Gifts are then about equal, and the trade is "a free plot" against "roots 10½ days sooner". This is my lean. It needs a value on rooting sooner, which the model doesn't have yet.
   - (b) **Meadow at 1× stages with half gifts all along.** This is closest on value (the plot route still wins by 150–700), and nothing new to explain.
   - (c) **Keep S3 as drafted, as a "feel" choice:** the plot route is the money pick, and the Meadow is for "my plots are full". Say so to KC, because it isn't the "neither is solved" the proposal promised.
