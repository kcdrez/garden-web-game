# Sim: first-hour Option A re-check (onion, strawberry, lettuce, carrot)
**Date:** 2026-12-11 · **By:** simulator · **For:** game designer, PM, KC · **Source:** [first-hour crops proposal](../proposals/2026-12-11-first-hour-crops.md), "For the simulator to re-check" items 1–3 (4–5 skipped as asked)
**Model:** the **built** game (`src/game/`, `content.ts` at `7f11aa4`), numbers patched **in the sim only**. Strawberry allowed in every run.
**Reproduce:** `npm install`, then `npx tsx tools/firsthour.ts A1` (also `A2`, `A2b`, `Afull`, `Afull-b`; ~1 s each). Day 1: `DAY=1 npx tsx tools/firsthour.ts Afull`. Sensitivity: `BERRY_PICK=20` / `BERRY_REGROW_MIN=60` on top.

**Questions:** (1) onion 💧 10 → 14: is pumpkin → melon now the top of hour 1, hive time unchanged? (2) strawberry regrow 5 → 15 min (pick 33 → 47; then seed 68 → 100): a spare-plot choice, or still the solved pick for 5- and 30-min checkers, in hour 1 and on day 1? (3) lettuce 6 → 7, carrot 18 → 20: does every rung get a moment, does anything die?

## Answer
**Onion and the rungs work. The strawberry doesn't.** The onion is no longer the hour-1 pick, and KC's own way of playing (priciest seed) now climbs 🫜 → 🥬 → 🥕 → 🎃, with no crop dropped. But the strawberry stays the solved pick of day 1 for anyone checking every 30 min or more often (2–4× a garden without it), and the 15-min regrow makes it *better* for 30-min checkers. Seed 100 changes nothing. Melon isn't part of hour 1 at all: the hour's water can't pay for one.

## 1. Onion 💧 10 → 14 (hour 1, value at 2:00 in 🪙, best of 5 policies)
| profile | as built | onion 14 | onions planted in hour 1 | hive (best policy) |
|---|---|---|---|---|
| stays and taps | 359 | 359 | 0 → 0 | 7:47 → 7:47 |
| checks every 5 min | 359 | 359 | 0 → 0 | 10:02 → 10:02 |
| checks every 30 min | **548** | 369 | **1 → 0** (🎃 takes its 30:00 slot) | 90:06 → 60:10 |
| plays 10 min, leaves | 346 | 304 | 0 → 0 (its 70-min 🧅 becomes a 🎃) | 7:47 → 7:47 |
- The solved pick is gone, and the 30-min checker's hidden edge (548 vs 359) is gone with it. Profiles now land within ~10% of each other.
- **Pumpkin is the top of hour 1, but melon never is.** No profile or policy plants a 🍈 before 1:30: it needs 20 💧 in one go, and that is all the hour's refill. Melon (and 🥔 potato) start in hour 2 and later.
- **The onion nearly retires.** It now earns exactly what a melon does per 💧 (9.0), so it's a "small melon" for when you hold 14–19 💧. On day 1 the savers' 28–30 onions become 3 🥔 potatoes (10.0 🪙/💧, an 8-hour crop). That fits D27; it just means the onion's job is small.

## 2. Strawberry: regrow 15 min, then seed 100
| profile (day 1: 16 waking hours) | no 🍓 (best) | 🍓 on spare plots: as built | regrow 15 | + seed 100 |
|---|---|---|---|---|
| checks every 5 min (upper bound) | 3,547 | 25,342 (6 plants) | **12,965** | 12,300 |
| checks every 30 min | 3,262 | 4,831 | **6,640** | 6,009 |
| regular, every 3 h | 1,667 | 1,319 | 1,890 (1 plant) | 1,215 |
| casual, start + 8 h | 492 | 261 | 237 | 275 |
- **Hour 1:** the stayer and the 5-min checker never have 68 🪙 at once (the hive and plots eat their coins). The 30-min checker can buy one at 30:00, and the rollouts call it the best pick at that moment.
- **Day 1:** a strawberry on every spare plot is still the plan, 3.7× for the 5-min checker and 2× for the 30-min checker. "Plots instead of water" costs nothing: once water binds, spare plots are free.

## 3. Lettuce 7, carrot 20 (with 1 and 2)
- **Every rung gets played, and nothing dies.** KC's priciest-seed policy goes from 🫜🌻🫛🎃 to 🫜🥬🥕🎃, and its first 🎃 comes 1:24 sooner (6:21). Over the day: 🥬 and 🥕 for the tapper (best 🪙 per plot-minute), 🫛 for the water saver, 🌻 for the bees, 🫜 as the opener. Every crop is planted by at least one policy in every profile that plays past 5 min.
- Lettuce now beats the sunflower for coins (7 vs 6), so the sunflower's only job is honey. That's the split the proposal asked for.
- **Side effect:** with the priciest-seed policy, the hive opens **3:40–5:00 later** (stay 11:27, 5-min 15:06). The first pumpkin arrives with 95 🪙, 5 short of the 100 🪙 hive, so the player grows a second one. The other policies' hive times don't change.
- The rollouts (try each crop, then play on) mostly end in ties after minute 4. In hour 1 the crop you pick matters much less than when you water.

## Surprises
1. **A 15-min regrow helps the strawberry for anyone who checks every 15 min or less often.** They pick once per visit either way, and each pick now sells for 47 instead of 33 (30-min checker: 4,831 → 6,640).
2. **The strawberry pays in coins without using water.** Even regrow 1 h (pick 84) still wins 1.8–2× for the 5- and 30-min checkers. The no-strawberry plan only catches up at about **pick 12** (−75%).
3. **A strawberry trap for KC's play style:** the priciest-seed policy buys a 🍓 with its hive money. The 10-min leaver never builds the hive (value 145 vs 319), and the 30-min checker fills its only plot.

## Assumptions
As in the [first-hour sim](2026-12-11-first-hour-crops.md) (A1–A6), plus:
- B1: pick 47 comes from the `fruit()` rule (15-min row 135 × 0.35).
- B2: a fruit plant still in the ground at the end counts as one pick, not as its seed price. The old rule made a pricier seed look better. As-built numbers without fruit are unchanged.
- B3: day 1 means 16 waking hours, with no sleep modelled. Research beyond Bees/Soil/Water 1 and well upgrades aren't modelled.
- B4: the new **berry** policy plants one strawberry first, then saves. "🍓 on spare plots" is the priciest-seed policy, which buys a strawberry for every plot.
- B5: day-1 values for the regular and casual profiles are noisy (±~800 🪙). Whether an 8-h potato is in the ground at hour 16 decides it, so don't read anything into their small gaps.

## Options for the designer (you and KC decide)
- **Keep onion 14 💧.** It removes the solved pick. If the onion should do more than be a small melon, that's a later crop-mix stage.
- **Keep lettuce 7 and carrot 20.** Optional: hive 100 → 95 🪙 [needs a call], so the faster climb doesn't trip the hive cliff. Or accept 4 minutes.
- **Strawberry: don't ship 15 min / 100 as "the fix".** No pick price or regrow time I tried makes it a choice without gutting it, because the picks use no water. Ideas for a fix that isn't just a number (designer's call):
  - (a) Each pick uses some 💧. At 47 🪙 it would need about 6 💧 per pick to sit with the crops at 8–9 🪙/💧.
  - (b) Strawberries grow only in their own few spots (a patch or bush row), so they can't fill every spare plot.
  - (c) Hold it back until fruit research. You set this aside because of D29, but it's the smallest change.
- **The 'priciest seed' trap** (a strawberry bought with the hive money) is a rails and UX question for the PM, whatever the numbers.

**Limits:** bots don't get bored of picking strawberries every 5 minutes. The 5-min-for-16-hours profile is an upper bound, not a person. This model can't judge whether a faster climb in minutes 0–6 feels better.

**Erratum (2026-12-11):** "hive 100 → 95" isn't enough. The build guard keeps 1 🪙 for a seed, so a climber holding exactly 95 can't build. The price needs to be 94 or lower (90 recommended), and it only helps a player who builds before replanting. See [strawberry drink sim](2026-12-11-strawberry-drink.md) §3.
