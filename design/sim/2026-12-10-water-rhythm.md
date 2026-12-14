# Sim: the first day's water rhythm (#90 option B): which numbers to build
**Date:** 2026-12-10 · **By:** Simon · **For:** Devin (build), Desmond, Paige, KC · **Source:** [goals and ramp, Part 1 §1.7 and Part 2 B](../proposals/2026-12-10-goals-and-ramp.md), [ramp sim](2026-12-10-ramp.md)
**Model:** the **built** game on main at a221ac0 (E: gift 16, start 30) with the schedule added in the sim only. Bots and policies are ramp.ts's.
**Reproduce:** `npm install`, then `npx tsx tools/rhythm.ts` (every scheme, ~50 s). `npx tsx tools/rhythm.ts rec` gives per-pair detail, `npx tsx tools/rhythm.ts supply` the away table, `OFFSETS=1,3,6,… AMOUNT=4 npx tsx tools/rhythm.ts cand` tries any schedule, and `npx tsx tools/progression/dry-well-d171.ts` runs D171 check 1.

## Answer
**Build this:** from the gardener's gift, **+4 💧 at 1, 3, 6, 9, 14, 22, 34, 50 and 70 min**, then **+10 💧 every 30 min** until 💧 Water 1 (which stays +12 every 30 m). It passes R3 in **6/8** policy pairs (the reference gets 2/8) and R3b in **6/8**. It never gives less water than today at any minute, and the per-water player leaves at **8 / 18 / 23 / 42 / 79 min**.
**Don't hand over to today's 15-minute batches.** That brings back the endless racer (session 1 lasts 3.3 h, R3b 0/8). Water 1 matters exactly as much as it does today. The only misses left belong to the saver policy, and they're about water, not coins.
**Update for #91 (story B, D176):** with the retimed tutorial and story B, the gift-anchored schedule drops to R3 4/8. See [the last section](#core-loop-91-options-a-and-b), which changes the pick if both get built.

## Session 1 (8 policy pairs; patience x = 1 / 2 / 5 / 10 / 20 min)
| | today | reference (+5 at 1, 3, 6, 10, 16, 24, 36, 52, 72) | **recommended** |
|---|---|---|---|
| leave, per-water · cheapest | 9 / 9 / 17 / 17 / ∞ | 8 / 25 / 25 / 45 / 112 | **8 / 18 / 23 / 42 / 79** |
| leave, tapper · Hive first | 10 / 10 / 10 / 32 / ∞ | 11 / 11 / 26 / 44 / 80 | 11 / 11 / 24 / 30 / 78 |
| R3 restated (x 2…20 ≥ 4 m apart) · R3b racer 60–90 m | 0/8 · 0/8 | 2/8 · 4/8 | **6/8 · 6/8** |
| R5 (an action within 2x at the leave), x 1/2/5/10 | 0/4/5/6 | 5/3/7/6 | **5/7/8/6** |
| R1 restated: no cliff · counting waits from 1 m | 0/8 · 4/8 | 0/8 · 6/8 | 2/8 · **6/8** |
| R2 median wait, gift +10–20 / 20–40 / 40–60 (≤ 5 / ≤ 10 / 10–20) | 9 / 13 / 13 m ✗ | 2 / 10 / 14 m | **3 / 10 / 15 m ✓** (4/8 pairs) |
| longest stretch with nothing new (x ∞, 2 h) | 50 m | 1.0 h | 1.0 h ✗ |
Idle waits climb (per-water, record waits after the gift): today `33s 3m 4m 13m`, recommended `33s 2m 3m 6m 7m 16m 28m`.
- **R1's strict misses are all at the gift:** a 33 s sunflower wait, then a 2–8 m wait. Counting from 1 m, only the savers break it.
- **Both pairs that fail are savers.** A saver waits for the onion's 14 💧 (four drops), so x 5, 10 and 20 leave together. That's the policy, not the rhythm.

## ±20% (item 1): 11 variants per schedule
| variant | reference R3 · R3b | recommended R3 · R3b |
|---|---|---|
| as written | 2 · 4 | 6 · 6 |
| every gap −20% / +20% | 4 · 2 / 4 · 2 | **2 · 5** / 6 · 2 |
| every drop −20% / +20% | 2 · 6 / 2 · 2 | 6 · 6 / 6 · 4 |
| 6 random jitters (each gap ×0.8–1.2) | 6 6 6 5 6 6 · 2 4 4 6 6 6 | 6 6 3 5 5 6 · 4 6 6 6 6 6 |
- **The exact minute is knife-edge for bots.** The reference counted from the gift (every drop 13 s earlier than ramp.ts's minute 9) falls from 6/8 to 2/8, because x 2 and x 5 merge on one pea harvest. The shape is robust: the recommendation holds ≥ 5/8 in 9 of 11 variants.
- **The fragile direction is more water early** (gaps −20%: x 5 and x 10 merge at 36 m). Gaps +20% keep R3, but the racer runs to 92 m, and the water falls 4 💧 behind today from 2 h on. Drops −20% also fall behind today (16/h). **Keep the +10 every 30 m tail fixed** whatever the drops do.

## The hand-over (item 2)
| after the schedule | racer session 1 | R3 · R3b | Water 1 lands (regular · active) | days 2–3 💧 planted, regular |
|---|---|---|---|---|
| **+10 every 30 m (rec)** | **1.3 h** | 6/8 · 6/8 | 10.9 h · 3.9 h (today 11.2 · 4.4) | 576 / 574 |
| today's +5 every 15 m | 3.3 h | 0/8 · 0/8 | 10.9 · 4.9 | 576 / 572 |
| +7 every 20 m | 3.2 h | 0/8 · 0/8 | 10.9 · 3.9 | 576 / 574 |
- **Water 1 still matters as much as it does today.** With its batch removed, a regular plants 481 / 472 on days 2–3 instead of 576 / 574 (−17%). Today it's 480 / 472, the same. It's still a step up (20 → 24 💧/h), but now only in size: the rhythm stays 30 m. If Desmond wants it to feel "bigger and rarer" again, that belongs to #82 (it wasn't tested here).
- Water 1 never lands before the schedule ends (earliest 3.3 h, against 78 m), so nothing is cut short. Water 2 lands as today (regular 27 h vs 31 h, active 7.6 h vs 7.5 h).
- **D171 check 1 passes:** Boxes open on day 1 for **0/10** active and 0/10 regular seeds (its own tool, with start 50 as an upper bound on the schedule's extra water). The ramp bots' racer, which isn't in that check, reaches Soil 3 on day 1 in 10/24 runs (today 6/24). Paige may want to watch that.

## Away players (item 3): never less; slightly more
| hours of play | 0.25 | 0.5 | 1 | 2 | 4 | 8 | 12 |
|---|---|---|---|---|---|---|---|
| today (💧 delivered, uncapped) | 51 | 56 | 66 | 86 | 126 | 206 | 286 |
| recommended | 58 | 70 | 78 | 92 | 132 | 212 | 292 |
- **Never behind at any minute** from the gift through 24 h. The closest it gets is +1 at 1.8 h, and it's +6 from 1.5 h on (+36 💧 in the first 70 min after the gift; today gives 25). Both run at 20/h after that, so anyone away 8 h or more finds the same full tank (160).
- In play, water planted over days 1–3 is **+0.7% casual, +10% once a day, +1.5% regular, +1.0% active and racer** compared with today. No profile gets less.

## Coin cliff (item 4), on top of the recommendation
| lever | R3 · R3b | saver · Hive first, x 1…20 | regular Soil 1 · R6 day 1 |
|---|---|---|---|
| Hive 90 (as built) | 6 · 6 | 8 / 8 / 8 / 16 / 16 | 3.9 h · 21% |
| Hive 75 | 6 · 6 | 8 / 8 / 8 / 24 / 46 | 3.9 h · 26% |
| Hive 60 | 6 · 6 | 8 / 8 / 8 / 24 / 24 | **1.4 h** · 18% |
| the gift brings 30 🪙 | 6 · 7 | 8 / 8 / 8 / 24 / 24 | 3.9 h · 15% |
| **Hive 75 + the gift brings 15 🪙** | **7 · 7** | 8 / 8 / 8 / 24 / 24 | 3.9 h · 16% |
Coin levers split the Hive-first saver's late exits (16 → 24 m), but none fixes x 5: that saver is waiting for water. Hive 60 pulls Soil 1 (notes) into session 1 for regulars, which is a lot of new on day 1.

## R6 unlock moves (item 5): fill the gap, but the rung can't be afforded
R6 under the recommendation is unchanged from today (regular 21% day 1 / 65% days 2–3, once a day 0% / 0%).
- **Corn from the start (95 🪙, 30 💧):** a regular's "no rung" misses go 39 → 0, but they come back as water or coin misses: 29% / 68%. Casual days 2–3 drop 67 → 58% (coins go to corn).
- **Garlic 12 h from the start (280 🪙, 55 💧):** the once-a-day player still gets 0%. Their misses move from "nothing that long" to "can't afford it". Regular day 1 drops to 22%.
- So opening crops earlier isn't enough on its own. The 12–48 h rung needs a price a day-1 player can pay, and the bots never save for a send-off (a known limit: R6 is a low bound).

## Surprises
1. **A 13-second shift flipped R3 from 6/8 to 2/8 for the reference.** Bots replant the instant water lands, so drop times interact with the pea's 2 minutes. Real players won't be this exact. Read R3 as "the shape works", not as a precise count.
2. **Smaller drops (+4) end the racer more reliably than +5.** With +5, Soil 1 landing kept the cheapest-build racer on to 110 m.
3. **The coin cliff is mostly a water cliff for savers.**

## Assumptions (for Desmond)
- **A14** Drops are counted from the gift. Before the gift, the well runs as today (+5 every 15 m from the start); the bots' gift lands at 7:47, before any batch. Only tutorials longer than 15 min would see a difference (untested).
- **A15** R3 restated, as I read it: x 1 ≤ x 2; x 2, 5, 10 and 20 in order, each ≥ 4 min after the last. R3b: x 20 leaves between 60 and 90 m. R1 waits under 30 s don't count.
- A10–A13 (patience, stay rung, firsts, R6) are as in the ramp sim. The schedule is a sim-only add-on; nothing in `src/` was touched.

## For Devin (proposed; Desmond and KC decide)
- **Rhythm:** at the gift, drops of +4 💧 at 1, 3, 6, 9, 14, 22, 34, 50 and 70 min. Then +10 💧 every 30 min, counted from the last drop. Water 1, 3 and 5 are unchanged and take over when learned.
- **Computed on read, like today:** a player who comes back later finds every drop that came due, up to the tank's size.
- **Options for Desmond:** Hive 75 + 15 🪙 in the gift (R3 7/8; small). Priced R6 rungs belong to a later run. **Correction to Part 2 B's score:** the ramp run's "4/8" was the old R3. Under the restated R3, ladder2 counted from minute 9 of play scores 6/8 on today's main, and the same drops counted from the gift score 2/8 (surprise 1).

**Limits:** bots don't get bored, enjoy the drops, or read a "next water" timer as the well getting worse. Nothing here says whether the rhythm feels good. Only play can.

## Core loop (#91): options A and B
**Question (Desmond's [core-loop proposal](../proposals/2026-12-10-core-loop.md) §1.5):** with the retimed tutorial (radish 4 s → plot 2 10 s → carrot 30 s at 2 💧 → plot 3 in the tutorial, 1½ m → pumpkin 5 m) and story B (the Almanac on day 2, and the first ready plant after the Hive offered as a friend), do the prologue and first hour meet W0, W1, T-len, F1, the bands from second 0 and R6 widened? **Run:** `npx tsx tools/rhythm.ts core` (~35 s).
**Answer:** **A needs no water fix.** At start 30, W0 = 0 s for greedy, radish-spam and patient tutorials. A tank of 36–50 changes nothing in the tutorial and doesn't help later. A still fails the first hour (R3 0/8, and the racer never leaves). **B is the better option, and it works from the gift or from minute 0** (R3 4/8 each). Minute 0 is a little ahead on W1, R1, R5 and Desmond's leave windows, but mostly because it gives +20 💧 more by minute 80. Neither start fixes W1, G2 or the 0–1 and 3–9 m bands.

| | today | A (start 30) | B, from the gift (start 30) | B, from minute 0 (+4 at 1, 2, 3, 5, 7, 9, 11, 14, 18, 24, 32, 44, 60, 80) |
|---|---|---|---|---|
| W0 (dry s before the pumpkin, 3 tutorial policies) | 0 | **0** | 0 | 0 |
| T-len: pumpkin in (greedy · spammer) | 7:08 · 6:46 | 6:50 · 5:56 ✓ | 6:50 · 5:56 | 6:50 · 5:56 |
| bands 0–1 / 1–3 / 3–9 m (≤ 5 s / 30 s / 2 m), greedy | 43 s / 35 s / 4 m | 28 s / 28 s / 4 m | 28 s / 28 s / 4 m | 28 s / 22 s / 3 m |
| R3 strict (any x leaves before the pumpkin) | 0/40 | 0/40 ✓ | 0/40 | 0/40 |
| R3 restated · R3b · R5 x 1/2/5/10 | 0 · 0 · 0/4/5/6 | 0 · 0 · 6/2/6/6 | 4 · 3 · 4/6/7/7 | **4 · 4 · 6/6/8/5** |
| leave, per-water (x 1/2/5/10/20) | 9/9/17/17/∞ | 8/10/10/16/∞ | 10/10/21/41/112 | **9/15/25/45/81** |
| W1 runs with any dry-and-idle time: active · racer (worst) | 13 · 21/24 (2.1 h) | 9 · 18/24 (12 h) | 18 · 18/24 (3.7 h) | 7 · 12/24 (3.1 h) |
| F1 friend offered, median: regular · active · casual | n/a | 3.1 h · 1.1 h · 24 h | 26 m · 26 m · 24 h | 32 m · 25 m · 24 h |
| R6 day 1 / days 2–3, regular (water-short % of visits) | 23 / 66% (31%) | 30 / 80% (17%) | 46 / 86% (9%) | 47 / 89% (**7%**) |
| G2: regular day-1 later visits with a first | 94% | 40% | 32% | 24% |
| session-1 stretch with nothing new (x ∞, median) | 50 m | 1.4 h | 1.8 h | 1.8 h |
- **W0 passes as built.** The retime's 2 💧 carrot and today's 30 covers every tutorial policy. The radish spammer's only wait is coins: it spends its last coin on the pumpkin seed and sits 5 min with 0 🪙. That's the 1–3 m band's 5 m and not water.
- **The 0–1 m band (≤ 5 s) depends on the player.** A greedy player fills both plots with 30 s carrots and waits. A radish tapper is at 2–4 s. **3–9 m (≤ 2 m) fails everywhere:** after plot 3's 1½ m build, the 5-minute pumpkin is the only thing left. Water can't fix that one.
- **W1 doesn't reach 0 for bots that stay** (active, racer). They harvest and sell everything, then wait dry for the next drop with nothing planted. Players who leave (casual, once a day, regular) are at 0 in every option. W1 = 0 would need the game to keep something growing (a policy or design question, not a number).
- **F1 depends on which plants can be kept.** With today's keepable kinds (radish, pumpkin, hybrid), the bots' first keepable ready plant comes at 1.9 h+ in B, because they don't grow radishes after the tutorial. Desmond's 25–32 m holds only if **any** ready plant can turn toward you. Casual and once-a-day players build the Hive on their first return, so they meet the friend on the **second** return (24 h), not the first.
- **R6 widened works:** the friend's 12 h gift fills the overnight hole. Regular day 1 roughly doubles (23 → 46–47%), and water-short misses drop to 7–9% (target ≤ 5%). Active and racer stay 35–45% water-short. Once a day: 0 → 13%.
- **Story B costs day-1 news and day-2 water.** With the Almanac on day 2, regular day-1 visits with a first fall from 94% to 24–49%. Water 1 lands at ~25 h instead of 11 h, so a regular plants 392 💧 on day 2 instead of 576 (−32%), in every option. That's the "[Almanac's] rungs 6–8" gap Desmond asked about (§1.4.3): plots and the Hive don't fill it for bots.

**Pick, if the retime and story B are both built (Desmond and KC decide):** B from minute 0, as above, with the +10 every 30 m tail unchanged. It was the best of these on R3b, W1, R1 and the leave windows (x 2 / 5 / 10 / 20 at 15 / 25 / 45 / 81, all inside §1.2). It never gives less water than today. If the tutorial stays as it is, keep the gift-anchored schedule from the top of this report.
**Not modelled:** the kept friend holding a plot (story B's plot pressure), the Meadow, and Let it stay's notes. Plants are offered at the first harvest after the Hive is built (A16). The spammer and patient tutorials are mine (A17): spam = a pumpkin if it fits, else a radish; patient = wait for the pumpkin's water.

## Core loop (#91) follow-up: first gift, Well steps, W1, F1, G3, offset tracks (O1–O5)
**Question (Desmond's updated [core-loop proposal](../proposals/2026-12-10-core-loop.md) and the O1–O5 offset targets):** on B with water from minute 0, Hive 75 🪙 and 15 🪙 in the gift, when should the friend's first gift come, do Well batch steps fix day-2 water, can W1 and F1 be met, and do the offset ladders hold? **Run:** `npx tsx tools/rhythm.ts follow` (~2–3 min) and `npx tsx tools/rhythm.ts tracks` (~20 s).
**Answer:** **First gift at 1–2 h after keeping** brings day-1 visits with something new back to 97% (regular) and day-2 water to 572 💧 (today 576). **The Well steps add +34% day-2 water but take over session 1's rhythm** (R3 6 → 3/8). **The 0 💧 sunflower breaks the loop.** Offsets: O3 and O5 pass. O1 and O2 fail in session 1 and on day 3.

| Lever (regular unless noted) | Day-1 later visits with a first (target ~80%) | Day-2 💧 planted | Water 1 | R3 · R3b |
|---|---|---|---|---|
| B, Almanac day 2 | 24% | 392 | 34.9 h | 6 · 6 |
| B, Almanac day 1 | 90% | 576 | 7.2 h | 5 · 5 |
| **First gift at 1 h (later at 12 h)** | **97%** (active 41%) | **572** | 11.2 h | 6 · 5 |
| First gift at 2 h | 97% | 572 | ~11 h | 6 · 6 |
| First gift at 4 h | 77% ✗ | 555 | 15.1 h (12/24 on day 1) | n/a |
| 1 h + Well steps at Well 2/4/6 | 97% | **769** (active 872) | n/a | 3 · 3 |
| 1 h + Well steps at Well 3/5/7 | n/a | 662 | n/a | 1 · 1 |

- **Well steps (simple #82 sketch: batch rows 1–3 at Well levels instead of Water 1/3/5).** Well 2 is reached in session 1, so its step replaces the minute-0 schedule early. Racers then leave too soon or too late, and F1 for regular slows to 2.9 h. Fix options: keep the schedule running until minute 80 regardless of steps, or start the steps at Well 3 *and* keep the schedule.
- **W1, split.** Truly idle (nothing growing, building or brewing): 0 for casual, daily and regular. Active 14/24 runs (worst 17 m), racer 21/24 (worst 1.5–1.9 h). Dry but with a build or the Hive running: active 24/24 (worst 1.9 h). So W1 is an active-player problem, and most of it is "waiting on a build", not empty.
- **Bigger drops in minutes 20–60 (+5 instead of +4) don't help W1:** active truly idle 17/24 (was 14/24), same worst 17 m, and R3b falls to 2/8. Reject.
- **Sunflower at 0 💧: reject.** Bots plant free sunflowers forever: session 1 lasts 10.7 h, R3 0/8, and day 1–3 water planted 41/0/0. A solved pick and a coin trickle.
- **F1 (any ready plant can be kept):** regular median 32 m (12/24 by minute 35), active 25 m (24/24), casual and daily 24 h. **Offering the friend when the Hive build starts:** daily 10 m, casual 12.9 h, regular 10 m (21/24 by 35 m). But the friend and the Hive then join in the same minute in 21–24/24 runs, which fails O3. Prefer "first ready plant after the Hive is built".
- **G3 (≤ 3 new things per visit):** daily fails (21–22 of 48 visits show > 3, because a day's worth of news lands at once). Regular 12–15/336, active 0. Session-1 density is 2.5 m (regular) to 4.9 m (active) per new thing after the gift. Desmond's ~1 per 8 m is ✗ for everyone.
- **Restated bands:** 3–9 m ≤ 5 m ✓ (greedy 3 m, spammer 5 m). 0–1 m by fastest open action: 2 s ✓. The spammer's 1–3 m is 5 m: they spend their last coin on the pumpkin seed and sit with 0 🪙.

**Offset tracks (O1–O5), lever T-g1 = first gift at 1 h + plot 1 starting as rocks (3 s clear) + every plot as rocks:**
| Target | Result |
|---|---|
| O5 first action 3 s, tutorial by 9 m, R1 from 0 | ✓ 3 s; pumpkin planted, tutorial done 6:53 (greedy) / 5:59 (spam) |
| O1 short, medium and long all running from minute 10 (share of present time) | ✗ session 1: regular 33%, active 17%. Later visits: regular 94% ✓, casual 55%, active 42% |
| O2 crops < builds < research < friends, each 2–5× | ✗ from 30 m crops ≥ builds (onion 1 h vs 10 m builds); day 3 research (1.1–2.3 h) < crops and builds (~8 h). Friends on top (12 h) ✓ |
| O3 first timers ≥ 8 m apart, ≤ 3 tracks before the friend, research later | ✓ 0/24 joins < 8 m; Hive build ~10–20 m, friend ~25–33 m, research on a later visit. ✗ with the Hive-start friend |
| O4 OGame risk: does keeping slots full shift coins or firsts by > 10% by day 3? | Slots empty: build regular 9%, active 25%, casual 49%; book 42–55%. A bot that only builds or studies every other visit: casual coins −7%, **firsts −16% ✗**; regular +0.7% / −5%; active −2.6% / +0.9% |

- **O1 and O2 are content-length questions, not water.** Session 1 has no long timer until the Hive (and no research), and builds are shorter than mid crops. Options for Desmond: (a) a first build of ~15–30 m (plot 4 or the Well) so builds sit above early crops; (b) research lengths ≥ 2× the longest crop by day 3 (today they are below); (c) accept O1 from day 2 only, as the O3-wins rule already says for session 1.
- **O4:** only the casual player's firsts cross 10%, because they see fewer unlocks when a slot sits idle for a day. Option: let a casual player queue one build or one study ahead (a small "next up"), or accept it as the cost of checking in rarely.

**Assumptions (new):** A18 the first gift carries the Almanac's page; later gifts every 12 h. A19 Well steps = WELL_BATCHES rows 1–3 at Well 2/4/6 (or 3/5/7), Water 1/3/5 no longer grant them. A20 rocks are a 3 s clear on plot 1, and other plots' rocks are part of their build. A21 the lazy bot builds and studies only on every other visit; crops as usual. A22 "truly idle" = nothing planted, building or brewing while present. Racer lines in G2 and R3 use 3 seeds like the rest.
**Limits:** bots can't say whether a 25 m friend feels earned, or whether 4 new things in one visit feels rich or noisy. G3 and O1 in particular need play.

## Round 4 (#91): the abundant tutorial and H1
**Question ([core-loop proposal](../proposals/2026-12-10-core-loop.md), "Targets for Simon, round 4"):** does Desmond's abundant tutorial meet A1–A4, T-len, W0, R1-t and C-gift? Which water lever is the smallest that passes W0? Does H1 change R3 and G2, and does the first honey land near minute 16? With peas at 5 m, does the onion still take the gift's water? All runs are on F-g1 (water from minute 0, Hive 75, 15 🪙 in the gift, the first friend gift at 1 h) with plot 1 as rocks. **Run:** `npx tsx tools/rhythm.ts round4` (~3 min; `round4 R4-c1` for one lever, `NEWS=1` prints each tutorial timeline).
**Answer:** the shape works: 2 plots at 0:37, 3 at 1:41, 10 new things by the gift, and ≥ 75 🪙 at the gift in 160/160 runs. **W0 fails at start 30** (greedy gets 1 pumpkin and sits dry for 2 m). **Start 40 is the smallest fix that passes**, and carrot 1 💧 also passes. **The pumpkin wait is the one miss:** 2 m with nothing new, a ×7.5 plateau step. A player who keeps a plot for quick crops doesn't hit it. **H1 doesn't change session 1.** The first honey lands at 18 m with the Hive built first, or 28 m otherwise.

| Tutorial (perWater, cheapest) | start 30 (base) | carrot 1 💧 | start 40 | +5 drops in min 1–5 |
|---|---|---|---|---|
| W0 dry before the pumpkins: greedy · spam · patient · keep | 5 s · 0 · 7 s · 5 s ✗ | **0 · 0 · 0 · 0 ✓** | **0 · 0 · 0 · 0 ✓** | 0 · 0 · 0 · 0, but 2 m dry before the gift ✗ |
| Pumpkins planted (greedy) · gift at | 1 · 5:00 | 3 · 4:51 | 3 · 4:51 | 2 · 4:51 |
| 🪙 at the gift (all 160 runs ≥ 75?) | 175 ✓ | 191 ✓ (min 107) | 191 ✓ | 159 ✓ |

Targets, on carrot 1 💧 or start 40 (same results). "keep" = the third plot stays on quick crops (2 pumpkins):
| # | Target | Result |
|---|---|---|
| A1 | median pop gap ≤ 5 s (0–1 m), ≤ 10 s (1–3 m) | 6 s ✗ (radish 4 s + a 2 s tap; with 1 s taps it's 5 s) · 10 s ✓ (spammer 2 s) |
| A2 | ≥ 6 harvests/min, ≥ 8/min, 25–35 by the gift | 7 ✓ · 7.5 ✗ (spammer 5.5) · 23 ✗ (keep 27–28 ✓) |
| A3 | 2 plots by ~0:35, 3 by ~1:45 | 0:37 · 1:41 ✓ |
| A4 | ≤ 30 s apart in minute 1, ≤ 90 s to the gift, ≥ 8 by it | 20 s ✓ · **2 m ✗** (the pumpkin wait) · 10 ✓ |
| T-len | gift by minute 5–7 | 4:51 (9 s early); **spammer 3:41 ✗** (radish-only taps reach 20 harvests at 1:37) |
| R1-t | plateau to plateau ≤ 4× | greedy 16 s → 2 m (**×7.5 ✗**); keep 16 s → 18 s → 24 s ✓. The 30 s plot build isn't a wait, because you keep planting during it |
| R2 9–20 m | ≤ 5 m | 2–3 m ✓ |
| Peas 5 m | the onion still takes the gift's water | **✗:** perWater and saver plant peas, quick plants radishes, and only priciest plants the onion (or melon) |

- **H1 (R4-h1 vs R4-today, both on carrot 1 💧):** session 1 is identical (R3 2/8, R3b 2/8). Bots don't spend honey before the book, so instant honey changes nothing yet. Regular day-1 visits with a first: 100% (93% without H1). Water 2 arrives at 14 h instead of 28 h (bee studies are off the shelf, so the book goes to water and soil).
- **R3 falls from 6/8 (F-g1) to 2/8.** Every pair except "quick" has x 1 and x 2 leaving together at minute 5 (the tutorial spends the early drops, so a 3 m dry wait follows the gift), and x 5 and x 10 together at 49 m.
- **The first study isn't affordable on the page:** bots bank 2 🍯 (the gift sunflower). They grow flowers only once a study wants honey, and Soil 1 costs 5. The regular starts Soil 1 2.6 h after the page.
- **Peas at 5 m (A23: the light 5 m row, 4 💧 · sells 67 · seed 17) earn 12.5 🪙 per 💧 against the onion's 9.** If peas keep today's price (3 💧 · 28 · 7, 7 per 💧), the onion wins again.

**Options for Desmond:** (a) start 40 (smallest W0 fix) or carrot 1 💧 (also dry-free to the gift). (b) Fill the pumpkin wait: reveal one new thing during it, or nudge "keep a plot for quick crops", which passes R1-t. (c) Reveal the pumpkin by harvests of *two* kinds (e.g. 6 carrots), so radish-only tapping doesn't end the tutorial at 3:41. (d) Price 5 m peas below the onion per 💧 (≤ ~8). (e) A1's 5 s needs a 3 s radish or faster taps; I'd judge that in play.

## Round 5 (#91): each new track starts fast
**Question (proposal "Round 5", B1–B6):** on R4-h1, which session does each track join in, does the honey bank fit the book's first burst, and does research (10 s, 1 m, 5 m, 30 m, 3 h, 15 h) cross crops by day 2–3? **Run:** `npx tsx tools/rhythm.ts round5` (~1 min).
**Answer:** **the order breaks on price.** Well 2 (60 🪙) is affordable in session 1 for every regular, active and racer run: they hold 284–533 🪙 after the abundant tutorial. So the book and the builder don't get sessions of their own. **The book's ladder crosses crops on day 1, not day 2–3**, if honey never blocks. That's a big if: **bots bank only 2 🍯.**

| Profile | Book joins (S2/S3/S4) | Well 2 affordable | Cousin seeds (friend + 13 h) | Two joins in one session | Book's 1st three steps in its session | Book's 3 h · 15 h study starts |
|---|---|---|---|---|---|---|
| casual | S4 (0/6/9) | S3 | S5 | 3/24 | 7/24 | not by day 3 |
| regular | **S2 (21/24)** | **S1 (21/24) ✗** | S5 | 21/24 | 18/24 | 6.1 h · 10.2 h |
| active | S3 (18/24) | S1 (24/24) ✗ | S15 | 24/24 | 13/24 | 3.9 h · 7.0 h |
| racer | **S1 (21/24) ✗** | S1 | S13 | 24/24 | 24/24 | 2.1 h · 5.9 h |

- **B1:** the book's 10 s / 1 m / 5 m fit in the session it joins for 18/24 regular runs. On paper, Well 2's 30 s and lavender's 2 m first steps miss "≤ 15 s".
- **B2:** I can't score it: the first page's prices aren't written yet. With a 2 🍯 bank, any price over 2 ends the burst on its first step.
- **B3:** fails. The racer pulls the book into session 1 (friend at 19 m + 1 h < its 1.9 h session), so "the friend's clock stops a racer" doesn't hold. The friend's next gift (cousins) lands at session 5 for regular and session 13–15 for active players, not session 4.
- **B4:** fails as bots play: the bank is whatever flowers the player chose to grow before a goal existed.
- **B5 (research ×5–6 vs crops ×3):** the regular's study passes the longest crop any bot grows by day 3 (8 h) at 10.2 h of play, on day 1. Casual never gets past the 30 m study by day 3 (one study per short visit).
- **B6:** fails. Price alone would need Well 2 above ~320 🪙 for the regular (racer 533).

**Options for Desmond:** (a) Gate the builder's other branches on a story beat (the friend's first gift, or the second page), not price. (b) Put the first page's honey *in* the friend's gift, or price its three studies to the gift sunflower plus ~1–2 flowers, so B4 doesn't depend on banking. (c) Hold the page for the first *visit* after friend + 1 h, so the racer's session 1 can't include it. (d) Cousin seeds at friend + 6 h would land at session 4 for the regular.
**Assumptions:** A23 5 m peas use the light row (4 💧, 67, 17). A24 the carrot shows after 6 harvests and the pumpkin after 20 (Desmond's "~6", "~20"). A25 round 5's book is post hoc: it never lacks honey, it starts the next study whenever present and idle, and it is extended ×5 past 15 h. A26 Hive 2 isn't modelled (no numbers); Well 2 stands in for "the builder's branches". A27 cousin seeds = the friend's second gift (first gift + 12 h). Taps are 2 s each (THINK).
**Limits:** whether 23 harvests in 5 minutes feels like a shower or a chore, and whether a 2 m pumpkin wait feels like rest after it, are for play.

## Round 6 (#91): the confirm run
**Question (proposal "Round 6"):** do Desmond's picked fixes pass, and where they miss, what are the nearest numbers that do? Base: R4-h1 (H1, Hive 75, 15 🪙 gift, rocks). **Run:** `npx tsx tools/rhythm.ts round6 R6-c1-c15` (my pick, ~1.5 min). `round6` runs every variant (~8 min). `npx tsx tools/rhythm.ts book 2,3,5,30,90,400` tries book prices.
**Answer:** **pass with three changes.** Drop the sell-price trim. Show the pumpkin after **15** carrots, not 6. Price the book **2 / 3 / 5 (the jar: 10 🍯), then 30 / 90 / 400 🍯**. With those, W0, T-len, A2, C-gift, B1, B2, B4 and B5 pass for the regular player. **Still open:** the regular meets the friend in session 2, which moves the book to S3. The Well's gate (third gift) lands on day 2. And the 1 💧 carrot, not the onion, takes the gift's water.

| Fix (as picked → nearest pass) | Result |
|---|---|
| **Water:** carrot 1 💧 + start 40 + drops from the gift | W0 0 s before the pumpkins, all 4 tutorial policies ✓. Alone (with the old 20-harvest reveal): R3 **8/8**, R3b 7/8 (was 2/8). Carrot 2 💧 + start 40 passes only with a 6-carrot reveal, and runs dry at ≥ 9 carrots |
| **Pumpkin after 6 carrots** → **15** | 6: gift 4:03 ✗, 17 harvests ✗. **15: gift 5:15 ✓, 26–33 harvests ✓ (A2)**, 3 plots at 1:41. 12 gives 4:51 and 23; 18 gives 5:39 and 29 |
| **Plot 4 in the wait** (45 🪙 · 1 m) | Only cleared by players with 45 🪙 when the pumpkins go in: "keep" always; greedy only at ≥ 12 carrots (then 4 pumpkins). At 15 carrots, greedy's plateaus go 16 s → 52 s with no > 4× step ✓. Patient still sees ✗ (16 s → 2 m). A4 still has a 2 m gap with nothing new before the gift ✗ |
| **Trim** (radish 3, carrot 9, pumpkin 35) → **drop it** | It leaves 20 🪙 after S1, greedy never opens plot 3, coins at the gift are 85, and R3 falls to 3/8. Without it, a regular leaves S1 with 205 🪙 (most held 268), already under Desmond's ≤ ~450 (plots 4–6 + Hive + 150), and the gate does B6's job |
| **Well and Hive levels on the third gift** (friend + 18 h) | Well 2 is never in S1 ✓ (B6). Regular gets it at S7 (day 2), after cousins at S4, so the order is book → cousins → builder, not book → builder → cousins |
| **Page at the first visit after friend + 1 h** | Racer: book in S2 ✓ (was S1). Regular: **S3**, because the friend now comes at 2.9 h (S2): the regular leaves S1 at ~20 m, before the Hive is done |
| **Jar = the first three studies (2 + 3 + 5 🍯)** | B1: 3 quick studies in the page's session 24/24 (regular). B2/B4: the burst ends on honey in 20/24 regular runs (83% ✓) and 24/24 active. A study is still running at that moment in 16/24 regular runs |
| **Honey as the brake (Desmond guessed none)** → **30 / 90 / 400 🍯** | 15 h study on day 2–3: 24/24 regular, active and racer (it starts day 2 ~10:00). At 20 / 60 / 300 it's 21/24 regular and 13/24 active, and at 20 / 60 / 180 it's 11/24, so it's sensitive. Casual: 8/24 by day 3 |
| **Peas 4 💧 · 32 · 8** | Peas no longer beat the onion ✓ (6 vs 9 🪙 per 💧). But with carrot 1 💧, the **carrot** (9 per 💧) ties the onion and takes the gift's water (perWater, saver). With carrot 2 💧, the onion wins ✓ |
| **Friend's gifts 1 h, 6 h, then 12 h** | Cousins: regular **S4 ✓**, active S8, racer S7, casual S4 (the same session as its book) |

- **Coin and honey side effect:** with honey as the brake, bots pour water into sunflowers to reach 90 and 400 🍯. On days 2–3, the regular's send-off fits drop from ~87% to 59% (misses on both water and coins). The water-short share rises to 27%.
- **H1 first honey:** 15–16 m if the Hive is built first ✓, 25 m if plots come first.
- **A tapper who never plants carrots never sees the pumpkin** with the two-kind reveal. I modelled the tapper as following the hint (A29), so the game needs that hint.

**Options for Desmond (nearest numbers, not yet run unless noted):** (a) Carrot sells 12 → 10 (7 🪙 per 💧) so the onion takes the gift's water with carrot at 1 💧. That's arithmetic; the tutorial's coins would drop ~10%. (b) Get the regular to meet the friend in S1: a 5 m Hive build, or the friend at the first harvest after the Hive build *starts* (O3 failed that before). (c) For builder before cousins: gate the Well and Hive on the *second* gift (6 h) and put cousins in the third.
**Assumptions:** A28 gifts at friend + 1 h, + 6 h, + 18 h. A29 the round-6 tapper plants carrots until the pumpkin shows. A30 the book runs Soil and Water in a fixed order (Soil 1, Water 1, Soil 2, Water 2, …) on Desmond's ladder, with no notes. Water lore stays in the book, since #82 isn't built. A31 Hive 2 still isn't modelled.
