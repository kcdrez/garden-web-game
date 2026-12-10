# Phase 4 batch: spot-check

**Date:** 2026-12-10 · **By:** Arthur (artist) · **Build:** main at `743cd89` (and `23a3845` for #193–#197), on my
own Vite server (port 5198, stopped afterwards) · **Sizes:** 360×780, 390×844, 1280×800, 1440×900 · **Against:**
the [phase-4 spec](2026-12-10-phase4-visual.md) with Paige's D173 calls, D171's Boxes gate, the
[style guide](style-guide.md) (must-fixes only).
**How:** dev presets `Hive + Almanac`, `First honey made`, `Soil 2: going to seed`, a fresh tutorial save, dev Learn
and Skip; measured in the page (computed styles, `scrollWidth`, bounding boxes). Screenshots are scratch (not kept).

## Pass / fail per spec item

| Spec item | Result | Notes |
|---|---|---|
| §1 Researcher badge | **Pass** | `.helper-badge.page`: no border, radius or shadow at any size; 16×13 on phones, 21×18 on desktop, on the figure's bottom-right corner. Shelf card scoped to `.shelf > .book` |
| §2 Chapter mark (places 1–8, 16) | **Pass, one must-fix (P1)** | 22px disc, hairline, book tint, at every size. Seen: locked book `🔒 Needs (💧) Water 2` (1), fenced land details `Opens with (🌱) Soil 2.` (2), corn's card `From (🌱) Soil 1` (3), Flowers card `After (🌱) Soil 2.` (4), the `Needs (💧) Water 2` callout with `Water 2 ›` (6; 5 shares the same `LevelText`), study toast `Studying (🐝) Busy wings 1` (7), Boxes lock (16). Toast and callout marks have no edge. Spoken: `Needs Water 2.` **P1:** the desktop chip (8) cuts the level: `Studying (🐝) Busy win…` |
| §3 Water line glint | **Pass** | `.res-line > i` has the shared glint, a 1s width ease and the shared `--glint-delay` phase; reduced motion turns both off. I didn't reach a full well in this pass. The `.still` rule is in the CSS |
| §4 Rail Seeds emoji | **Pass** | `.pick-plant` is 24px tall at 1280 and 1440; `🫜 Radish` shows whole |
| §5 Signs take the next coin seed | **Pass** | No dimmed packet in the tray. The Veggies board shows a faded 🥔 over `More`. The card reads `Next: 🥔 Potato · 268 🪙`, then `🪙 New veggies show up as you earn coins.` Spoken: `More veggies, next: potato, 268 Coins`. The Fruits 🍓 case isn't reachable from a preset; the unit tests cover it |
| §6 One green (D173 item 2) | **Pass, one must-fix (P2)** | With the sign on, no packet is `aria-pressed` and none is green; the sign is pressed. An empty-plot tap turns the sign off and plants nothing (still 1 empty plot). **P2:** the empty plot still shows the faded radish and is read "Plant radish" (question 5) |
| #193–#197 fixes | **Pass** | #197: the Clear plot button is blocked (dashed, disabled fill, `aria-disabled`) with `Keep 🪙 for a seed`, and a tap raises no toast. #195: the focus rings show, except the hover case in question 6 |

## Must-fixes (for Devin; `src/`)

| # | Where | Change | Why |
|---|---|---|---|
| P1 | `style.css` `@media (min-width: 760px)`, after the `button.helper-chip` rule (~line 188) | `button.helper-chip.researcher { max-width: 300px; }` | Adding the mark made the title 199px in a 186px slot, so `Studying (🐝) Busy win…` loses the level number, the one fact the chip is there to show. I tried it in the page: the chip is 273px and the title fits (`scrollWidth = clientWidth = 199`). The longest names (`Busy wings 14`, `Rich comb 12`) still fit at 300. Header height doesn't change at 1280 (own line) or 1440 (inline, plenty of room). Phones don't change (time only) |
| P2 | the empty plot's sprite and label while `signShowing` (`Garden`/plot tile) | While the sign is on, an empty plot shows **no ghost** (plain soil) and its label is **`Empty plot, back to your seeds`** (no "Plant radish") | The label says "Plant radish" but the tap doesn't plant: a screen-reader user is told one thing and gets another. The faded seed is also the one place on the phone screen that shows the pick, which undercuts D173's reason for not planting ("nothing on screen shows the seed"). With plain soil, the bed agrees with the tray: nothing is picked until the sign is off. The desktop rail still names the pick, as D173 allows |

Not must-fixes (noted only): after the third radish in the tutorial, the `+4 🪙 · Undo` toast covers the Clear plot
details' `Costs 10 🪙` box for a few seconds (toast placement, older than this batch).

## Calls on Devin's questions

1. **`60 Coins`, capitalised:** right. The glossary guard (D106/D107) wins over my spec's lowercase. Guide updated.
2. **No edge in callouts as well as toasts:** right. Both use the dark `--color-toast` and the reasoning is the same.
   Guide updated ("toasts and callouts").
3. **Chip title on `--leading-icon`, chip stays 52px:** right. The mark isn't clipped (title line 24px, mark 22px
   inside it). The width is the problem (P1), not the height.
4. **Boxes lock line layout:** right as built. `📦 Boxes` on line 1, `🔒 Needs (🌱) Soil 3 + (💧) Water 2` on line 2.
   It's the book goal line's pattern, fits one line at 360, and both links have 46px hit areas. No button and no muted
   subline while locked. I added it to the guide as the pattern for a row that waits on Almanac levels.
5. **The faded seed and label while the sign is on:** both change (P2). No ghost, and the label is
   `Empty plot, back to your seeds`. The tap behaviour stays as D173 says.
6. **Ring hidden under hover (ready plot, current tab, current rail entry):** not worth `!important`. A blanket
   `!important` ring would beat the designed exceptions (the home tab rings its icon, not the button). It only happens
   when a mouse rests on the control you tabbed to, so it's low impact and not a must-fix. When Devin next touches
   those rules, add `:not(:focus-visible)` to the three hover selectors (`button.plot…:hover` ~line 440,
   `button.tab[aria-current='page']…:hover` ~line 1307, `.place.current:hover` ~line 1279) so focus wins without
   raising specificity.
7. **`Keep 🪙 for a seed`:** approved as the final words. Drop the `[PLACEHOLDER]` in `buildButtonWords.ts`. It says
   why with no maths, fits the 328px button on one line, and the spoken `keep enough Coins for a seed` matches.
   I passed over `Need 1 more 🪙` (the Study pattern): "I have 10, it costs 10" would read as a bug.

## Style guide changes made

§4 Unlock sign: D173's plot-tap rule (it turns the sign off, it doesn't plant), no ghost on empty plots while the sign
is on, and `60 Coins` spoken. §4 Chapter mark: no edge on toasts **and** callouts. Researcher chip anatomy: 300px max
width (P1) and the `--leading-icon` title. §4 Build details: the #197 blocked state and words. §4 Place lock line: the
row pattern that waits on Almanac levels (Boxes). `src/theme.css` didn't need a change: `--chapter-mark` and the
other tokens are already there.
