# Spot-check: #67 the researcher chip (option A)

Artist, 2026-12-10. Build: commit a00976e "feat: #67 the researcher chip" on `claude/focused-wright-wx1os2`.
Spec: [2026-12-11-researcher-chip.md](2026-12-11-researcher-chip.md). Checked at 320, 360, 390, 430, 759, 760,
900, 1024, 1199, 1200, 1280, 1366, 1440 (own server, Playwright; the developer's `researcher-*.png` too).

**Verdict:** the frame, order, words, tap, page turns, focus ring and the Almanac row match the spec. Three
must-fixes, all CSS: a layout jump in the top bar (760–1365px), the phone name-tag width, the phone 📖 size. One
removal (the arrival pop).

## Must-fix (for the developer)

| # | File | Selector | Property: value | Why |
|---|---|---|---|---|
| 1 | `src/theme.css` | `:root` (phone block, line ~111) | `--garden-tag-max-w-two: calc(100% - 242px);` (was `38%`; drop the `[PLACEHOLDER]`, keep the comment's #67) | 38% is a share of the bar, the tags are fixed px. At 360 the tags overlap the name tag by 7px once both show a time over 10h ("12h 59m", 104px each; research and builds run to 24h); at 320 they overlap at "1h 12m". 242 = 8 left + 12 clear + 104 + 6 + 104 + 8 right. Gives 118px at 360, 148 at 390 (same as today's 38% at 390), and nothing moves as times tick. [Before/after](mockups/researcher-spotcheck-nametag-360.png): widest, common, renaming. The `h1.editing` rule already uses the same token; leave it. |
| 2 | `src/style.css` | new, in the `(min-width: 760px)` block: `@media (max-width: 1365px) { header.top .helpers:has(button.researcher) { flex-basis: 100%; } }` (or a `(min-width: 760px) and (max-width: 1365px)` query) | `flex-basis: 100%` | **Layout jump.** At 1280 the bar fits both chips on one line only for some titles (needs ≤431px; "Studying 🌱 Soil 2" + "Builder free" = 436, "Free to study" + "Clearing a plot" = 408). So the sticky bar goes 138 → 78px when research finishes and back when a study starts, and the whole garden jumps 60px under the pointer. From 1200 to ~1365 the same can happen. With the rule the helpers always take their own line below 1366 (deterministic 138px); from 1366 they always fit beside the currencies (longest pair 468px vs 517 budget). Builder alone is untouched (`:has`). |
| 3 | `src/style.css` | in the phone block (`max-width: 759px`): `.researcher .helper-badge.book` | `font-size: var(--icon-researcher-badge); bottom: -3px; right: -9px;` and add `--icon-researcher-badge: 13px;` to `theme.css` next to `--icon-builder-badge` (phone only; 760px+ keeps the 18px builder badge and `bottom: -1px; right: -7px`) | At 16px the book covers the 24px 🧑‍🌾's chest and fork; the figure reads as a book. 13px pushed out to the corner keeps face, hat and fork and still reads as a book. [Variants](mockups/researcher-spotcheck-badge.png), rows top to bottom (busy then free): today, **13px −3/−9 (pick)**, left corner (crowds the tag edge), wider slot (+6px per tag, no room). |
| 4 | `src/style.css` | `button.researcher { --pop-from: …; animation: pop-in … }` (line ~180) and, in the reduced-motion block, `button.researcher { animation-name: fade-in; }` | delete both | The chip mounts on every page load, so the "arrival" plays at every check-in: the researcher seems to arrive each time, and the builder beside it doesn't. A mount can't tell "the Almanac just opened" from "you came back". The busy page turns already play 4.8s on load; that's enough motion. The Almanac's own unlock moment is the arrival. |

## Follow-up (not blocking)
- **One "Free" next to another.** With both free, two dashed "Free" tags sit side by side. After fix 3 the hat,
  fork and 📖 vs the hard hat tell them apart, plus the fixed order. If testers mix them up, phone words could be
  `Free` / `Study` (researcher), but that's copy for the PM and waits on #35 (who the researcher is).
- **Almanac row: the time twice when a study just started.** `Next: … · 5m` (the level's length) and `📖 5m`
  (time left) read the same at the start. Option: put `📖 9m 59s` on the bar's line, to its right (saves a line,
  ~24px), and keep `· 5m`. Small; with the D29 slice that replaces this list anyway.
- **Phone name tag could use the leftover room** (118px at 360 even when both tags say "9m"/"Free"). A flex row
  for name + helpers on the ledge would size it to what's left, but the width would then change as times tick.
  Fixed reservation is the better trade for now.
- **📖 means three things** (Notes currency, the Almanac, the researcher's mark). The last two are the same idea
  (the Almanac's book); Notes was already shared. Revisit with the researcher's real sprite (#35).

## Fine (as built)
- **(4) Almanac row:** `Studying` in the right column where the study button sits, bar + `📖 time` under the
  row's text: matches the spec and §4a (state word, capital, no `…`).
- **(5) "Free" capitalised:** right by §4a (chip/tag/state word starts with a capital). The guide's old lower-case
  "free" was stale; fixed.
- Frame, states, edges, focus ring (`helper-chip.free:focus-visible`), progress lines (4px / 3px), order
  (researcher left, builder rightmost), gap `--space-3` phone / `--space-5` desktop, 44px hit areas, page-turn
  keyframes (−8deg about the spine, 1.2s × 4, still under reduced motion), screen-reader sentences, no `aria-live`.
- Phone times without seconds ("9m") for both tags: good, it's what keeps two tags in 390.
- Desktop 1440: both chips on one line, 18px 📖 on the 32px figure reads fine.
- **Tablet 760–1199** ([1024, busy](mockups/researcher-spotcheck-tablet-1024.png)): the chips wrap to their own
  line, left-aligned; tidy. The only problem is the jump at the top of the band (fix 2). At 760–~880 the
  currencies wrap too (194px bar, was 134 with the builder alone); acceptable for a narrow tablet.

## Style guide edits made (this check)
§1 colour-blind table (helper chips, "Free"); §4 Slot chip row retired → **Helper chips (builder, researcher)**
(one frame; where, incl. the 760–1365 own-line rule; phone badge 16 not 13; short times; free subline per D118;
a Researcher block: states table, 📖 mark and its 13px phone size, tap, page turns, no arrival animation, the
name-tag width); §4 Almanac chapter row (being studied); §5 exemption and icon table (researcher); §6 motion
(page turns, no arrival); §7 phone top bar **two hanging tags**, tablet line; §8 a study from the chip = 2 taps.
The developer adds `--icon-researcher-badge` and the new `--garden-tag-max-w-two` value to `theme.css` with the
fixes (I didn't touch `src/` while the bee path is in progress).
