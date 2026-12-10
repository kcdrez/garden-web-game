# Sim: B+ currency timing (Round 16 variants)
**Date:** 2026-12-10 · **By:** simulator · **For:** game designer, KC · **Source:** [B+ Round 16](../proposals/2026-12-09-plant-friends-bplus.md#round-16-2026-12-09-currency-timing), [L3 feedback #26/#32](../ui/2026-12-09-kc-feedback-l3.md)
**Question:** which unlock order and numbers open 📖 only when it has a use, keep each check-in to ≤2 new things, and make "honey from friends, no flowers" clearly slower?
**Reproduce:** `npm install`, then `npx tsx tools/progression/bplus-currency.ts` (~4 min; prints every table for both bot policies)

**Answer:** **N1 + H0 (TA2) fixes #26**: 0 idle 📖 and 0 locked gifts for every profile (T0: up to 27 📖 idle for 2 days). But it only splits the four unlocks if Soil 1 / Water 1 is learned in a *later* check-in. At 5 min it's usually the same sitting, so a player who lingers still gets 4 new things at once. A `[1 h]` Level 1 (my extra, TA2-L1\*) fixes that for everyone. **#32 depends on how long a player lingers:** if flower players wait a few minutes for their bees, every variant passes, even T0. If they leave after a minute (R15's bot), TA2 fails for casual and regular players, **H1a** fixes regular (just), and casuals pass only with H1a + H2b\* or sunflower 3\*.

**Model:** the built game's real rules (`src/game/`, R15 as built: gifts are 0.8 h of well flow, 1 🍯 = 1 📖 = 12 🪙), design pace, days 0–14, 12 seeds. Triggers that differ from the build are gated by the bot. Number variants patch `content.ts` in memory for one run. **Two flower-bot policies:** *quick* is R15's bot exactly (it leaves after 60 s with nothing due). *Patient* waits up to 5 min while its bees work. The **no-flower bot** never feeds the bees once friends open, and it befriends radishes up to half its plots (6 of 12).

## 1. Timeline (quick bot, median; cells: casual / regular / active)
| variant | 📖 open → 1st 📖 spent | most new things in a check-in, quick / patient | 1st gift vs T0 (H0's cost), quick / patient |
|---|---|---|---|
| T0 | 13h→3.5d / 5h→35h / 1h→16h | 4 / 4 | 37h · 24h · 15h (base) |
| TA1 | 25h→4.5d / 11h→40h / 5h→12h | 3 / 4 | +11 · 0 · 0 / 0 · 0 · 0 h |
| **TA2** | 2.5d→5.0d / 29h→2.5d / 2h→12h | **2 / 4** | +60 · +29 · +9 / 0 · 0 · +9 h |
| TA3 | 3.6d→8.6d / 40h→4.7d / 7h→29h | 2 / 3 | +60 · +29 · +9 / 0 · 0 · +13 h |
| TA4 | 2.5d→4.6d / 29h→2.2d / 2h→24h | 2 (active 3) / 4 | +36 · +16 · +9 / 0 · 0 · +9 h |
| TA5 | 13h→25h / 5h→11h / 1h→5h | 4 / 4 | 0 / 0 |
| TA2-L1 1h\* | 2.6d→5.0d / 30h→2.5d / 3h→13h | **2 / 2** | +60 · +29 · +9 / +12 · +5 · +9 h |

- **"📖 spent within 2 check-ins of opening" fails under N1** (TA1/TA2/TA4 medians 2–11 check-ins; TA2: 3–4 for casual and regular players, 8–9 for hourly actives). Only TA5 passes everywhere, because its Level 1 costs 📖. The wait is for 🍯, not a page: Soil 2 also costs 15 🍯, and a cheapest-first player buys Bees 2 (30 🍯) first.
- **H0's cost depends on research order.** A Bees-first quick casual meets friends 2.5 days later than in T0. A Soil-first one meets them 11 h later, close to the designer's ~12 h estimate.

## 2. Idle 📖 (before 📖's first use; both bots)
- **T0:** the flower bot tries "to 📖" once and turns 95–240 🪙 of crop into 📖 with no page. The no-flower bot's gift 📖 sits idle for **18–48 h, peaking at 16–27 📖**.
- **TA1:** 0.6–0.8 📖 gifts arrive before 📖 opens; 2–12 h idle. **TA3:** 0.5–1.8 locked 📖 gifts by d7; 5–21 h idle, peaking at 10–32 (friends open before 📖).
- **TA2, TA4, TA5: 0** in every profile, bot and policy. *Target met by N1 + H0.*

## 3. Flowers vs none (line 3). Cell: quick / patient. % = no-flower 🍯 ÷ flower 🍯 by d7; × = smallest slowdown to Bees 2, Soil 2 or Herbs 1. Pass = ≥1.5× on all three, or ≤60% 🍯.
| variant | casual | regular | active |
|---|---|---|---|
| T0 | FAIL 94% 1.1× / pass 30% | FAIL 74% 1.3× / pass 28% | pass / pass |
| TA2 | FAIL 154% 0.8× / pass 38% | FAIL 89% 1.2× / pass 35% | pass / pass |
| TA3 · TA4 · TA5 | FAIL 92–193% / pass 32–47% | FAIL 71–102% / pass 28–36% | pass / pass |
| **TA2-H1a** (sunflower 2) | FAIL 81% 1.0× / pass 28% | **pass 62% 1.5×** / pass 22% | pass / pass |
| TA2-H1b (hive 7/14) | FAIL 156% 0.8× / pass 40% | FAIL 81% 1.1× / pass 27% | pass / pass |
| TA2-H2a (petal +10) | FAIL 142% 0.8× / pass 34% | FAIL 77% 1.1× / pass 31% | pass / pass |
| TA2-H2b (½ 🍯 per 💧) | FAIL 90% 0.9× / pass 21% | pass 40% / pass 15% | pass / pass |
| TA2-H1a+H2a | FAIL 75% 1.0× / pass 25% | pass 55% 1.5× / pass 19% | pass / pass |
| TA2-H3 (no 🍯 gifts) | pass 5% / pass 3% | pass 2% / pass 1% | pass / pass |
| TA2-H1a3\* (sunflower 3) | pass 51% 1.4× / pass 24% | pass 45% 1.8× / pass 22% | pass / pass |
| **TA2-H1a+H2b\*** | **pass 43% 1.3× / pass 13%** | pass 25% 1.9× / pass 8% | pass / pass |

- **Never stuck:** 0 stuck check-ins anywhere. Under H3 the no-flower bot's Almanac **freezes**: 0 levels after d7, and it stays at 3 friends because Soil 2 needs 🍯. That's "impossible", as designed.
- **Sensitivity (gift size ±20%, TA2-H1a):** regular quick at ×1.2 → **FAIL** (74%, 1.48×); at ×0.8 → pass (41%). Casual quick fails at both. Patient passes at both. The regular pass on H1a is knife-edge.

## 4. R15 lines rechecked (flower bot)
- **🍯 gift share d7 ≤ ⅓:** regular and active pass in every variant (quick 0–25%, patient 0–12%). Quick casual is borderline under T0, TA1 and TA5 (34–35%), and 23% under TA2.
- **Gift ÷ a plot 0.5–1.0:** TA2 0.55 / 0.44 / 0.61 (quick). Patient casuals get **1.15** (a friend beats a plot). H2b variants push regular players to 0.31–0.42 in most runs, below the line.

## 5. H1's pacing cost (flower bot, hours to 🍯-gated levels)
- **Quick:** TA2 alone delays casual and regular players' Bees 2 → Bees 3 by 10–120% vs T0. H1a makes them **27–54% sooner than TA2** (flag), which nets out to at most 24% sooner than T0 (Soil 1 and Bees 2 still come up to 46% later; that's H0's order). Actives: 18–56% sooner than T0 (flag).
- **Patient:** H1a is ≤19% sooner than T0 for casual and regular players and ≤9% for actives. Against TA2 it's up to 28% sooner for casuals and 39% for actives' Water 2 / Bees 3 (flag).
- **H1a3\*:** up to 44–52% sooner than T0 (flag; BEE_HONEY would need a nudge). H1b, H2 and H3 don't speed the flower bot up.

## 7. Outside d0–7 (paper, one line)
Under TA2-H1a the no-flower bot draws **84–134 🍯/day from 6 radish friends at d7–14** (both bots), so it covers the built Almanac's whole 🍯 bill (~1,725) by about **d16–25** with no flowers. Mothers only add to that (radish friends are Ready at 7 d; graduation isn't modelled). "Slower" holds in week 1, then fades.

## Surprises
1. **Linger time decides #32, not hive size.** A quick casual's honey is capped by check-ins and leaving early (R15's 10–15 🍯/day). H1b (bigger hive) does nothing for them. A casual who waits 5 min makes 3–4× as much by d7.
2. **N1's split needs a slow Level 1.** At 5 min, Soil 1 lands in the hive's check-in → 4 new things.
3. **H1a makes sunflower the best 🍯 per 💧** (2.0 vs lavender's 1.5) and the fastest, so lavender (Bees 1's reward) loses its point: a possible solved pick. H1b doesn't have this problem.
4. **TA2 alone makes quick casuals slower on their own** (T0's early friend was paying for their first levels).

## Assumptions (for the designer)
- **C1:** R15 is as built in `content.ts`. Mothers are out of scope. Simulated to d14 so Herbs 1 isn't cut off; lines are read at d3/d7.
- **C2:** check-ins as R15 G3 (casual 08/20, regular 4/day, active hourly 07–23); sessions cap at 30 min.
- **C3:** every friend's 💧 petal is filled. **C4:** a player tries "to 📖" once on the first crop after it opens.
- **C5:** the no-flower bot plants radishes to befriend, and before friends open it heads for the trigger level.
- **C6:** research is cheapest-first (🍯 + 📖), with ties in build order (Bees first); a Soil-first tie-break was run as a check.
- **C7:** the patient policy is mine; R15's bot is "quick". **C8:** TA1/TA3 notes gifts before 📖 opens still pay (counted as locked); C2's weight-0 rule applies only in TA4. **C9:** new things: the hive counts as 2 (bees + Almanac), 📖 as 1 and 💛 as 1. An unlock between check-ins counts at the next one. "Visible" = the level can be started.
- **C10:** H3: the petal tilts 📖 +20. \* = my extra runs. **T0-KCpace skipped:** it needs run B's crop dev speed (KC's Q4).

## Options (you propose, KC decides)
- **N1 + H0: yes (TA2).** Add **Soil 1 / Water 1 time 5 min → `[1 h]`** so 📖 and 💛 arrive one check-in after the hive.
- Reword the "📖 spent within 2 check-ins" target to "never held without a page that asks for it" (N1 meets that), or lower Soil 2's 🍯.
- **H1a (sunflower 2) over H1b.** Watch lavender, or make lavender 4–5 🍯 to keep it worth growing.
- **For casuals,** pick one: accept it (a quick casual's friend path is about as fast, but costs half the garden), or add **H2b** (TA2-H1a+H2b\* passes every profile under both bots and stays within 25% of T0's pace for casual and regular players; cost: honey gifts are half-size, and befriending a regular's plot drops to 0.33–0.42×).
- **H2a: drop** (−10% no-flower honey). **H3: not needed.**

**What this can't tell you:** how long real casuals linger (the biggest swing here: ask KC), whether 2 unlocks per check-in feels calmer, and whether a friends-only garden is fun.

## Plain summary for KC
- **Pass:** TA2 (notes and friends open with your first Soil/Water level) fixes idle notes and locked gifts. Add a 1 h Level 1 so it really splits the hive's unlocks.
- **Honey without flowers:** fine if players wait for their bees. If they leave fast, sunflower 2 🍯 (H1a) fixes regulars, and casuals need half-size honey gifts too (H2b).
- **My proposal:** N1 yes · H0 yes · H1 = sunflower 2 (not a bigger hive) · H2 = ½ 🍯 per 💧 only if casuals must pass · H3 no.

**Erratum (2026-12-10):** surprise 3 ("lavender loses its point") was too strong. Lavender still gives more 🍯 per hive slot (3 vs 2), which wins for the queue left while away; the bot ranked flowers by 🍯 per 💧 only. See [sunflower vs lavender](2026-12-10-sunflower-vs-lavender.md).
