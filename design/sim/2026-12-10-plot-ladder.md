# Sim: the plot ladder (#56)
**Date:** 2026-12-10 · **By:** simulator · **For:** game designer, PM, KC · **Source:** [care and plots proposal](../proposals/2026-12-10-care-and-plots.md), "Simulator run for #56"
**Model:** the **built** game (`src/game/` at `9548345`) with the built tutorial (D62/D64), days 0–7, via `tools/progression/midgame-coins.ts`'s bot. Only `PLOT_UNLOCKS` is patched, in the sim. 5 seeds, medians.
**Reproduce:** `npm install`, then `npx tsx tools/progression/plot-ladder.ts` (~20 s). Add `PL_IDLE_S=180` for the linger check, or `PL_LADDER=proposal` for one ladder.

**Question:** does the proposed ladder (`10s · 1m · 3m · 10m · 30m | 1h … 16h`, 10 → 1,800 🪙) pace plots 2–12 better than today's, without delaying the Hive, Well 1 or the day-7 garden? Is a 2m/5m variant better?

## Answer
**Take the proposal (2) over the variant (3), but the session targets for plots 5–6 can't be met by any ladder.** The proposal fixes the price dip and gives plot 3 a job: every profile plants while its 1 minute runs and sees it finish. It keeps the Hive (+45 s) and the day-7 garden. It fails the "within one session" test for plots 5–6, as today does. After the tutorial, session 1 has about 115–140 🪙. That pays for the Hive and one plot, or for three plots, never both. The variant's 2-minute plot 3 is still building when the Hive opens, and a player who doesn't wait gets the Hive 1 hour (hourly) to 12 hours (daily) later.

## The proposal, per profile (when each plot is bought, which check-in, and what it waited on)
| plot | 5-min checker | hourly | daily (07:00, 20:00) | plots-first (hourly) |
|---|---|---|---|---|
| 2 (10s) | 1:13 · s1 | 1:13 · s1 | 1:13 · s1 | 1:11 · s1 |
| 3 (1m) | 7:14 · s1 | 7:14 · s1 | 7:14 · s1 | 7:10 · s1 |
| 4 (3m) | 20:02 · s5 · builder | 1:09 h · s2 · builder | day 2 07:07 · s3 · coins+builder | 8:10 · s1 |
| 5 (10m) | day 1 12:25 · s66 · **coins 4.8 h** | day 1 10:45 · s5 · coins+builder | day 3 07:00 · s5 · coins | 1:52 h · s3 · builder, coins |
| 6 (30m) | day 1 13:55 · coins | day 1 13:56 · s8 · coins | day 4 07:08 · builder | day 1 10:08 · s4 |
| 7 (1h) | day 1 19:55 · Soil 2 | day 1 19:49 · Soil 2 | day 5 06:44 · Soil 2 | day 2 06:52 · Soil 2 |
| 8–10 | day 1 · day 5 · day 5 · coins | day 2 · day 3 · day 5 · coins | days 6–8 · builder | days 2–3 · coins |
| 11–12 | day 8 · not by day 8 | day 6 · day 8 | not bought | day 4 · day 5 |
Times under 2 h count from the first tap (07:00, day 1). "s5" = 5th check-in. Plots 8–12 are the same in all three ladders.
- **Who is short of what:** the 5-minute and hourly players are short of **coins** from plot 5 on. The daily player is short of **builder time** (one long job per visit). Plots-first waits on Soil 2 at the fence, as intended.
- **Plot 4 (3m) is "start it before you leave".** It's bought as the last tap of a visit (5-min, plots-first) or on a return. Only hourly and daily players plant while it builds. Plot 3 (1m) is the one players watch: 5/5 runs, every profile.

## Hive, Wells, Soil 2: today → proposal (hive-first players; plots-first on its own row)
| profile | Hive | Well 1 | Wells 2 / 3 / 4 | Soil 2 | plots day 1 / 3 / 7 |
|---|---|---|---|---|---|
| 5-min | 0:17 → 0:18 | day 1 11:24 → **08:47** | same or up to 1 h earlier | 19:25 → 18:25 | 8/8/10 → 8/8/10 |
| hourly | 0:17 → 0:18 | 11:12 → **08:54** | 1–2.5 h earlier | 15:46 → 17:24 | 7/9/11 → 7/9/11 |
| daily | 0:17 → 0:18 | day 3 07:01 → **day 2 07:12** | about 11 h earlier | day 4 → day 4 | 3/6/9 → 3/5/9 |
| plots-first | day 1 12:21 → **13:05 (+44 m)** | 10:22 → **11:12 (+50 m)** | about 1 h later | 19:42 → 20:28 | 8/11/12 → **6**/10/12 |
- **The 10-minute builds:** the Hive goes first for hive-first players (it opens at the gift's bloom). After it, **Well 2 (60 🪙) now goes before plot 5 (70)**; today plot 5 (40) went first. With the Hive as just another buy (cheapest first), the order is Well 2 > plot 5 > Hive under the proposal. **The scripted order follows price**, so the sim can't call any of the three solved. What it can measure is whether all three are open and affordable at once: under the proposal that happens for hourly and daily players who return with coins (3 of 3), and never under today's ladder (0–1).
- **Builder idle share** (check-ins 1→2 / 2→3 / days 1, 3, 7), today → proposal: 5-min 94/0/69/99/15 → 85/0/68/82/33 · hourly 84/100/77/49/66 → 83/95/77/49/40 · daily 99/100/99/97/50 → same · plots-first 83/47/69/50/48 → 94/100/64/67/64. No ladder fills the builder: from day 3, the 5-min and hourly players are short of coins, not builder time.

## D9 and D18
- **D9 (session 1 ends dry with timers running):** holds on water in every run. Session 1 ends at 0 💧 with 2–4 free plots. The only timer running is the **builder**: no crop is growing when the player leaves (true today too). Coins left: today 20, proposal 25, variant 115 (the hive isn't started).
- **D18:** Well 1 is never a session-1 build, and the plots stay the quick early builds. Holds for all three ladders.
- **Plots-first runs dry before the Hive** under every ladder (water out in session 1; the Hive lands about 5–6 h in). The proposal makes it 44 min later: plots 5 and 6 cost 180 🪙 instead of 120.

## Pass criteria
| test | today | proposal (2) | variant (3) |
|---|---|---|---|
| every step after the tutorial ≥ 1 min, planted during | ✗ 20s/45s: 0/5 plant during plot 3 | ✓ plot 3 5/5; plot 4 mostly built while away | ✓ plot 3 planted 5/5 but **finish seen 0/5** |
| bought within one session of its row (5-min, hourly) | ✗ plots 5–6 | ✗ plots 5–6, later than today (5-min plot 5: 1:45 h → 5.4 h) | ✗ same as (2) |
| Hive / Well 1 ≤ 10 min later than today | — | ✓ hive-first · ✗ plots-first (+44 / +50 m) · ✗ hourly cheapest-first Well 1 (+35 m) | ✗ Hive hourly **+59 m**, daily **+12.5 h**; plots-first +44 m |
| plots at day 7 within one of today | — | ✓ all | ✓ all |
| no price dips | ✗ (40 < 60) | ✓ | ✓ |
- **"If (2) fails only on coins, try prices" (probe, plot 5 at 55 🪙, below the Wells' 60):** plot 5 returns to today's time (5-min 1:45 h, hourly 1:52 h) and goes before Well 2 again. But Well 1 moves 33 min later for the 5-min checker, and the plots-first Hive is still +42 min. The early coins are zero-sum, so prices alone can't put plot 5 in session 1 while the Hive goes there too.
- **Sensitivity:** the variant's Hive failure depends on how long a player lingers. If they wait 3 minutes for a build (`PL_IDLE_S=180`), the variant's Hive lands at 0:19 for hive-first players and passes. The proposal's results don't move. Plot 5's price against the Wells' 60 is a threshold: anything above 60 puts it behind two Wells for a cheapest-first player.

## Surprises
- No session-1 purse can pay for "Hive + plots 3–5": after the tutorial a player has about 115–140 🪙; the rows assume about 230.
- The 5-minute checker owns fewer plots than the hourly one at day 7 (10 vs 11). The bot plants only crops that finish before its next check-in, so it earns fewer coins per 💧 (D27).

## Assumptions (the designer may want to check)
P1 Session 1: the player stays until the gift sunflower is planted, then leaves when nothing finishes within 60 s. · P2 "Daily" = 07:00 and 20:00 (casual); hourly and daily check-ins jitter ±20 min; the 5-min checker is exact; awake 07:00–23:00. · P3 Policies: hive-first (the existing bot: builds the Hive the moment it opens, other buys cheapest-first, saves for the first one it can't take yet); cheapest-all (the Hive is one more 90 🪙 buy); plots-first (the next plot before anything else). · P4 Session targets are my reading of the table: plots 3–5 in session 1, plot 6 by check-in 2, plot 7 by day 2, plots 11–12 in days 3–7. · P5 Pots as D52 (modelled in the bot). · P6 Bot fix: a plot held by the tutorial is no longer listed for sale (before, the bot saved coins for it).

## Options for the designer (KC decides)
1. **Take (2) as written, and change the row labels instead of the numbers:** plot 4 "start it before you leave", plot 5 "first return", plot 6 "day 1 afternoon". This is the simplest option, and it's my lean.
2. (2) with **plot 5 at 55**: plot 5 comes back to today's timing, but Well 1 lands a little later for the 5-min checker. Use this if plot 5 before the Wells matters more than the Well.
3. If plots-first's 44 minutes matter: plot 6 at 90 (5 + 6 = 145 instead of 180). Not simulated; I'd run it before deciding.
4. Not the variant (3), unless play shows players wait 2 minutes for a plot in session 1.

The model can't tell whether a 1-minute plot feels noticed or a 3-minute one feels like a wait: that's for play.
