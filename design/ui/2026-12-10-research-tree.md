# The Almanac under D29: the research screen (mockups)

Artist, 2026-12-10. **Status:** proposal. KC decides and the PM records it.
**Ask (KC, 2026-12-10):** "There's also the whole research tree that's not been done. Maybe start mocks with artist if
not already if we have enough defined? Just get things moving and make best fit decisions."
**No brief yet.** This proposal stands in for one, so the PM can scope it. **Related:**
- D26, D29, D42 (v2 is a placeholder), D43, D76, D77, D120 (phone tabs)
- [tech tree §5](../progression/tech-tree.md)
- [tech tree proposal](../proposals/2026-12-09-tech-tree-research.md)
- [slice 1](../proposals/2026-12-10-d29-slice-1.md)
- [lock lines / researcher](../proposals/2026-12-11-lock-lines-seed-sources-researcher.md)
- [researcher chip](2026-12-11-researcher-chip.md) (KC picked A)
- style guide §7 "Where the slice lives"
- the old mocks [a4](mockups/a4-phone-almanac.png) and [d6](mockups/d6-phone-almanac.png)

## Step 1: is research defined enough to mock?

**Yes, for the screen's shape.** The structure, currencies, gates and kinds of unlock are written down. The numbers
and names are not final, and that's fine for mocks.

**Defined (with its source):**
- **Chapters:** five, each holding 2–3 **knobs** (tech tree §5):
  - 🌱 Soil: Quick roots, Second picking, Keen eye
  - 💧 Water: Thrift, Mulch
  - 🐝 Bees: Busy wings, Rich comb, Pollinators
  - 🌿 Herbs: Herb pots, Strong scent, Quick regrow
  - 🧺 Market: Fair prices, Bargain seeds
- **Levels:** each knob has 10–15 levels, and one study = one level. A chapter's level is the sum of its knob levels.
- **What a level does:** a per-level % change, **shown as the resulting number on a real thing**, never as a % (D29).
  Level 1 of each Bees knob is front-loaded so you can feel it (D77, numbers pending the simulator).
- **Milestones:** reached at a chapter level, and they open a **category** of plants, never one plant (D29):
  - 🫐 Bushes & vines at Soil 12
  - 🌳 Trees at Soil 30
  - 🪷 Water plants at Water 10
  - 🪴 Herb pots at Herbs 1 (also opens the pot corners)
  - Wide reach at Herbs 11

  Any mix of knobs in a chapter counts toward its milestone.
- **What a finished milestone shows:** a parent's Relative step stops being locked. For example, 🍓 strawberry can go
  to seed for 🫐 blueberry (D29, #34's lock line `🔒 needs [🌱 Bushes & vines]`).
- **Cost and time:** 🍯 honey plus 📖 notes (Bees costs honey only). Each level costs ×1.4 and takes ×1.45 longer
  than the one before, capped at 36 h. There's **one research slot**.
- **What's locked:**
  - a whole chapter, by *Almanac level* (total studies): Water at 5, Market at 15, Herbs at 25
  - Herbs' two knobs, until Herb pots is learned
  - a knob at its max level ("done")
- **Who studies:** the researcher chip, option A (KC): a second hanging tag on phone, a second chip on desktop. The
  🧑‍🌾📖 placeholder is used until the identity is decided (#35).

**Assumed to make the mocks (each is a `[PLACEHOLDER]` until the game designer or KC says otherwise):**
- `[PLACEHOLDER: which plant a result line names]`: the mocks name a plant you grow often (🥕 carrot for grow
  time, 🎃 pumpkin for notes, 🌻 sunflower and 🌷 tulip for the Hive). The rule should be "a kind in your bed now,
  else your most planted".
- `[PLACEHOLDER: Second picking's words]`: `about 1 in 12 → 1 in 10`. It's a chance, so the result can't sit "on the
  thing". This is the one knob where the line is a comparison rather than a number you'll see.
- `[PLACEHOLDER: chapter gates by total studies]`: the tech tree marks this as the PM's call. Its lock line is
  `🔒 Opens after 25 studies · 8 to go`, and the game counts what's left. Any chapter counts.
- `[PLACEHOLDER: a finished milestone's "New" card]`: it sits at the top of the Almanac until you open the parent
  it names. Its link goes to the parent's packet (D40 links). A finished *ordinary* level gets no card; the knob's
  line just shows the new number.
- `[PLACEHOLDER: the 🌾 Seeds ribbon]`: style guide §7 imagined it as a seed-track list inside the Almanac. It's
  left out here, because D29 puts the seed track on the plants and their packets.
- `[PLACEHOLDER: knob icons]`: ⏩ Quick roots, 🍀 Second picking, 🔍 Keen eye, 🪽 Busy wings, 🍯 Rich comb,
  🌼 Pollinators. Names come last.
- The made-up day-4 state used in every mock:
  - 17 studies done: Soil 12, Bees 4, Water 1, Market 0 (just opened)
  - Herbs is locked
  - Quick roots 6 is being studied, 26 min left
  - Bushes & vines has just opened

## The feel

The Almanac is the garden's notebook: **what you've learned, shown on plants you know**. Every line answers "what
will this do to *my* garden?" with a real plant and a before → after number, never a %. The choice the screen offers
is **which chapter to grow toward**. Chapters with a milestone show a visible goal (a row of beads ending in the
kind of plant it opens). Chapters without one (Bees, Market) say plainly that they improve a thing you already use.
That's how the screen keeps % knobs from feeling passive: each study either moves you a bead closer to a new kind of
plant, or changes a number on your Hive or your packets.

**Shared by all three options** (so the choice between them is layout only):
- **The knob card** (from a4/d6, kept):
  - the knob's name and a level pill `Lv 5→6`
  - one result line, `Your 🥕 carrot grows in 38s → 37s`, with the new number in primary green
  - the study button: price over time (`19 🍯 / 19 📖 / 1h 6m`)
- **The card while studying:** it gets the active-knob border, `📖 26m · studying`, and an 8px progress bar.
- **While the slot is busy:** the other cards' buttons show their price and time in the disabled, dashed look (not
  `Busy`), so you can plan the next study.
- **The milestone row:** beads from the last milestone (a ✓ disc) to the next (a dashed disc), plus one lock line
  `🔒 🌳 Trees open at Soil 30 · 18 more studies here`. It's one hop, per #33 A: it names its own gate only.
- **The New card:** accent-soft, with `New` pill:

  > 🫐 Bushes & vines are open
  >
  > From 🌱 Soil 12. Your [🍓 Strawberry] can now go to seed for 🫐 blueberry.
- **The top bar:** the researcher tag `🧑‍🌾📖 26m` with its progress line, beside the builder's `👷💤 free`.
- **Placement:** phone uses the 📖 Almanac tab (D120). Desktop uses the Almanac panel (400px) beside the rail.
- **No new colour tokens.** The mock page uses `src/theme.css` only.

## Option A: ribbons over one chapter page (the style guide's plan)

Mockups:
- [phone, Soil open + New card](mockups/research-a-phone-1.png)
- [phone, the locked Herbs ribbon](mockups/research-a-phone-2.png)
- [desktop 1440](mockups/research-a-desktop.png)

**How it looks:** five bookmark ribbons across the top (`🌱 Soil 12 · 🐝 Bees 4 · 💧 Water 1 · 🧺 Market 0 · 🔒 Herbs`).
The selected one is filled green. A locked one is dashed, with 🔒 in place of its emoji. A small dot marks the
chapter being studied when it isn't the one selected. Below them is one chapter page. Tapping the locked ribbon
shows its lock line and a row of 25 beads, 17 of them filled.

- **Taps:** see what's being studied = 0 (the tag). Study in the chapter that's open = 2 (tab → study). Study in
  another chapter = 3 (tab → ribbon → study).
- **Hidden one tap away:** every other chapter's knobs, milestones and lock lines.
- **Pros:**
  - It's the plan already in the style guide and in a4/d6, so it's familiar.
  - One chapter at a time keeps the page calm.
  - Desktop and phone are identical.
- **Cons:**
  - You can't compare chapters without tapping through them, and comparing them is the real choice.
  - A sixth chapter (KC's ☀️ Sunlight, or 🌾 Seeds) makes five ribbons six. At 360px that's ~54px each, which is
    tight with a name and a level (it would need icon + level only).
  - A locked chapter's reason is a tap away.
- **Size:** medium (one new page, reusing the row and button parts).

## Option B: the shelf, one chapter open (recommended)

Mockups:
- [phone, Soil open (studying)](mockups/research-b-phone-1.png)
- [phone, Bees open](mockups/research-b-phone-2.png)
- [desktop 1440](mockups/research-b-desktop.png)

**How it looks:** every chapter is a row ("a book on a shelf"). Each row has its tinted icon disc, name, a big level
number, and one subline:
- with a milestone, the next one: `Next: 🌳 Trees at Soil 30`
- without one, what it's for: `Your Hive, faster and richer`
- locked, its lock line: `🔒 Opens after 25 studies · 8 to go`

The row being studied carries a `🧑‍🌾📖 26m` pill. A newly opened chapter carries `New`. **One book is open at a
time**, and it opens in place to show the milestone beads and its knob cards. The Almanac opens on the chapter being
studied, or on the last one you opened if the slot is free. A locked chapter is a dashed, sunken row. It can't open,
and its lock line is already visible.

- **Taps:** status = 0. Study in the open chapter = 2. Another chapter = 3 (tab → row → study).
- **Hidden one tap away:** the knobs of the closed chapters only. Every chapter's level, next goal and lock line is
  always on screen.
- **Pros:**
  - **It shows the choice D26/D29 are about.** "Which chapter next?" reads at a glance: Soil is close to Trees, Water
    is far from Water plants, Market just opened.
  - Locked chapters explain themselves without a tap (#33's "no moving goalposts", and no hidden reasons).
  - It grows downward, so a sixth or seventh chapter costs one row, with no sideways squeeze (D120's spirit).
  - Desktop's 400px panel takes the same list unchanged.
- **Cons:**
  - The page is longer. With Soil open on a 390×844 phone, the lower rows sit below the fold, though their sublines
    are short.
  - Two open books at once isn't allowed, to keep the page short. Opening one closes the other, which needs a short
    height animation (`--dur-base`; under reduced motion it's instant).
- **Resembles:** a settings list or accordion. **Different:** the beads and the plant at the end of each one, and
  results that name your plants.
- **Size:** medium (the same as A, with an accordion instead of tabs).

## Option C (bold): the Almanac tree

Mockups:
- [phone, the tree](mockups/research-c-phone-1.png)
- [phone, Soil's sheet](mockups/research-c-phone-2.png)
- [desktop 1440](mockups/research-c-desktop.png)

**How it looks:** the Almanac is one tree that grows over the two months:
- **Each chapter is a branch** with its sticker label (`🌱 Soil 12`).
- **Each study adds a leaf.** You see 17 leaves today, and the tree fills over the game.
- **Milestones are fruit at points along a branch:** 🫐 ✓ ripe, while 🌳 30 and 🪷 10 hang as dashed buds.
- **A locked chapter is a dotted branch** with a dashed `🔒 Herbs · 8 to go` label.
- **The researcher sits on the branch they're studying,** with `📖 26m`.

Tapping a branch opens a bottom sheet with A's chapter page (beads, lock line, knob cards). On desktop the tree sits
above the open chapter in the panel.

- **Taps:** status = 0. Study = 3 (tab → branch → study), every time.
- **Hidden:** every knob (in the sheets), and the exact levels beyond the label.
- **Pros:**
  - The **arc you can see**: the most "my garden grew" picture of the three, and a page you'd show a neighbour
    (later, visiting gardens).
  - Visible state, no lists and no maths. Leaves are counted for you, never by you.
  - It's ours: a tech *tree* that is a real tree.
- **Cons:**
  - It always costs one more tap.
  - It needs real art to be charming. In emoji and CSS it reads as a diagram.
  - Branch labels have to be placed by hand per chapter count. With 161 levels, late-game leaves crowd unless one leaf
    stands for several studies, and that would be a lookup.
  - Comparing chapters is harder than in B.
- **Resembles:** skill trees (Path of Exile's constellations, Stardew's community center bundles as a picture).
  **Different:** it's a living plant, and its fruit is literally the new plants it opens.
- **Size:** big (illustration work, layout per chapter, leaf rules).

## Recommendation

**B, the shelf.** It's the only option where the decision D29 hands the player (which chapter to grow toward) is fully
visible without tapping, and where every lock explains itself in place. It keeps A's knob card and milestone beads
unchanged, so nothing designed in a4/d6 is lost, and it scales to more chapters without crowding sideways. Keep **C as
a later "cover" for the Almanac** once there's real art: the tree at the top of the shelf, as a pride view, with no
taps in it. I wouldn't build C as the working screen.

**Tap counts (B):**
- research status = 0
- start a study = 2 when it's in the open chapter, else 3
- open a newly reached category's parent = 2 (tab → the New card's link)

**Hidden one tap away:** closed chapters' knobs, and the milestone's full plant list (on the parent packets, D29).

**Style guide changes after approval:**
- §4: "Almanac chapter row" and "Almanac ribbon" become **Almanac book (closed / open / studying / new / locked)**
  and **Milestone beads**.
- §4: the knob card goes in with its states (open, studying, slot busy, short of 🍯/📖 with D58's `Need N more`
  subline, max level).
- §7: "Research knobs: Almanac → chapter book → knob cards".
- §5 icons: the knob icons above.

## Questions for the game designer (and KC where marked)

1. **Which plant does a result line name?** "A kind in your bed now, else your most planted" is my guess. A fixed
   plant per knob is simpler but sometimes names a plant you've never grown.
2. **Second picking is a chance.** Is `about 1 in 12 → 1 in 10` acceptable, or should the knob become something you
   can see on a plant (for example, "every 10th harvest of a kind comes double", counted on the packet)? The same
   question applies to any later chance knob.
3. **Bees and Market have no milestone.** On the shelf they're the "make what I have better" books. Is that enough
   pull, or does each chapter need at least one milestone so no chapter is the obvious skip (or the obvious always
   pick)? *(KC, if it changes D29's chapter list.)*
4. **Chapter gates by total studies (5 / 15 / 25):** keep them? They make the lock line a count ("8 to go"), which
   is simple. The other option is a one-hop gate on a thing ("opens when your first 🫐 blueberry grows").
5. **Where does the seed track's overview live?** Style guide §7 planned a 🌾 Seeds book in the Almanac. D29 and #34
   put it on packets. If it does come to the Almanac, B takes it as a sixth book. A would need a sixth ribbon.
6. **A finished milestone:** is the New card in the Almanac plus #34's line on the parent's packet enough, or does
   the milestone also get a garden moment (a toast at the parent's plot)? I'd keep it to the card and the packet.
7. **Max level:** I'd show a knob that's done as a quiet row (`⏩ Quick roots · done · your 🥕 carrot 27s`) with no
   button. Is that OK, or should done knobs fold away?

## Files
- Page (static, `src/theme.css` tokens only): [research-tree.html](mockups/research-tree.html). Open it with
  `?opt=A|B|C&view=1|2&dev=phone|desktop`.
- Render script: [research-tree-render.cjs](mockups/research-tree-render.cjs). Run it with
  `NODE_PATH=/opt/node-tools/node_modules node design/ui/mockups/research-tree-render.cjs`. The phone shots are full
  page, so they run taller than 844 when a chapter is open. The desktop panel is clipped at 900; it scrolls in the
  build.

## Discussion
*(KC's, the PM's and the game designer's pushback, and replies.)*

## Decision
Pending.
