# Proposal: which Bees knob opens first, and when the second knob and Boxes open (B item 5)

**Date:** 2026-12-10 · **By:** Desmond (game designer) · **For:** Paige (records), KC (can override)
**Brief:** [density trim B](../briefs/2026-12-10-density-trim-b.md), part 2 item 4 · **Decisions:** D166, D167, D169 item 1
**Inputs:** [mechanic density review](../reviews/2026-12-10-mechanic-density.md) §1–3 ·
[spread C levers sim](../sim/2026-12-10-spread-c-levers.md) (kind days per profile) · [D29 run 1](../sim/2026-12-10-d29-run1.md)
(Boxes binds from ~day 3) · [story progression](2026-12-10-story-progression.md) (#88)

## The question
Devin's hook `BEES_OPENS_AFTER` (content.ts) takes, per entry, the Almanac levels it waits for on top of the built
Hive. Pick the first knob, and gate the second knob and 📦 Boxes so that neither lands on day 1, ideally not on the
same visit as Soil 2, for every player type. It has to hold under any outcome of #88. Numbers and gates only, no new
mechanics (KISS).

## First knob: Busy wings (confirmed)
Same call as the story proposal. Busy wings shows on screen as a shorter time on the Hive, a visible state you can
compare. Rich comb's +50% rounds away on 1–3 🍯 flowers, which is why D77 had to front-load it. The first knob's job
is to teach "studying makes your bees better", so the one you can *see* should teach it. Rich comb first is rejected
for that reason.

## Days used below
Kind days per profile (active · regular · casual 2/day) from the spread C sim, today's build, under the two orders it
brackets (kinds first ↔ cheapest first). Herbs are off now, so these may come **earlier** (Simon's rerun replaces them).

| level | kinds first | cheapest first |
|---|---|---|
| Soil 2 (built at L1a's price) | 1 · 1 · 2 | 1 · 2 · 3 (L1b-ish) |
| Soil 3 | 2 · 2 · 3 | 3 · 9 · 16 |
| Water 2 | 2 · 3 · 4 | **1** · 4 · 8 |
| Soil 4 (needs Water 2) | 3 · 6 · 10 | 6 · 19 · 44 |

Water 2 alone isn't safe: actives reach it on day 1 in the cheapest order. Soil 3 is the first level that's off day 1
for everyone in both orders, and never on Soil 2's study (it comes after it in the chapter).

## Options

### A. A staircase: one bee step per new kind (recommended)
- **Identity:** each of the next two kinds brings one Hive thing with it.
- **How it plays:** Busy wings opens with the Hive and Almanac as today. 📦 Boxes opens when 🫐 Soil 3 is learned.
  Rich comb opens when 🍇 Soil 4 is learned. Soil 4 always follows Soil 3, so Boxes and Rich comb are never on the
  same visit, and neither is ever on Soil 2's visit.
- **Days:** Boxes 2–3 · 2–9 · 3–16. Rich comb 3–6 · 6–19 · 10–44.
- **What the player feels:** day 1 has one knob to learn. Later, the blueberry visit adds "the hive can hold more",
  and the grapevine visit adds "the comb gets richer": two new things a visit at most. Rich comb lands in the
  review's empty days 11–21 for a regular player in the cheapest order, a small bump where nothing else is.
- **Phase:** early to mid. Replayability: modest; the order you study kinds decides when your hive grows.
- **Pros:** meets the brief's rule for every profile in both orders; each step pairs with a kind, so it reads as one
  "more garden, more hive" moment; no visit gets both.
- **Cons:** Rich comb is a +50% honey step. Holding it back to Soil 4 lowers honey income in days 2–10, when regular
  players are already held by 🍯 96% of the time; kinds could slip (herbs leaving frees honey, which offsets some of
  it). Casual players in the cheapest order wait to day 16 for Boxes, and Boxes is the away player's tool. It resembles
  any tech-tree "building unlocked by research"; ours differs only in that it's tied to a plant arriving, which is mild.
- **Size:** small (three entries).

### B. One "the Hive grows" visit
- **Identity:** a single bee-themed step: Rich comb and Boxes both open with Soil 3.
- **How it plays:** Busy wings as A. Rich comb and Boxes both wait for `soil3`.
- **Days:** both 2–3 · 2–9 · 3–16.
- **What the player feels:** one visit where the hive clearly levels up, alongside the blueberry bush.
- **Pros:** honey income recovers sooner than in A (Rich comb by day 2–3 for kinds-first players); one theme.
- **Cons:** three new things on one visit (blueberry, Boxes, Rich comb), over the brief's "one or two". Doesn't use the
  empty days 11–21.
- **Size:** small.

### C. Bold: Rich comb waits for its story
- **Identity:** the second knob doesn't come back in days 1–21; #88 or slice 2 gives it a beat or cuts it.
- **How it plays:** Busy wings as A, Boxes after `soil3`, Rich comb after `soil5` (cherries and apples, ~day 22+,
  D80's coin price not built yet).
- **What the player feels:** the bees have one dial for three weeks; nothing passive to learn.
- **Pros:** the fewest things in days 1–21; honest about the review's "passive" verdict; leaves #88 a clean slot.
- **Cons:** the biggest honey cut of the three, for the longest time; Soil 5's timing isn't real yet, so the day is a
  guess. Breaks the assumption that both knobs belong in the first two weeks.
- **Size:** small.

## Recommendation: A

```ts
export const BEES_OPENS_AFTER = {
  busyWings: [],
  richComb: ['soil4'],
  boxes: ['soil3'],
};
```

Why: it's the only option that keeps day 1 to one knob, keeps both later steps off Soil 2's visit, *and* never stacks
them, in both research orders. It uses existing levels only.

**Holds under #88:** the gates name Soil levels, which exist under every story option. Under story B the Almanac and
Busy wings move to day 2–3 with the first gift's page and notes come only from gifts, so Soil 3 and Soil 4 come later
still: still off day 1, still on separate visits. The story proposal already says counts (knobs, Boxes) stay at play
speed, not on story beats, so nothing here conflicts. If #88 later gives Rich comb a beat, it's a one-line change.

**Old saves:** a save that already has Rich comb levels or a box keeps them (the hook is built that way).

## For Simon (calendar rerun after B)
1. With herbs off, does **Soil 3 ever land on day 1** for any profile or order (actives, kinds first, are the risk;
   the L1a+M1 run had actives at day 1)? If it does, the numbers-only fallback is `boxes: ['soil3', 'water2']`
   (waits for the later of the two), then Soil 3's price.
2. **Honey without Rich comb until Soil 4:** do Soil 3, Water 2 and Soil 4 slip off the calendar for regular and casual
   players versus today's (both knobs open)? If they do, try option B's timing before anything else.
3. **Boxes for away players:** with Boxes bought (the bot can now, `SC_BOXES=1`), on which day does a casual player's
   hive first sit full? If it fills well before Soil 3 lands, Boxes' gate is too late for them.
4. The day-1 count per visit with only Busy wings on the shelf.

## Discussion
(KC's pushback and replies go here.)

## Decision
Pending.
