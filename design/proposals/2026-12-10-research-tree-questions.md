# The Almanac research screen: the artist's questions for the game designer

Game designer, 2026-12-10. **Status:** proposal. KC decides and the PM records it.
**Ask (KC, 2026-12-10):** "Just get things moving and make best fit decisions." The artist mocked the research
screen and recommended B, the shelf ([proposal](../ui/2026-12-10-research-tree.md),
[mock](../ui/mockups/research-b-phone-2.png)). This answers the questions it left for the game designer.
**No brief for the research screen yet.** The artist's proposal stands in for one. **Related:** D26, D29, D42, D77,
[tech tree §5](../progression/tech-tree.md), [slice 1](2026-12-10-d29-slice-1.md),
[slice brief](../briefs/2026-12-10-d29-progression-slice.md).

I back the shelf (B). It's the only layout that puts the D29 choice, "which chapter next?", on one screen.

## 1. Bees and Market have no milestone: is one the obvious skip or the obvious pick?

**The real risk is the reverse of the obvious-skip worry.** Bees costs honey only and makes more honey, and honey
pays for every study. That makes Bees a likely *always-first* pick that compounds. Market makes coins, which pay for
buildings. That's a real choice against the builder, so it's less likely to be skipped. Any study counts toward the
chapter gates (5 / 15 / 25), so no chapter is wasted.

- **A. Numbers only (KISS).** Keep the chapters as they are. Ask the simulator to report the chapter order per
  profile (casual / regular / active). If Bees is always first or Market is never studied, tune it: Bees' honey
  payback (Rich comb %, L1 cost) and Market's L1 price and step. *Feel:* "make what I have better" books, with
  their result on the Hive or packets. *Size:* small (one sim question). *Con:* these books have no goal at the end
  of the row.
- **B. Give each a milestone.** Market 10 opens the trading stall (`market_day`, already a Stretch row in §5b).
  Bees 10 opens a category, such as 🌼 wildflowers (Relatives of sunflower and lavender). *Feel:* every book has a
  plant or place at the end. *Con:* it adds content, and showing a Stretch stall as a goal before it's built
  promises something we don't have. **Needs KC**, because it changes D29's milestone list.
- **C (bold): fruit needs bees.** Leave the milestone list alone, but give some milestones a two-chapter gate, as D26
  first allowed. For example, 🌳 Trees open at Soil 24 + Bees 6, and 🫐 Bushes & vines at Soil 10 + Bees 2. It's
  true in a garden: fruit needs pollinators. *Feel:* Bees becomes part of the path, not a side book. The lock line
  stays two visible counts (`🔒 🌳 Trees: Soil 24 · Bees 6`), with no maths. *Con:* it bends #33's "one hop",
  Market still has no goal, and it **needs KC** (it changes D29's gates). *Resembles:* OGame's two-tech
  prerequisites. *Different:* each gate is a reason you'd find in a real garden.

**Recommendation: A now, with C as the fallback.** Add the chapter-order report to the simulator's next run, behind
Run 1. Only if numbers can't keep Bees from being the solved first pick, take C to KC. Don't do B until the stall
is real.

## 2. Should chance knobs like Second picking become visible on a plant?

`about 1 in 12 → 1 in 10` is odds: it's maths, it's invisible, and it brushes against "feels like a roll".

- **A. Keep the chance, in words.** *Pro:* simple to build. *Con:* it's the only knob whose result isn't on the
  thing, and you never know if it worked.
- **B. A count, not a chance.** "Every 12th 🥕 carrot comes double." Each kind counts its own harvests. The packet
  shows `🍀 3 more picks to a double`, and the plant whose next harvest is the double gets a small 🍀 when it's
  ready. Each level lowers the count (12 → 11 → …). *Feel:* anticipation you can see ("the next one's a double!"),
  with no luck. *Con:* one small counter per kind to store and show. *Size:* small.
- **C (bold): a choice.** A ready plant sometimes shows a 🍀 second flush. You can pick now, or leave it for one
  more grow time and get a double. The knob makes the 🍀 show up more often. *Pro:* it's invest-or-use. *Con:* it's a
  new mechanic that patches a wording problem (KISS says no), and it's still partly chance.

**Recommendation: B, and make it the rule for every later chance knob: there are no chance knobs, only counts.**
Front-load L1 the way D77 does (for example, every 12th at L1, falling to about every 4th at the cap)
`[PLACEHOLDER: counts for the simulator; the §5 table's 2%/level gives an invisible L1]`.

## 3. Where does the seed-track overview live?

- **A. On packets and plots only (D29, #34).** The Almanac links there through the New card. *Pro:* every new plant
  is found on a plant you know, and the surprise is kept. *Con:* no single "everything I could grow" view.
- **B. A 🌾 Seeds book in the Almanac.** A sixth row listing every kind's track. *Pro:* one overview. *Con:* 101
  steps is a lookup table and a spoiler list, and it mixes "plants come from plants" into "research makes things
  better" (D29's split).
- **C (bold): a pride page later, not a planner.** A pressed-flower album (in the Meadow or a profile) that fills in
  as you find Relatives, Tricks and Heirlooms. It shows only what you've found, plus blank pressed shapes. It's a
  collection, not a to-do list. *Size:* medium, later. *Resembles:* Pokédex-style collections. *Different:* it
  shows only the shapes of what's left, never the recipe.

**Recommendation: A for the Almanac. Keep C on the list as a later pride view** (like the artist's tree "cover"),
outside research.

## 4. How should a knob at max level look and behave?

- **A. A quiet row in place (the artist's).** `⏩ Quick roots · done · your 🥕 carrot 27s`, with no button. Done knobs
  sit at the bottom of their chapter. *Pro:* the result stays on a real plant, and nothing jumps around.
- **B. Fold away.** A single `✓ Quick roots, Second picking done` line in the chapter footer. *Pro:* shorter. *Con:*
  your finished work disappears, and pride lives in seeing it.
- **C (bold): mastery shows on the thing.** At max, the knob's mark (⏩, 🍀, …) is stamped on every packet it
  touches, so a finished knob shows across the garden, not just in the Almanac. *Con:* packet clutter, with up to
  13 marks.

**Recommendation: A, plus one rule.** When every knob in a chapter is done, the chapter row says `✓ Learned`, stays
closed, and no longer opens by default. The chapter level keeps counting toward milestones and gates (already true).

## Artist's placeholders I'd change

- **The plant a result line names:** keep "a kind in your bed now, else your most planted", but the kind must
  *qualify* (Pollinators: a veggie; Mulch: grow or regrow ≥ 120 min). If none of yours qualifies, name the cheapest
  qualifying kind you have unlocked.
- **Second picking's words:** replace them with the count from Q2 (`Every 12th 🥕 carrot comes double → every 11th`).
- **Chapter gates by total studies:** keep them. A count is visible, and any chapter counts. A gate tied to a thing
  can come later if play shows the count feels flat.
- **The New card:** add "or when the next milestone's card replaces it". Otherwise it stays forever if the player
  never opens that parent.
- **Leaving out the 🌾 Seeds ribbon:** agree (Q3).
- **Knob icons:** fine. 🍀 fits the count version of Second picking.
- **The Bees subline:** "Your Hive, faster and richer" misses Pollinators (veggies by flowers). Try "Your Hive and
  the flowers' neighbours" `[PLACEHOLDER: copy is the artist's; names last]`.

## Needs KC
- Q1 B or C, only if the simulator shows Bees as the solved first pick or Market as the dead one. Both change D29.
- Q2's rule "no chance knobs, only counts". It's small, but it's a principle that touches every future knob.

## Discussion
*(KC's and the PM's pushback, and replies.)*

## Decision
Pending.
