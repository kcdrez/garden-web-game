# Sim: is watering a friend worth its water? (#36)
**Date:** 2026-12-11 · **By:** simulator · **For:** game designer, PM, KC · **Source:** [friends words proposal](../proposals/2026-12-11-friends-words.md), balance note under Fork 3 and the "fragile spot" under the gift label
**Model:** paper (the build's `giftWater`) + the **built** game days 0–14 through `src/game/` (the gift-size sim's bot, `play()` in `tools/progression/bplus-giftsize.ts`, WC0.8-U1 = the build's 0.8 h gift), 12 seeds, one pumpkin friend watered every gift.
**Reproduce:** `npm install`, then `npx tsx tools/progression/watering.ts` (~12 s)

**Question:** watering costs 5 💧 and adds ½ portion. Is that a loss for water-bound players and free for players whose well spills? Do the designer's options (cost 5 → 2 💧, or ½ → 1 portion) fix it? Is the "Mixed" label flip safe?

## Answer
**The designer is right that it's a small loss, but wrong about who escapes it: nobody does in the first two weeks.** Wells spilled anyway for only 19% of casual waterings and 0% of regular and active ones, so the 5 💧 really comes out of crops (−3 to −4.7 💧-eq of crops per watering vs +1.6 to +1.9 in the gift). **Recommend cost 5 → 2 💧, keeping ½ portion:** it's break-even for every profile, keeps gift sizes where R15 put them, and the label flip stays the payoff. The label flip is 1 point from the edge; see 3.

## 1. Paper: one watering (💧-eq; 1 💧 = 1 🍯 = 1 📖 = 12 🪙)
| well flow | gift | +½ portion | +1 portion | gain ÷ cost, 5 💧 (½ / 1) | 2 💧 (½ / 1) |
|---|---|---|---|---|---|
| +20/h (start) | 16 | +1.1 | +2.3 | 0.23 / 0.46 | 0.57 / 1.14 |
| +24/h (Water 1) | 19 | +1.4 | +2.7 | 0.27 / 0.55 | 0.69 / 1.37 |
| +30/h (Water 3) | 24 | +1.7 | +3.4 | 0.34 / 0.69 | 0.86 / 1.71 |
| +40/h (Water 5) | 32 | +2.3 | +4.6 | 0.46 / 0.91 | 1.14 / 2.29 |
At 5 💧, watering never pays its water at any well level. At 2 💧 and ½ portion it breaks even around +35/h.

## 2. Built game, days 0–14, per watering (💧-eq) and total change vs never watering
| option | casual | regular | active |
|---|---|---|---|
| well spilled anyway (water free) | 19% | 0% | 0% |
| **5 💧, ½ (built)** gift / crops / total | +1.9 / −4.5 / **−43** | +1.8 / −3.1 / **−27** | +1.6 / −4.7 / **−77** |
| **2 💧, ½** | +1.9 / −1.8 / **+1** | +1.8 / −0.7 / **+22** | +1.7 / −0.8 / **+23** |
| 5 💧, 1 | +3.0 / −3.8 / −12 | +2.9 / −2.9 / 0 | +3.6 / −4.7 / −26 |
| 2 💧, 1 | +3.0 / −1.3 / +28 | +2.9 / −0.6 / +47 | +3.9 / −0.4 / +88 |
Waterings per 2 weeks: 17 / 20 / 25. The totals are under 1% of a player's two-week income (8–12k 💧-eq) either way: a feel question more than an economy one.

## 3. The "Mixed" label edge (real `giftLabel`)
- **Generous** flips from *Mixed* to *Mixed, more honey* at water weight **≥ 19**; today's 20 is **1 point** from not flipping (A − C = 16 vs threshold 15).
- **Eager** flips (*Coins & honey* → *Honey & coins*) at weight ≥ 11: safe.
- Fix options: threshold `[15 → 12]` (Generous then flips from weight 15: 5 points of margin, and Generous alone stays *Mixed* at A − C = 1), or weight `[20 → 25]` (A − C = 20). The threshold is cheaper, but check it against the later "a mix" personality (Sunny) before choosing.

## Surprises
1. **"Free when the well spills" barely happens before day 14.** Even casuals arrive to a full well only ~1 time in 5 after watering, because the bot's wells keep growing and plots fill up. Spilling may matter later (the R13 report saw it from month 2), but test 1 lives in the first fortnight.
2. A crop gets about 0.6–0.9 💧-eq out of each 💧 (bot's crop mix), so the paper's 12 🪙-per-💧 parity overstates what the water would have earned; that's why 2 💧 already breaks even at +24–30/h.
3. **1 portion keeps 5 💧 a small loss** for casual and active players. Doubling the gift effect is weaker than cutting the cost.

## Assumptions
W1 The bot waters at its first check-in with ≥ the cost in 💧, once per gift (as the earlier gift-size runs did). W2 "Spilled anyway" = the well was full when the player next arrived. W3 Crop loss = the paired drop in loop income (coins/12 + honey + notes) vs the same seed never watering; path noise per seed is a few 💧-eq, so the totals' sign is firm only where the per-watering numbers agree (5 💧 loses; 2 💧 doesn't). W4 One friend (a pumpkin), base 7 portions, the build's +20 🍯 tilt.

## Options for the designer (you and KC decide)
- **Recommended: water cost `[5 → 2 💧]`, ½ portion.** Never a loss, gift sizes unchanged, and "Watering adds about 1 🍯" stays honest.
- 2 💧 and 1 portion: a small, clear win every time. Watering becomes an always-do chore, and the gift grows +14%; friend vs plot was 0.5–0.7× (R15), so it stays under round 12's 1.0× line with one petal. Recheck once three care kinds exist.
- Either way, move the "Mixed" threshold to 12 (or the weight to 25) so the teaching flip doesn't rest on rounding.

**Limits:** one bot, one friend, two weeks; it can't tell whether a 2 💧 tap feels like care or a chore.
