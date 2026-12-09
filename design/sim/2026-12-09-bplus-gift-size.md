# Sim: B+ gift size (Round 15 variants)
**Date:** 2026-12-09 · **By:** simulator · **For:** game designer, KC · **Source:** [B+ Round 15](../proposals/2026-12-09-plant-friends-bplus.md#round-15-2026-12-09-gift-size), [L3 feedback #24/#25](../ui/2026-12-09-kc-feedback-l3.md)
**Question:** which gift size, exchange rate and unlock stop a friend's gift from skipping the 🍯 and 📖 loops, for casual, regular and active players?
**Reproduce:** `npm install`, then `npx tsx tools/progression/bplus-giftsize.ts && npx tsx tools/progression/bplus-giftsize-late.ts` (~16 s)

**Answer:** The numbers-only fix (WA) fails, and so does every share. At a share small enough for the pumpkin (0.002), a radish gives 1.3× as much and a potato almost nothing, and 5/4 rates keep 🍯 gifts over ⅓. **WC2-U1 fixes KC's bug**: the loops stay used (🐝 87–105% of a no-friend garden, the build had 7–16%), no gift arrives locked, and every kind gets the same size. But WC2-U1 is about 2× too big for the 12 h and 20% lines, and no variant passes all 7 lines. Casual 🍯 fails every variant, because a casual's honey loop is tiny.

**Models:** **Built** = the real rules in `src/game/`, days 0–14, 12 seeds. My bot befriends the first pumpkin, and gifts are sized per variant at design time. **Paper** = the D29 model with the B+ layer at d30/60/120: a quarter of plots hold pumpkin friends, and mothers drink. The built game's content ends at about 2 weeks.

## Results (each cell is casual / regular / active)
| variant | 1st gift 💧-eq (reg) · vs 12 h income (10–25%) | levels sooner (≤20%) | 🍯 gift share d7 built (≤⅓) | 🍯 share d120 paper | gift ÷ a plot: d0–7 built · whole stay paper (0.5–1.0) | 🐝 use vs no friend (reg) |
|---|---|---|---|---|---|---|
| V0 (as built) | 1739 · ×109/×28/×17 | 35/57/29% | 100/99/98% | 93/87/82% | 55/37/48 · 3.2/1.4/1.1 | 10% |
| WA1 0.01 | 174 · ×11/×2.8/×1.7 | 35/53/23% | 96/76/55% | 59/40/31% | 5.5/3.7/4.6 · .32/.14/.11 | 61% |
| WA2 0.005 | 87 · 544/138/85% | 35/44/16% | 90/59/30% | 42/25/18% | 2.8/1.9/2.2 · .16/.07/.06 | 97% |
| WA3* 0.002 | 35 · 217/55/34% | 27/32/6% | 67/34/15% | 22/12/8% | 1.1/0.7/0.9 · .06/.03/.02 | 104% |
| WB1 cap 2 h | 36 · 192/57/38% | 25/30/8% | 63/29/11% | 20/10/7% | 1.1/0.8/1.0 · .06/.03/.02 | 105% |
| WB2 cap 4 h | 18 · 96/29/19% | 15/22/6% | 45/17/6% | 11/5/4% | 0.5/0.4/0.5 · .03/.01/.01 | 105% |
| WB3 cap 6 h | 12 · 64/19/13% | 9/20/3% | 35/14/4% | 8/4/2% | 0.4/0.3/0.3 · .02/.01/.01 | 106% |
| WC1 1.0 h | 26 · 113/41/27% | 20/27/6% | 53/27/11% | 44/31/23% | 0.7/0.6/0.8 · .14/.09/.07 | 104% |
| WC2 1.4 h | 36 · 160/57/38% | 24/31/8% | 62/31/13% | 52/38/30% | 1.0/0.9/1.2 · .20/.13/.10 | 105% |
| WC3 2.0 h | 51 · 229/81/54% | 28/35/12% | 72/43/18% | 61/47/37% | 1.4/1.2/1.7 · .29/.18/.15 | 103% |
| WC2-old 5/4 | 73 · 382/116/71% | 33/43/16% | 87/57/35% | 72/60/50% | 2.2/1.8/2.4 · .42/.26/.22 | 97% |
| **WC2-U1** | 36 · 67/57/35% | 33/31/12% | 57/31/12% | 52/38/30% | 1.0/0.9/1.2 · .20/.13/.10 | 105% |
| WC0.8*-U1 | 21 · 38/33/20% | 26/25/9% | 45/23/8% | 38/26/19% | 0.6/0.5/0.7 · .11/.07/.06 | 105% |
| WC0.6*-U1 | 15 · 29/24/15% | 22/21/10% | 33/17/6% | 32/21/15% | 0.4/0.4/0.5 · .09/.05/.04 | 104% |

\* = extra runs I added, not on the designer's list. A control friend whose gifts are ~0 reads 2/9/3% on "levels sooner", so treat ±10 points on that line as noise.

**The other report lines**
- **📖 share:** passes for regular and active players in every WB and WC variant (≤19% built, ≤5% paper). For casuals it fails at d3 (58%) unless U1 is on (14%).
- **Mothers at d120 (line 5):** gifts are 7–9% of income under WC2 (mothers 4–6%). Under V0 they are 41–47% (mothers 27–30%). Round 13 measured 30–41%.
- **Well as a solved first buy (line 6):** no. Researching Water first gives fewer Almanac levels in every profile (regular 13.1 → 12.0 by d14), and friends only add +4–11% gift water for casual and regular players (−13% for active). In the paper model gifts are ≤9% of income, so the well's second payoff is small.
- **Gifts never shrink (line 7):** 0 base-size drops in every run. At the 5/4 rates, though, a 🪙 gift is worth about 0.4× a 🍯 gift at loop parity, so about 30% of consecutive gifts drop in value. L1 removes that.
- **Locked gifts (#25):** at design pace only 4% of casual gifts (0% for the others) arrive before the hive is built, because the hive opens with that same pumpkin. KC saw it at test pace ÷720. U1 makes it 0%, and casuals wait 10 h longer for their first gift (33 → 43 h).
- **Kind spread (radish friend vs pumpkin friend, first gift):** WA gives the radish 1.3× the pumpkin's gift. WB gives the radish 1–2 💧-eq. WC gives both the same.

**Is "Let it stay" a real choice?** V0, WA1 and WA2: no, befriending is always right (2–55× a plot). WB: a radish friend is always wrong (about 0× a plot). WC1, WC2 and the 0.8 h version: yes, early on (0.5–1.2× a plot), though WC3 tips into always right (1.2–1.7×). Late in the paper model, every sized variant falls to 0.02–0.3× a plot, because the D29 tree's crop value outgrows the well 5–10×. From about day 30 the friend becomes a love pick, not an income pick.

**Sensitivity (WC2-U1, ±20%):**
- Hours 1.12 / 1.68: regular first gift 46 / 68% of 12 h income, levels sooner 30 / 33%, regular paper 🍯 33 / 43%. Pass/fail doesn't change except the regular paper 🍯 line, which goes from fail to borderline at ×0.8.
- 🪙 per 💧 9.6 / 14.4: changes only 🪙 gifts, and no line moves.

## Surprises
1. **Casuals make almost no honey** (built: about 10–15 🍯/day; paper: 12/day at d30). The hive holds 5 flowers, and a twice-a-day player fills it twice. Any gift that feels noticeable is then more than ⅓ of a casual's 🍯. The fix lives in the hive or the casual loop, not in gift size.
2. **Two of the targets conflict in the build.** A regular player really earns about 60 💧-eq per 12 h on days 1–2, not 240: plots are few and the well spills overnight. "10–25% of 12 h" works out to 6–15 💧-eq, while "noticeable = 20–40 🍯" works out to 33–67%.
3. **Build parity confirmed** (fault 2): start crops pay 4–17 🪙 per 💧 (pumpkin 11.9), 📖 pays 1 per 💧 and 🍯 pays 0.4–1.5 per 💧. L1 alone cuts the regular 🍯 share from 57% to 31% (WC2-old vs WC2).
4. **A dev bug, not design:** `isStuck` counts a friend's plot as a crop. A player can befriend their last crop, or spend their last coins with only a friend left, and is then stuck until a 🪙 gift. My bot applies the guard without friends (G12).

## Assumptions (for the designer)
- **G1:** the gift is sized in the model. Crops, water, hive, research, notes and builds use the real rules.
- **G2:** 7 portions, +½ per petal (round 14b). The build still has 6 and +1.
- **G3:** check-ins. Casual: 08:00 and 20:00. Regular: 4 a day, 07–23. Active: hourly, 07–23. A session ends after 60 s idle or at 30 min, as in `tools/sim.ts`.
- **G4–G7:** the 💧 petal is always filled. Builds under 300 🪙 come first, then notes. The bot plants pumpkins until the first friend. It stocks honey for the next two levels and notes for the next level that needs notes.
- **G9–G11:** 12 h income = half of the no-friend garden's previous 24 h. "Gift ÷ a plot" compares gifts with an average plot's income. "Levels sooner" = 1 − Σ start times, befriend vs never.
- **G13–G16 (paper):**
  - mothers drink 4/hr from ¼ of the flow
  - a quarter of plots are pumpkin friends
  - the loops lose the friends' share of plots
  - shares use 7-day windows
- **Personalities:** only the build's two (Eager, Generous). The paper casual's 📖 at d30 is 0 (it's the planner's routing), so that cell reads 100%.

## Options for the designer (you propose, KC decides)
- **O1. WC-U1 at `[0.8 h]`** instead of 1.4 h. It passes ⅓ and 0.5–1.0× for regular and active players early, but misses the 12 h target (33%) and the 20% line (25%). At 0.6 h it passes the 12 h and 20% lines (borderline), but a friend gives only 0.4× a plot.
- **O2.** Judge L3 on regular and active players only, and look separately at casual honey (hive size, or L2's coin-leaning odds, which I haven't run yet).
- **O3.** Decide whether the 0.5× line must hold past about day 30. If it must, W3 needs a late scaler (for example the B+ late well ×2). If not, write "friends are for love late".
- **O4.** Keep U1: it gives 0 locked gifts at a 10 h cost for casuals.
- **O5.** Tell the developer about the `isStuck` gap.

**What this can't tell you:** whether a 20 💧 gift feels like a gift or like a rounding error. Whether players befriend for love. How KC's dev-pace skipping colours the feel. Bots don't get excited about a big honey pot.
