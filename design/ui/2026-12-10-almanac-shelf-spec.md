# Almanac shelf: build spec (today's content)

Artist, 2026-12-10. **Status:** build spec for the developer. The layout is decided (D132, D144 item 6, D158). The
calls below marked **[artist call]** are mine; KC or the PM can override them. **[unsure]** marks the ones I'd like a
second look at.
**Sources:** [consistency audit §6](2026-12-10-consistency-audit.md#6-the-almanac) (option B, the shelf, with A's
row rules inside), [research tree option B](2026-12-10-research-tree.md#option-b-the-shelf-one-chapter-open-recommended),
D139 (about line), D140 (lock lines), D144 items 1 and 4 (blocked taps, never wrap), D154(a) (`Pick a chapter in the
Almanac`), D158 (scope).
**Scope:** today's four chapters and slice 1's two Bees knobs. No new knobs, milestones, chapters, beads, `New` card or
study counter. This spec replaces the style guide's "Almanac chapter row" (§4) once it's built.

Mockups (tokens from `src/theme.css` plus the four proposed ones, marked in the file):
- Phone 390: [free, Bees open](mockups/almanac-shelf-free-390.png) ·
  [studying Busy wings 1](mockups/almanac-shelf-studying-390.png) ·
  [Herbs open, locked](mockups/almanac-shelf-locked-390.png) ·
  [Soil open after a link, short of 📖](mockups/almanac-shelf-short-390.png)
- Phone 360: [free](mockups/almanac-shelf-free-360.png) · [studying](mockups/almanac-shelf-studying-360.png)
- Desktop: [1280, free](mockups/almanac-shelf-free-1280.png) · [1440, studying](mockups/almanac-shelf-studying-1440.png)
- [Every state of the spine, the row and the study button](mockups/almanac-shelf-states.png)
- [html](mockups/almanac-shelf.html) (`?view=free|studying|locked|short|states&dev=phone|desktop`), render with
  [almanac-shelf-render.cjs](mockups/almanac-shelf-render.cjs)

## The feel

Today the Almanac shows everything at once, and every row has a different shape (KC: "busy and lots of whitespace").
The shelf is a short stack of books. Closed, each book says three things: which chapter, how far you've got, and what's
next or what's in the way. Open one and you see its pages: one tidy row per thing you can study, each ending in the
same button. Only one book is open at a time, so there's always one place for the eye to land. On a first visit, with
Bees open, the whole shelf fits on a 390×844 phone above the tab bar.

## Mapping D29's five-chapter mocks to what's built

| In the research-tree / audit mocks | Today |
|---|---|
| 🌱 Soil 12 with beads to 🌳 Trees, three knob cards | 🌱 **Soil**: one track of five levels. The open book holds **one row**: the next level (`Soil 2`) |
| 🐝 Bees 4, "Your Hive, faster and richer", knob cards | 🐝 **Bees**: two knobs (slice 1). The open book holds **two rows**: Busy wings, Rich comb |
| 💧 Water 1, beads to 🪷 water plants | 💧 **Water**: one track of five levels, **one row** |
| 🧺 Market 0, `New` | not built: no book |
| 🌿 Herbs, locked `Opens after 25 studies · 8 to go` | 🌿 **Herbs**: three levels. Herbs 1 needs 🌱 Soil 2 (`after`), so the lock line is `🔒 Needs 🌱 Soil 2` |
| milestone beads, milestone lock line, `New` card, `17 studies` | not built. The goal line is `Next: <what the next level opens>` |
| knob card `Lv 5→6`, result line, price over time | the row below (same parts, today's words) |

Mid-chapter locks exist today too: Soil 4 needs 💧 Water 2, and Water 4 needs 🌱 Soil 4. The book then shows its lock
line in place of its goal line, the same as Herbs.

## 1. The shelf and its place in the panel

Panel order, top to bottom (open Almanac):
1. the place title `📖 Almanac` (unchanged, `Panels.tsx:31`)
2. **the about line** (D139), unchanged: `Study here and your garden grows: more land, busier bees, new seeds.`
   (`.place-about`). It stays above the shelf and outside every book.
3. **the honey hint** (D58) when it shows, unchanged words: `Chapters cost 🍯 Honey from the 🐝 Hive.` As a status
   line under the about line it tucks up by `--space-2` (`margin: calc(-1 * --space-2) 0 --space-5`), so the two
   read as one block.
4. **the shelf**: the books in chapter order (Bees, Soil, Water, Herbs; `CHAPTER_IDS`), `--space-4` apart.

The locked Almanac (no Hive yet) doesn't change: lock line, then about line, no shelf.

## 2. A closed book (the spine)

```
╭──────────────────────────────────────────╮
│ (🌱)  Soil (Lv 1)                       ▸ │
│       Next: 🌱 Bigger garden              │
╰──────────────────────────────────────────╯
```

- **Card:** `--color-surface`, `--outline`, `--radius-lg`, `--lift-sm`, `overflow: hidden`.
- **Head:** a grid `--book-disc 1fr 20px`, `column-gap --space-5`, padding `--space-4 --space-5`, min-height
  `--book-head-h` (64px).
  - **Disc:** `--book-disc` (44px), round, `--border-hair`, glyph `--book-disc-glyph` (24px), tinted: Bees
    `--color-accent-soft`, Soil `--color-primary-soft`, Water `--color-water-soft`, Herbs `--color-herb-soft` (new).
  - **Name line:** the chapter name in `--font-display` `--text-lg` 800, then the level pill `Lv 1` (`.lv`:
    `--text-xs` 800, 18px line, padding `0 --space-3`, `--radius-pill`, `--color-surface-sunken`, 1.5px outline,
    tabular figures). One line, never wraps.
  - **Goal line:** `--text-sm` 700 muted, `line-height: --leading-icon`, **one line, `white-space: nowrap`,
    ellipsis** (D144 item 4). Its words, by state:

| State | Goal line | Example |
|---|---|---|
| next level open | `Next: ` + the next level's unlock **up to its first colon** **[artist call]** | `Next: 🌱 Bigger garden`, `Next: 💧 Bigger batches`, `Next: 🫐 Blueberry bushes` |
| next level locked (D140, one hop) | `🔒 Needs ` + each missing level as a [ResearchLink](../../src/ui/common/ResearchLink.tsx), joined ` + `, text colour (not muted) | `🔒 Needs 🌱 Soil 2` |
| being studied | `📖 ` + the level's title + ` · ` + time left (short form), text colour, tabular | `📖 Busy wings 1 · 9m`, `📖 Soil 2 · 1h 6m` |
| all learned | `All learned`, or `More coming later` for Herbs (`chapterDoneText`) | |
| 🐝 Bees (no single next goal) | its knobs, `Busy wings · Rich comb` **[artist call, unsure]** | |

  - **Chevron:** `▸`, 18px, text colour, `aria-hidden`; it turns 90° to `▾` when open.
- **Level:** a chapter's learned-level count (`chapterProgress().level`). For Bees that's both knobs added up
  (Busy wings 2 + Rich comb 1 = `Lv 3`), which is what `chapterProgress` already returns. **[unsure]** The other way
  is no pill on Bees, since the knob rows carry the levels. I'd keep the sum: the shelf reads evenly, and it's "how
  much you've studied here".
- **Measured widths** (Nunito 14/700): the goal slot is **192px at 360**, 222 at 390, 214 on desktop. The headline cut
  keeps every goal on today's shelf whole (`Next: 💧 Bigger batches` 158px, `Next: 🫐 Blueberry bushes` 174,
  `🔒 Needs 🌱 Soil 2` 125, `📖 Busy wings 12 · 1h 6m` 169). Two cut off, both with the emoji and the first words
  left: `Next: 🪴 Your first herb pot and 🌿 basil` (263; it shows once Soil 2 is learned) and `Next: 🍒 Cherry and
  🍎 apple trees` (231; at 360 only). The open book's row and the screen-reader label hold the full words.
  **[unsure]** If KC minds the Herbs cut, the fix is content, not layout: `herbs1`'s unlock could read
  `🪴 Herb pot and 🌿 basil` (game designer's words).
- **Studying:** a `--book-progress-h` (4px) progress line along the bottom edge of the head (track
  `--color-surface-sunken`, fill `--color-primary`, 4.8:1), the same progress as the researcher chip's line. It shows
  whether the book is open or closed.
- **Locked book** (the next level waits on another chapter): border `2px dashed --color-border-strong`, background
  `--color-surface-sunken`, no lift; the disc dashed with `grayscale(.8)` and no tint (the rail's "later" look). Text
  stays full opacity (#110). **A locked book still opens** **[artist call]**: inside it you see what the level gives
  and what it costs, so you can save toward it. (The research-tree mock said locked books can't open. That was for
  far-off chapters gated by a study count. Today's locks are one level away, so the price is worth showing.)
- **The tap target** is the whole head: a `<button class="book-toggle" aria-expanded aria-controls="book-soil">`
  covering the disc, name and chevron, stretched over the head with `::after { inset: 0 }`. The lock line's links sit
  above it (`position: relative; z-index: 1`), so a link never nests inside the button. Min height 64px, full width:
  well over 44×44.

## 3. Opening a book in place

- **One open at a time.** Tapping a closed spine opens it and closes the one that was open. Tapping the open spine
  closes it, and then every book is closed (allowed).
- The open book is the same card: the head stays as it is, then a `1.5px dashed --color-border` rule, then its rows.
  Nothing else on the shelf changes.
- **Which book is open when you arrive** (tab, rail, place hash, a wallet's `Almanac ›`, the free researcher chip), in
  this order:
  1. a link asked for a chapter (`showResearch(id)`: requirement links, the busy researcher chip, the 🔒 plot's
     callout `Almanac ›`, the fenced land): **that chapter, glowing**, even when something else is being studied;
  2. the chapter being studied;
  3. the book you last opened, or none if you closed them all;
  4. a first visit: the first chapter in shelf order with a level you can study now (not locked, not done), else Bees.
     On day 1 that's 🐝 Bees, whose two rows are the first studies anyone makes.
- **Remembered** like the place is (`garden.tab`, `storage.ts:11`): per device, in its own key (e.g.
  `garden.almanacBook`), not in the save. **[unsure]** Session-only would also be fine; the developer picks the
  cheaper one.
- **The researcher chip:**
  - **busy:** `showResearch(current.id)` as today (`ResearcherChip.tsx:17`). The studied book opens (rule 1, which is
    also rule 2) and glows once.
  - **free** (D154(a): `Pick a chapter in the Almanac`): a plain `goTo` the Almanac with no glow, and rules 3 and 4
    pick the book. **[artist call]** I considered landing with every book closed ("pick a chapter", literally). I
    rejected it: the closed spines are all on screen either way, and reopening the book you use most saves the tap
    that matters (study = 2).
- **A link inside the Almanac** (`🔒 Needs 🌱 Soil 2` on the Herbs spine) opens and glows Soil, and Herbs closes. It's
  the same rule as a link from anywhere.
- **Scroll:** after a book opens, if its last row ends below the visible area (above the tab bar on phones), scroll it
  into view with `block: 'nearest'` once the open motion ends. A glowing book scrolls the same way (today's
  `useGlowScroll`, pointed at `.book.glow`).

## 4. The rows inside an open book

Every row has the same shape: **title · one result line · the study button**. There are no group headings, indents,
icons per row or `Next:` inside a book.

```
│ Busy wings 1                      ╭─────────╮ │
│ 🌻 Sunflower in the Hive:         │ −10 🍯  │ │
│ 1m → 48s                          │  15m    │ │
│ - - - - - - - - - - - - - - - - - ╰─────────╯ │
│ Rich comb 1                       ╭─────────╮ │
│ 🌻 Sunflower makes 2 → 3 🍯       │ −10 🍯  │ │
│                                   │  15m    │ │
```

- **Grid:** `minmax(0, 1fr) auto`, `column-gap --space-4`, padding `--space-4 --space-5`, min-height 68px, a
  `1.5px dashed --color-border` between rows (none after the last).
- **Title:** **the level the button studies** **[artist call, unsure]**: `Busy wings 1`, `Rich comb 1`, `Soil 2`,
  `Herbs 1` (`researchTitle(id)`). `--text-md` 800, one line, ellipsis. It's the exact name the researcher chip, the
  toast and every lock link use (`Studying 🐝 Busy wings 1`), so tapping the chip lands on a row with the same name.
  It also gives chapter rows a title that doesn't repeat the spine (`Soil` `Lv 1` twice). The other way is slice 1's
  `Busy wings` + `Lv 0` (current level) for knobs and `Soil 2` for chapters. That keeps KC's current reading but gives
  the two kinds of row two shapes.
- **Result line:** what the next level does, **without the time** (the time moves onto the button: this fixes W8).
  `--text-sm` 700 muted, `line-height: --leading-icon`. It may wrap (prose) to **two lines at most**
  (`line-clamp: 2`). The before → after pair never splits: wrap it in `.nums { white-space: nowrap }` with the new
  number in `--color-primary-pressed` 800 (8.0:1). Words:
  - Busy wings: `🌻 Sunflower in the Hive: 1m → 48s` (today's words, without ` · 15m`)
  - Rich comb, Lv 0: `🌻 Sunflower makes 2 → 3 🍯` (today's, without the time)
  - Rich comb, Lv 1 and up: **`🍯 From every flower: +50% → +52%`** **[artist call]** (was `🍯 Honey from every
    flower: …`, 289px, three lines at 360; the 🍯 already says honey)
  - a chapter level: its full unlock, `🌱 Bigger garden: plots 7–12`, `💧 Bigger batches: +12 every 30m`,
    `🪴 Your first herb pot and 🌿 basil`
  - Measured at 360 (text column 144px), every line above fits in two lines. At 390 and on desktop most fit in one or
    two.
- **Learned footer (chapter books only, once a level is learned)** **[artist call]**: under the last row, a dashed
  rule and `Learned: 🌽 Corn · 🌱 Bigger garden: plots 7–12` (`--text-sm` 700 muted, wraps; padding
  `--space-3 --space-5 --space-4`). This replaces the row's `title` tooltip (`AlmanacRow.tsx:25, :33`), which only a
  mouse could reach. Bees has none: its rows carry the knob levels.
- **A row that's done** (a knob at its max): title `Rich comb` + the `.lv` pill `Lv 14`, result line what it does now
  (`🍯 From every flower: +75%`), and in the button's place `✓ All learned` (`--text-sm` 800 `--color-success`, 5.7:1
  on surface; the ✓ and the words, never colour alone). A finished chapter has no row: its spine says `All learned`
  and its open book holds the learned footer only.

### The study button

Shaped like 👷 Build: a two-line sticker button, **the price with a minus over the time**.

| State | Line 1 | Line 2 | Look | A tap |
|---|---|---|---|---|
| can study | `−10 🍯` / `−5 🍯 −4 📖` | `15m` | surface, `--outline`, `--lift-sm` | starts the study (as today) |
| hover (`hover: hover` only) | same | same | `--color-surface-sunken` | |
| pressed | same | same | `translateY(--space-1)`, no lift | |
| focus | same | same | `--focus-ring` (keyboard focus) | |
| short of 🍯 or 📖 (D58) | price | `Need 3 more 📖` (honey first) | blocked look | the nudge, the missing currency pulses (D144 item 1, as today) |
| researcher busy | price | the time (so you can plan the next study) | blocked look | the nudge, and a callout with the researcher's words (as today, `studyBlocked`) |
| level locked | price | the time | blocked look | the nudge, and a callout `Needs 🌱 Soil 2` linking to it **[artist call]**; the spine's lock line says it too |
| being studied | (not a button) `📖 9m 59s` | `Studying` | no border, same footprint | none (plain text, not focusable) |

- **Size:** `min-width: --study-w` (128px, new), `min-height: --control-h-primary` (52px), padding `--space-2`, one
  line each (`nowrap`), tabular figures. It **grows instead of wrapping** for three-digit pairs (`−200 🍯 −400 📖`,
  146px; Soil 5 and Water 5). Line 1 `--text-md` 800; line 2 `--text-sm` 700 muted. `Need 12 more 🍯` is 114px, so
  128 holds it.
- **Blocked look:** `.blocked` as every blocked button (`--color-disabled-bg`, `2px dashed --color-border-strong`, no
  lift; `aria-disabled`, never native `disabled`). **One change for this button** **[artist call]**: line 2 stays
  `--color-text-muted` (5.1:1 on the disabled fill), not `--color-disabled-text` (3.8:1), because it holds the reason
  or the time you're planning by. Line 1 (the price) uses the disabled text colour like every blocked button.
- **Price words:** a minus on every amount (§4a), honey first, then notes, both always shown when the level costs both:
  `−5 🍯 −4 📖`. `researchCost` (`labels.ts:101`) gains the minus signs.
- **Screen readers** hear one sentence: `Study Busy wings 1: 10 Honey, 15 minutes.` Blocked, the reason is added:
  `…, need 3 more Notes` / `…, the researcher is busy` / `…, locked: needs Soil 2`. The status reads
  `Studying, 9 minutes 59 seconds left` and is **not** a live region (it ticks every second).
- **While studying, the row** gets `--color-active-knob` (text 14.3:1, muted 6.0:1) and a 3px `--color-primary` left
  edge (`inset 3px 0 0 --color-primary`, 5.6:1), plus an 8px `Bar` under the result line (`Bar` `wide`, as today).
  The other rows keep their prices and times in the blocked look.

## 5. States, all together

| | Spine | Inside |
|---|---|---|
| **can study** | goal line, solid card | row(s) with live buttons |
| **studying** | `📖 Busy wings 1 · 9m` + 4px progress line | that row active (edge, tint, bar, status); the others blocked with price and time |
| **can't afford** (D144 blocked tap) | goal line (nothing changes on the spine) | button blocked, `Need N more`; tap = nudge + currency pulse; the honey hint shows above the shelf if no open level is affordable |
| **locked** | dashed sunken card, `🔒 Needs 🌱 Soil 2` with link | the row shows what it gives; button blocked with price and time; tap = nudge + callout |
| **done** | `All learned` / `More coming later` | the learned footer (chapter) or done rows (knob) |
| **glow** (a link pointed here) | 3px `--color-accent` ring around the card for `--dur-pulse` | (it's open) |

**Never colour alone:** locked = dashed edge + 🔒 + `Needs`; studying = 📖 + time + bar + edge; short = dashed button +
`Need N more`; done = ✓ + words. The only colour-only cue is the glow ring, and the book also opens.
Under deuteranopia and protanopia the active row's green edge and the bar read as dark vs pale (5.6:1 and 4.8:1), so
"studying" still shows without the hue.

## 6. Layout

| Width | Panel content | What changes |
|---|---|---|
| **phone 360** | 308px (panel padding 16) | goal slot 192px, row text 144px. Result lines take up to two lines. Free view in the mock: the whole shelf, with Bees open, ends ~50px above the tab bar. **[unsure]** The real top bar (with its hanging chips) is taller than the mock's, so at 360×780 the Herbs spine may sit at the fold; that's fine (it's a closed spine), but check it in the spot-check |
| **phone 390** | 338px | goal slot 222px. Same layout |
| **tablet 760–1199** | the room, full width | same shelf. **[unsure]** If other rooms stretch, cap `.shelf` at `max-width: 560px` so the button stays near its words; otherwise follow the rooms |
| **desktop 1280 / 1440** | the 400px panel (content 360) beside the rail | identical to the phone. No hover-only information: hover is decoration |

- **W8 (the Almanac time wrap):** fixed by moving the time onto the button. No result line holds a time, so no
  `· 15m` drops onto a line of its own. The button's two lines never wrap.
- Phone and desktop are one layout, a single column inside the panel. Nothing needs a mouse.

## 7. Motion

| What | How | Duration / easing | Reduced motion |
|---|---|---|---|
| a book opens / the other closes | the body's height: wrapper `display: grid; grid-template-rows: 0fr → 1fr`, inner `overflow: hidden; min-height: 0`; both books move together, so the page shifts once | `--dur-base` 200ms, `--ease-out` | instant (no transition) |
| chevron | rotate 0 → 90° | `--dur-base`, `--ease-out` | instant |
| scroll into view after opening | `scrollIntoView({ block: 'nearest', behavior: 'smooth' })` after `--dur-base` | | `behavior: 'auto'` |
| a link's glow | the 3px accent ring on the card, the existing `glow` keyframes (they move from `.row.glow` to `.book.glow`) | `--dur-pulse` 1.2s | the existing reduced keyframes (ring, no fade) |
| a study starts | the row's tint fades in; the button becomes the status, instantly; the spine's progress line appears | `--dur-base` | instant |
| progress | the `Bar` and the spine line ease between ticks with the shared glint (D151 item 7) | existing | no glint (existing rule) |
| a blocked tap | the existing nudge (ring + 360ms shake) | `--dur-nudge` | ring only |

There's no new looping motion. The researcher chip's page turn already says "studying".
A closed book's body is `inert` (no focus, no screen reader) while it's collapsed.

## 8. Tap counts

- **See what's being studied:** 0 (the researcher chip), unchanged.
- **Start a study in the open book:** 2 (tab or rail → study). Today: 2.
- **Start a study in another book:** 3 (tab → spine → study). Today: 2. This is the cost of the shelf, accepted in D144.
- **From the busy chip to the studied row:** 1, and it's open and glowing.
- **Check-in** (harvest, replant, collect): untouched.
- **Hidden one tap away:** the closed books' rows, the learned list, and the full unlock words on the spines (the
  headline shows).

## 9. Theme variables (proposed; not added to `src/theme.css` yet, because the developer is in `src/`)

```css
--book-disc: 44px; --book-disc-glyph: 24px; /* an Almanac book's chapter disc */
--book-head-h: 64px;                         /* a book's head (the spine): min height, the tap target */
--book-progress-h: 4px;                      /* the studying line along a spine's bottom edge */
--study-w: 128px;                            /* the study button's min width: `Need 12 more 🍯` fits; it grows past */
--color-herb-soft: #E5EBCB;                  /* Herbs chapter disc tint (sage); decoration, the emoji says it */
```

Everything else reuses existing tokens (`--color-active-knob`, `--border-active-knob`, `--outline`, `--lift-sm`,
`--radius-lg`, `--dur-base`, `--ease-out`, `--dur-pulse`, `--focus-ring`, `--nudge-ring`). Once this is approved I'll
add these to `src/theme.css` and replace the style guide's §4 "Almanac chapter row", "Almanac ribbon" and "Almanac
ribbon, selected" rows with **Almanac book** (closed, open, studying, locked, done, glow), **Almanac row** and
**Study button**. The §5 icon row for the Bees knobs drops "the 🐝 Bees heading carries it" (no heading any more).

**Contrast, checked:** muted on surface 6.2:1; muted on active-knob 6.0; text on active-knob 14.3; muted on
surface-sunken (locked book) 5.1; lock-line text on surface-sunken 12.1; link (`--color-primary-pressed`) on sunken
6.7, on surface 8.0; muted on disabled-bg 5.1; dashed `--color-border-strong` vs surface-sunken 3.4 (UI shape ≥ 3);
primary bar vs sunken track 4.8; primary edge vs active-knob 5.6; focus vs surface 6.3. The disabled price stays
3.8:1 (exempt, as every blocked button).

## 10. Inventory: what changes (code as of the working tree today; line numbers may move with the phase-2 batch)

| File:line | Today | With the shelf |
|---|---|---|
| `src/ui/panels/ResearchTab.tsx:15-37` | the honey hint, then one flat list of `AlmanacRow`s with group headings | the honey hint, then the shelf: one `AlmanacBook` per chapter; picks the open book (§3) |
| `src/ui/panels/ResearchTab.tsx:39-42` | `GroupHeading` (`🐝 Bees` over its knobs) | **goes** (the book's head replaces it) |
| `src/ui/panels/AlmanacRow.tsx:19-43` | a chapter or knob row: title, `Lv`, lock line, `Next:` text with time, the study button or `Studying` | **the row** (§4): title = the level studied, result line without time, button or status; the lock line moves to the spine |
| `src/ui/panels/AlmanacRow.tsx:25, :33` | the `learned` tooltip (`title=`) | **goes**; the learned footer (§4) |
| `src/ui/panels/AlmanacRow.tsx:46-48` | `RowTitle`: emoji (chapters) + name + muted `Lv N` | the level's title (`researchTitle`); done knob rows: name + `.lv` pill |
| `src/ui/panels/AlmanacRow.tsx:51-53` | `StudyingLine`: bar + `📖 9m 59s` under the text | the bar stays under the result line; the time moves into the status in the button's slot |
| `src/ui/panels/StudyButton.tsx:12-23` | price (no minus) + `Need N more` subline | price with minus over the time, or over `Need N more`; spoken sentence (§4) |
| `src/ui/panels/MissingLevels.tsx:7-11` | `🔒 Needs …` links inside a row | the same component, used in the **spine's goal line** |
| new: `src/ui/panels/AlmanacBook.tsx` (name is the developer's) | | the head (toggle button + goal line + progress line) and the collapsible body |
| `src/ui/panels/labels.ts:23-30` (`almanacLines`), `:55-61` (`groupHeadingAt`) | one flat list of lines; the group-heading rule | books by chapter, each with its rows (Bees: two knobs; others: the next level); `groupHeadingAt` **goes** |
| `src/ui/panels/labels.ts:39-52` (`chapterView`, `knobView`) | `nextText` with `Next:` and time | the spine's goal line (`Next: ` + headline) and the row's result line (no time) |
| `src/ui/panels/labels.ts:80-88` (`knobResultText`) | `… · 15m` at the end; Rich comb `🍯 Honey from every flower: …` | no time; `🍯 From every flower: …` |
| `src/ui/panels/labels.ts:98` (`nextLevelText`) | `Next: <unlock> · <time>` | splits into the spine's `Next: <headline>` and the row's `<unlock>` |
| `src/ui/panels/labels.ts:101` (`researchCost`) | `20 🍯 5 📖` | `−20 🍯 −5 📖` |
| `src/ui/panels/labels.ts:126-136`, `:139-143` | `studyShortWords`, `honeyHint` | unchanged |
| `src/ui/panels/labels.test.ts:7, :14-15, :65-86` | pins `Next: … ·`, `almanacLines`, `groupHeadingAt` | update with the above |
| `src/ui/panels/useGlowScroll.ts` | scrolls `.glow` (a row) into view | the same, on `.book.glow`; also scroll a newly opened book (§3) |
| `src/ui/uiState.ts:17, :34, :47, :55-56` (working tree) | `glow: { chapter, n }`; dropped on place change | add the open book (`almanacBook: ChapterId \| null`); `glow` unchanged |
| `src/ui/actions/panelActions.ts:54-58` (`showResearch`) | goes to the Almanac and glows the chapter | also opens that book |
| `src/storage.ts:11, :63, :71` | remembers the place (`garden.tab`) | the same pattern for the open book (§3) |
| `src/ui/header/ResearcherChip.tsx:17` | busy: `showResearch`; free: `goTo` the Almanac | unchanged (the book rules do the work) |
| `src/ui/panels/places.ts:56-60` | rail status `Pick a chapter` / `Studying · 9m 59s` | unchanged |
| `src/ui/panels/aboutLines.ts:11`, `PlaceAbout.tsx`, `Panels.tsx:39-42` | the about line above the body | unchanged |
| `src/ui/common/Row.tsx` | the shared `.row` (with `tip`) | the Almanac stops using it (the Well and Hive keep it) |
| `src/style.css:1353-1363` | `.missing-levels`, `.row.locked`, `.almanac-group`, `.row.knob`, `button.study`, `.almanac-hint` | the Almanac rules are replaced by `.shelf`, `.book`, `.book-head`, `.book-toggle`, `.book-body`, `.study-row`, `.study`, `.lv`; `.almanac-hint` gets the tuck-up margin (§1) |
| `src/style.css:1372-1378` | `.row.glow` (with its padding trick) | `.book.glow` (ring on the card; no padding trick) |
| `design/ui/style-guide.md:366-369`, `:849` | the Almanac chapter row and ribbon rows; the knob icon row | replaced after the build (§9) |

Out of scope and unchanged: the researcher chip, the rail and tab, the wallet popovers, `researchCallout`
(`nudges.ts:34-35`), the dev panel's Learn row, D142's tab title.

## Discussion
_(none yet)_

## Decision
Layout decided: D132, D144 item 6, D158. The calls marked **[artist call]** stand unless KC or the PM overrides them.
Second look wanted on **[unsure]**: row titles as the level studied, the Bees level as the sum of both knobs, the Bees
goal line, the Herbs 1 cut-off, remembering the open book, and the tablet cap.
