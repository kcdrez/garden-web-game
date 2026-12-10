# Unlock signposts: one "more of this kind" card per tab, and where "what unlocks what" lives

**Date:** 2026-12-10 · **Status:** proposal (game designer). KC decides; the PM records.
**Brief:** none of its own yet. The intent is KC's feedback below; the nearest brief is item 7 of
[`briefs/2026-12-10-playtest-phase3.md`](../briefs/2026-12-10-playtest-phase3.md) (D163, on hold). PM: if this
grows past a tray rule and card lines, it wants a short brief.
**Related:** D163 (one lavender ghost in Flowers), #34 and its option A in
[`2026-12-11-lock-lines-seed-sources-researcher.md`](2026-12-11-lock-lines-seed-sources-researcher.md), #33 (one
hop), D36 (any shown seed is selectable), D39 (one priced "next" seed), D139 (one about line per place), D160 (going
to seed opens with 🌱 Soil 2), D162 (birds bring the seed), D29 slice 2 (#86), KC #4 (no overwhelming locked lists),
the [Almanac shelf spec](../ui/2026-12-10-almanac-shelf-spec.md) (`Next: 🫐 Blueberry bushes`).
**Flow:** designer first (what the player learns, and where) → artist (look and exact words) → PM (what's done, and
when).

## KC's direction (2026-12-10)

> "is clover a flower or veg? if flower, one is fine and keep it generic in the seeds section i think. but somewhere
> something needs to be explicit on what unlocks what. also maybe a generic veg one that says 'get more coins to
> unlock more' just for consistency. also also, more fruits come from what? maybe have a generic one there too? pm,
> designer, and artist should collaborate on what if anything should be done and when"

**Answer:** 🍀 clover is a **flower** (`flower('clover', …)`, `content.ts:176`). Its parent is 🫛 peas, a veggie,
which is part of why a specific clover ghost reads oddly (D163 already ranked it after lavender).

## How each kind gets more today (what a signpost would have to say)

| Kind | Where new ones come from today | Changes in slice 2? |
|---|---|---|
| 🥕 Veggies | 🪙 coins reveal them one at a time (D39's dimmed priced "next"); corn from 🌱 Soil 1; the rest are `'almanac'` (not built) | some may move to plants / categories |
| 🌸 Flowers | 🐦 birds, when a flower goes to seed (🪻 lavender from 🌻, 🍀 clover from 🫛; after 🌱 Soil 2); 🪷 water lily from 💧 Water 2; marigold, tulip, rose `'almanac'` (not built) | yes, more Relatives |
| 🍓 Fruits | 📖 Almanac levels (🫐 Soil 3, 🍇 Soil 4, 🍒🍎 Soil 5, 🍋 Water 4) | yes: D29 says plants come from plants; research opens the category |
| 🌿 Herbs | 📖 Herbs 1–3 (no tab until the first herb; the phase-3 brief keeps it that way) | likely |

Two things this shows: Flowers already has **two** sources (birds and the Almanac), and Fruits' source is the one
most likely to change in slice 2.

---

## Question 1: a "more of this kind" card at the end of each seed row

### Option A: a generic sign per tab, nothing specific (KC's words, literally)
- **Identity:** every tab ends with one identical-looking card, "More flowers", "More veggies", "More fruit"; tap it
  and it says *how* more come, never *which*.
- **How it plays:** the card can't be planted. Its card text is the kind's sources only:
  - Veggies: `🪙 New veggies show up as you earn coins.`
  - Flowers: `🐦 Birds bring new flowers when yours go to seed · after [🌱 Soil 2]. More from the [📖 Almanac].`
  - Fruits: `📖 New fruit comes from studying in the [📖 Almanac].`
  It **replaces** D163's lavender ghost. Veggies keep D39's priced "next" packet in front of it.
- **Feels:** reassurance ("there's more, and I know the road"), not anticipation of a particular friend.
- **Phase:** early (all three tabs exist from the start). Replayability: none on its own; it's a signpost.
- **Pros:** dead consistent, which is what KC asked for; tiny; words barely change in slice 2 (only Fruits'
  source); no selection rule at all; clover-from-peas never has to be explained in the tray.
- **Cons:** loses the faded lavender, the part that answers "only sunflowers" with a *friend* rather than a promise;
  the Flowers card has to name two sources; in Veggies it sits right after the priced next seed and mostly repeats
  it. Resembles locked "coming soon" slots in many mobile games; ours differs only by pointing at a living plant
  (birds, your sunflower), which A mostly drops.
- **Size:** small.

### Option B: a generic sign per tab, with the next friend named on its card (recommended)
- **Identity:** the tray stays generic, as KC said; the card behind the sign is explicit: how more come, and who's
  next when the game knows.
- **How it plays:** same sign and place as A, one per tab. Tapping it opens a card with two lines at most:
  1. **How more come** (A's line for that kind).
  2. **Next**, only when there is one the player can act on now, with links (one hop, #33):
     - Flowers: D163's rule, unchanged, becomes this line: `Next: 🪻 Lavender, when your [🌻 Sunflower] goes to
       seed.` Then clover from [🫛 Peas] once lavender is learned. None left: the line goes.
     - Veggies: the line points at D39's priced packet (`Next: 🥔 Potato, 120 🪙`) only when that packet is in
       this tab; otherwise no line.
     - Fruits: no Next line until slice 2 (research-locked names would change soon, as D163 already ruled).
  It **amends D163** rather than replacing it: same selection rule and the same birds wording, shown on the sign's
  card instead of as a faded packet.
- **Feels:** the tray says "more is coming"; the tap says "and here's your next friend, and how to meet them".
  Anticipation where it's cheap to keep current, a promise where it isn't.
- **Phase:** early to mid. Replayability: each new parent you grow changes the Flowers card's Next line.
- **Pros:** honours "generic in the seeds section" and "explicit somewhere" in one move; consistent across tabs;
  the developer's D163 rule is reused, not thrown away; Fruits and Veggies get a sign now with no names that would
  go stale.
- **Cons:** the faded lavender art goes (KC's "only sunflowers" is now answered by a word, "More flowers", plus a
  tap); Veggies show two not-yet things (priced packet, then sign), so the sign has to read as a **sign, not a
  seed** or it starts to look like a locked list (artist's call on the look); two lines of card text per kind for
  the artist to word.
- **Size:** small (the sign, three card texts, D163's rule moved onto the card).

### Option C (bold): no card at all; the tab says it
- **Identity:** the signpost isn't a packet or a sign; it's the tab's own one-line about line, always visible, as
  every place has since D139: `Flowers feed your bees. Birds bring new ones when yours go to seed.`
- **How it plays:** no extra thing in the row to tap; each kind tab shows one muted line above or below its seeds.
  Links work as in every about line.
- **Feels:** calm and complete; the tray only ever holds real seeds.
- **Phase:** early. Replayability: none.
- **Pros:** reuses a pattern the player already knows (D139); nothing that looks locked, ever; zero selection
  logic.
- **Cons:** costs phone height on every tab, every visit; text that never changes gets skipped after day one; no
  "next friend" at all, so it's the weakest answer to "only sunflowers". Resembles tooltips everywhere; no real
  difference to claim.
- **Size:** small.

---

## Question 2: where "what unlocks what" is explicit

Lean, and only what's already there. No glossary or field-guide page: a page listing every plant and its source is
the lookup table KC doesn't want, and it would spoil hybrids (D34).

1. **The Almanac says what each level opens** (already: `Next: 🫐 Blueberry bushes` on the shelf, full unlock
   inside). Keep it; it's the "what does this study give me" direction.
2. **Every seed card carries one source line, forever**, not only while locked. Locked: `🐦 Birds bring it when
   [🌻 Sunflower] goes to seed`. Learned: `🐦 Birds brought it from your [🌻 Sunflower].` Coin seeds: none (the
   price said it). Almanac seeds: `📖 From [🌱 Soil 3].` This is the "where did this friend come from" direction,
   and the learned version is a small moment of pride.
3. **The parent already says what it can bring** at the plant (the going-to-seed button, D163's note), so no new
   line is needed there now.
4. **A seed-track view per plant** is the full answer, and it belongs to slice 2, which designs the seed track.

Together, 1 + 2 + 3 make every link explicit at both ends, one hop each, without a list.

---

## Question 3: timing

**Next small batch (the D163 slot, item 7 of phase 3):**
- The sign for 🥕 Veggies, 🌸 Flowers and 🍓 Fruits, with the "how more come" line.
- Flowers' Next line (D163's rule, moved onto the sign's card under B).
- The source line on lavender's and clover's seed cards, locked and learned.

**Wait for D29 slice 2 (#86):**
- Next lines for Fruits and any research-locked flower (their sources move).
- Fruits' "how more come" wording (written as `📖 Almanac` now; expect one change).
- A 🌿 Herbs tab and its sign (no tab before its first herb, per the phase-3 brief).
- The seed-track view per plant.
- Source lines for Almanac seeds can ship now, but they'd change once in slice 2; the PM's call whether that's
  worth it.

**Never (for now):** a glossary or field-guide page.

---

## Recommendation

**B, with question 2's items 1–3.** It's KC's "generic in the seeds section" plus "explicit somewhere" without
adding a list: one sign per tab, its card names the next friend only where that name won't go stale, and every
seed card says where it came from. It reuses D163's rule, so the hold costs little: the rule stays, and only the
face changes from a faded lavender to a "More flowers" sign.

**Pushback, kindly:** the faded lavender was the part that made the Flowers tab feel full of *friends* rather than
promises. If the first players still say "only sunflowers" after B, the cheapest fix is to let the Flowers sign
show the next friend's faded art on its face (one packet, still one per tab). I'd try generic first, as KC asked,
and keep that in the pocket. On Veggies: KC said in D163 they "don't need any changes"; the sign there is only for
consistency, so it has to be the quietest of the three.

💰 Nothing here is a natural paid extra; none added.

## Discussion
(KC's and the PM's pushback and replies go here.)

## Decision

**KC, 2026-12-10 (D164):** option B, with the next flower shown faded on the Flowers sign ("go with B, show faded next flower on sign").
