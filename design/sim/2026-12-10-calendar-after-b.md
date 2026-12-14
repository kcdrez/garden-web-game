# Sim: D138's calendar after option B part 1 (herbs off), plus Desmond's Bees / Boxes gates
**Date:** 2026-12-10 · **By:** Simon · **For:** Paige, Desmond, KC · **Asked by:** D167 item 7, D169 item 3b; four checks from the [Bees / Boxes timing proposal](../proposals/2026-12-10-bees-boxes-timing.md)
**Model:** the **built** game at 8f3b01e through `src/game/` (midgame-coins `play` bot, as [spread C levers](2026-12-10-spread-c-levers.md)). Soil 2 at 5 🍯 + 4 📖 (D146). 45 days, medians; kinds table 10 seeds, gates 5 seeds.
**Flags are set explicitly per run** (not read from `content.ts`): before = `HERBS.enabled = true`, `SEEDING_GIVES = [lavender, clover]`; after = `false`, `[lavender]`. The bot never goes to seed, so `SEEDING_GIVES` changes nothing it does. Gates go through `BEES_OPENS_AFTER.boxes` and the first knob level's `after` (content.ts copies the hook at load).
**Reproduce:** `npm install`, then `npx tsx tools/progression/calendar-after-b.ts` (~2 min; `CB_PART=1` herbs only, `CB_PART=2` gates only, `CB_SEEDS=10`).

**Question:** with herbs out of the research order, do the kinds land earlier and pile day 1 back up?

## Answer
**Day 1 doesn't change for any profile under either order.** Herbs 1 (40 🍯 + 60 📖) always came after Soil 2, so it never competed on day 1. **The later kinds come earlier, but only for "kinds first" players:** Soil 4 by ~1 day, Water 4 by 1–5 days, Soil 5 by 1–7. Cheapest-order players barely move (they were waiting on bee levels, not herbs). Removing Herbs 1 also **takes it off the Meadow's days 8–10** (the review's second pile-up).

## Kinds: day by profile, active · regular · casual 2/day · once a day (before → after)
| kind | calendar (a · r · c2) | review §1 (a · r · c2) | cheapest order | kinds first |
|---|---|---|---|---|
| Friend stays | 1 · 1 · 2 | 1 · 1 · 2 | 1·1·2·3 (same) | 1·1·2·3 (same) |
| Soil 2 | 1–2 · 2 · 3–4 | 1 · 2 · 3 | 1·1·2·4 (same) | 1·1·2·4 (same) |
| Soil 3 | 2–3 · 3–4 · 5–6 | 2–3 · 2–9 · 3–16 | 3·**8**·**17**·29 (same) | 1·2·**3**·6 (same) |
| Water 2 | 3–4 · 5 · 8 | 1–2 · 3–4 · 4–8 | **1**·4·7·14 (same) | 2·**3**·**5**·8 (same) |
| Herbs 1 | 5–6 · 7–8 · 12–13 | 2–3 · 5–10 · 6–19 | 3·9·20·34 → **off** | 2·4·7·13 → **off** |
| Soil 4 | 7 · 9–10 · 15–16 | 3–7 · 6–20 · 10–44 | 7·**18**·**43**·— → 7·**17**·**38**·— | **3·6·10**·16 → **2·5·9**·15 |
| Herbs 2 | 8 · 10–12 · 17–19 | (row 17) | 7·20·—·— → **off** | 3·8·13·22 → **off** |
| Water 4 | 11 · 14–16 · 24–26 | 3–7 · 6–20 · 10–44 | **7**·19·**45**·— → **7**·18·**40**·— | **4·9·16**·26 → **3·7·12**·21 |
| Water 3 (info) | — | — | 3·9·18·32 (same) | 2·4·6·10 → 2·4·6·11 |
| Soil 5 (info) | ~22 | 22–24 | 16·—·—·— → 17·—·—·— | 5·11·24·37 → 4·9·19·30 |
Bold = off D138's tolerance (±1 day in week 1, ±20% after). Pass count on the six kinds both runs share: 15/24 before and after, under both orders. Herbs off didn't fix or break a check; it moved kinds-first players further *ahead*.

## Day 1 and day 2: kinds + bee levels started (median), before = after
| profile | cheapest: d1 · d2 | kinds first: d1 · d2 |
|---|---|---|
| active | 5 kinds + 8 bee lv · 0 + 5 | 4 · 3 → **2** (Herbs 1 gone from day 2) |
| regular | 4 · 0 + 4 bee lv | 3 · 1 |
| casual 2/day | 1 · 3 | 1 · 2 |

## Where the freed 🍯 / 📖 go (held at end of day 7, after vs before)
- **📖 piles up for kinds-first players:** regular 403 📖 (was 157), casual 155 (was 79). Herbs 1–3 were 610 📖 of sinks; nothing else takes 📖 until Soil 4.
- **Bee levels come sooner** for kinds-first players (regular's 4th bee level d19 → d13), since the honey Herbs took goes to them.
- **Coins:** active (cheapest) holds 11k 🪙 (was 5k): no pots to buy. Regular and casual unchanged (~17–22k).

## Desmond's four checks (herbs off; gate A = `boxes: ['soil3']`, `richComb: ['soil4']`)
1. **Soil 3 on day 1: yes, for actives playing kinds first** (study starts d1 in the median). Under A, **3 of 10 active seeds see Boxes open on day 1**, at 22:06–23:17 (the last visit). **A' (`boxes: ['soil3', 'water2']`) fixes it: 0 of 10** (racers and actives, both orders). A' costs regular ~0–1 visit, casual and once a day 1–2 days later Boxes (kinds first: casual d4 → d5, once a day d7 → d9).
2. **Rich comb at Soil 4:** kinds-first players don't change at all (they studied Rich comb late anyway, d12 for regular). Cheapest-order players get the **early kinds sooner** (one fewer cheap bee row soaking honey: casual Soil 3 d16 → d11, Water 2 d7 → d5) but **regular Water 4 slips d18 → d27** (off target, 14–16 +20%). With Boxes bought it's d11 → d15 (on target). **Option B (both at Soil 3) is worse, not better:** Soil 4 regular d17 → d22, casual d28 → d38; Water 4 regular d23. Passes, cheapest: today 14, A 13, B 12 of 24.
3. **Casual hive with Boxes bought:** the hive is at its 5 flowers during a visit from **day 2** (cheapest) / **day 3** (kinds first). Under A, Boxes opens **d12** (cheapest) / **d4** (kinds first); before that, **64% / 25%** of casual visits hit capacity. Today (no gate) a casual has box 1 by d3. **So in the cheapest order, the gate holds back the away player's tool for ~10 days.**
4. **Day-1 new things per visit** (Hive, Almanac, each knob row, Boxes, friend, first Well upgrade, each level learned; tutorial items not counted): regular **1 · 4 · 2 · 1 → 1 · 2 · 2 · 1**; casual 1 · 4 → 1 · 2; active's visit 2 drops 4 → 2, the rest unchanged. Seed 1, regular, A: v1 Hive · v2 Almanac, Busy wings · v3 friend, Soil 1 · v4 Water 1.

## Surprises
1. **Herbs off made kinds-first players faster, not day 1 busier.** Regular kinds-first now meets Water 4 on d7 (target 14–16), active everything but Soil 5 / Water 5 by day 3.
2. **The thin tail got thinner for cheapest-order regulars:** after Water 3 (d9) nothing new until Soil 4 (d17). Herbs 1 / 2 used to sit at d9 / d20.
3. **Gate A speeds the early kinds** for cheapest-order players: fewer cheap rows to study means honey reaches Soil 3 sooner.

## Assumptions
- **CB1** Same kinds, tolerances and profiles as the spread C run (C1–C4 there); racers left out (Q1 checked them).
- **CB2** "Hive at capacity" = 5 (+ boxes) flowers queued at any point in a visit. The bot plants flowers only up to the hive's room and sends them only when short of 🍯, so this **understates** how often a player who wants more honey would hit it.
- **CB3** Dates are study **starts**; a gate opens when the study finishes (Soil 3 takes 2 h).
- 5 vs 10 seeds: kind days moved ≤ 1 day, except casual Water 4 (d11 ↔ d12) and Soil 4 cheapest (37 ↔ 38).

## Options for the designer (proposals, not decisions)
1. **No day-1 number change is needed for herbs off.** Day 1 is the same; B's day-1 trim comes from the Bees gates (item 4: −2 things on visit 2).
2. **Take A' over A** (`boxes: ['soil3', 'water2']`, `richComb: ['soil4']`): it's the only one of A / A' / B with Boxes off day 1 for every seed, at ~1 day's cost for away players. **Not B:** it slows Soil 4 for everyone in the cheapest order.
3. **The cost of A / A' is the casual cheapest-order player:** hive full from d2, Boxes at d12. If that matters more than Rich comb's day, a lighter gate (`boxes: ['water2']` alone) is d1 for cheapest actives, so it fails Q1. I don't have a gate that is both off day 1 for actives and early for casual cheapest players; the research order is the real cause again (spread C, option 2).
4. **Kinds-first players now run 1.5–2× ahead of the calendar on Soil 4 / Water 4, and 📖 piles up** (403 at d7). One untested lever: move Soil 4 / Water 4's cost toward 📖 (where the surplus is), e.g. +150 📖 each. One run if wanted.
5. **Calendar rows:** Herbs 1 / 2 should come off D138's kinds list while the flag is off (Paige's call), which leaves regular days 7–8 and 10–12 to the Meadow alone.

## What this can't tell you
Whether an empty d9–17 stretch feels restful or dead, and whether a full hive on a casual's second day reads as "I need more room" (a goal) or as waste. Two scripted orders bracket players but don't predict them.
