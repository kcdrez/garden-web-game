# Sim: what blocks each early buy (days 1–5), and the player-type spread today
**Date:** 2026-12-10 · **By:** simulator · **For:** KC, game designer, PM · **Asked by:** [intended path](../proposals/2026-12-10-intended-path.md) §5 item 1 (gap 0), with KC's scope change (Well options parked until the spread is rethought)
**Model:** the **built** game through `src/game/` (`content.ts` as is), with the midgame-coins bot and the 5 profiles from [well and unlock timing](2026-12-10-well-and-unlock-timing.md) (U1–U6 apply). Policy "cheapest next buy". 5 seeds, medians, 45 days.
**Reproduce:** `npm install`, then `npx tsx tools/progression/visit-shortfall.ts` (~45 s; `WO_TRACE=1` prints each visit of seed 1).

**Question:** for each profile in days 1–5, what held back the next plot (up to plot 7) and Soil 2 when a visit ended: coins, the builder, or 🍯/📖? And how far apart are the profiles today?

## Answer
**Coins block only on day 1. After that it's the builder and the research slot, and the research slot is the big one.** Regular players leave their first 3 visits with 0–6 🪙, then have 883 🪙 by day 2 morning and 15k by day 5 (#38's pile-up). Plots 5–6 then lose whole gaps because a visit ends with the builder on a cheap Well level. **Soil 2 (and plot 7 behind it) is late because the study slot goes to 🐝 Busy wings / Rich comb first.** Those levels cost 10–27 🍯 and Soil 2 costs 15 🍯 + 20 📖, so "cheapest study first" studies about 8 bee levels before Soil 2. If the bot studies Soil 2 first, a regular player starts it on **d1 22:53 instead of d4 12:23**, and plot 7 moves from d5 to d3.
**Spread today:** active is **3–9× regular** on every milestone except plot 12 (1.5×). Casual 2/day is **0.4–0.6×**, close to D19's 0.6. Once a day is 0.22–0.36×.

## Run 1: what each visit left blocked (share of visits in days 1–5, first visit excluded)
"builder: well" = the visit ended with the single builder on a Well level, so the plot waited until the next visit. "building" = the plot itself was being built.

| profile | plot 4 | plot 5 | plot 6 | plot 7 | Soil 2 (visits while not started) |
|---|---|---|---|---|---|
| racer | hive build 75% | **coins 78%** | coins 52 · well 26% | Soil 2 83% | **📖 46%** · slot: bee levels ~30% |
| active | building | well 45 · building 45% | coins 39 · well 28% | Soil 2 74% | **slot: bee levels / Water 1 ~75%** · Soil 1 studying 15% |
| regular | **coins 100%** | coins 50 · well 25% | **well 50%** · building 50% | **Soil 2 79%** | **slot: bee levels ~65%** (with 🍯 short on ~50%) · waiting for a bee level's 🍯 21% · Soil 1 / Water 1 16% |
| casual 2/day | **coins 100%** | well 41 · coins 29% | **well 50%** · building 50% | **Soil 2 100%** | **slot: bee levels ~65%** · Soil 1 / Water 1 20% |
| casual 1/day | **coins 100%** | coins 33 · well 33% | **well 100%** | (after day 5) | **slot: bee levels ~60%** · Soil 1 / Water 1 42% |

A regular player (seed 1), when leaving each visit: d1 12:24 6 🪙 · d1 17:49 0 🪙 · d1 23:01 0 🪙 · **d2 07:19 883 🪙** and the builder on a Well level · d2 12:29 1,668 🪙 · … · d3 07:10 5,567 🪙, plot 7 waits for Soil 2 and the slot holds Rich comb 3 · Soil 2 starts d4 06:56.

**Second research policy, "Soil 2 first" (Soil 1, then Soil 2, then cheapest):**

| profile | Soil 2: cheapest → Soil 2 first | plot 7 | what still blocks Soil 2 |
|---|---|---|---|
| racer | d1 21:10 → d1 21:20 | d1 22:10 → d1 22:35 | 📖 88% |
| active | d1 20:13 → **d1 14:10** | d1 22:10 → d1 18:43 | 📖 71% |
| regular | d4 12:23 → **d1 22:53** | d5 06:49 → **d3 12:25** | Soil 1 studying / 📖 (2 visits) |
| casual 2/day | d7 20:04 → **d2 19:53** | d8 19:42 → **d5 20:08** | same |
| casual 1/day | d13 06:44 → **d4 07:09** | d14 → **d10** | same |
Cost: Soil 2's 20 📖 come from harvests that would have been sold. Casual plots 5–6 slip about half a day to a day (1/day: plot 5 d5 → d6).

## The spread today: speed vs regular (regular's elapsed time ÷ the profile's; target active 1.3–1.5, casual ~0.6)
| milestone | racer | active | regular (start) | casual 2/day | once a day |
|---|---|---|---|---|---|
| Plot 4 · Soil 1 | 32 · 9.5 | 9.2 · 4.6 | d1 17:34 · d1 12:17 | 0.44 · 0.41 | 0.22 · 0.22 |
| First friend stays | 3.3 | 2.9 | d1 17:33 | 0.44 | 0.22 |
| Plot 5 · plot 6 | 5.8 · 5.6 | 9.1 · 5.9 | d2 12:29 · d2 23:04 | 0.61 · 0.55 | 0.31 · 0.28 |
| Soil 2 · plot 7 | 5.5 · 6.3 | 5.9 · 6.3 | d4 12:23 · d5 06:49 | 0.49 · 0.53 | 0.27 · 0.31 |
| Well 2 | 7.9 | 8.5 | d1 22:54 | 0.43 | 0.22 |
| Water 2 · Soil 3 · Water 3 | 3.4 · 5.5 · 5.3 | 5.3 · 3.8 · 3.7 | d4 · d9 · d9 | 0.49 · 0.54 · 0.51 | 0.27 · 0.28 · 0.27 |
| Plot 12 | 1.25 | **1.51** | d7 17:41 | **0.61** | 0.36 |
| Herbs 1 · pot 2 | 4.4 · 4.7 | 3.6 · 3.3 | d10 · d11 | 0.50 · 0.54 | 0.26 · 0.29 |
| Soil 4 · Herbs 2 · Water 4 | 3.6 · 3.5 · 3.5 | 3.2 · 3.0 · 3.1 | d19 · d20 · d19 | 0.42 · — · — | — (not by d45) |
With Soil 2 first: Soil 2 is racer 1.11 / active 2.22 / casual 0.43, and plot 7 is active 4.6. **Everything from Water 2 on is unchanged (active ~3×).**

## Surprises
1. **Coins stop mattering after the first night.** Every "coins" block is on day 1 (or the racer's minutes). From day 2, regular and casual players hold hundreds to thousands of 🪙 that they can't spend: the next plot waits on the builder or on Soil 2.
2. **The spread is set by the study slot and honey, not by coins or build times.** Plot 12, the one builder-bound milestone, already sits on target (active 1.51, casual 0.61). The research milestones sit at ~3× all through weeks 1–3.
3. **Cheap Well levels cost absent players a whole gap.** The builder is free again in 2–30 minutes, but a regular player isn't back for 5 hours. Active and racer players don't pay this.
4. **Ratios on elapsed hours blow up day-1 items** (plot 4: 32×) because the denominator is minutes. For day 1, "which visit" may be a fairer target than a ratio.

## Assumptions
- **V1** Blockers are read when the visit ends, after the bot has done what it can. Visits from days 1–5 count, the first excluded. Shares are of those visits per profile, pooled over 5 seeds.
- **V2** ("waiting for a bee level's 🍯" = the slot is free and Soil 2 is affordable, but the bot saves for the cheaper-ranked bee level.) Research: the bot's default is the cheapest open level (🍯 + 📖). The bee knob levels (D130, built) are the cheapest, so they come first. "Soil 2 first" is the second policy. **Real players' choice here decides the result, and the model can't say what they'll pick.**
- **V3** Milestones are the start of the build or study (as in unlock-timing). The first friend is the first letItStay. 📦 Boxes isn't bought (the bot can buy it now, behind a flag, but it isn't in this run).
- **V4** Not tested: ±20% on Soil 2's or the bee levels' costs. The finding is an ordering. It flips when Soil 2 is no longer dearer than the bee levels on offer.

## Options for the designer (proposals, not decisions)
- **Put Soil 2 ahead of the bee levels for cheapest-first players:** (a) Soil 2 cheaper than Busy wings / Rich comb 1 (it's 15 🍯 + 20 📖 against 10 🍯), or (b) open the bee knobs with Soil 2 instead of with the hive. Either should land Soil 2 on day 1–2 for regular players. I can test both.
- **The ~3× spread after Soil 2 is the next question** (honey and 📖 income per profile, Water 2 → Water 4). It shouldn't be tuned before KC sets the target.
- **For KC's spread rethink:** consider visit-count targets for day 1 and ratios from day 2 on.
- Well options (A / B / C′) are parked. `tools/progression/well-options.ts` is ready to rerun once the spread is decided.
