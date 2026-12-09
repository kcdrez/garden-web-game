# Sim: B+ layout payoff with personality matching (rerun of Q5, round 12 §4)

**Date:** 2026-12-09 · **By:** simulator · **Design:** `design/proposals/2026-12-09-plant-friends-bplus.md` (Breeding and personalities, Neighbour influence, round 12 gifts, round 13 water) + `design/plans/2026-12-09-bplus-playable-test.md` (Eager ×0.8 grow, Generous ×1.25 value) · **Model:** paper model on the D29 run (planner, round-13 water: 4/hr, guard ¾, deep shaft 11+ ×2, mothers drinking). Nothing from the built game.
**Reproduce:** `npm install && npx tsx tools/progression/bplus-layout.ts` (~25 s) · Profiles casual 1–2/day, regular 4/day, active 16/day, 8 h sleep · 24 seeded personality draws per cell.
**Question:** a Grown friend passes her personality to the 4 plots beside her (4-neighbour; one per crop, the player picks when two touch). Is a planned garden 10–20% better than an all-crop one? Does matching matter? Is any layout a solved pick?

## Answer
**Only regular players hit the target, and only just:** planner +10% (a quarter of plots befriended, d60–120). Casual −4 to −11% until their garden grows (+6–12% at d120); active +2–5%. **Matching matters a lot vs random:** a random layout is −2 to −17% (friends cost more than the neighbours gain). **No layout is a solved pick** (checkerboard loses everywhere), but **Generous is a solved personality**: it matches every crop.

## Payoff vs all crops, while friends are Grown (mean; planner min..max over personality luck)
| profile · day · plots | friends | random | random spots, crops matched | planner | checkerboard |
|---|---|---|---|---|---|
| casual d60 · 6 | 2 | −18% | −14% | −11% (−19..0) | −7% (3) |
| casual d120 · 18 | 2 / 5 | +6 / −2% | +10 / +2% | **+12 / +6%** | +4% (9) |
| regular d30 · 11 | 2 / 3 | −6 / −15% | −1 / −8% | +2 / −4% | −12% (6) |
| regular d60 · 18 | 2 / 5 | −7 / −2% | −2 / +6% | 0 / **+10%** (−4..+15) | −1% (9) |
| regular d120 · 18 | 2 / 5 | −13 / 0% | −11 / +6% | −9 / **+10%** | −11% (9) |
| active d60 · 18 | 2 / 5 | −4 / −4% | −1 / −1% | +1 / +2% (−6..+10) | −6% (9) |
| active d120 · 18 | 2 / 5 | +1 / −3% | +4 / 0% | +5 / +3% | −5% (9) |
- Spots and crop choice each give about half the planner's edge over random (regular d60: −2 → +6 → +10%).
- **Best friend count if all friends share one personality** (regular d60): Generous 5 (+14%), Eager 5 (+12%), Curious 4 (+6%); **Thrifty, Sweet, Sunny: 0** (a friend never pays for her plot through layout). Active: Generous 3 (+11%), everything else ≤ +3%.
- Never mandatory: not befriending costs nothing relative to the all-crop garden, and the best case is +15–20%.

## Which pairs carry it (gain on one touched plot vs the best plain crop on that route)
| personality | crop the planner picks | gain | design's pair: own gain / vs best crop |
|---|---|---|---|
| Generous | the best crop, any route | **+25% always** | radish +25% / −87 to −98% |
| Eager | long crop near the check-in gap: sweet potato, giant pumpkin | +6 to +37% (regular +28%, active +8%) | pumpkin **+0%** / −15 to −90% |
| Curious | best notes crop (eggplant, beans) | +25% on notes plots (50–70% of plots) | mint: herbs live in corner pots, not plots |
| Sweet | best honey flower (night jasmine; lavender for actives) | +25% on honey plots (14–23%) | lavender +25% / −4% regular, best for active |
| Thrifty | none | **+0%** (well spills every day); +6–7% if water were short daily | potato +0% |
- **Pumpkin × Eager does nothing at current grow times:** a 5-minute pumpkin finishes inside a session either way. Eager only pays when ×0.8 lets a harvest land one check-in or one night earlier, so its value jumps with the visit rhythm (casual giant pumpkin +6% at d30, +37% at d60).
- Design pairs mostly name early crops that late gardens no longer plant (radish, pumpkin, potato).

## Sensitivity (effect sizes ×0.8 / ×1.2, planner, quarter, d60)
Regular +8% / +11% (target line at 10%: **flips**); active +1% / +5%; casual −11% / −10%. Random layouts stay −1 to −17%. The friend's own value (0.6× per 6 portions, round 12) moves results more than the bonuses: friends occupy plots.

## Surprises
1. Matched personalities don't beat Generous: her +25% is unconditional and the same size as Sweet's or Curious's matched bonus, so the "right personality for this plant" choice collapses to "Generous, or Eager on a long crop".
2. Thrifty is worthless under round-13 water: the well spills every day for every profile (D29), so saved water has no value.
3. Casual gardens (4–6 plots until ~day 90) lose 4–18% from any friend in a plot: there's no room to have neighbours.

## Assumptions (new; A1–A11 and W1–W7 from earlier reports still apply, except A11 which this replaces)
L1 Generous ×1.25 on every currency. L2 Thrifty water ×0.8. L3 Sweet honey ×1.25, Curious notes ×1.25 (no design numbers; mirror Generous). L4 Sunny: no crop bonus (only 😊). L5 Seeds free (Heirloom), no Tricks or research multipliers; harvest value at D27 rates (4🪙 = 0.8🍯 = 1📖). L6 Water saved is worth 1 water-equivalent only on days the well doesn't spill (none here). L7 Herbs (mint) grow in corner pots, outside the plot grid. L8 Plots per currency follow the D29 income mix at that day; the planner reassigns which plots do what, not how many. L9 Results are **while Grown** (about the last 2/3 of a friend's stay); averaged over her whole stay the gains are smaller. L10 Friends: 💧 petal always, 😊 if touching a friend; personalities uniform over the six; random = random spots and random crop-to-plot assignment. L11 Planner: brute force when ≤4,000 layouts, else hill-climb from 6 starts.

## Options for the designer (KC decides)
- **Make the match conditional, so Generous isn't the answer:** e.g. Generous only on short crops or only on coins, or each personality's bonus larger on its own crop family `[e.g. ×1.4 matched, ×1.1 otherwise]`.
- **Re-pick the example pairs to fit the numbers:** Eager suits 8–24 h crops (potato, sweet potato, giant pumpkin), not a 5-minute pumpkin; Thrifty needs water to bind (or a different job, e.g. less seed cost).
- **Small gardens:** consider letting a Grown friend's influence reach crops without occupying a plot (corner-pot style), or accept that layout is a mid-to-late game choice.
- **Target:** the vs-all-crops target is met only by regular planners (+10%, ±2 with effect size). Reach shapes (round 12 §4 C) stay the reserve.

**Limits:** scripted planners see every number; real players won't optimize routes per plot. Nothing here says whether matching feels good. One D29 run per profile; Eager's results depend on the exact check-in times.
