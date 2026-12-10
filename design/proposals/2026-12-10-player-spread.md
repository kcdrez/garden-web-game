# The player-type spread: what "1.3–1.5×" should mean before any pacing numbers change (2026-12-10)

**By:** game designer · **For:** KC (decides), PM (scope, records), simulator (pass/fail) · **Status:** proposal, nothing decided
**Brief:** none written. KC's request stands in for it: "rethink the 1.3-1.5 times slower. we may want that target to be
adjusted before we make changes. after a decision on that then redo the numbers." PM: if you want a brief, the intent
is one line: "a spread target the sim can check that protects what we care about, and that real-time play can meet."
**Builds on:** D19 and question #19/#20 in [open-questions](../open-questions.md), my [target audit](../progression/target-audit.md)
(KC's answer to Q1), [intended path](2026-12-10-intended-path.md), D53, D80, D99.
**Sim data:** **[visit shortfall](../sim/2026-12-10-visit-shortfall.md)** (the spread milestone by milestone, and
what blocks each buy in days 1–5; the main source for §2), [well and unlock timing](../sim/2026-12-10-well-and-unlock-timing.md)
(the built game, 5 profiles), [pacing rerun](../sim/2026-12-09-pacing-rerun.md) (the pre-build model).
**Revised the same day** once the visit-shortfall sim landed: it confirmed the split between kinds and counts that C is
built on, and showed the research slot and honey, not coins or build times, set most of the spread.

## In 3 lines
- **Today's early spread is part physics, part order of buys.** Early plots cost about one visit each for everyone
  (plot 6 ≈ visit 7–8 for all four), so plots spread as visits a day do, 17 : 4 : 2 : 1; no number makes a once-a-day
  player match an hourly player's day 1. Soil 2 is late for regular and casual players because the bee levels take the
  study slot first (d4 → d1 for regular when studied first), an ordering effect that prices can fix.
- **One ratio for the whole game doesn't fit (sim):** active runs 3–9× regular on every milestone but one. The
  builder-bound *count* (plot 12) is already on target (active 1.51, casual 0.61). The research-gated *kinds* (Soil 2,
  Water 2, Herbs 1, Soil 4) sit at ~3× through week 3, because honey and 📖 set them. And KC's original numbers (#19)
  were "after a day", in coins earned, against an *hourly* baseline; the audit moved the baseline to a 4/day player
  without saying so.
- **Recommendation: Option C.** New *kinds* of play follow the intended-path calendar (a lag in days per player type);
  *counts* (plots, Well and other levels) get a loose band; day 1 is measured in visits. Numbers only, no new mechanics.

## Decisions KC can answer
| # | question | my recommendation |
|---|---|---|
| 1 | Which spread target: A (one band, from week 2), B (bands by phase), C (kinds vs counts), or D (per visit, bold)? | **C** |
| 2 | Baseline: is "regular" (4 visits a day) the reference? If so, D19 as written puts active (hourly) at ~1.25× regular, not 1.3–1.5×. | Yes, regular is the reference; active ÷ regular band 1.2–1.5× on counts |
| 3 | Is the once-a-day player inside the band, or held only to "meets every kind of play by ~day 30"? (Today 0.22–0.36× on everything; well full on 83–100% of week-1 visits at any start size up to 610.) | Kinds by ~day 30, no count band (a floor only, ≥ 0.3×), and its own Well bar |
| 4 | May a racer (5-min) run up to ~2× regular on counts? | Yes on counts; on kinds, no more than ~2 days ahead of active |

The Well and friends being off the spread is already asked in [intended path](2026-12-10-intended-path.md) §1; not
repeated here.

## 1. What the spread is for
A spread target is a proxy. It should protect four feelings:
1. **Playing less never feels hopeless.** A casual player never looks at their garden and thinks "I'll never get
   there". They compare with *their own last visit* far more than with anyone else, so the felt part is: does each
   visit bring something, and does each new *kind* of play arrive while they still care.
2. **Effort is visible.** D19's heart ("reward both the 5-minute and the hourly returner"). An active player should see
   more plots, bigger numbers, more honey. They shouldn't see a different game.
3. **Neighbors can play together.** Two people who start the same week should be able to trade, help and talk about
   the same plants for most of the game (brainstorm: visit, trade, help; hybrids are social-only). This is about
   *kinds* overlapping, not counts matching.
4. **Nobody finishes too early.** Racers reaching the seed track at day 21–33 against regular 55–65 (audit) runs out of
   game for the people who love it most.

Notice that 1 and 3 are about **kinds**, 2 and 4 about **counts and pace**. One ratio tries to cover both.

## 2. What KC decided, what was extrapolated, and what's measured

### The decision trail
| what | who | what it says |
|---|---|---|
| **D19** (2026-12-08) | KC | The *principle*: reward both the 5-minute and the hourly returner. Chose builds-kept-busy (A) and the beehive track (B). **No ratio in D19 itself.** Amended 2026-12-09: after week 1, coins and builder time take turns (D53). |
| **Question #19** (2026-12-08) | KC's targets for a tuning pass | "**After a day**, vs. checking in **hourly**: every 5 min ≈ 1.3–1.5×, every 3 h ≈ 0.8×, every 8 h ≈ 0.6×." The same entry: "results swing more with the simulated player's strategy than with the numbers … real play is the better test." |
| **Question #20** (2026-12-08) | sim | Measured the ratio as **coins earned after a week** (~2× vs hourly, "target was 1.3–1.5×"). |
| **Target audit** (2026-12-09) | me | Proposed the band "for the whole game" and wrote it as "active 1.3–1.5×, casual ~0.6× **of regular**". |
| **Audit Q1 answer** (2026-12-09) | KC | "Seems right, but negotiable; no strong preference. Use it as the sim's target band for now." |
| **Intended path** (2026-12-10) | me | Applied it to milestone days with regular = **4 visits a day**. |

### What drifted (my mistake, flagged plainly)
- **The baseline moved.** KC's numbers were against an *hourly* player. Today's profiles call the hourly player
  "active" and the 4/day player "regular". Read as KC wrote it, with the 4/day player ≈ "every 3–4 h ≈ 0.8×":
  - active (hourly) ÷ regular ≈ 1 ÷ 0.8 ≈ **1.25×** (not 1.3–1.5×);
  - racer (5-min) ÷ regular ≈ 1.3–1.5 ÷ 0.8 ≈ **1.6–1.9×**;
  - casual (2/day, ~8–12 h gaps) ÷ regular ≈ 0.6 ÷ 0.8 ≈ **0.75×**;
  - once a day: not in KC's list at all.
- **The measure moved.** KC's was output "after a day" (the sim used coins). The audit and intended path apply it to
  *the day each milestone lands*. Those behave very differently with one builder: output scales with plots and water;
  milestones scale with how many times you can start the builder.
- **The horizon moved.** "After a day" became "all game". KC accepted that, but loosely ("negotiable").

### What's measured today (built game, "cheapest next buy", 5 seeds, medians)
From the [visit-shortfall sim](../sim/2026-12-10-visit-shortfall.md). Ratio = regular's elapsed time ÷ the profile's
(so > 1 is faster). "Kind" / "count" is my label (Option C). Visit numbers in the last column are **my estimate** from
the start times and each profile's visit rate (active ~17 a day 07–23, regular 4, casual 2, once a day 1), not sim
output.

| milestone | kind or count | racer | active | regular starts | casual 2/day | once a day | visit # (a / r / c2 / c1) |
|---|---|---|---|---|---|---|---|
| Plot 4 · Soil 1 | count · kind | 32 · 9.5 | 9.2 · 4.6 | d1 17:34 · d1 12:17 | 0.44 · 0.41 | 0.22 · 0.22 | — |
| First friend stays | kind | 3.3 | 2.9 | d1 17:33 | 0.44 | 0.22 | — |
| Plot 5 · plot 6 | count | 5.8 · 5.6 | 9.1 · 5.9 | d2 12:29 · d2 23:04 | 0.61 · 0.55 | 0.31 · 0.28 | plot 6: ~7 / 8 / 7 / 7 |
| Soil 2 · plot 7 | kind · count | 5.5 · 6.3 | 5.9 · 6.3 | d4 12:23 · d5 06:49 | 0.49 · 0.53 | 0.27 · 0.31 | Soil 2: ~14 / 14 / 14 / 13 (Soil 2 first: ~8 / 4 / 4 / 4) |
| Well 2 | count | 7.9 | 8.5 | d1 22:54 | 0.43 | 0.22 | — |
| Water 2 · Soil 3 · Water 3 | kinds | 3.4 · 5.5 · 5.3 | 5.3 · 3.8 · 3.7 | d4 · d9 · d9 | 0.49 · 0.54 · 0.51 | 0.27 · 0.28 · 0.27 | — |
| **Plot 12** | count | 1.25 | **1.51** | d7 17:41 | **0.61** | 0.36 | ~70–85 / 26 / 21 / 19 |
| Herbs 1 · pot 2 | kind · count | 4.4 · 4.7 | 3.6 · 3.3 | d10 · d11 | 0.50 · 0.54 | 0.26 · 0.29 | Herbs 1: ~35–50 / 37–40 / 37 / 35 |
| Soil 4 · Herbs 2 · Water 4 | kinds | 3.6 · 3.5 · 3.5 | 3.2 · 3.0 · 3.1 | d19 · d20 · d19 | 0.42 · — · — | not by d45 | — |

What the sim found blocks each buy (days 1–5):
- **Coins block only on day 1.** From day 2 regular and casual players hold hundreds to thousands of 🪙 they can't
  spend (883 🪙 by a regular's day-2 morning, 15k by day 5).
- **The single builder costs absent players whole gaps.** A visit ends with the builder on a cheap Well level (done in
  2–30 min), and the next plot waits until the next visit, 5–24 h later. Frequent players don't pay this.
- **The study slot sets the kinds.** "Cheapest study first" does ~8 bee levels (10–27 🍯) before Soil 2 (15 🍯 +
  20 📖). With Soil 2 studied first, a regular player starts it **d1 22:53 instead of d4 12:23**, and plot 7 moves from
  d5 to d3 (casual 2/day: Soil 2 d7 → d2, once a day d13 → d4). **From Water 2 on, active stays ~3× regardless**: honey
  and 📖 income per profile, not yet explored. Real players' research order decides this, and the bot can't predict it.

Four things stand out:
1. **Early plots cost about one visit each, for everyone; Soil 2's "same visit" was a coincidence of order.** Plot 6
   lands at about visit 7–8 for all four profiles: the builder takes one plot per visit (and sometimes loses a visit to
   a Well level), so plots spread in days exactly as visits a day do, 17 : 4 : 2 : 1. My first draft said the same of
   Soil 2 (~visit 13–14 for all), but the sim shows that's the bee levels taking the study slot first, an ordering
   effect, not a visit count. With Soil 2 studied first, it lands at about **visit 8 for active but visit ~4 for
   regular, casual and once-a-day players** (🍯 and 📖 pile up while you're away). So research is already *worth more
   per visit* to infrequent players when the order allows it; plots are not. On day 1 the elapsed-hours ratio blows up
   (plot 4: 32× for racers) because the denominator is minutes; the simulator also suggests counting visits for day-1
   targets.
2. **Counts close on their own; kinds don't.** Once builds are longer than the gaps, extra visits stop helping (#19's
   own finding). Plot 12 already sits on target (active 1.51, casual 0.61) with no change. The research-gated kinds
   (Water 2 to Water 4) stay at ~3× through week 3, because they're paid in 🍯 and 📖, and **D19 B made honey the
   active player's edge on purpose.** So the kinds are gated by the currency we designed to reward activity. That's the
   real tension, and Option C is built around it.
3. **Casual 2/day is already near the band** (0.41–0.61 against regular). The outliers are active and racer players,
   ahead by 3–9×.
4. **The once-a-day player is a different game:** 0.22–0.36× on everything, and (simulator, Well options) they find
   the well full on 83–100% of week-1 visits at any starting size up to 610. No single bar like the intended path's
   "≤ 25% of visits full" can hold for them. Their targets need to be their own (decision 3).

So the early gap isn't one balance bug. Part of it is physics: **no number can make a once-a-day player's day 1 look
like an hourly player's day 1**, because they have one visit and the hourly player has seventeen. Part of it is fixable
ordering: Soil 2 behind the bee levels, and the builder parked on minute-long Wells. And part is a design choice still
to make: should the kinds be paid in the active player's currency?

## 3. Options
All four are *targets*, not mechanics. Each lists what it means for the sim's pass/fail and which existing numbers
it would point the next pass at. Size refers to the sim/designer work, since no code changes come from the target
itself.

### Option A: one band, starting week 2 (the minimal fix)
- **Identity:** keep one ratio, but only where it can physically hold.
- **How it plays:** days 1–7 have no spread target (D8/D62 session 1 and D99's ladder govern them). From day 8 on,
  every milestone and count is held to one band. Fix the baseline: active ÷ regular **1.2–1.5×**, casual 2/day ÷
  regular **0.6–0.75×**, once a day reported only.
- **What the player feels:** nothing different on day 1–7 from today: frequent players race ahead early, everyone else
  catches up in relative terms from week 2.
- **Phase:** mid and end game only. Replayability: none on its own; it's pacing.
- **Sim pass/fail:** for every unlock whose regular start is ≥ day 8: ratios on elapsed time inside the band; ±0.2
  noise tolerance (pacing rerun). Today: plot 12 passes (1.51 / 0.61); Soil 3, Water 3, Herbs 1 and Soil 4 / Herbs 2 /
  Water 4 fail (active 3.0–3.8×, casual 0.42–0.54), set by honey and 📖 income, not the order of buys.
- **Pros:** simplest. Matches what the game already does from week 2. Easy to state.
- **Cons:** says nothing about week 1, where KC's actual complaint lives (regular players' first fence on day 2–5, Herbs
  1 on day 10). Ignores kinds vs counts: a casual could be "in band" on counts and still meet herbs three weeks after
  their neighbor.
- **Size:** small.
- **Resembles:** any live game's "catch-up after the tutorial" curve. Not a feature, so no player-facing overlap.

### Option B: a band per phase (day 1 in visits, week 1 in days behind, month 1+ as a ratio)
- **Identity:** measure each phase in the unit that fits it.
- **How it plays (all `[PLACEHOLDER]`):**
  - **Day 1, in visits:** every profile reaches the day-1 set (tutorial, plots 2–3, the Hive, the Almanac, a first Soil
    or Water level) by its **2nd visit**. No day target.
  - **Week 1, in days behind:** regular at most **+1 day** behind active on each unlock; casual 2/day at most **+2
    days** behind regular; once a day at most **+4 days**.
  - **Month 1 on, a ratio:** active ÷ regular 1.2–1.5×; casual ÷ regular 0.6–0.75×; once a day ≥ 0.4×.
- **What the player feels:** day 1 is complete for everyone, whatever their rhythm. In week 1, the casual player is a
  couple of days behind a friend, not a week. Later the gap is proportional, which reads as fair.
- **Phase:** all three. Replayability: none on its own.
- **Sim pass/fail:** three checks, one per phase, per profile. Today: day 1 likely passes (hive at 07:08 for all);
  week 1 fails Soil 2 (regular +3 days behind active), plot 7 (+4) and Herbs 1 (+7); month 1 fails on every research
  kind (Soil 4 / Herbs 2 / Water 4 at active ~3×) and passes only on plot 12 (1.51 / 0.61).
- **Pros:** fits the physics (§2). Each phase has a check a non-designer can read. Covers KC's week-1 complaint.
- **Cons:** three rules instead of one. Still treats a new plant and a seventh plot the same, so tuning to pass week 1
  might slow active players' *counts* when only the *kinds* needed to arrive sooner for others. The week-1 lag for the
  once-a-day player (+4 days) is hard: they get seven visits in week 1, total.
- **Size:** small to medium (three sim checks).
- **Resembles:** nothing player-facing.

### Option C: kinds on a calendar, counts on a loose band *(recommended)*
- **Identity:** everyone meets every *kind* of play at nearly the same time; effort shows in *how much*, not *what*.
- **How it plays (all `[PLACEHOLDER]`):**
  - **Kinds** = a new kind of play or plant family: Hive and honey, going to seed, the first friend asked to stay,
    the first fence (Soil 2), the first plant that stays (Soil 3, blueberry), water lily (Water 2), herbs and pots
    (Herbs 1), grapes (Soil 4), trees (Soil 5), the first pairing. **Target = the intended-path tables' day per player
    type** (which already exist, §3 there), held to ±1 day in week 1 and ±20% after. Rules of thumb behind those
    tables: casual 2/day within ~1.5× regular's day; once a day meets every kind by ~day 30; active and racer no more
    than ~2 days ahead of regular in week 1, so they can't burn through the kinds.
  - **Counts** = plots, Well levels, Bees/Boxes knobs, pots, coins: a **loose band**, report-only inside it, fail
    only outside it. Active ÷ regular 1.2–2.0×; casual 2/day ÷ regular 0.5–0.8×; once a day ≥ 0.3×.
  - **Day 1** is measured in visits, as in B (the day-1 set by each profile's 2nd visit).
  - D80's "Soil 5 on days 22–24 for everyone" and friends on real days are already this rule in action.
- **What the player feels:** the casual player is never told "that's for people who play more": herbs, bushes, trees
  arrive in their own week, just a few days later. The active player has *more*: a bigger garden, more honey, a fuller
  Almanac. Two neighbors who started together can trade the same kinds of plants.
- **Phase:** all three; strongest in week 1 to month 1, where kinds arrive fastest. Replayability: indirectly, since a
  second garden played at a different rhythm still meets the same story in the same order.
- **Sim pass/fail:** two tables per run. *Kinds:* each profile's day against the intended-path tables (✗ when more
  than ±1 day off in week 1, ±20% after), plus "active no more than 2 days ahead of regular in week 1". *Counts:*
  ratios on elapsed time from day 8, flagged only outside the loose band. *Day 1:* visit number for the day-1 set.
  Today (visit-shortfall sim): kinds fail at Soil 2 (regular d4 vs target d2), Soil 3 (d9 vs 3–4), Herbs 1 (d10 vs
  7–8; casual d19 vs 12–13; once a day d35 vs ~30) and Soil 4 / Herbs 2 / Water 4 (d19–20 vs 9–16); active is ahead by
  ~3 days at Soil 2 and ~7 at Herbs 1. Counts: plot 12 (1.51 / 0.61) passes; plots 4–7 and Well 2 are outside even the
  loose band (active 6–9×), which C reports but treats as day-1/week-1 physics plus the builder ordering below.
- **Which numbers it points at (numbers only, for the next pass), ordered by the sim's evidence:**
  1. **Soil 2 ahead of the bee levels** for a cheapest-first player: Soil 2 cheaper than Busy wings / Rich comb 1
     (it's 15 🍯 + 20 📖 against 10 🍯). The sim shows "Soil 2 first" moves regular Soil 2 from d4 to d1 and plot 7 from
     d5 to d3, casual 2/day Soil 2 to d2, once a day to d4. That alone fixes the first kind. The sim's second idea,
     opening the bee knobs with Soil 2 instead of with the hive, changes an unlock condition; I'd only try it if the
     price change doesn't hold the order.
  2. **🍯 / 📖 cost of the later kinds** (Water 2 → Water 4, Herbs 1–2, Soil 3–4), where active stays ~3× whatever the
     order. These are paid in honey, and D19 B made honey the active player's edge on purpose. Under C the kinds lean
     toward 📖 and coins (which pile up while you're away) and the honey edge moves to counts (Bees and Boxes knobs).
     That's reweighting existing costs, but it bends D19 B for the kind gates, so KC should see it.
  3. **The cheap early Wells** that park the builder for minutes and cost absent players a whole gap (plots 5–6 lose a
     visit to "builder: well" on 25–100% of visits). The intended path's C′ (no Well under 4 h, parked until this is
     decided) removes exactly those.
  Coins need nothing: they block only on day 1.
- **Pros:** protects all four goals in §1, and puts each in the unit it lives in. Reuses the intended-path tables
  rather than inventing a second target. Allows a big gap in counts, so we don't have to slow active players' plots to
  help casual players meet herbs (the trap the intended path's Well option B fell into: it narrowed the spread by giving actives pointless long builds). Two simple comparisons for the sim: a day
  against a table, a ratio against a band.
- **Cons:**
  - Two kinds of target, and someone must keep the "what counts as a kind" list (I'd own it, on the intended path).
  - Racers may feel capped on kinds: in week 1 they can't get a new kind much sooner however hard they play. Counts
    and honey are their reward. If KC wants racing to unlock the story sooner, C is the wrong pick.
  - Holding kinds close means the kind gates must be things time away can pay for (📖 and coins pile up while you're
    away; builder starts don't, and honey favours active players by design). That's reweighting existing costs, not a
    mechanic, but it bends D19 B (honey as the active edge) for the kind gates specifically. KC should see that.
  - The bot's research order (cheapest first) decides Soil 2's day, and real players may pick differently (sim V2).
    Tuning prices so the cheapest path is also the intended one is the safe assumption, but it's an assumption.
- **Size:** medium (the kinds list and the sim's second table; the day tables exist).
- **Resembles:** Animal Crossing's calendar-gated unlocks (a shop upgrade takes days, however much you play).
  **Different:** ours still lets effort earn a kind a little sooner, within a cap, and counts stay fully
  effort-driven. Nothing here is gated by the date alone.

### Option D (bold): measure per visit, not per day
- **Breaks the assumption** A–C share: that the spread is about *days*. The player never sees days against another
  player; they see *this visit against the last one*.
- **Identity:** "the longer you were away, the more a visit brings, never less."
- **How it plays (target only, `[PLACEHOLDER]`):** progress per visit (levels and unlocks started, crops harvested)
  ranks the other way from frequency: once a day ≥ casual ≥ regular ≥ active, per visit. Scale it so the *daily* spread
  falls out: with 17 : 4 : 2 : 1 visits, a casual visit worth ~1.2× a regular visit gives casual ~0.6× per day; an
  active visit worth ~0.3–0.35× gives active ~1.3–1.5×. Plus the existing "no cliff" check: ≥ 90% of visits have
  something worth starting.
- **What the player feels:** anticipation, the core emotion: "I've been away two days, I can't wait to see." The
  morning visit is the best one. Frequent players get many small visits (the hive, fast crops) that add up.
- **Phase:** all, and strongest early, where plots costing one visit each makes playing less feel like falling behind.
  Replayability: a different rhythm genuinely feels different, not just slower.
- **Sim pass/fail:** per-visit progress by profile in days 1–7, 8–30, 31+: must rank as above, and the casual ÷ regular
  per-visit ratio ≥ ~1.2 in week 1. The daily spread is reported, not gated. Today: **fails in week 1** on plots
  (plot 6 at ~visit 7–8 for all; the builder takes one plot per visit and loses visits to minute-long Wells) and on
  Soil 2 under the bot's order (~visit 14 for all). It **passes on Soil 2 once it's studied first** (~visit 4 for
  regular and casual, ~8 for active: research already pays more per visit after time away) and by plot 12 (casual ~21
  visits, regular ~26, active ~75).
- **Which numbers it points at:** anything that turns time away into value at the next visit, all existing: a bigger
  starting Well (C′ in the intended path), long crops paying more per water (#18's guard already does), Boxes for the
  hive, and **the early build ladder**. With one builder, a visit gets more done only if builds are short enough to
  chain in one sitting or long enough to span the gap. That means either seconds-long chainable early builds (coins,
  which pile up while you're away, become the day-1 limit) or hours-long ones (slows actives). Both touch D99's
  ladder and D19 A's "time, not coins in week 1", so KC would be reopening those numbers.
- **Pros:** the measure matches what players feel. One sentence a player could say back to us. It's the most
  "real-time native" framing, and it makes the morning visit the best visit (an audit goal nobody adopted).
- **Cons:**
  - Says nothing directly about neighbors overlapping (goal 3) or racers finishing early (goal 4); those need a check
    from A–C anyway.
  - "Progress" per visit needs a unit, and harvests, levels and unlocks don't add up cleanly. The sim would report
    three numbers, not one.
  - Week 1 can only pass by reopening D99's early ladder or D19 A's week-1 rule. That's numbers, but they are KC's
    recent decisions.
  - Risk of the idle-game feel if pushed far ("come back later for more" can slide into "playing actively is
    pointless"). The band on actives' daily pace has to stay.
- **Size:** medium (new sim report; likely reopens D99 numbers).
- **Resembles:** idle games' offline earnings. **Different:** nothing accrues as a currency multiplier for being away;
  it's the garden itself (a full well, finished long builds, ripe long crops) that's worth more. Honest note: if we
  ever showed "while you were away you earned X", it would read as an idle game. Don't.

### Considered and not offered
- **A catch-up bonus for infrequent players** (rested XP, comeback boosts). A new mechanic (KISS) and it rewards
  absence with a multiplier, which tips into the idle-game feel. Numbers can get most of the way (Option D's levers).
- **A cap or brake on active players.** Already rejected territory (pacing rerun: soft brakes left racers at ~30 days
  anyway), and it punishes effort, against D19.

## 4. Recommendation
**Option C.** It's the only option that guards all four things the spread is for, and it does it by splitting the
target along the line the data already draws: kinds of play are what make a casual player feel included and let
neighbors share a game; counts are where effort should show. It reuses the intended-path tables as the kinds target,
so the sim gets one table and one loose band, not a new framework. And it stops us from "fixing" the early spread by
slowing active players' plots, which would make the ratio look better while making the game worse for the people
playing most.

**The visit-shortfall data didn't change the pick; it strengthened it.** The one count that's builder-bound (plot 12)
already sits on target, and what's far off is the research-gated kinds, paid in the active player's own currency. That's
exactly the line C draws. A single ratio (A, B) would push us to tune counts that are already fine.

I'd also **add D's per-visit measure to the sim as a report, not a gate.** It's the clearest lens on *why* week 1
spreads (plots cost one visit each; research pays more per visit after time away) and it tells us whether a number
change helps time away or just shifts the order of buys.

If KC prefers one rule only, **B** is the fallback: it fits the physics but treats a new plant and a seventh plot alike.

### What I'd ask the simulator to run after KC picks
1. ~~The visit-shortfall breakdown~~ done ([visit shortfall](../sim/2026-12-10-visit-shortfall.md)).
2. The chosen option's checks on today's build (baseline), then numbers only, in this order: Soil 2's price below the
   bee levels (the sim's option a, ±20% not yet tried, V4); then the 🍯 / 📖 mix of Water 2–4, Herbs 1–2 and Soil 3–4
   against the kinds table, with honey and 📖 income per profile reported (the sim's open question). Hold the Well to
   the parked C′ run so the two don't get tuned against each other.
3. Give the once-a-day player its own Well bar: the sim found the well full on 83–100% of their week-1 visits at any
   starting size up to 610, so the intended path's "≤ 25% of visits full" can't hold for them.
4. Report per-visit progress (D's lens) next to it.

## Pushback on the question
- **The early gap is mostly not a "1.3–1.5 is wrong" problem.** Even a perfect ratio target can't be met on day 1 by
  any number, because the hourly player gets ~17 visits and the once-a-day player 1. Whatever KC picks, day 1 should be
  measured in visits.
- **Be careful which direction "fixing" goes.** The cheap way to hit 1.3–1.5× early is to make actives slower (longer
  early builds). That's numbers-only and would pass the check, but it removes what D19 set out to reward. I'd rather
  hold the kinds close and let counts spread wide.
- **KC's phrasing "1.3–1.5 times slower":** the band was active *faster* than the reference (1.3–1.5×) and casual
  *slower* (~0.6×). Worth confirming the reference player, since that's where the drift happened (decision 2).
- **Profile names drifted too:** the pacing rerun's regular was 3/day; the built-game sims use 4/day. Whatever the
  baseline, it should be fixed once, in the intended path's player-type table.
- 💰 Nothing new for the monetization list. A paid "catch-up" would be paying to escape a gap the game created on
  purpose (draft principle); not proposing it.

## Discussion
_(KC's pushback and replies go here.)_

## Decision
**Option C (KC, 2026-12-10: "c"), see D138 in [open-questions](../open-questions.md).** New kinds of play follow the
intended path's calendar per player type (±1 day in week 1, ±20% after); counts get the loose band (active ÷ regular
1.2–2.0×, casual 2/day ÷ regular 0.5–0.8×, once a day ≥ 0.3×); day 1 is measured in visits. Questions 2–4 are taken
as C states them (PM reading, KC can override): regular is the reference, the once-a-day player is held to every kind
by ~day 30 with a floor, and a racer may run up to ~2× regular on counts. All bands and the calendar stay placeholders
until the sim and KC set them. Next: the simulator runs C's checks on today's build, then the number levers in §4's
order; the Well stays out of those runs (parked, #82). When results land, KC sees the D19 B bend (kind gates paid
less in honey).
