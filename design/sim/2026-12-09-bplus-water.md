# Sim: B+ water, one shared well (follow-up to `2026-12-09-bplus-mechanics.md`)

**Date:** 2026-12-09 · **By:** simulator · **Design:** `design/proposals/2026-12-09-plant-friends-bplus.md` (Round 12 decided, Round 13 open) · **Model:** paper model, not the built game. This time mothers drink **inside** the D29 run (`tools/progression/model.ts` `mothers`), so lost planting water shows up in crops, builds, milestones and the seed track.
**Reproduce:** `npm install && npx tsx tools/progression/bplus-water.ts` (~4 min; sections `grid well d29 cand rush sens` also run alone) · Profiles: casual 1–2/day, regular 4/day, active 16/day, 8 h of sleep · seed 1.
**Gifts:** KC's round 12: every 12 h, 6 + 1 per petal, portions scale with own crop income.

**KC's question:** one shared well, mothers drink a flat upkeep from its flow, newest nap when short. Do number changes alone fix "too few mothers drink" and "actives lose planting water", and what else moves?

## Answer
**Yes, numbers alone work, but the number that matters is the guard's share, not upkeep.** With a share guard, every player with enough mothers gets `share × flow ÷ upkeep` drinking seats. Casual and regular wells spill most of their flow, so they never feel the water; only active players do, and they lose about as much as the share. So: cut the share to ¼ **and** upkeep to ~4/hr (same or more seats, half the bite). Doubling the well's *later* levels removes the rest of the active loss. **Nothing else in D29 moves:** milestones, seed track and first Heirloom are identical in every guarded variant. Removing the guard breaks everything.

## Best combos (befriend a quarter of plots, planner)
| combo | drinking d30·60·120 casual / regular / active | active crop lost d30–60 · d30–120 | gift share d120 (c/r/a) |
|---|---|---|---|
| drafted 30/hr, share ½ | 0·0·1 / 1·1·2 / 1·1·2 | 25% · 28% | 19 / 20 / 24% |
| **A. 4/hr, share ¼** (numbers only) | 3·3·6 / 4·6·8 / 5·7·8 | 17% · 7% | 28 / 31 / 36% |
| **B. A + deep shaft levels 11+ ×2** | 3·3·8 / 4·8·11 / 5·10·11 | ~0% · ~0% | 30 / 35 / 41% |
| C. 8/hr, spare-of-yesterday + shaft ×2 (rule) | 4·5·15 / 5·9·17 / 5·8·12 | 6% · 0% | 36 / 43 / 42% |
Mothers that exist (quarter policy): casual 4·8·30, regular 5·19·53, active 7·22·57. With 2 friend plots, drinking is the same (seats bind) and gift share is 6–8 points lower. Casual and regular lose 0–2% in every guarded combo (noise).

## Upkeep × guard grid (drafted well): drinking d60 casual/regular/active · active crop lost d30–120
| upkeep | share ½ | share ¼ | no guard |
|---|---|---|---|
| 5/hr | 5/10/11 · 36% | 2/5/5 · 4% | 8/19/22 · **84%** (regular 83%) |
| 8/hr | 3/6/7 · 35% | 1/3/3 · 8% | 6/12/14 · **88%** (regular 90%) |
| 12/hr | 2/4/4 · 33% | 1/2/2 · 6% | 4/8/9 · **84%** (regular 87%) |
- Raising upkeep at share ½ barely helps actives (33–36%): mothers still fill the half. **Share sets the active loss; share ÷ upkeep sets the seats.**
- **No guard fails at every upkeep:** mothers multiply (quarter policy) and take the whole flow late on; regular and casual lose 77–90% of crop value over d30–120. It needs a guard, or players resting mothers by hand.
- Shares ⅕ and ⅓ (4 and 6/hr) sit either side of ¼: ⅕ = 2/5/5 drinking, 5% lost; ⅓ = 3/5/6, 11% lost.

## Stronger well (later levels only)
- **Deep shaft levels 11–30 at ×1.5 / ×2** (+4.5 / +6 per level instead of +3; max 130 → 160 / 190/hr). Levels 1–10 untouched, so **week 1–3 is identical** (well/hr d14 the same; active d30 79 → 84–88).
- **No mothers:** milestones, seed track (95 / 54 / 44 days) and first Heirloom (19 / 9 / 5) are **unchanged**; crop income d30–60 0.99–1.05× (noise). Planners aren't water-limited, so more flow doesn't speed them up.
- **Bigger storage (wide mouth ×2)** changes nothing for mothers (they drink flow, not storage). Skip it.
- **Solved-pick check ("well first": rush deep shaft whenever it's ≤3× the cheapest build), total value d0–120 vs no rush:** guarded combos regular 0.78–0.80, active 0.86–0.95. **Not a solved buy** (field rush does as well or better: 1.02–1.07 regular). **No guard turns it into one:** 1.97 regular, 1.46 active, 6.4 casual.

## Knock-ons on the D29 game (candidates A–C, planner and cheapest build policies)
- Milestones (B/W/H/T/Wide) and seed-track days: **same as without mothers** for every profile and policy (±1 day).
- Builder policy "cheapest": A costs actives 17% of crop value; B 0%. Casual and regular swing −25% to +8%: path noise, no trend.
- Gift share stays under half everywhere (max 45%, active, B with upkeep −20%). The "no water limit" ceiling was 60–64%.

## Sensitivity (±20%, quarter, planner)
- **A:** upkeep 3.2 / 4.8 → regular 10 / 6 drinking at d120; share 0.2 / 0.3 → active loss 5% / 8%. No flip.
- **B:** upkeep, share or boost (×1.6 / ×2.4) ±20% → regular 9–14 drinking at d120, active loss −6% to −1%, active gift share 38–45%. No flip; gift share is the number closest to a line (½).

## Surprises
1. Upkeep was never the lever for actives; the share was. The old "8/hr, keep ½" fix still costs actives 35%.
2. A stronger late well touches nothing in D29 because planners spill water already. It only buys room for mothers.
3. The spare-of-yesterday rule (C) gives the most drinking with no loss, but it rewards planting less today to feed mothers tomorrow, a softer version of the overflow incentive KC rejected. It's state you can see ("crops used 95 of 130/hr yesterday"), with no waiting.

## Assumptions (new; A1–A11 from the mechanics report still apply)
W1 Mothers drink from the flow before it reaches storage; oldest first; seats rechecked at every well batch (15–120 min). W2 Mother counts come from a no-mother pass (graduation runs on time and plots, not water). W3 Gifts aren't spent in D29 (no faster building from gift income), and friend plots still use crop water in D29. W4 "Short day" = a check-in left a plot empty with coins for a seed but not enough water. W5 "Later levels" = deep shaft 11–30 (and wide mouth 11–25 in the storage variant). W6 Spare-of-yesterday = flow − yesterday's planting water ÷ 24. W7 One seed: planner path noise ±2–7%; "cheapest" up to ±25%.

## Options for the designer (KC decides)
- **A. Numbers only:** upkeep `[~4/hr]`, mothers' share `[¼]`. Casual 3, regular 6–8 drinking; actives lose ~17% in month 2, ~7% over four months.
- **B. A + deep shaft levels 11+ worth ×2** `[+6/hr]`. Same seats early, 8–11 by day 60–120 for regular and active, ~0 crop loss. No D29 timing moves; not a solved first buy.
- **C. Spare-of-yesterday rule** if KC wants no share at all (most drinking), flagging the "plant less to feed mothers" pull.
- Drop **no guard**: it starves planting and makes deep shaft a solved buy.

**Limits:** scripted players don't rest mothers, feel napping, or pick favourites. The quarter-of-plots policy makes many more mothers than a casual might want; seats, not mother count, drive every result here. Nothing past day 120 (the caps draft's "uncapped water" worry grows with a ×2 late shaft).
