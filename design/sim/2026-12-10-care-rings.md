# Sim: care rings (R1, D97): sizes, payback, solved picks, honey (#55, #32)
**Date:** 2026-12-10 · **By:** simulator · **For:** game designer, PM, KC · **Source:** [care and plots](../proposals/2026-12-10-care-and-plots.md), "Follow-up to #55", R1; D97
**Model:** the **built** game (real rules in `src/game/`, the gift-size bot, no care) gives the check-ins, the well's flow and an ordinary plot's income for days 0–60. One kept pumpkin (and radish) is replayed on those check-ins with the build's numbers (stages, 12 h gift, 0.8 h of flow, line seeds). Rings are simulated in `tools/`; `src/` is untouched (`CARE.enabled` stays off).
**Reproduce:** `npm install`, then `npx tsx tools/progression/care-rings.ts` (~20 s)

**Question:** what ring sizes keep a fully ringed plant under 0.9× a plot; is singing ever right for a daily player, and is fertiliser ever wrong; is any trait or order a solved pick; what do rings do to the honey share?

## Answer
**Fertiliser +10% of the gift per ring and singing −1 h per ring keep the bed under 0.9× for every profile (active 0.89). No useful size keeps the Meadow under 0.9× for the active player: unringed they're already at 0.75×.** Singing is never right for a daily player, and fertiliser is never a loss. But **each profile has a solved pick**, and singing's worth depends on the player's daily rhythm, which the player can't see.

## Per profile (pumpkin, by day 60; one gift ≈ 19–32 💧-eq; 💧-eq = 12 🪙)
Designer's sizes (fertiliser +12.5%, i.e. `+24 🪙` on a 192 🪙 gift; singing 12 → 10 h per ring; weeding +1 seed):
| profile | gifts/day in Meadow: none → 1 song | ring 1 alone: 🎵 / 🌱 / 🐛 | 🌱 pays back | best plan (runner-up) | worst plan ÷ plot: bed · Meadow |
|---|---|---|---|---|---|
| daily (1/day) | 0.99 → 0.99 | −19 / +132 / −19 | 9.0 d | 🌱🌱🌱 (🌱🌱🎵 −31%) | 0.41 · 0.49 |
| casual (08 + 20 h) | 1.18 → 1.80 | **+936** / +234 / −19 | 5.4 d | 🎵🌱🌱 (🌱🎵🌱 −3%) | 0.78 · 0.93 |
| regular (4/day) | 1.49 → 1.98 | **+841** / +301 / −19 | 4.7 d | 🎵🌱🌱 (🌱🎵🌱 −2%) | 0.84 · 0.98 |
| active (hourly) | 1.79 → 1.99 (3 songs: 2.99) | +321 / +397 / −19 | 3.6 d | **🎵🎵🎵** (🌱🌱🎵 −37%) | **0.93 · 1.24** |
| breeder (regular, takes seeds) | — | +819 / +101 / +365 | 4.7 d | 🎵🐛🐛 (🎵🌱🐛 −1%) | 0.84 · 0.47 |

Suggested sizes (fertiliser +10%, singing −1 h per ring, weeding +1 seed):
| profile | ring 1 alone: 🎵 vs 🌱 | best plan (runner-up) | worst plan ÷ plot: bed · Meadow |
|---|---|---|---|
| daily | −19 vs +102 | 🌱🌱🌱 (−32%) | 0.39 · 0.47 |
| casual | +936 vs +183 | 🎵🌱🌱 (🌱🎵🌱 −4%) | 0.76 · 0.90 |
| regular | +159 vs +237 | 🎵🎵🌱 (🎵🌱🎵 −8%) | 0.74 · 0.86 |
| active | +321 vs +314 | 🌱🎵🌱 ≈ 🎵🌱🌱 ≈ 🌱🌱🎵 (within 2%) | **0.89** · 0.99 |
| breeder | +146 vs +77 | 🎵🎵🐛 (−12%) | 0.74 · 0.38 |
Payback per ring: 🌱 3.6–9 days (daily slowest); 🎵 0.4–2 days when it works, never when it doesn't; 🐛 never for non-breeders, 2.6 days at Rooted for a breeder (15–22 days at Friend or Grown, because seeds only come once a plant is Rooted).

## Surprises
1. **Singing is a step, not a slope.** A held gift plus 8 hours of sleep means "sooner" only pays when it moves a gift across one of your check-ins. Twice-a-day players at 08:00 + 20:00 miss the 12 h gift by minutes about 40% of the time, so one song gives +52% gifts. At 09:00 + 19:00 they already get under 1 a day, and one song (−1 h) adds nothing. The active player gains nothing from songs 1–2 and +50% from song 3 at −2 h. Nobody can see which case they're in, so it's hidden player math.
2. **The 12 h gift sits on a twice-a-day rhythm (no rings needed).** Every twice-a-day rhythm I tried collects only 0.88–1.17 gifts a day. A base gift of 11 h or 10 h just moves where that happens, and it lifts the plot ratio (casual 0.46 → 0.65 at days 0–14).
3. **Weeding is a dead ring for anyone who doesn't take line seeds:** one gift lost for nothing. For a breeder it halves the taps (50 → 25 by day 60) for the same seeds planted.
4. **"Three different cares" removes the choice.** With no repeats, every profile ends with all three, and the best order beats the worst by 20–25% (pumpkin; 3–12% for radish), always with 🐛 last. Only the order is left to pick.
5. **±20% on fertiliser flips no pick. ±20% on singing does:** at −2.4 h, regular and breeder players go 🎵🎵🎵 (12 → 4.8 h).

## Honey (#32): one kept pumpkin's 🍯 ÷ all 🍯, at d14 · d30 · d60 (Eager; Generous 2–5 points lower)
| plan | daily | casual | regular | active |
|---|---|---|---|---|
| no rings | 24 · 29 · 31% | 22 · 24 · 32% | 12 · 21 · 37% | 14 · 27 · 44% |
| 🌱🌱🌱 | 22 · 31 · 36% | 23 · 27 · 38% | 13 · 24 · 44% | 15 · 31 · 50% |
| 🎵🌱🌱 | 20 · 28 · 34% | 27 · 32 · 45% | 15 · 28 · 48% | 15 · 31 · 50% |
Rings move the share by −4 to +5 points by day 14, while 🍯 still buys research. They land after days 7 and 21, so no early shortcut. The late rise comes mostly from the hive going quiet once the Almanac is done (A9), not from rings.

## Assumptions (for the designer)
- A1 Filling a ring takes the place of collecting a ripe gift (that gift, at its size then), at the first ripe gift after the ring is earned. Later timing wasn't tested.
- A2 Repeats are allowed (🎵🎵🎵). The proposal doesn't say. Rankings without repeats are in the script's output.
- A3 Fertiliser is a share of the base gift per ring, so it grows with the well (the designer's `+24 🪙` = 12.5% at today's flow). Singing takes hours off the 12 h gift per ring, added up. Weeding is +1 seed per take **and** +1 pouch room.
- A4 A line seed is worth its seed price, plus Generous's +15% on the sale. The breeder plants one line seed per check-in and takes a full tap whenever it fits, otherwise the gift.
- A5 Rooted at the first check-in once ready, always seated (the gift never pauses). Upkeep isn't subtracted (it's the same for every plan).
- A6 Gifts are counted at expected value (💧-eq and 🍯 by the personality's odds), half Eager and half Generous, over 12 jitter seeds. The plant's gifts don't feed back into the garden (the care sim found ≤2%).
- A7 The ÷ plot line is round 12's (G10). **bed** = after ring 2, until Rooted. **Meadow** = after ring 3, to day 60. Calibration matches the care sim (0.46 / 0.53 / 0.62 for days 0–14).
- A8 **Which line applies to a Rooted plant?** It doesn't use a plot. I sized against the bed and report the Meadow. If the Meadow must also stay under 0.9×, fertiliser has to drop to about +4% (+5% still gives active 0.91×), which takes 25 gifts (2–4 weeks) to pay back.
- A9 The bot stops sending flowers to the bees once research is done (~day 14), so the honey shares after day 14 run high.

## Options for the designer (you and KC decide)
- **A. Placeholders: 🌱 +10% of the gift per ring (`+19 🪙, or +2 🍯, or +2 📖` at today's well), 🎵 −1 h per ring (12 → 11 h), 🐛 +1 seed per take and +1 pouch.** Slack is thin: the bed peaks at 0.89 (active). 🌱 +12.5% crosses (0.93), and 🎵 −1.5 h sends active 🎵🎵🎵 to 1.21 in the Meadow. **Safer: 🌱 +7.5%** (bed 0.87, Meadow 0.95), though it reads small (`+14 🪙, or +1 🍯`).
- **B. Allow at most one 🎵 per plant.** This removes the worst overshoot (🎵🎵🎵 at 1.2–2.1×) and the "−2.4 h flips to all-songs" sensitivity. It keeps repeats for 🌱 and 🐛.
- **C. Rethink singing (a designer question).** Any "gifts come sooner" trait is a step function on the player's rhythm. It's solved-yes or worthless, and nobody can see which. A trait whose value grows smoothly would pass "says plainly what it does".
- **D. Weeding:** say on the ring that it only helps if you take seeds, or let it act before Rooted. Otherwise it's a trap for 4 of 5 profiles.

**Limits:** bots on fixed schedules. Real players drift, which blurs surprise 1 but doesn't remove it. Nothing here says whether "Pip's a singer" feels good, or whether a per-rhythm best pick reads as identity or as a solved choice.
