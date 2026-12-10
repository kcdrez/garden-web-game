# Almanac shelf and option B part 1: spot-check

**Date:** 2026-12-10 · **By:** Arthur (artist) · **Build:** main at `8f3b01e`, on my own Vite server (port 5197,
stopped afterwards) · **Sizes:** 360×780, 390×844, 1280×800, 1440×900 · **Against:** the
[shelf spec](2026-12-10-almanac-shelf-spec.md), the [phase 3 spot-check](2026-12-10-phase3-spotcheck.md) (F1, F3, F4),
the [style guide](style-guide.md), D166, D167, D169 (must-fixes only).
**How:** dev presets `Hive + Almanac` and `Soil 2: going to seed`, dev Learn and Skip, measured in the page
(`elementFromPoint`, `scrollHeight`, computed styles). Screenshots are scratch (not kept).

## Pass / fail per area

| Area | Result | Notes |
|---|---|---|
| **Almanac shelf** | **Fail, 3 must-fixes (S1–S3)** | All three earlier flags are **still true** at every size. Everything else matches the spec: one open book, spines, `Lv` pills, goal lines, the dashed locked book with `🔒 Needs 💧 Water 2`, price-over-time buttons, the Learned footer. With Bees open, the whole shelf fits above the tab bar at 360 |
| Shelf with no Herbs book | **Pass** | Bees, Soil, Water at all four sizes; no gap or empty slot where Herbs was |
| Flowers sign after lavender | **Pass** | Before: faded 🪻 over `More`, card has `Next: 🪻 Lavender · Birds bring it when 🌻 Sunflower goes to seed · After 🌱 Soil 2.` After the birds bring lavender: `More` / `flowers` with no faded flower, label `More flowers`, and the card has **no Next line** (only the 🐦 how-line). Once 💧 Water 2 brings 🪷 water lily (the last flower you can get with clover off), **the sign is gone** |
| Seed tabs with no Herbs tab | **Pass** | Veggies · Flowers · Fruits, even after Soil 4; no ＋ pot corners on the bed |
| Build menu with no pot jobs | **Pass** | `What I can build`: Well, Boxes, A plot. No pot row at any size |
| F1 (sign on look on phones) | **Pass** | A tap turns the board primary-soft at 360 and 390; a second tap brings back surface, not a stuck hover. On desktop the off board shows the hover fill, as the guide says |
| F3 (sign card emoji hidden) | **Pass** | The card's 🪻 and 🐦 are `aria-hidden`; the link emoji sit inside buttons with their own labels |
| F4 (Soil 2 link label) | **Pass** | `Go to Soil 2 in the Almanac` (no emoji); `Go to sunflower seeds`, `Go to Almanac` |

## The three shelf flags, measured

- **S1: Soil 2's result line is cut off at 360. Still true.** `🌱 Bigger garden: plots 7–12 · Going to seed` needs
  three lines in the 140px text column (scrollHeight 72px vs the 48px two-line clamp), so it shows `…Going t…` and
  hides the one new thing Soil 2 gives. Fine at 390 and on desktop (two lines). The spec's measure predates the
  `· Going to seed` clause.
- **S2: the lock link's hit area is clipped. Still true.** `.book-goal` has `overflow: hidden` (for the ellipsis), so
  the link's `go-link` padding is cut: the link is 80×46 drawn but only **24px tall to a tap**. A tap just above or
  below it lands on the spine's toggle and opens the locked book instead of following the link.
- **S3: the glow tints the whole card. Still true.** `.book.glow` reuses the shared `glow` keyframes, which fill the
  card with `--color-accent-soft` (`rgb(253, 231, 176)`) as well as the ring. The spec says the ring only: the open
  book's rows already show where you are, and a yellow card reads like a warning on the cream panel.

All three fixes below were tried in the page (injected CSS) at 360 and 1440: S1 shows `Going to seed` in full (3
lines, row grows 24px); S2 gives a 46px hit area; S3 shows the ring with no fill.

## Fix list (for Devin; `src/style.css` at `8f3b01e`)

| # | Where | Change | Why |
|---|---|---|---|
| S1 | `:1486`, `.study-result` | `-webkit-line-clamp: 3; line-clamp: 3;` (was 2) | Soil 2's result line loses `Going to seed` at 360. Three lines is the cheaper fix than new words, and the row has room |
| S2 | after `:1462` | `.book-goal.lock { overflow: visible; }` | The lock line's link gets its 44px hit area back (46px measured). Today's lock lines are one hop and short (`🔒 Needs 💧 Water 2`, ~130px of a 192px slot), so dropping the ellipsis there costs nothing. The spine's 12px padding holds the 11px overhang |
| S3 | `:1427`, `.book.glow` | `animation: book-glow var(--dur-pulse) var(--ease-out);` with `@keyframes book-glow { 0%, 60% { box-shadow: 0 0 0 3px var(--color-accent), var(--lift-sm); } 100% { box-shadow: 0 0 0 3px transparent, var(--lift-sm); } }` and, under `prefers-reduced-motion: reduce`, `@keyframes book-glow { 0%, 99% { box-shadow: 0 0 0 3px var(--color-accent), var(--lift-sm); } 100% { box-shadow: var(--lift-sm); } }` | Ring only, as the spec says; the card keeps its lift. Leave the shared `glow` keyframes alone (packets, tabs and titles use them) |

Not must-fixes (noted, not for now): after tapping the in-shelf lock link on a phone, its green hover fill can stay
(the `button.req-link:hover` rule isn't behind `@media (hover: hover)`, the same pattern as F1). It clears on the next
tap. Worth folding into the next link polish.

## Style guide changes made

§4: the old **Almanac chapter row**, **Almanac ribbon** and **Almanac ribbon, selected** rows are replaced by
**Almanac book**, **Study row** and **Study button**, written as built plus S1–S3 (three-line result, unclipped lock
link, ring-only glow). §1: `--color-herb-soft` added; `--color-primary` and `--color-water-soft` use lines updated.
§2: `--book-disc` / `--book-disc-glyph` added; `--icon-next-glyph` marked as in `theme.css` (F5). §3 sizes:
`--book-head-h`, `--book-progress-h`, `--study-w`. §5: the Bees knob icon row points at the book's disc, not the old
heading. Header: a note for the shelf and option B (no Herbs book, tab or pot job). `src/theme.css` already holds
every shelf token (added with dd820e8 and F5); no theme change needed.

## Discussion
_(none yet)_

## Decision
Pending (S1–S3 are must-fixes under D169; the PM schedules them).
