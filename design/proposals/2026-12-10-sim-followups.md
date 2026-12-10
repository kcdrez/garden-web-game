# Sim follow-ups: S3's routes, rooted upkeep, Bees' later levels (D129, D77)

**Date:** 2026-12-10 · **By:** game designer · **For:** PM (best-fit calls while KC is away; KC can override) · **Status:** proposal
**Answers:** [pairing-leg sim](../sim/2026-12-10-pairing-leg.md) (D129, [proposal](2026-12-10-pairing-leg.md)) and
[D29 Run 1](../sim/2026-12-10-d29-run1.md) (D77, [slice 1 proposal](2026-12-10-d29-slice-1.md)).
**Brief:** none of its own; the two proposals' briefs stand ([D29 slice](../briefs/2026-12-10-d29-progression-slice.md); the
pairing leg's framing in [batch 19](../ui/2026-12-09-kc-feedback-l3.md)). KC's direction: "just get things moving and
make best fit decisions". All numbers below are numbers only (no new mechanics), per KISS.

---

## 1. S3 "Grow up here": the plot route wins 12/12

**What the sim really found.** The trade I drafted was "gifts while growing" against "a free plot". After week 1 a
plot is worth 0–21 💧-eq a day and gifts are worth 32–64, so the free plot buys almost nothing and no Meadow speed can
make up for zero gifts. The price I picked (no gifts, 1.5× slower) was the wrong currency.

**The sim's options, judged against KC's goal for S3** (a reason to want this plant to stay, not a better number;
no solved pick):
- **(a) full gifts + 1.5× to Rooted** (sim's lean): it only wins because the model counts rooting *later* as a saving
  (less upkeep) and doesn't value rooting at all (pairings, line seeds). Once rooting is valued it may flip to a
  solved plot pick, and players feel "slower" more than they feel "free plot". It rests on a number nobody has yet.
- **(b) 1× stages, ½ gifts all along:** closest, nothing new to explain, but the plot route still wins for everyone
  (by 8–30%).
- **(c) keep as drafted, tell KC it's a feel choice:** honest, but it breaks the "neither is solved" D129 asked for.

**Recommendation: (b'), the sim's (b) tuned up. Meadow-raised seedlings grow at 1× their kind's stages and give ¾
gifts from the start.** `[PLACEHOLDER: ¾ until the rerun]`
- It keeps KC's intent and makes it warmer: the seedling is a family member from day one, growing up *and gifting*
  beside its parents. It's the only plot-free path to a rooted plant, as before.
- It drops the 1.5×: D129 already says same-kind seedlings keep their kind's stages; the 1.5× was only a price, and
  "slower" is a price that reads as punishment.
- Rough read of the sim's table (linear between ½ and full gifts): at ¾ the plot route still wins by ~15% for casual
  and regular pumpkins, and it's about a tie for active players (whose plots are worth the most). That's the split I
  promised: plot-short players lean Meadow, gift-hungry players lean plot. On D29's slower plot ladder (D99), plots
  bind longer, which pushes toward the Meadow.
- Honest note for KC: the gap between the routes is small either way, so S3 is mostly a feel choice ("where do they
  grow up?") with the numbers kept near-equal. That's fine as long as neither route wins for everyone.

**Rerun needed** (not blocking slice 1; the leg isn't built until D29 places it): S3's table at 1× with gifts ½ / ⅔ /
¾ / full, on D29's plot ladder if the tool can, and with the §2 upkeep. If it can, count a rooted plant's line seeds
as gifts so rooting sooner isn't a pure cost. Target unchanged: neither route wins for every profile. If ¾ still loses
for everyone, try full gifts at 1× (the Meadow then wins by exactly the plot's worth, which is near zero: a fair coin).

## 2. Side finding: a rooted plant drinks more than it gives (at 4 💧/h)

**It's a problem, though the sink itself is intended.** The Meadow is meant to drink the well's *surplus* (D29 wells
spill 41–98% for casual and regular players, so there the drink is free). But Rooted is the goal of the whole Keep
leg. If an awake rooted plant loses water whenever water is short, the best play is "rest them all", rooting becomes a
cost, and the sim already shows it ("rooting sooner costs"). That's a solved pick and the opposite of plants that feel
like friends.

**The rule to hold:** when water binds, an awake rooted plant's day of drinking should be at most about half its day
of gifts. Gifts are 1.6 h of the well's flow a day, so upkeep ≤ flow ÷ 30.
- Built well (24–40 💧/h): ≈1 💧/h, the test value. ✓
- D29 well, early (~50/h): ≈1.7. Late (~130/h): ≈4. So the 4 💧/h from the B+ water sim only fits a late well.

**Recommendation: design upkeep 4 → 2 💧/h** (flat, no new rule). Break-even at 30 💧/h of flow, comfortably positive
on any D29 well. Fallback if 2 gives too many drinking seats: keep 4 and make a gift 1.5 h of flow instead of 0.8.
**Rerun needed** (not blocking slice 1; the Meadow moves onto D29 in a later slice): the B+ water check with upkeep 2,
share ¼: gift share stays under ½, the active crop loss holds (the earlier sim says share, not upkeep, sets it), and
an awake rooted plant is net positive for every profile.

## 3. D77: Bees' later levels go flat

**Recommendation: keep 15 levels, smaller steps, plus B2.**
| knob | L1 | then a level | cap | reached at |
|---|---|---|---|---|
| 🐝 Busy wings | −20% | **−3%** (was −4%) | −60% | L14–15 |
| 🐝 Rich comb | +50% | **+2%** (was +5%) | +75% | L14 → **max_level 14** (L15 would be dead) |
- **B2:** honey keeps its fraction; the bank shows whole 🍯; the flower's label shows its honey rounded to nearest.
- **Why not max levels 6 / 11:** it cuts 13 levels of D27's late slow climb (the Almanac is the long-timer layer), and
  it still leaves Rich comb L2–L5 invisible per flower. Smaller steps with B2 pay out every level, in the honey total.
- **Honest limit:** with either fix, per-flower numbers move only at L1 (and a sunflower at the cap). After L1 the
  feel is the bank filling faster, as D27 intends. Busy wings shows a step every level if the hive shows seconds;
  ask the artist to keep seconds under 2 minutes.
- **D33 holds at every level** under B2: Rich comb multiplies every flower by the same factor and nothing rounds, so
  the ratios (clover per minute, sunflower per 💧, lavender per slot) never change. At L1: clover 1.5 avg, 4.5/min while
  you watch, still beats sunflower's 3.
- *Not recommended now:* ×10 honey (sunflower 20 🍯) would make every +% visible per flower, but it touches every
  honey price mid-build. Logged as a later idea only.

**Rerun:** no full run. A Part A table recheck with −3% / +2% / B2 is arithmetic; it can run alongside the build.

## 4. Confirmations
- **Drop the +34% fallback.** It re-dominates clover (ties sunflower at 3/min), undoing D33.
- **Boxes starts at 5.** It binds from ~day 3 for flower-heavy and lavender-leaving players, which is its job; 3 would
  bind on days 0–3 for most gardens.
- **Round to nearest (.5 up)** for everything shown; for payouts too if B2 isn't taken. Floor loses clover's and
  lavender's L1 step.

## Before slice 1 / who decides
- **Blocks slice 1:** nothing. §3 and §4 can be built with the numbers above (a Part A recheck in parallel).
- **Reruns, later slices:** S3 at 1× with a gift sweep (§1); upkeep 2 💧/h on the B+ water check (§2). Run §2 first,
  since S3's result depends on upkeep.
- **KC-level:** none strictly. §1 changes text KC approved in D129 ("no gifts until Rooted", 1.5× stages), though
  the intent (a plot-free family path, sideways, no solved pick) is unchanged, and D129 gave the fallbacks to the
  designer. The PM can record it as best-fit, but KC should see it. §2–§4 are numbers under PM decisions (D77; the
  B+ water sim's `[~4/hr]` placeholder).

## Discussion
*(PM's and KC's pushback, and replies.)*

## Decision
Pending.
