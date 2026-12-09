# Sim: B+ personality numbers (round 14 variants V0–V5)

**Date:** 2026-12-09 · **By:** simulator · **Design:** `design/proposals/2026-12-09-plant-friends-bplus.md` Round 14 table (exact numbers), round-12 gifts, round-13 water · **Model:** the [layout sim](2026-12-09-bplus-layout.md) (paper model on the D29 planner run). Nothing from the built game.
**Reproduce:** `npm install && npx tsx tools/progression/bplus-personalities.ts` (~95 s; add `V4 V5` or `sweep` to run a subset) · casual 1–2/day, regular 4/day, active 16/day, 8 h sleep · a quarter of plots befriended · 24 seeded personality draws.
**Question:** do the designer's number-only fixes stop any personality being the solved pick while a planned garden still beats an all-crop one?

## Answer
**No variant passes all four lines.** V5 (V4 + 7 base portions) passes three: regular +15%, casual −9%, active +4%. V4 passes two (regular, active) and misses casual by 2 points. **Every variant fails the 40% solved check:** Generous's crown goes to **Curious** (56–69% of picks). This doesn't look fixable by personality sizes alone (sweep below). The cause is the crop mix: notes crops fill 50–73% of a planner's plots.

## Pass lines (d60: regular Grown ≥ +10% · casual whole stay ≥ −10% · active whole stay ≥ 0% · no pick > 40%)
| var | regular Grown / whole | casual whole | active whole / Grown | top pick (worst profile) | result |
|---|---|---|---|---|---|
| V0 | **+10** / +5 | −14 ✗ | −1 ✗ / +2 | Generous 68% ✗ | fail |
| V1 | +9 ✗ / +4 | −15 ✗ | −3 ✗ / 0 | Curious 65% ✗ | fail |
| V1b | +9 ✗ / +4 | −14 ✗ | −2 ✗ / 0 | Curious 69% ✗ | fail |
| V2 | +9 ✗ / +4 | −14 ✗ | −1 ✗ / +2 | Curious 69% ✗ | fail |
| V3 | = V1 (water ×0.5 changes nothing) | −15 ✗ | −3 ✗ / 0 | Curious 65% ✗ | fail |
| **V4** | **+12** / +6 | −12 ✗ | **+1** / +5 | Curious 68% ✗ | fail (2 of 4) |
| V4a / V4b | +12 / +6 | −12 / −13 ✗ | +1 / +5 | Curious 68% ✗ | = V4 |
| **V5** | **+15** / +9 | **−9** | **+4** / +8 | Curious 68% ✗ | **3 of 4** |
| V4 ×0.8 | +10 / +5 | −13 ✗ | −1 ✗ / +3 | **Eager 88%** (casual) ✗ | fail |
| V4 ×1.2 | +14 / +8 | −11 ✗ | +3 / +8 | Curious 68% ✗ | fail (2 of 4) |
- Whole stay = 1/3 Friend stage (in a plot, gifts, no influence) + 2/3 Grown. It is 4–6 points below the Grown figure everywhere, so **no variant reaches +10% over a whole stay** (best: V5 regular +9%).
- **V4 ×0.8 flips** the regular line to exactly +10% and makes Eager the casual's solved pick. V4 ×1.2 doesn't fix casual.

## V4 per profile (planner, quarter of plots; whole stay / Grown (min..max over personality luck))
| profile | d30 | d60 | d120 | picks pooled |
|---|---|---|---|---|
| casual (4/6/18 plots) | −3 / −1% | −12 / −9% (−18..0) | +3 / +8% | Curious 56 · Thrifty 31 · Eager 13 |
| regular (11/18/18) | −7 / −3% | +6 / +12% (+7..+16) | +6 / +11% | Curious 62 · Eager 23 · Thrifty 15 |
| active (15/18/18) | −5 / −2% | +1 / +5% (−3..+11) | +1 / +6% | Curious 68 · Thrifty 32 |
- **Best per crop family (one touched plot) holds:** 🪙 Thrifty +30%, 🍯 Sweet +30%, 📖 Curious +30% in every context (casual d60: Eager tops 🪙, +37%). So "depends on the plant" holds per plot. The 40% line fails because most plots are notes plots.
- **Generous is never picked under V1/V3/V4/V5 for regulars** (casuals and actives: only when nothing else matches). A planner who rearranges crops never builds the mixed bed where she'd win.
- **Sweet is almost never picked** (0–8%): honey plots earn about a fifth of a notes plot at D27 rates, so +30% of a small plot is small.
- **Sunny:** never picked (no crop bonus, by design).

## Eager by check-in rhythm (best single plot: long crop, sweet potato or giant pumpkin)
Casual +6% (d30) → **+37% (d60, above ×1.30)** → +25% (d120). Regular +28% at every Eager size. Active +8% (+13% at ×0.75, d30). **×0.75 vs ×0.85 barely matters**: harvests jump a whole check-in, so 0.75–0.85 land on the same one. ×0.85 is the only size that keeps casual d60 under the specialists (+29%).

## Casual by garden size (whole stay / Grown)
| plots (day) | V0 | V4 | V5 |
|---|---|---|---|
| 6 (d57) | +1 / +3% | +3 / +6% | +6 / +9% |
| 9 (d68) | +12 / +14% | +14 / +17% | +16 / +19% |
| 12 (d82) | −7 / −4% | −5 / −2% | −3 / +1% |
| 15 (d93) | −7 / −4% | −7 / −3% | −4 / −1% |
| 18 (d105) | +7 / +11% | +9 / +13% | +12 / +16% |
**"Target from ~12 plots" doesn't hold:** 12–15 plots are negative and 9 is positive. The result swings ±10 points week to week with the casual's crop mix (honey plots 0–31%) more than with size. Casual d57 vs d60 (both 6 plots): +3% vs −12% under V4.

## Water (V3, T0)
Days 1–21: casual and regular never short (the well spills ≥ 17–38% of its daily flow every day). Active: 3 days with near-zero spill (d1, d2, d11), **0 check-ins short of water**. Thrifty water ×0.5 is worth +0% (casual, regular) and +2% (active, early) on a coin plot (+16% if water were short every day). T0 confirms: a water job is dead.

## Specialist-size sweep (designer's next step: ×1.25–1.40 before any rule; V4 base)
Curious ×1.15/1.20/1.25/1.30 × Sweet = Thrifty ×1.30/1.40: **no combination gets all profiles under 40%.** The closest is Curious ×1.25, S/T ×1.40 (casual Thrifty 42 · regular Curious 58 · active Curious 57; regular +14% Grown). If Curious shrinks to ×1.15, **Eager takes over for regulars** (65–69%), because sweet potato is both a coin and a notes crop. If Sweet and Thrifty go bigger, Curious still wins wherever notes plots outnumber the rest. Plot shares (coins/honey/notes) at d60–120: casual 61/23/16 → 17/14/68 · regular 20/16/64 → 4/23/73 · active 31/18/51 → 23/13/64.

## Surprises
1. The pick share follows the crop mix, not the multiplier size. A notes-heavy garden makes the notes specialist "solved" even when every specialist is the same size.
2. A layout is never mandatory. The best mean is +9% over a whole stay, and the luckiest Grown draw is +35% (casual, 9 plots). Random spots with matched crops sit about 4 points under the planner (while Grown), so the crops you plant matter more than where the friends sit.
3. 7 base portions (C2) helps every profile by 3–4 points and is the only lever that brings casual d60 over −10%.

## Assumptions (L1–L11, A1–A11 and W1–W7 still apply; new)
P1 Whole stay = Friend stage 1/3 (pumpkin d0–7 of 21; the same share for fast and slow kinds), in a plot, with gifts (💧, and 😊 if touching a friend), no influence. P2 **Planner's pick** = friends placed one at a time, the planner free to choose any of the six personalities and any spot (crops re-matched); ties split credit; pooled over d30/60/120 (about 13 picks per profile). It measures "if you could breed any personality". Real players get random ones. P3 "Mandatory" = planner whole-stay mean above +20% (the top of the target band). P4 V4 Thrifty: 🪙 ×1.30 **replaces** the water saving (T1 "changes her identity"). P5 Effect ×0.8/×1.2 scales every bonus's distance from 1 (Eager 0.84/0.76). P6 Regular line judged while Grown (as in the layout report). Casual and active judged over the whole stay (the casual line says so; for active this is the stricter reading).

## Options for the designer (KC decides)
- **Take V5's numbers (V4 + 7 base portions)** if the other three lines matter most. Eager ×`[0.85]` (V4b) keeps casual Eager under the specialists at no cost elsewhere.
- **Restate the solved line** so it matches "depends on the plant": e.g. "no personality picked more than `[15]` points above its crop family's plot share", or "each specialist tops its own family" (V4 passes this). Under the current 40% line, any planner garden that's 60% notes crops fails it, whatever the multipliers.
- **If the 40% line stays**, the numbers alone can't clear it within ×1.15–1.40. What's left is the crop mix (a notes crop worth less, or a better honey crop: D27/data, not personality numbers) or a rule (round 14's G3/E3 shapes).
- **Sweet is weak because honey plots earn little.** A bigger Sweet (untested here) could make her a real pick; or accept her as the flower-lover's flavour pick.
- **Small casual gardens:** "from ~12 plots" → "from ~18 plots, noisy before". Or accept C1 (layout is a late choice).

**Limits:** scripted planners rearrange every crop around each friend, and real players won't; that rearranging is what kills Generous's mixed-bed niche. One D29 run per profile. Casual results swing with the week's crop mix. Nothing here says whether matching feels good.
