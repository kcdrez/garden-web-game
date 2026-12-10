# Sim: sunflower vs lavender after Bees 1
**Date:** 2026-12-10 · **By:** simulator · **For:** KC, game designer · **Source:** [crop-mix brief](../briefs/2026-12-10-crop-mix-pacing-review.md) (first check, pulled before test 1), D32, [R16 sim](2026-12-09-bplus-currency-timing.md) surprise 3
**Question:** after Bees 1, is there any player (casual / regular / active) or situation where lavender is the better pick than sunflower?
**Reproduce:** `npm install`, then `npx tsx tools/progression/sunflower-vs-lavender.ts` (<1 s; numbers read from `src/game/content.ts` as built)

**Answer:** **Not dominated, but it only wins in one place: the hive slots that run while you're away.** Lavender gives 3 🍯 per slot against sunflower's 2, and the queue you leave behind is the casual's whole bottleneck. Sunflower wins everything else: honey per water, per hive-minute while you're there, per plot-minute, coins, and seed. So **"lavender when I leave, sunflowers while I'm here"** is the real answer, and the mix beats either one alone for every profile.

## 1. Per unit (as built)
| per … | 🌻 sunflower | 🪻 lavender | 🍀 clover |
|---|---|---|---|
| 🍯 per 💧 | **2** | 1.5 | 1 |
| 🍯 per hive slot (the queue you leave) | 2 | **3** | 1 |
| 🍯 per slot next to mint (ceil ×1.5) | 3 | **5** | 2 |
| 🍯 per hive-minute (while you wait) | **2** | 0.75 | 1.33 |
| 🪙 seed per 🍯 | 1 | 1 | 1 |
| 🪙 net per 💧 if sold | **4** | 2.5 | 2 |

## 2. 🍯 per check-in (sun only / lav only / mix; 💧 used). Same for every profile
Every queue left behind finishes within the shortest gap (active, 1 h), so a check-in's honey depends on how long you stay, not on your profile.
| hive | stay 1 min (R16 "quick") | stay 5 min ("patient") |
|---|---|---|
| 5 slots | 12 / **15** / 16 (6/10/10 💧) | **20** / 18 / 24 (10/12/14) |
| Roomy 10 | 22 / **30** / 31 (11/20/20) | 30 / **33** / 39 (15/22/24) |
| Roomy + Busy bees | 22 / **30** / 31 | 32 / **33** / 41 |
| 5 slots, all next to mint | 18 / **25** / 26 | 30 / 30 / 38 |

**Breakeven stay** (sunflower-only catches lavender-only): 3 min with 5 slots, 7 min with Roomy, about 5 min with Roomy + Busy or with mint. Below that, lavender wins.

## 3. Per profile per day (stay 1 min; 5 slots → Roomy)
| profile | 🍯/day sun / lav | share of the day's 💧, sun / lav |
|---|---|---|
| casual (2/day) | 24 / 30 → 44 / 60 | 4% / 6% → 7% / 13% |
| regular (4/day) | 48 / 60 → 88 / 120 | 6% / 9% → 10% / 19% |
| active (17/day) | 204 / 255 → 374 / 510 | 30% / 50% → 55% / **100%** |

- **Casual and regular:** water never binds, so lavender is +25% honey (+36% after Roomy) for a quick leaver. Their real choice is the stay length.
- **Active:** after Roomy, lavender-only uses about all the water at base flow (83% with Water 1). Sunflowers make 22 🍯 for 11 💧 and leave 9 💧 an hour for coin crops. At D27 values (1 🍯 = 5 🪙) those 9 💧 in a 1 h crop (~9 🪙 net per 💧) beat lavender's extra 8 🍯. So an active player picks by what they're short of: honey → lavender, coins → sunflowers. A real choice.

## 4. What lavender costs you that the table hides
- **A plot through the gap.** A 1-minute visitor can't grow lavender during the visit (2 min). It has to be planted last time and wait in its plot. Sunflowers (20 s) grow during the visit, so their plots can hold long coin crops over the gap. Whether that matters depends on which runs out first, plots or water. This model doesn't play plots.
- **Planning.** The mix needs "plant lavender before you go, queue it last". Players may not see that the hive slot, not the water, is what's scarce. The hive panel shows the queue, which helps, but nothing points at "honey per slot".

## 5. Options (only if test 1 shows nobody plants lavender; D27: raise, never cut)
| option | per slot / per 💧 | breakeven stay (5 / Roomy) | 1-min casual 🍯 per check-in | R16 effect |
|---|---|---|---|---|
| as built | 3 vs 2 / 1.5 vs 2 | 3 / 7 min | 15 (sun 12) | — |
| **V3: lavender hive 4 → 3 min** | same | 4 / 8 min | 15 (helps only stays ≥3 min, Busy) | none (R16 bot never picks lavender) |
| V1: lavender 🍯 3 → 4 | 4 vs 2 / 2 vs 2 | **7 / 18 min** | 20 | bot unchanged (tie → sunflower); real lavender players get up to +67% 🍯 |
| V2: lavender 💧 2 → 1 | 3 vs 2 / **3** vs 2 | 3 / 7 min | 15, half the 💧 | **bot switches to lavender: R16 needs a rerun** |

- **V1 overshoots:** with an 18 min breakeven after Roomy, lavender becomes the pick for almost everyone and sunflower is left for people who sit and watch. That flips the solved pick rather than fixing it. It also ties on 🍯 per 💧 and pulls 🍯-gated levels sooner (R16 already flagged H1a as up to 24–56% sooner than T0).
- **V2** makes lavender win on water and coins too (5 vs 4 🪙 per 💧). Sunflower keeps only the "while you're there" role.
- **The no-flower gap (#32):** none of these touch friends' honey gifts (paid per well water), so a lavender buff can only *widen* the flowers-vs-none gap, not re-open it. R16's numbers stand as run, because its bot picks flowers by 🍯 per 💧 and so always plants sunflowers (except under V2).

**My pick: no change for test 1.** Lavender already has a job that depends on the check-in. If test 1 shows KC never queues lavender, use **V3** first, the gentlest change, and V1 only if V3 isn't enough.

## Surprises
1. **Clover is fully dominated now.** Sunflower beats it per 💧, per slot and per hive-minute, and ties on plot-minute and seed per 🍯. It's a Bees 1 reward too. Not asked; flagging it for the designer (a one-number idea: clover hive 45 s → 20 s makes it the "stay and watch" flower, 3 🍯/min).
2. Mint helps lavender more than sunflower because it rounds up (3 → 5 vs 2 → 3).
3. **Erratum to R16 surprise 3:** "lavender loses its point" was too strong. Its edge per hive slot was missed there, because the bot ranked flowers by 🍯 per 💧 only.

## Assumptions
- **S1:** the hive works one flower at a time; capacity 5 / 10; Busy ×0.75 (`hive.ts`). The queue left behind always finishes before the next check-in (max 40 min vs 1 h shortest gap).
- **S2:** ready flowers are always on hand (planted last visit or during this one). Plots, research and gifts aren't modelled.
- **S3:** stays of 1 and 5 min as R16's quick/patient bots; profiles as R16 C2 (casual 08/20, regular 4/day, active hourly 07–23).
- **S4:** the mix keeps one sunflower in the hive while you're there and fills the rest with lavender as you leave (the best case; a real player is sloppier).
- **S5:** water is the base well flow (20/h) or Water 1 (24/h), capped at 160 per gap. **S6:** D27's 1 🍯 = 5 🪙 is used only for the active coin comparison.
- **Sensitivity:** the answer turns on stay length (the 3 / 7 min breakevens), not on small number changes. Lavender's slot edge is one honey: if sunflower ever goes to 3 🍯 (R16's H1a3), lavender ties per slot and is dominated.

**What this can't tell you:** how long players actually stay at the hive, and whether "plant lavender before I go" feels like a nice plan or a chore. That's what test 1 is for.

## Plain summary for KC
- **Lavender isn't dead.** It makes more honey per hive spot (3 vs 2), and the spots you fill as you leave are what limit you when you're away.
- **Sunflowers win** if you wait by the hive for more than about 3 minutes (7 once the hive is roomy). They're also better for water and coins.
- **Best play:** sunflowers while you're there, lavender as you leave. That's a real, check-in-based choice, the one the brief wanted.
- **My pick:** change nothing for test 1. Watch whether you ever queue lavender. If not, try lavender's hive time 4 → 3 min.
- **Side find:** clover is now worse than sunflower at everything. Worth a look by the designer.
