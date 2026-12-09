# Sim: does the progression tree pace as intended?

> **Erratum (2026-12-09):** idle time here was credited to the day a wait started (casual week 1
> read over 100%), and herb pots were never replanted. Both are fixed in
> [2026-12-09-pacing-rerun.md](2026-12-09-pacing-rerun.md); the herb fix moves results here by ≤1 day.

**Date:** 2026-12-09 · **By:** simulator · **Source:** `design/progression/tech-tree.md` (draft 2026-12-09), transcribed into `tools/progression/data.ts` · **Model:** pre-build economy model (not the built game)
**Reproduce:** `npm install && npx tsx tools/progression/run.ts` (about 3–4 min; sections: `base | levers | rush | fixes | sens`)

## Answers in short
1. **Seed track:** a regular player who keeps ~⅓ of plots on seeds finishes on **day 55** (on target). A player who races it (~⅔ of plots) finishes in **33 days** (3/day) or **21 days** (12/day). Water-idle plots aren't the cause: they disappear after week 1. **Longer heads** slow every profile evenly. A honey cost hits casual players hardest.
2. **Milestones land late** at every check-in rate except active racers. At 3 a day: Bushes 10–16 (target 3), Water 13–24 (6), Herb pots 16 (7), Trees 21–42 (15). **Week-1 levels are 20 min–3 h, not 4–12 h.**
3. **Buildings are coin-limited for only ~2–4 days**, then limited by time and visits. For a 3/day player the builder sits idle **54–91% of week 1** (each level ends long before the next visit) and **19–33% of month 2**, mostly overnight.
4. **Honey is short in week 1 and piles up from month 2**; 📖 never binds. The verge gives 45–72% of honey from month 1. Flowers stay useful except for casual players, who stop planting them by month 3.
5. **No solved research order.** Rushing Field gives the most coins in all 4 profiles (a mild solved pick), but coins stop mattering after week 1. **Coins do run away:** income grows 10–70×, and the last builds cost 0.5–3.5 h of income.

## Profiles and policies
- **Profiles:** 1, 3, 5 and 12 check-ins a day over 07:00–23:00 (±20 min, seeded), an 8 h night away, 5-minute visits of 1-minute steps (day 0 opens with a 10-minute session 1).
- **Policies:** *cheapest* buys the cheapest level in each slot and seeds only plots water can't fill well · *planner* takes favourite knobs in turn, saves for each, ⅓ of plots on seeds · *racer* ⅔ of plots on seeds, research aims at milestone chapters.

## 1 + 2. Milestones and the seed track (day reached; target in header)
| profile · policy | Bushes (3) | Water (6) | Herb pots (7) | Trees (15) | all plants (30) | seed track (55–65) | builds / research done (70–85) |
|---|---|---|---|---|---|---|---|
| 1/day · planner | 43 | 65 | 41 | — | — | — | — / — |
| 1/day · racer | 29 | 36 | 43 | 58 | 62 | 72.5 | — / — |
| 3/day · cheapest | 13 | 16 | 59 | 36 | — | — (40 steps) | ~90 / — |
| 3/day · planner | 16 | 24 | 16 | 42 | 45 | **54.7** | ~90 / — |
| 3/day · racer | 10 | 13 | 16 | 21 | 24 | **32.7** | ~90 / — |
| 5/day · planner | 13 | 18 | 12 | 32 | 35 | 44.0 | 83.5 / 87 |
| 5/day · racer | 7 | 8 | 12 | 15 | 18 | 27.7 | 79 / 85 |
| 12/day · planner | 10 | 13 | 10 | 27 | 29 | 36.4 | 75.5 / 79.5 |
| 12/day · racer | 5 | 5 | 6 | 10 | 14 | 21.0 | 70 / 76 |

- **Seed steps by day 1/7/14/30** (target 6/25/45/75): 3/day planner 4/13/33/75; racer 6/33/57/99. 12/day racer 16/67/94/101.
- **The racer's finish = Trees + ~11 days.** The three tree chains (2 + 2 + 4 days of heads) come last. The 2,140 plot-hours of heads are only ~6 days of work on 12–17 plots, so **milestones set the track's length, not head totals.**
- **Water-idle plots:** share of plot-time left empty is 4–38% in week 1 for *cheapest*, 0–5% in week 2, and 0% in month 2. A player who seeds only spare plots stalls at ~40/101 steps.
- **Why milestones are late:**
  - A milestone at chapter level N needs at least N research *starts*, and one slot starts one level per visit. Soil 12 by day 3 needs 12 starts in a 3/day player's ~9 visits.
  - Honey binds research in week 1 (research waits on honey 15–58% of the time).
  - Herb pots is a single 300 🍯 + 300 📖 level, a saving wall. *cheapest* buyers skip it until day 40–59.
- **Week-1 timers** (levels started on days 6–8, median): builds 0.2–3 h, research 0.3–2.3 h (planner's 24 h builds are only Field 12+). 25 knobs spread levels thin: each is at level 2–4 by week 1 (20–60 min).
- **Onboarding:** the hive is up at the first return, but the first Relative comes one visit later (16 h at 3/day, 36 h at 1/day). The hive takes 10 min, then a flower must become honey before seeding opens, and each step waits for a visit.

### Q1 levers (racer; seed track done day: 1/day · 3/day · 5/day · 12/day)
| lever | 1/day | 3/day | 5/day | 12/day | 3/day planner |
|---|---|---|---|---|---|
| as drafted | 72.5 | 32.7 | 27.7 | 21.0 | 54.7 |
| heads ×1.5 | 76.5 | 40.3 | 33.0 | 28.4 | 59.0 |
| heads ×2 | 81.5 | 47.0 | 38.5 | 33.7 | 63.0 |
| heads ×3 | 87.5 | 56.7 | 52.0 | 47.4 | 78.7 |
| 15 🍯 per seeding | 86.5 | 38.7 | 30.3 | 22.4 | 56.7 |
| 40 🍯 per seeding | never | 42.0 | 34.5 | 25.5 | 62.7 |
| *new rule:* max 2 heads at once | never | 63.0 | 56.0 | 52.0 | — |

- **Honey per seeding is regressive.** It slows the casual player by +14 days (15 🍯), or they never finish (40 🍯), while the active player loses only 1–4 days, because honey is plentiful once the verge is up. Head length slows every profile about evenly.
- **Sensitivity:** heads ±20% move the racer's finish only 29.5–34.5 days, so the conclusion holds.

## 3. Builder: coins or time? (share of all time the slot sits idle, by reason)
| profile · policy | builder wk1 | builder mo2 | research wk1 | research mo2 |
|---|---|---|---|---|
| 1/day · cheapest | visit 100%, coins 7% | visit 91% | visit 71%, honey 14% | visit 91% |
| 3/day · cheapest | visit 91%, coins 5% | visit 19% | visit 73%, honey 15% | visit 19% |
| 3/day · planner | visit 54%, coins 34% | visit 33% | visit 54%, honey 33% | visit 29% |
| 3/day · racer | visit 60%, coins 38% | visit 22% | visit 46%, honey 29% | visit 36% |
| 12/day · cheapest | visit 53% | visit 8% | visit 55% | visit 10% |
*visit = the level finished and the slot waited for the next check-in. coins/honey = the slot was free at a visit but the wanted level was unaffordable.*
- **Coins:** stocks reach 0.15–0.8 M by day 30 and millions by day 60 (3/day). From week 2, 0–2% of visits find the wanted level unaffordable (3/day and up; 7–27% at 1/day). So month 2 is time-bound (D19 ✓), but by **visits**, not by level length.
- **Casual players can't finish:** each visit starts at most one level per slot, and the tree has 149 build and 161 research levels. A 1/day player completes 84–96 build and 73–86 research levels by day 90.
- 3/day players finish builds around day 90 (about day 83–85 without Field 12–17). 5/day players finish on days 79–84, and 12/day players on days 70–78.
- **A second slot (#8) was not modelled.** It would roughly double week-1 starts per visit; a "queue the next level" rule would remove most of the idle time.

## 4. Honey and 📖
- **Honey:** short in week 1 (above). From month 2, research waits on honey ≤7% of the time (20% for the 1/day racer). Stocks reach 1,000–4,300 🍯 by day 85 at 3/day and up.
- **📖:** binds only briefly (≤14% in week 1, active planner). Stocks reach 0.8–3k by day 85 at 3/day and up.
- **Verge share of honey** (3/day): about 0–54% in week 1, then 41–71% in month 1 and 38–63% in months 2–3.
- **Flowers:** players still plant 3–13 flowers a day for honey in month 3 at 3/day or more. **A casual player drops to 0 by month 3:** the 6 h jar plus a once-a-day visit covers the slow research pace.

## 5. Solved order and runaway
- **Build rushes** (buy the knob whenever it costs ≤3× the cheapest option):
  - **Field** gives the most coins by day 30 in all 4 profiles, +1–20% over no rush.
  - **Deep shaft first is never best** (−8 to −25%).
  - Builds-done day moves ≤1.5 days either way.
- **Research rushes** (racer): none beats no rush by more than 2.4 days on the seed track, in any profile. **No solved research pick.**
- **Runaway:** coins earned per day at days 7 → 85 are 5.4k → 383k (3/day planner) and 13.5k → 141k (3/day cheapest).
  - Cause: thrift (−45% water) × fair prices + mulch (+105%) × second picking (+30%) × compost (×1.5) × deep shaft (water ×5.5).
  - The last 10 builds cost **0.5–3.5 h of income** (trivial in coins, though still up to 36 h of time).
  - Research doesn't run away: its last levels cost 21–61 h of honey income.

## Surprises
- **Visits, not timers, pace this tree.** One start per slot per visit caps the 310 levels for players who check in less often, and short early levels waste the slot between visits.
- Milestones, not head time, set the seed track's length.
- Coins matter only for the first few days. Potatoes earn ~7k a day by day 3, against build costs in the tens to hundreds.
- A 300/300 single level (Herb pots) stalls players who save for one thing at a time.

## Suggested number changes (options for the designer; KC decides)
1. **Milestones by visit count:** soil 12 → 6, water 10 → 5, soil 30 → 15, herbs gate almanac 25 → 12, and Herb pots 300/300 → ~60/60.
   - Tested (thresholds ×0.5, racer): 3/day 6/12/12/16 and 5/day 4/7/7/10, close to 3/6/7/15. 12/day lands too early (1/4/4/4).
   - Under *planner* it backfires: it saves for Herb pots unless that level is cheaper.
2. **Seed track for racers:** heads ×1.5 (3/day racer 40, planner 59), or a new "max 2–3 heads at once" rule (52–63 days across 3–12/day).
   - Not a honey cost: it is regressive.
   - Or keep it as is and treat "~2 months" as the planner's pace.
3. **Fewer, longer levels** (*untested*): about half the max levels, each worth double. 4–12 h week-1 timers and a day 70–85 finish only fit if levels ≈ visits available.
   - Level times ×4 alone pushes everything past day 90.
   - To restore a coin sink, cap fair prices + mulch combined (e.g. +60%) or steepen late build cost_x.
   - Raising build costs alone (×10) barely changed anything (racer track 38.7 vs 32.7).

## Assumptions (for the designer)
- **Visits:** players act only at check-ins, in 5-min sessions. 2- and 10-min sessions change results by ≤1 day.
- **Seeding:** one head per plant at a time, steps in order; fruits and herbs seed in place; seeding opens on the first honey actually made.
- **Herbs:** a pot helps 4 plots (~10 with wide reach), rolled per planting, no overlap; herb picks aren't modelled (so Quick regrow does nothing); Strong herb applies once learned.
- **Plots:** fruits keep a plot for good, at most half the plots; a flower plot borders up to 3 veggie plots (pollinators); climbers are peas, beans and cucumber only.
- **Tricks:** self-sow ≈ ⅓ seed cost; cut-and-come-again is scored as +50% yield for +50% time.
- **Other knobs:** Seed tray has no effect (harvests are manual here); Field 12–17 is included ("without" in §3).
- **Coins:** players keep 5 🪙 per plot to replant. The D8 path forces the first pumpkin, and the hive is always the first build.
- **Not simulated:** shop reveal order, Market day, Good neighbor, neighbors.
- **Limits:** scripted policies, not people; nothing here measures fun or boredom. Numbers are fractional (the game rounds).

## Run time
235 runs of 90 days in ~3.5 min of compute (median 0.5–1 s a run; slowest 3.6 s at 12/day).
