# Sim rerun: revised targets, queue C, milestones, brakes, mixed lengths

**Date:** 2026-12-09 · **By:** simulator · **Source:** tree as in `tools/progression/data.ts`, targets from `design/progression/target-audit.md`, queue rules from `design/proposals/2026-12-09-queue-and-currencies.md` · **Model:** pre-build economy model, not the built game
**Reproduce:** `npm install && npx tsx tools/progression/run.ts rerun` (~18 min; sections `q1 q2 q3 q4 q5 best` also run alone, 1–5 min each)
**Profiles:** 1/3/5/12 visits a day, plus tapers (casual 2→1, regular 5→4→3→2.5, active 12→10→8). 120-day runs. Milestone, seed and spread figures are medians of 3 seeds.

## Answers
1. **Queue C** cuts month-2 idle for regulars from ~60% to 5–8% (A: ~25%). Casual idle barely moves (94% → 84–90%). **C doesn't land in the band:** casual stays ~0.45× (target 0.6), because regulars gain too. Active is 1.34–1.36× on the seed track (in band) but 1.7–1.9× on levels.
2. **Milestones ×0.6 or ×0.5 with C:** 3/day lands at 6–8 / 7–10 / 10–11 / 14–32 / 26–30 (target 3/5/8/14/25). **12/day still gets four milestones by day 4 either way.** ×0.5 and ×0.6 differ by ≤2 days.
3. **Seed track:** Heirloom + tree heads ×2 puts regular at **58–61** and casual planner at **88–94**, both on target. **Active racers reach only ~30 (target ≥40)** with any soft brake.
4. **Mixed lengths:** cut casual builder idle 94% → 44% and nearly double casual levels (108 → 206 by day 60). For regulars C does more (8% vs 21% idle). Both together leave 2–4% idle. Research in week 1 stays ~97% idle in every case: it waits on honey.
5. **Currency pulls (placeholder):** without them, honey and notes get 0–5% of harvests from month 2 (dead choices). With them, notes get 21–51% and honey 9–21% for regulars. Honey is weak for active racers (4–7%), and the casual planner routes 95–100% to coins.

## Q1. Queue: idle slot time, month 2 (builder / research)
| profile · planner | none | A per slot | C one pin | levels by d60 none/A/C |
|---|---|---|---|---|
| casual 1/day | 94 / 94% | 67 / 86% | 84 / 90% | 108 / 160 / 140 |
| regular 3/day | 58 / 60% | 25 / 26% | 8 / 5% | 196 / 240 / 277 |
| regular 5/day | 17 / 13% | 1 / 0% | 4 / 1% | 277 / 295 / 293 |
| active 12/day | 12 / 10% | 1 / 0% | 3 / 1% | 275 / 289 / 287 |
| regular taper | 35 / 35% | 5 / 1% | 9 / 8% | 252 / 289 / 283 |
- **Week 1 is 70–100% idle under every queue.** The queue opens with the hive, early levels last minutes, and research waits on honey.
- **Spread** (speed vs regular, as days-to-150-levels · seed track; band: casual 0.6, active 1.3–1.5):

| queue | casual (planner/racer) | active (planner/racer) |
|---|---|---|
| none | 0.61·— / 0.39·0.51 | 1.97·1.64 / 2.36·1.62 |
| A | 0.74·0.66 / 0.37·0.48 | 2.75·1.72 / 1.79·1.42 |
| C | 0.41·0.47 / 0.35·0.45 | 1.69·1.34 / 1.88·1.36 |
- The ratios carry ±0.2 noise: the regular planner, used as the reference, swings ±15 days between seeds.

## Q2. Milestones (seed at hive, Herb pots 60/60, queue C; days B/W/H/T/Wide, target 3/5/8/14/25)
| profile | drafted | ×0.6 planner | ×0.6 racer | ×0.5 racer |
|---|---|---|---|---|
| casual 1/day | 24/31/36/53/116 | 25/30/32/57/52 | 17/21/23/36/66 | 15/24/23/32/67 |
| regular 3/day | 12/14/16/23/47 | 8/10/11/32/30 | 6/7/10/14/26 | 5/8/8/11/27 |
| regular 5/day | 6/8/11/15/33 | 6/7/8/18/16 | 4/5/7/9/20 | 3/8/8/9/22 |
| active 12/day | 2/3/6/11/24 | 3/4/5/16/15 | 2/3/3/4/16 | 1/4/4/6/18 |
- **Why no threshold works:** milestones count research *starts*, and starts scale with visits, so 12/day always arrives about 3–4× sooner. Bushes on day 3 at 3/day would need ~7 research starts in ~9 visits while honey is short.
- **Seeding at the hive alone changes nothing.** The hive takes 10 min, but a visit lasts 5, so seeding still opens a visit later (first Relative at 16 h at 3/day). With a **3-min hive** it lands on the first return: 8.4 h at 3/day, 12 h for casual.
- **New plants in month 1:** 13–18 days out of 30 at 3/day, so about every other day (target: daily). Active racers have every plant by day 9.
- **Visits with something done + new + to start:** 52–90% in week 1. In month 2 it's 0–28% for 3/day and up, because once the seed track ends nothing counts as new. Casual: 60–80%.

## Q3. Seed track: soft racer brakes (on ×0.6 + C; days to finish)
| brake | casual planner / racer | regular planner / racer | active racer |
|---|---|---|---|
| none | 80 / 50 | 53 / 26 | 18 |
| Heirloom + tree ×1.5 | 88 / 53 | 59 / 29 | 24 |
| Heirloom + tree ×2 | **94 / 63** | **61 / 35** | **30** |
| tree only ×2 | 86 / 57 | 61 / 33 | 24 |
| Heirloom only ×2 | 91 / 59 | 57 / 32 | 30 |
- **Brakes slow planners about as much as racers.** Both finish on Heirlooms and trees. Racers bunch on milestones, not heads.

## Q4. Mixed lengths (planner; builder / research idle in month 2)
| profile | plain | mixed | C | mixed + C |
|---|---|---|---|---|
| casual 1/day | 94 / 94% | 44 / 83% | 84 / 90% | 42 / 77% |
| regular 3/day | 58 / 60% | 21 / 29% | 8 / 5% | 2 / 4% |
| active 12/day | 12 / 10% | 7 / 8% | 3 / 1% | 1 / 2% |
- **Spread with mixed lengths:** casual 0.48–0.51 (no closer to 0.6). Mixed + C compresses active planners to 1.07–1.21×, below the band.

## Q5. Share of harvests routed 🪙/🍯/📖 (best setting, month 3)
| profile · policy | pulls off | pulls on |
|---|---|---|
| casual planner / racer | 78/9/13 · 90/9/1 | 100/0/0 · 54/22/24 |
| regular 3/day planner / racer | 97/3/0 · 96/3/1 | 54/21/26 · 46/15/39 |
| active 12/day planner / racer | 99/0/0 · 100/0/0 | 56/10/34 · 59/4/37 |
- **Stocks still pile up with the pulls on** (📖 50k–320k by day 90). The catalogs grow ×1.15 per item, so the shares come from my placeholder prices. Read this as "a pull keeps a route alive", not a tuning.

## Best combined setting (suggestion; designer decides)
**Seeding opens at the hive · hive 10 → 3 min · Herb pots 60/60 · milestones and chapter gates ×0.6 · queue C · Heirloom + tree heads ×2**
| profile | milestones B/W/H/T/Wide | all plants | seed track |
|---|---|---|---|
| casual 1/day planner / racer | 23/28/30/55/50 · 21/24/26/38/68 | 62 · 45 | **94 · 63** |
| regular 3/day planner / racer | 8/12/13/24/22 · 7/8/9/12/28 | 30 · 18 | **58 · 33** |
| regular taper planner | 6/6/7/25/23 | 31 | **60** |
| active 12/day planner / racer | 3/4/5/14/13 · 2/3/3/4/17 | 19 · 9 | 46 · **29** |
- **On target:** the regular seed track (58–60), the casual seed track (94), casual all plants (62), the first Relative on the first return, and active vs regular on the seed track (1.14–1.29×).
- **Off target:**
  - Casual all milestones by day 55–68 (target 30).
  - Casual levels spread 0.36–0.48×.
  - Active racers reach everything except Wide reach by day 4 and finish the seed track around day 29.
  - Something new in month 2 is rare.
- **Sensitivity** (seed track; regular planner · casual planner · active racer):

| change | result | vs best (58 · 93 · 29) |
|---|---|---|
| milestones ±20% | 54–55 · 94 · 25–29 | small shift |
| brake ±20% | 54–65 · 87–98 | brake is the dial for regular and casual |
| no queue | 82 · 102 · 25 | **queue C is worth ~24 days to regulars** |
| mixed lengths added | 49 · 80 | faster all round |
| no Field 12–17 | 65 | |
| verge jar 6 → 24 h | casual mixed (one run never finished) | not a casual fix |
| other jitter seeds | 57–74 for the regular planner | policy noise |

## Surprises
- **The 10-min hive outlasts a 5-min visit**, so "seeding at the hive" only works with a hive under ~5 min, or one that finishes while the player is away.
- **Milestone thresholds can't separate 3/day from 12/day.** Both are counted in visits. *Untested option:* make the milestone level itself a long timer (~1 day), so a clock sets a floor.
- **Queue C helps the 3/day player most and the casual player least.** One pin a day protects one slot for one night. A helps casuals more (160 vs 140 levels).
- **Two policy and model artifacts, fixed for this rerun:**
  - Routing to the largest relative shortfall starved research for good: a 30k build hid a 2-note gap. Rerun runs use "fill an idle slot first"; the old sections don't.
  - Late herbs (chives, dill) were locked out when all pots were full. Pots now swap.

## Assumptions (for the designer)
- **Queue:**
  - Opens with the hive. The player queues at the end of a visit, only if a slot would go idle before the next visit (the player knows when they'll be back).
  - C pins the slot that would idle longest. Paid when queued, depth 1, no seed heads.
- **Mixed lengths:** any start can be a ~1 h, ~4 h or "until 07:30 tomorrow" variant with proportional value. The slot keeps working the same knob, finishing as many levels as fit (paid up front) or stopping mid-level with progress kept. The player picks the shortest variant that lasts until the next visit.
- **Pulls:** decorations 5,000 🪙, crafts 60 🍯, journal 60 📖, each item ×1.15. They open on day 14 and are bought from what's left after the next wanted level `[PLACEHOLDER: all simulator numbers]`.
- **Brakes:** a "tree step" is any step of apple, cherry or lemon, plus the Relative steps that unlock them.
- **Milestones:** ×0.6 also scales the chapter gates (water 5 → 3, market 15 → 9, herbs 25 → 15).
- **Spread** = speed ratio vs regular 3/day with the same policy (regular taper for the taper profiles): days to start 150 of the 310 levels, and days to finish the seed track.
- **Errata (earlier report):**
  - Idle time was credited to the day each wait began, so casual week 1 read 107%. Waits are now split by day.
  - The herb-pot lock-out moved earlier results by ≤1 day.
- **Limits:** scripted policies, not people. The planner is noisy (±15 days on the seed track between seeds). Nothing here measures fun.

## Options for the designer
1. Keep **C**. If the casual band matters more than the pin's choice, step up to **A**.
2. **Hive ≤ 3 min**, so the first Relative arrives on the first return.
3. **Milestones ×0.6 + Herb pots 60/60:** good for 3–5/day. To hold back 12/day, put part of each milestone on a timer (untested).
4. **Heirloom + tree heads ×2.** Accept active racers at ~30 days, or revisit after a time-gated milestone test.
5. **Casual milestones by day 30 isn't reachable with these levers.** Mixed lengths (casual levels ×1.9) is the strongest lever tested.
6. Give honey a cheaper or more distinct late pull. Notes already hold.
