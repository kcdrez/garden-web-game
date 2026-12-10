# Phase 4 visual fixes (D170 items 4–9)

**Question:** KC's phase-4 general feedback ([playtest](../playtest-2026-12-10.md), "Phase 4"), triaged by Paige in
D170 ([decision log](../open-questions.md)): what each fix looks like, so Devin can build it without asking.
**Direction:** D170 (PM call, KC can override). Items 4, 6, 7 and 9 are artist specs; 5 and 8 are bugs, and I say
what wins (5) and measure (8). **Size:** small. Every item is CSS or a few lines of words, except §2 (one small
component and a pass over every mention: medium-small).
**Mockups:** [board](mockups/phase4-visual.html) · [phone 390](mockups/phase4-visual-390.png) ·
[phone 360](mockups/phase4-visual-360.png) · [desktop 1280](mockups/phase4-visual-1280.png) · researcher tag
[as built](mockups/phase4-chip-now-390.png) / [fixed](mockups/phase4-chip-fix-390.png) ·
render: `mockups/phase4-visual-render.cjs`.
**Checked on:** the current working tree (main at d6fd02b) on my own Vite server (5197; stopped), Chromium at 360,
390 and 1280 with the `Hive + Almanac` preset.

**The feel:** all six are "something looks slightly wrong" notes. Each one makes a player stop and wonder (is the book
broken? do I spend water? why are two things picked?). Cozy is calm: one meaning per mark, one thing picked, nothing
cut off.

These are fixes to agreed looks, so there's one answer each, not options. §2 and §6 had real choices; I note the ones
I passed over.

---

## §1 The researcher's 📖 is off centre (D170 item 4)

**Why:** a class name collision. The researcher's badge is `<span class="helper-badge book">`. The Almanac shelf
(dd820e8) added a card rule `.book { background: surface; border: --outline; border-radius: --radius-lg;
box-shadow: --lift-sm; overflow: hidden; … }` and it also matches the badge. The 13px 📖 (16–18px on desktop) gets a
2px ink border, a 16px radius and a drop shadow. That makes a 20×17 lozenge (25×22 on desktop) with the glyph pushed
to the top-left, and `overflow: hidden` crops the book's bottom on phones. Measured: badge box 20×17 at 390/360,
25×22 at 1280; computed `border: 2px solid #2A2320`, `border-radius: 16px`, `box-shadow: 0 2px 0`. The researcher
spec never had a circle: KC is seeing a stray card style. `.book.locked` / `.book.glow` can't match the badge, but
the base rule does.

**Fix (Devin):** rename the badge's class, not the shelf's:
- `ResearcherSprite`: `className="helper-badge book"` → `className="helper-badge page"`.
- `style.css`: the four `.helper-badge.book` selectors (the base position, the busy animation, its hover/focus loop,
  the reduced-motion reset and the phone size) become `.helper-badge.page`. No value changes: 760px+ keeps
  `bottom: -1px; right: -7px` at `--icon-builder-badge`, phones keep `--icon-researcher-badge` 13px at
  `bottom: -3px; right: -9px`.
- Guard (recommended, one line each): scope the shelf card to `.shelf > .book` so a bare `.book` can't leak again.

Checked by applying the rename in the page: the 📖 sits on the figure's bottom-right corner as #67 specced, with no
ring, at 390 and 1280 ([fixed](mockups/phase4-chip-fix-390.png)).

## §2 A chapter or level named in a line wears its book's disc (D170 item 6)

**The problem:** `researchName()` writes `💧 Water 2`. On the same screens, `−1 💧` and `+12 💧` mean water you spend
or get. So `🔒 Needs 💧 Water 2` reads as "needs water". 🐝 has the same problem: the Hive's bees, the bee on the
bed and `🐝 Busy wings 3` all use it. 🌱 Soil also shares its emoji with Seeds and seedlings, and 🌿 Herbs with the
growing stage and basil. **All four chapters are affected** (KC asked; Soil and Herbs are less confusing only
because they aren't currencies).

**The rule:** **whenever a line names an Almanac chapter or one of its levels (a knob level too), the chapter's
emoji is drawn as its book's disc, small: the chapter mark. A bare 💧 / 🐝 / 🌱 / 🌿 always means the thing
itself** (water, bees, a seedling, a herb), never the chapter. It's the same disc as the book on the shelf, so the
mark says "a page in the Almanac".

**The chapter mark** (`.chapter-mark`, new tokens `--chapter-mark: 22px`, `--chapter-mark-glyph: 14px`):
- a 22px circle, `--border-hair` (1.5px ink), the book's tint: 🐝 Bees `--color-accent-soft`, 🌱 Soil
  `--color-primary-soft`, 💧 Water `--color-water-soft`, 🌿 Herbs `--color-herb-soft`. Knob levels (Busy wings,
  Rich comb) use the 🐝 Bees mark.
- the chapter emoji at 14px, centred (flex), `line-height: 1`; the circle `vertical-align: middle`,
  `margin: -2px var(--space-2) 0 0` (it sits on the text's middle and takes the place of the space after it).
- It fits the 24px `--leading-icon` line, so wrapped lines don't jump. Not for `--leading-tag` (20px) pills: no
  chapter is named in a pill today. If one is added, it comes back to me.
- **On the dark toast:** the edge goes (`border-color: transparent`); the tint shows clearly on `--color-toast`.
- **Inside a link:** the mark is the link's icon part, so the underline runs under the words only (audit item 5,
  `LinkWords`), as with any emoji.
- **Screen readers:** the mark is `aria-hidden`; the words say the level (`Water 2`), as `researchTitle` does now.
  Links keep `Go to Water 2 in the Almanac`.
- **Contrast:** decoration (the words carry the meaning), so no ratio needed. The ink edge on the tints is ≥ 11:1,
  so it stays a shape at 3:1+. Colour-blind safe: the emoji tells the chapters apart, not the tint.
- **Not** the 44px `--book-disc` and not the 36px tab disc: inline, it must stay a word-sized mark.

**Text vs. the mark (for Devin):** strings built with `researchName()` can't carry a disc. Every mention below has to
pass the `ResearchId` (or chapter) to the UI and render `<ChapterMark chapter=… />` + `researchTitle(id)`.
`ResearchLink` / `linkWords` for `{ to: 'research' }` do this once and most places follow. The game's error strings
(`src/game/*`) currently bake `researchName` into plain text; they need a structured piece, or the UI maps them.
That's Devin's choice. **The test:** `researchName` (emoji + title) no longer reaches any screen. The dev panel's
Learn row is exempt.

**Every place a chapter or level is named (audited 2026-12-10, all chapters):**

| # | Where | Today | With the mark | Source |
|---|---|---|---|---|
| 1 | Locked book's goal line (Almanac) | `🔒 Needs [💧 Water 2]` | `🔒 Needs [(💧) Water 2]`, each a link | `MissingLevels` → `ResearchLink` |
| 2 | Fenced land's details (lock line) | `🔒 Opens with [🌱 Soil 2].` | `🔒 Opens with [(🌱) Soil 2].` | `LockedLandDetails` → `ResearchLink` |
| 3 | Seed card source line | `📖 From [🌱 Soil 1] in the Almanac` | `📖 From [(🌱) Soil 1] in the Almanac` | `seedSourceText` (link `to: 'research'`) |
| 4 | Flowers sign's card, Next line | `… · After [🌱 Soil 2].` | `… · After [(🌱) Soil 2].` | `nextLine` (link) |
| 5 | Callout, fenced land tap | **Opens with 🌱 Soil 2** / Study it in the Almanac · `Almanac ›` | **Opens with (🌱) Soil 2** | `nudges.ts` opens-with callout |
| 6 | Callout, a level that waits on another | **Needs 🌱 Soil 2** · `Soil 2 ›` | **Needs (🌱) Soil 2** · `Soil 2 ›` (the shortcut stays words only) | `nudges.ts` needs callout |
| 7 | Toast, a study starts | `Studying 💧 Water 1` | `Studying (💧) Water 1` | `panelActions` research |
| 8 | Researcher chip title (760px+) | **Studying 🐝 Busy wings 3** | **Studying (🐝) Busy wings 3** (one line, ellipsis as now) | `researcherLabels` |
| 9 | Error toast, a locked study | `Study 🌱 Soil 3 and 💧 Water 2 first` | `Study (🌱) Soil 3 and (💧) Water 2 first` | `research.ts` startResearch |
| 10 | Error toast, a research-locked seed | `Study 💧 Water 2 first` | `Study (💧) Water 2 first` | `seeds.ts` lockedSeedError |
| 11 | Error toast, fenced plot | `Study 🌱 Soil 2 to open this part of the garden` | `Study (🌱) Soil 2 to …` | `plotUnlocks.ts` |
| 12 | Error toast, 📦 Boxes before its gate (D171 makes this reachable) | `Study 🌱 Soil 3 and 💧 Water 2 first` | marks | `boxes.ts` |
| 13 | Error toast / callout, Notes before they open | `Notes open once you learn 🌱 Soil 1 or 💧 Water 1 in the Almanac` | marks on both | `research.ts` `NOTES_LOCKED` (harvest, pots) |
| 14 | Error toast, keeping before it opens | `You can keep a plant once you learn 🌱 Soil 1 or 💧 Water 1 in the Almanac` | marks on both | `friends.ts` |
| 15 | Herb pot build before Herbs 1 (herbs off today) | `Study 🌿 Herbs 1 first` | `Study (🌿) Herbs 1 first` | `potBuilds.ts` |
| 16 | **D171's Boxes lock line, when built** (Hive tab) | (not built) | `🔒 Needs [(🌱) Soil 3] + [(💧) Water 2]`, the book goal line's pattern | new |

**Already right, unchanged:** the book's own 44px disc (the shelf); the book goal line `📖 Soil 2 · 1h 6m` (inside
the chapter's own book, the disc beside it; 📖 there means "studying"); the Almanac's tab and rail 📖; the
about lines and currency callouts (`All your 💧 Water comes from here…`, `💧 Water · 78 / 160`): those mean the
resource, so the bare 💧 is right; the care box's `💧 Water Pip` (the verb, the resource); spoken labels (no emoji).
Phone researcher tag: time only, no name.

**Passed over:** dropping the emoji (`Needs Water 2`): it loses the quick scan, and "Water 2" still reads as an
amount. A 📖 prefix (`Needs 📖 Water 2`): 📖 is also the Notes currency, the same problem again.

## §3 The Water fill in the top bar has no sheen (D170 item 7)

**Confirmed against the guide:** §4 "Progress bar" and §6 "Progress fill, running" (D151 item 7) say every running
fill glints, all in step. The water line under `78 / 160` is a running fill toward the next batch. It was built as
its own `<i>` (`WaterItem`, `.res-line > i`) outside `Bar` / `ProgressLine`, so it never got the glint or the 1s
ease. It's an oversight, not a choice.

**Fix (Devin):**
- The fill uses the shared look: `fillStyle(progress, useGlintDelay())` on the `<i>`, and `.res-line > i` joins
  the `.bar-fill, .progress-line` rules (`overflow: hidden; transition: width 1s linear` and the `::after` glint;
  `position: relative` on the `<i>`). Same band (white 55% → transparent, 40% of the fill), same `--dur-glint`, same
  phase as every other bar.
- **Full well (no batch coming, `nextInMs === null`): still**, no glint, like a paused bar (it's waiting for you,
  not filling).
- **A batch lands:** the line restarts from empty. Key the fill by the batch (e.g. its due time) so it remounts
  instead of easing backward from 100% to 0 over a second.
- Reduced motion: no glint, no easing (the shared rule).
- Phones and desktop alike (the line is the same 4px on both).

## §4 Emoji cut off on the Seeds button (D170 item 8)

**Measured.** At **360 and 390 nothing is cut:** I checked every `.ic`, currency, packet, tab and place icon against
its nearest clipping box (presets `Hive + Almanac` and `Soil 2: going to seed`). Only the rock price pills' 🪙 box
runs 2.6px past (transparent padding of the glyph box, no ink cut). **The "Seeds button" is the desktop rail's
🌱 Seeds entry** (≥1200px; the phone has no Seeds button). Its status line, the pick (`🫜 Radish`), is
`overflow: hidden` for its ellipsis at `line-height: 1.2` (16.8px). The 20px emoji, dropped by the inline-icon
`vertical-align: -0.18em`, spans 27px, so its box is clipped 5.8px at the bottom (4.4px top) at 1280 and 1440.
That cuts the radish's root and the bottom of 🎃 / 🍈 / 🌽 / 🫛. KC played on desktop.

**Fix (Devin, CSS only):**
```css
.place-status :is(.pick-plant, .pick-detail) { line-height: var(--leading-icon); } /* 24px: room for a 20px emoji */
.place-status :is(.pick-plant, .pick-detail) .ic { vertical-align: -0.1em; }
```
Checked in the page: the line is 24px, the emoji's ink sits wholly inside it at 1280 (radish root and leaves
whole). The entry stays 72px tall with one line. With `Need a 🪴 pot` (herbs only) it grows by 7px, which is fine.
**Rule added to the guide:** any one-line, `overflow: hidden` text that can hold an emoji uses `--leading-icon`
(or `--leading-tag` in a pill), never a plain `1.2`.

## §5 The Veggies sign takes over the next coin seed (D170 item 9; amends D39)

**What changes:** the one dimmed "next" coin packet (rails 1B / D39: the potato, earlier the melon) leaves the tray.
It moves onto its kind's sign, faded on the board, the way the Flowers sign already shows its next flower. Still
**one** next seed (D39's rule, `nextSeed` / `nextSeedIn`): it's on its kind's sign.

**The Fruits sign does the same (my extension; Paige to confirm).** `nextSeed` is the cheapest unseen coin seed of any
kind, so it's sometimes the 🍓 Strawberry (34 🪙), which today is a dimmed packet in Fruits. KC's note covers it
("I assumed it wouldn't be there now because of the sign"). Leaving one dimmed packet in one tab would break the
rule. Same look, same words.

**The board (face):** exactly the Flowers face. The next seed's emoji at `--icon-next-glyph` (22px),
`--ghost-opacity` + `grayscale(.35)`, over `More`; `.8` opacity while the sign is on. With no next seed in this kind,
`More` / `veggies` (or `fruits`) as now. The face swaps at once when the seed is reached (no motion). The seed
arrives as a normal packet with its `New` mark, as any revealed seed does.

**The card (words):**

| State | Next line (text colour) | How line (muted) |
|---|---|---|
| Next coin seed, short on coins | `Next: 🍈 Melon · 60 🪙` | `🪙 New veggies show up as you earn coins.` |
| Next coin seed, the well too small for it (coins or not) | `Next: 🥔 Potato · 268 🪙 · Needs a bigger [🪣 Well]` (place link) | same |
| This kind's next is elsewhere (the next coin seed is a 🍓) | none | same |
| **Every coin veggie owned**, an Almanac veggie still to come (🌽 Corn) | none | `📖 New veggies come from studying in the [📖 Almanac].` (the Fruits line's pattern) |
| Every veggie you can get owned | the sign goes (as built: `hasSign`) | — |
| Fruits, next is 🍓 | `Next: 🍓 Strawberry · 34 🪙` | `📖 New fruits come from studying in the [📖 Almanac].` (unchanged: the Next line already says the strawberry is a coin seed) |

- The price is plain text colour, not warning: it's a goal, not a shortfall. No coin bar, no "you have" (D121, no
  player maths). The seed name isn't a link (there's no packet to land on).
- **Flowers:** unchanged (birds' next). If a coin flower is ever the next seed too, it takes the face (it's the nearer
  goal) and the card shows its `Next:` line above the birds' one. No such flower exists today.
- **Spoken:** `More veggies, next: melon, 60 coins` (`… well too small` when that's why); the card's leading emoji
  stay `aria-hidden`.
- **Links that pointed at the next packet** (`canLink` counts `nextSeedIn` as a landing spot): they now land on the
  sign. Its tab opens, the sign turns on (its card shows) and glows once. Or drop the link to plain words (D40) if
  that's simpler; Devin's call, either is fine visually.
- **Tap counts:** unchanged for planting. Seeing what's next: 1 tap (the sign), as the dimmed packet was. Hidden: no
  more locked packet in the tray (the clutter KC flagged).
- **Passed over (D170):** keeping the dimmed packet; dropping it without a `Next:` line.

## §6 The More sign and a seed both show the green highlight (D170 item 5)

**Which wins: the last tap.** The green selected look (primary-soft, ink edge, halo, lift) means **"this is what the
card under the tray is about"**, so only one thing has it. Tap the sign: the sign is on (as built: primary-soft
board, ink edge and stake, text colour). The packet that was picked **drops to its plain look**, with no halo, no
lift and no secondary mark. Tap any packet, another tab or the sign again: the packet is green and the sign is plain.

**Behaviour stays as D164 built it:** the picked seed is remembered while the sign is on, so a plot tap still plants
it. The plot tap turns the sign off and the seed's green and card come back. On desktop the Seeds rail status keeps
naming the pick. I keep this because it costs no extra tap after peeking at the sign. **For Paige:** the trade is a
pick you can't see on the phone while the sign is on. It's easy to undo, and the card was just tapped open, but if
she'd rather a sign tap truly unpick the seed, it looks the same as above and costs one tap after reading.

- Spoken: the packet's `aria-pressed` / selected state follows the look (false while the sign is on); the sign keeps
  `aria-pressed="true"`.
- **Passed over:** the sign wearing a different "on" colour so both can show: two highlights in one row is exactly
  what KC called weird.

---

## Fix list for Devin
1. §1 Rename the researcher badge class `book` → `page` (TSX + the `.helper-badge.book` selectors); scope the shelf
   card to `.shelf > .book`.
2. §2 Add `ChapterMark` (`.chapter-mark`, `--chapter-mark` 22 / `--chapter-mark-glyph` 14, the book tints, hairline;
   no edge on the toast). Use it in the 16 places in the table; `researchName` no longer reaches the screen.
3. §3 The water line uses `fillStyle` + `useGlintDelay`, joins the glint rules; still when full; keyed per batch.
4. §4 `.place-status` pick / detail lines: `line-height: var(--leading-icon)`; their `.ic` `vertical-align: -0.1em`.
5. §5 Remove the dimmed next coin packet; the Veggies (and Fruits) sign shows it faded, card words as in the table.
6. §6 One green: the sign on → the picked packet renders plain; the pick is still remembered for the plot tap.

## Discussion
- 2026-12-10, Arthur: §1 was a stray class collision, not a positioning issue; the #67 offsets are right once it's
  gone. §4 is desktop-only (the brief asked for 360/390: measured, clean). §5's Fruits extension and §6's remembered
  pick are the two calls for Paige.

## Decision
**Approved with two changes (Paige, 2026-12-10; PM call, KC can override; D173 in
[the decision log](../open-questions.md)).** §1, §3 and §4 as written.
1. **§5 Fruits: yes, the Fruits sign does the same as Veggies.** One next seed, always on its kind's sign; a lone dimmed
   🍓 packet would break the rule KC asked for. Same look, same words, as in §5's table.
2. **§6: neither as offered. The sign on unpicks the packet's look (as specced), the pick is remembered, but a tap on
   an empty plot while the sign is on doesn't plant: it turns the sign off and brings the picked packet's green and
   card back.** The next plot tap plants. Why: the remembered pick saves a tap, but on a phone it would spend water
   and coins on a seed nothing on screen shows (D23: state shown). A true unpick needs a "no seed picked" state the
   tray has never had (`selectedSeed` always holds a seed). This costs the same one tap as a true unpick, only after
   peeking at the sign, and adds no new state. Same rule on desktop (one rule, though the rail names the pick).
   Rock, ready and growing plot taps work as now.
3. **§2: split.** In the next play build: places 1–8 and 16 (the lines KC reads in the Almanac, lock lines, cards,
   callouts, the study toast and the researcher chip; 16 lands with D171's gates). **Next session:** places 9–15, the
   error toasts whose words are baked in the game rules (`research.ts`, `seeds.ts`, `plotUnlocks.ts`, `boxes.ts`,
   `friends.ts`, `potBuilds.ts`): a refactor of rule strings for brief toasts that are mostly hard to reach (the
   controls are locked or open details first), and #88 / #89 may reword the notes, keeping and Boxes gates. Until then
   the test "`researchName` reaches no screen" exempts error toasts. Comes back sooner if KC hits one in play.
