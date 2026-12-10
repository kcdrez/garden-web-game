# Sim: the endless garden, option A (the plot ladder keeps going past plot 12) (D135, #12)
**Date:** 2026-12-10 · **By:** simulator · **For:** KC, game designer, PM · **Source:** [endless-garden proposal](../proposals/2026-12-10-endless-garden.md), "What the simulator should test" 1, 2, 3 and 5 (4, B's area kinds, skipped).
**Model:** the **built** game through `src/game/` (via `midgame-coins.ts`'s bot), with D80's coins (trees 2,400–12,000, Soil 5 / Water 5 / Herbs 3 at 28,000 🪙) and D99's plots 2–12. The grid grows to 40 tiles in-process only. Days 0–90, casual / regular / active, policies *cheapest* and *plotsFirst*, 4 seeds per cell (medians).
**Reproduce:** `npm install`, then `npx tsx tools/progression/endless-garden.ts` (~3 min; `EG_LADDER=x1.3` for one ladder, `EG_SEEDS`, `EG_DAYS`).

## Answer
1. **Any multiplier fixes #38's pile-up, and ×1.3 fits best.** Coins held on day 60 fall from ~270k (today) to 20k–80k, and coins are a choice on 42–100% of visits in days 14–60 (today: 0–31%). ×1.3 is the only ladder that keeps a plot every ~7–11 days through day 90. ×1.5 slows to 17–26 days a plot in month 3, and ×2 stops at plot 19.
2. **The Well is the wall: extra plots add no income.** Earnings on days 30–60 stay at ~7k–12k 🪙 a day on every ladder, the same as with 12 plots. Active players leave 58–79% of their plots empty after a visit because the Well is dry (today: 35%). The Well tops out at level 12 by day 11–26, so coins and the builder alternate only in week 2–3, then it's plots only.
3. **More land goes to short crops, and taps climb.** Casual players' share of ≥ 2 h crops falls from 90–100% to 0–64%. Taps per visit rise by about ×1.5–2 for casual and regular players (28 → 45–70), and active players go from 11 to 19–35.

## 1. When plots 13–30 are bought (cheapest; day, median; — = not by day 90)
| ladder · profile | 13 | 15 | 18 | 20 | 24 | 26 | plots d35/60/90 | days between plots d30–60 · d60–90 |
|---|---|---|---|---|---|---|---|---|
| ×1.3 casual | 12.5 | 15.5 | 26 | 29.5 | 36 | 69 | 22/24/27 | 2 · 9 |
| ×1.3 regular | 7.2 | 11.7 | 20 | 27 | 52 | 67 | 22/25/27 | 7 · 10 |
| ×1.3 active | 5.0 | 8.4 | 17 | 22 | 57 | 74 | 22/24/27 | 11 · 11 |
| ×1.5 casual | 12.5 | 16.5 | 25.5 | 29.5 | — | — | 20/21/23 | ≥30 · 17 |
| ×1.5 regular | 7.2 | 13.2 | 20 | 45 | — | — | 18/21/23 | 7 · 17 |
| ×1.5 active | 5.0 | 10.2 | 22 | 48 | — | — | 18/21/22 | 7 · 20 |
| ×2 (all) | 6–12.5 | 15–19 | 55–60 | — | — | — | 15–17/17–18/19 | 11+ · 25+ |

Prices for plots 13–30 (rounded; plot 12 is 1,800): ×1.3 runs 2.3k … 15k (plot 20) … 42k (24) … 200k (30). ×1.5 runs 2.7k … 46k (20) … 235k (24). ×2 runs 3.6k … 460k (20).

## 2. Coins (cheapest; plotsFirst in brackets)
| ladder | coin choice d14–60 (cas / reg / act) | 🪙 held d35 | 🪙 held d60 | earned/day d30–60 |
|---|---|---|---|---|
| today (12 plots) | 0 / 14 / 31% | 172k / 101k / 46k | 268k / 296k / 260k | 10k / 12k / 10k |
| ×1.3 | 42 / 86 / 100% (60 / 89 / 100) | 35k / 31k / 34k | 70k / 36k / 38k (25k / 19k / 7k) | 10k / 11k / 8k |
| ×1.5 | 42 / 88 / 100% (76 / 96 / 100) | 35k / 44k / 22k | 57k / 79k / 29k | 9k / 12k / 9k |
| ×2 | 38 / 91 / 86% (87 / 100 / 100) | 57k / 31k / 17k | 129k / 63k / 17k | 10k / 12k / 10k |
- Under ×1.3, cheapest players hold 114k–135k again by day 90 (casual, regular) because plot 27 costs 92k, and that's saving, not a pile.

## 3. Water, the builder, the studies
- **Empty plots after a visit, d14–60 (the Well dry):** casual 2–6% on every ladder (the 12 h refill fills them). Regular 19–45% (today 9%), active 58–79% (today 35%), and nearly all of it is a dry Well. Casual players are limited by the Well's size, active players by its refill rate.
- **Builder:** Well 12 lands on days 11–26, and after that every builder job is a plot. Cheapest players switch between plot and Well jobs only 1–3.5 times in days 14–90 (D53 wants them to alternate).
- **The 28k studies (Q5):** cheapest players alternate, P…SSS…P, but late: regular Water 5 on day 23 → 30–40, Herbs 3 on day 29 → 33–44; active Soil 5 on day 17 → 22–36. **plotsFirst never buys a study within 90 days on any ladder.** The plot is always the visible next buy, so the 28k is never saved.

## Surprises
1. **A plot past 12 is a dead buy for income.** Water inflow, not land, sets earnings, so land is a pure coin sink plus extra taps. It works for #38 only as a sink.
2. **The bot fills extra plots with tiny crops** (radish, lettuce) to use every plot, so long crops lose share. A person might leave plots empty instead. It's a bot artifact in size, but it shows the pull: more plots than water rewards short crops, which works against D27.
3. **The pile-up baseline moved.** The [D80 sim](2026-12-09-midgame-coins.md)'s 11k / 44k / 33k came from candidate R's dearer plots and Wells, which aren't built. On today's build, R at k2 with 28k studies gives 130k / 39k / 23k on day 35, and built + D80 gives 172k / 101k / 46k. I compare against the second.

## Assumptions
- E1: plot n ≥ 13 costs 1,800 × m^(n−12), rounded to 100 (under 10k) or 500. Build time is 24 h, then 30 h, then 36 h (the proposal's).
- E2: the grid is 4 wide and new rows sit below. The right half stays behind 🌱 Soil 2, as today. Pots stay on the first 12 tiles. The Well stops at level 12 (2,325 💧) as built.
- E3: plotsFirst always saves for the next plot before anything else. It's the worst case for Q5, not a likely player.
- E4: "empty for water" means an owned plot is empty after the visit and the Well holds less than the cheapest unlocked crop.
- E5: "earned" means harvest value in 🪙 at 12 per water-equivalent (as `midgame-coins.ts`): sales plus honey and notes.
- E6: 4 seeds per cell (it was 12 in earlier runs). The orderings between ladders are stable, but single cells move ±2 days.

## Options for the designer and KC (you decide)
1. **Recommended: ×1.3 from plot 13**, and it doesn't work alone: **the Well (or water lore) has to keep growing with land.** Otherwise new plots are empty decoration. Two options: (a) Well levels 13+ on the same ×1.3 ladder, raising refill, not only size; (b) each new fenced area brings its own water (a rain barrel per area, which fits B's area kinds). The sim can test either.
2. ×1.3's month-2 gap (2–11 days) is near the 3–5-day target, but it's slower for active players. ×1.2 or ×1.25 would bring active players closer. ×1.5 and ×2 miss month 3 (17–25+ days between plots).
3. For Q5: if plots-first players matter, either keep a study visible on the same "next" list as the plot, or accept that some players skip the 28k studies.

**Limits:** the bot doesn't feel a growing garden's pride, or how annoying an empty plot is. It plants every free plot even when that's a chore, so the taps it reports are an upper bound. The size of the water wall is solid, because income is the same on every ladder.
