# The Grown stage: is it meaningful, and is "Grown" the right word? (2026-12-10)

**Date:** 2026-12-10 · **By:** game designer · **For:** KC, PM
**Source:** D136 (KC: "I want that stage to still be meaningful. Is it or do we need to design something? Also, is
Mature better named? I don't love grown as a name." and "Raised by Pip is cute. Badges are fun.").
No brief in `design/briefs/` (a follow-up to [grown-influence](2026-12-10-grown-influence.md)). Related: D97 care rings
([care-and-plots](2026-12-10-care-and-plots.md)), D95 (care hidden), D127 ([rooted-stage-name](2026-12-10-rooted-stage-name.md)),
line seeds (`src/game/lineSeeds.ts`), D129/D134 (pairing, Meadow seedlings). **Colour is on hold:** nothing below
uses colour.

## 1. Is Grown meaningful today? Honestly, no.

**What happens at Grown in the built game** (`friends.ts` says it outright: "Grown changes only their looks"):
- the stage row changes from `🌱 Young · full-grown in …` to `🌿 Grown · to the Meadow in …`
- one voice line, once: `Look how tall I've grown.` (Generous) / `Look! Look how big I got!` (Eager)
- the tile icon goes from 85% to full size

That's it. Gifts, odds, care (watering, hidden) and every verb are the same as at Young. Nothing at Grown is a choice.
Yet it's the **longest stage in the bed**: a radish is Grown from 56 h to 7 d (about ⅔ of its bed life), a pumpkin
from 7 d to 21 d (14 days). Grown is a waiting room before "I think I'm ready".

**Nothing else in the decisions lands on Grown either:** going to seed (D29 slice 1) is a crop verb (sunflower,
peas), not a kept plant's; line seeds, pairing and the clearing need Rooted plants in the Meadow; the move opens at
"ready", after Grown. Grown influence was the only Grown verb, and D136 dropped it.

**Once care rings land (D97, behind D95's flag, needs its sim):** Grown gets one ring, a 🌱 fertiliser or 🎵 singing
pick that costs one gift. That's one real tap in 5–14 days. **The honest weak spot:** the Young ring offers the same
two cares, so Grown's verb is a repeat of Young's. Only the Rooted ring is different (🐛 weeding, a stronger line).
So the ring makes Grown *not empty*, but it doesn't give it its own identity.

**"Raised by Pip" as option 3 wrote it can't happen yet:** it said line seeds planted beside their Grown mother.
Line seeds only come from Rooted plants, which live in the Meadow, so a Grown plant has no seeds to plant beside her.
(Line crops already carry a family mark: `Generous radish, like Maple`.) Option G2 below is what makes the badge
possible, and it gives Grown its own job.

## Options

### G1. The ring is enough; make the change visible (smallest)
- **Identity:** Grown is when she gets her second care, and you can see she's grown up.
- **How it plays:** no new rule. Build D97's rings; the artist gives Grown its own art (fuller leaves, not a scale
  bump). Badges go on line crops at Rooted instead (`raised by Maple` replaces `like Maple`).
- **Feels:** "She's grown up." A quiet milestone.
- **Phase:** early to mid. Replay: ringing each plant differently.
- **Pros:** no new work beyond what's planned. **Cons:** Grown stays empty until care is unhidden and simmed; its
  verb repeats Young's; KC's question ("is it meaningful?") stays a "not really".
- **Size:** small (art only).

### G2. First seeds: Grown is when she can start a family (recommended)
- **Identity:** a Young plant grows herself; a Grown plant can grow her family.
- **How it plays:** once, at Grown, her ripe gift offers a second choice: take the gift, or **🌾 her first seeds**
  (a handful of her line seeds, the same pouch Rooted fills). This is the Rooted "gift or seeds" choice, opened once,
  early. A crop from those seeds planted **in a plot touching hers** grows up with her: the tile wears a small
  `raised by Pip` badge, and if you keep it, its card says `Generous radish, raised by Pip` for life. Planted
  anywhere else it's a plain line crop (`like Pip`). No numbers beyond what line crops already have.
- **Feels:** "Pip's first babies are coming up right next to her." Warmth and a story in the bed, the first time.
- **Phase:** early to mid. It gives the first taste of lines days before the Meadow, so the Meadow's line seeds feel
  like a promise kept, not a new system. Replay: which plants you start families from, and where you plant them.
- **Choice, not passive:** a gift now or a family; then where to plant (beside her, or anywhere). One choice, once.
- **Pros:** no new mechanic (reuses line seeds, the pouch, the perk and the family mark). Gives Grown a job no other
  stage has, and the ladder reads as a life: grow up (Young) → start a family (Grown) → put down roots, pair and
  strengthen the line (Rooted). It's the natural home for KC's badge. It works with or without care rings. Later, if
  rings land, 🌾 can simply be the Grown ring's third pick, making the Grown ring different from Young's.
- **Cons:** it takes a little of the Meadow's monopoly on line seeds, so the simulator checks D134's test (a Meadow
  plant stays worth having into the mid game) with one early handful per plant. Line crops sell for more or grow
  faster, so the gift vs seeds trade should be checked the same way as at Rooted. The badge only appears if you plant
  beside her; some players won't. A crop line can only be planted in the bed's free plots, so a full bed means
  waiting.
- **Resembles:** breeding in creature games (Pokémon eggs). **Different:** no stats or rolls; the parent stays and
  you see the family grow up around her in the bed.
- **Size:** small to medium (a once-per-plant flag, one gift-popover button, the badge; a short sim).

### G3. Fostering: she looks after one plot
- **Identity:** a Grown plant adopts a neighbour.
- **How it plays:** once, at Grown, you tap one plot touching hers. Whatever is planted there next grows up with
  her; if you keep it, it's `raised by Pip` and takes her personality instead of a roll.
- **Feels:** a little nanny. Sweet and easy to read.
- **Pros:** any kind can be fostered; no seeds needed. **Cons:** "takes her personality" makes the 50/50 roll
  choosable, so Generous becomes the farmed pick (the same solved-pick worry that sank Grown influence). Without that,
  it's a badge with no choice behind it. It also overlaps line seeds' job.
- **Size:** small to medium.

### G4. Bold: two stages, not three
- **Identity:** there is no Grown stage. She's Young until she can move to the Meadow, then Rooted.
- **How it plays:** `🌱 Young · can move to the Meadow in 4d 2h`, then `🌳 Rooted`. The "look how tall I've grown"
  line and the bigger art stay as a moment halfway, not a label. The D97 ring count drops from 3 to 2.
- **Feels:** simpler; one fewer word.
- **Pros:** nothing to justify or name; KC's naming problem disappears. **Cons:** it removes the label, not the
  emptiness: "Young" for 21 days on a pumpkin is the same waiting room. The care-rings sim needs redoing. KC asked
  for the stage to *mean* something, and this answers a different question.
- **Size:** tiny (strings), plus the ring rework.

### Recommendation
**G2, plus G1's art.** It answers KC's question with a choice, uses only built pieces (KISS), and gives the badge a
real home: being raised by Pip means you chose to plant her first seeds beside her. G4 is recorded as the honest
alternative if KC decides three stages are one too many. I'd skip G3 (it brings back a solved personality pick).

**Pushback:** "meaningful" shouldn't mean "a bigger number". Rings give Grown a number; first seeds give it a story.
If only one ships, ship the story.

## 2. The name

**The ladder today** (crop → kept plant): plant → `growing` → `ready` (💛 Keep) → **🌱 Young** → **🌿 Grown** →
`"I think I'm ready."` (🌳 Move to the Meadow) → **🌳 Rooted** (☀️ Awake / 🌙 Resting; pairing, line seeds, the
clearing's seedling).

**Where the word shows:** the stage row `🌿 Grown · to the Meadow in 4d 20h`, the Young row `🌱 Young · full-grown in
12m 25s`, the voice lines (`Look how tall I've grown.`), the glossary (`🌿 Grown`), and planned: the D97 "Grown ring".
**A clash KC may be feeling:** "grown" is also a crop word (`Helps once grown`, `fully grown`, herbs), so it doesn't
sound like a *friend's* chapter.

| Word | Row | Young row reads | Fits the ladder? | Friend feel | Clashes / false? |
|---|---|---|---|---|---|
| **Grown** (keep) 🌿 | `🌿 Grown · to the Meadow in 4d` | `full-grown in 12m` | ✅ plain order | ⚠️ flat; the crops' word | shared with crops and herbs |
| **Mature** (KC) 🌿 | `🌿 Mature · to the Meadow in 4d` | `mature in 12m` | ✅ a gardener's word (a "mature plant"); clear order | ⚠️ a little formal, "act mature" | none in the game; frees "grown" for crops |
| **Leafy** 🍃 | `🍃 Leafy · to the Meadow in 4d` | `leafy in 12m` | ⚠️ a look, not an age, between two ages | ✅ cozy, cute | none; may read childish |
| **Flowering** 🌼 | `🌼 Flowering · to the Meadow in 4d` | `flowering in 12m` | ✅ real biology: plants flower when mature, then set seed; leads into the bee (D111) and **G2's first seeds** | ✅ pretty, a visible change for the art | ⚠️ "bloom" is taken: a ready flower crop is "in bloom" and opens the Hive (D65); 8+ characters |
| **Sturdy** 🌿 | `🌿 Sturdy · to the Meadow in 4d` | `sturdy in 12m` | ⚠️ overlaps Rooted (both "strong") | ✅ proud | none |
| **Tall** 🌿 | `🌿 Tall · to the Meadow in 4d` | `tall in 12m` | ❌ a size, and false for a sprawling pumpkin | ✅ echoes the voice line | false for some kinds |
| **Thriving** 🌿 | `🌿 Thriving · …` | `thriving in 12m` | ❌ a health state, not a stage | ✅ warm | implies she could stop thriving: decay vibes the game bans |

**Recommendation: Mature 🌿.** It's KC's instinct and it holds up: the clearest stage word, a real gardening term, an
adjective that works in lock lines ("needs a mature plant"), no clash, and it frees "grown" for crops. It sits fine
between Young and Rooted (`🌱 Young · 🌿 Mature · 🌳 Rooted`). **Runner-up: Flowering 🌼**, and the pick if KC takes
G2: it says what the stage does (she flowers, then sets her first seeds) and gives the artist a visible change. Its
cost is the "bloom" overlap with flower crops, which the artist and glossary would need to separate. Names are last
by KC's rule, so either can change once G2's fate is known; I'd decide the option first, then the word.

**Strings that change on a rename** (code ids `grown`, `stage-grown`, `grownMs` stay): `src/ui/friends/labels.ts`
(both rows; the Young row becomes `🌱 Young · mature in`), voice lines `grown` in `src/game/content.ts` (they can keep
"grown" as flavour, it's speech), glossary row, friends-words "Stage words", D97's ring names.

## Discussion

## Decision
Pending.
