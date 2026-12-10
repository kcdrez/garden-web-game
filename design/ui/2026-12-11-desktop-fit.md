# Desktop fit: play a laptop without scrolling (#42)

**Date:** 2026-12-11 · **Owner:** UI designer · **Brief:** [2026-12-11-desktop-fit.md](../briefs/2026-12-11-desktop-fit.md)
· **Open question:** #30 · **Board:** [desktop-fit-board.png](mockups/desktop-fit-board.png) ([page](mockups/desktop-fit-board.html))

## The question
KC (feedback #42): "i dont love the layout on desktop with the garden above and the info below.
main issue is that you need to scroll on a laptop … i find my self scrolling down to see the hint
then back up." Success: "I see my garden, my seeds and what the seed does at once, and my hand
never leaves the garden." Must fit 1280×720 (about 650px of page) with the rail and panel visible;
check 1366×768 and 1440×900. Phone layout does not change.

## What the player sees now (measured)
The real build at 1280×650 in a mid-game state (8 veggie seeds, 3 kinds, 6 plots):
- The page is **912px** tall. The seed card ends at y 876, about **230px below the fold**; the
  second packet row is cut in half. See [desktop-fit-now-1280.png](mockups/desktop-fit-now-1280.png).
- Why: the tile clamp (`--plot`, theme.css) budgets a fixed 440px for "everything but the bed", but
  the dock alone is 382px once a player has 8 seeds and kind tabs, and it grows with every unlock.
  The tile already sits at its 112px minimum, so nothing else can give.
- The right side (rail 200 + panel 400) is mostly empty paper while you plant.

So the fix is to move the seed dock out of the column, not to squeeze it.

## Options
All mockups are the real build plus each option's CSS (and, for B, a moved DOM node), rendered by
[desktop-fit-render.js](mockups/desktop-fit-render.js). The dev widget is hidden.

### A · Potting bench beside the bed (recommended)
[1280](mockups/desktop-fit-a-1280.png) · [1366](mockups/desktop-fit-a-1366.png) · [1440](mockups/desktop-fit-a-1440.png)

On desktop the dock turns into a 300px column left of the bed: kind tabs on one line, packets 4
across (62×72), then the seed card with **Return** beside the seed's name and the Plant/Get rows
under it (34px chips). The rail slims to 96px (icon, name, status stacked and centred); the panel
goes from 400 to 344px. The tile width follows the space left; its height never drops below 112
(the label and status line need it), so at 1280 tiles are 104 wide × 120 tall.
- **Pros:** no scroll at 1280×720 (page height = window). The seed card ends at y 486. Card and
  plots sit side by side: eye and pointer move ~250px instead of a scroll. Still fits with a 4th
  bed row. Same parts and order as the phone dock (tray, then card), just placed beside the bed.
  CSS only.
- **Cons:** tiles are narrower at 1280 (104 vs 112); "Plant 🫜" is tight until #43 shortens it to
  "Plant". Rail statuses wrap to two lines at 96px ("Ready to / build"). With 16+ seeds in one
  kind the bench grows taller than the window again; then the bench scrolls on its own and the bed
  stays put.
- **Size:** small–medium (CSS in the ≥1200px block + new tokens; no JSX).

### B · Seeds become a place
[1280](mockups/desktop-fit-b-1280.png) · [1440](mockups/desktop-fit-b-1440.png)

A "🌱 Seeds" entry tops the rail and is the open place by default. Its panel holds the tray and the
seed card. The scene holds only the bed.
- **Pros:** biggest garden (tile 141 at 1280, 150 above). Uses the empty panel; room for a richer
  card later (seed track, colours).
- **Cons:** the pointer travels ~650px from packet to plot. Open the Well and the seeds are gone:
  +1 click to get back to Seeds after raising a knob. Desktop and phone stop matching (the phone
  keeps the dock under the bed), so two mental models.
- **Size:** medium (React: the dock renders in the panel on desktop; a Seeds place).

### C · The garden owns the window (bold)
[closed 1280](mockups/desktop-fit-c-closed-1280.png) · [open 1280](mockups/desktop-fit-c-open-1280.png) · [closed 1440](mockups/desktop-fit-c-closed-1440.png)

A's bench, but the place panel is closed by default. Only the slim rail shows at the right edge.
Picking a place opens a 360px drawer that pushes the garden over (✕, Esc or picking the place again
closes it).
- **Pros:** full-size garden (tile 150) on every laptop while you plant and harvest. The calmest
  screen: one thing at a time, like the phone's sheets.
- **Cons:** undoes R2's "the panel is always open" (KC liked seeing the place at a glance). The
  garden changes size when the drawer opens (reduced motion: it snaps). +1 click to close the
  drawer. Most work: drawer state, focus into the drawer and back, Esc.
- **Size:** big.

### Measured
| | 1280×650 | 1366×680 | 1440×800 | Seed card bottom (1280) |
|---|---|---|---|---|
| Now | page 912 · tile 112 | 912 · 112 | 936 · 120 | 876 (below the fold) |
| A bench | 650 · 104×120 | 680 · 125 | 800 · 144 | 486 |
| B seeds place | 650 · 141 | 680 · 150 | 800 · 150 | 574 |
| C drawer (closed / open) | 650 · 150 / 100 | 680 · 150 / 121 | 800 · 150 / 140 | 486 |

### Tap counts (check-in: harvest 3, replant 3, start one knob)
| | Clicks | Hidden to get there |
|---|---|---|
| Now | 8, plus a scroll down and back for each new seed | — |
| A | **8**, no scrolling | rail status text is smaller; nothing new hidden |
| B | 8, +1 to get back to Seeds after a knob | the seeds, whenever another place is open |
| C | 8, +1 to close the drawer | the whole place panel, until you pick a place |

## Recommendation
**A.** It's the only option that fixes the scroll at 1280×720 *and* keeps both of KC's earlier
calls: the place panel stays open (R2) and the desktop stays "the wider version of the phone
layout" (the same dock, moved beside the bed). It's CSS only, so it's cheap to try and to undo.
Smaller tiles at 1280 are the real cost; they're still bigger than the phone's (82×100), and from
1366 up they're bigger than today's.

B is a good idea for a later, richer seed card, but the pointer trip and the hide-the-seeds swap
make planting worse. C is the nicest-looking but the costliest, and it reverses a decision KC made
on purpose; revisit it if the panel ever feels like clutter.

### On approval (for the developer, A)
- New/changed desktop tokens (≥1200px): `--rail-w` 200 → **96px**, `--panel-w` 400 → **344px**,
  new `--bench-w` **300px**, `--packet-w/h` 84×92 → **62×72** (sprite 34/30), `--gap-plot` 12 → **10**,
  `--pad-bed` 14 → **12**, and the tile:
  `--plot: clamp(96px, min((100dvh - 166px) / var(--plot-rows), (100vw - var(--rail-w) - var(--panel-w) - var(--bench-w) - 126px) / 4), 150px)`;
  `--plot-h: min(150px, max(112px, var(--plot) * 1.15), (100dvh - 160px) / var(--plot-rows))`.
- Layout: `section.garden` becomes a row (bench first, bed second, 20px gap, top-aligned); the dock
  keeps its sticker look. Seed card on the bench: name + Return on one line, the ledger under it
  spanning the width, 34px chips (the phone chip size). Slim rail entry: 96px tall, icon 44, name
  14/800, status 12/700, centred; Meadow's ripe-gift chip sits under the name as now.
- The exact CSS used for the mockups is in [desktop-fit-render.js](mockups/desktop-fit-render.js)
  (`OPTIONS.a`). I'll write the style guide §7 "Desktop" and theme.css changes once KC picks.
- 760–1199px (tablets, small laptops) keep the phone layout; out of scope here.

## Discussion
- Considered a "compact dock" under the bed (packets and card side by side, one strip). With 8
  seeds the strip is still ~250px tall, which leaves ~70px tiles at 1280×650. It fails, so it's not
  offered.
- Considered putting the seed card in a hover card beside the plot. It's hover-only (no touch, no
  app port) and the card is needed *before* you tap. Dropped.
- Shelf on the left, not the right: order then reads pick (bench) → plant (bed) → manage (places),
  and the bench never sits next to the rail's own buttons.

## KC picked B (2026-12-11)
KC: "you're never going to be doing both hive/well/almanac and seeds or anything simultaneously, so I
think this makes the most sense." KC asked which earlier decisions B breaks, and whether that
assumption is true. I traced each flow through the current build's actions (`src/ui/actions/`),
since B itself isn't built.

### The fact that decides it
**A plot tap plants the seed you last picked, whichever place is open** (`gardenActions.plant`
uses `ui.selectedSeed`, which survives place changes). So you only need the Seeds panel to *change*
seed or to read the card, not to plant. That makes B cheaper than I wrote above: my con "+1 click to
get back to Seeds after a knob" is only true when you want a *different* seed.

### What B breaks
| Earlier call | What it said | What B changes |
|---|---|---|
| **L3** (KC, 2026-12-09, [layout pass](2026-12-09-layout-pass.md)) | "The right panel is only for places, so the Well stays open while you look at Pip." | The panel now shows Seeds most of the time; a place shows only while you visit it. The popover half of L3 (details beside the tile) is untouched. |
| **R2 §7 desktop** (KC, 2026-12-09, style guide §7; R2 M1 "scene = bed + dock") | The scene is the bed with the dock under it. | Scene = bed only; the dock lives in the panel. The `--plot` clamp loses its 440px dock budget (a win: tile 141 at 1280). |
| **"Desktop is the wider phone"** (the UI brief's principle; L3's pro "desktop and phone share one rule") | Same layout, wider. Not a dated KC decision. | Phone and tablet (<1200px) keep the dock under the bed; desktop puts it on the rail. Same parts in the same order (tray, then card), so nothing inside it is new to learn. |
| **Rail = your yard's places** (R2 M1: Meadow joined by "the same rule as Well/Hive") | Every rail entry is a place you build up. | Seeds is a tool, not a place: no build, locked or "Opens soon" state. A small conceptual stretch. |
| **Remembered place** (built: the last place opens on load) and **#29 routing (b)** (KC, 2026-12-11) | Reopen where you left off; a hash per place. | Desktop opens on Seeds; no hash = Seeds; `#seeds` is just another place. |

**B does not break "the panel is always open".** I listed that against B by mistake; it's C's problem.
B keeps the panel open; it just defaults to Seeds. Also unaffected: D23 (garden always visible; a plot
tap buys and plants in one click), D24/D38 (choose on the plot), D36 (a short seed selects; the plot
tap still nudges at the plot when the card is hidden), toast placement B (desktop: bottom centre, and
Undo works whatever panel is open), and the 8-click check-in (§8).

### Is the assumption true? Flow by flow
| Flow | Today | B | How often |
|---|---|---|---|
| Harvest 3, replant 3, Well → Raise, replant again, **same seed** | 8 + n | 8 + n (**0 extra**) | every check-in |
| Same, but the second replant is a **different seed** | 8 + n (+1 pick) | **+1** (Seeds) | about 1 check-in in 3, when the crop mix changes (e.g. flowers after a Hive visit) |
| Buy a seed while a place is open | buying = planting (D23) | as the two rows above | as above |
| Seed card need line "make it bigger at the Well" → Well → Raise | 2 | 2 (**0 extra**): the well takes minutes to hours, and the seed is still picked when you come back | when a seed outgrows the well |
| Undo / toasts | — | **0 extra** (no panel dependence) | every action |
| Meadow: take a mother's line seeds, then plant them | 2 (packet, plot) | **3** (+1 Seeds) | each line-seed take: a few a day once you have mothers |
| Friends in the bed (Let it stay, Graduate, gifts) | — | **0** (no seeds involved) | — |
| Herb pots: pick an herb, tap the pot | 2 | **+1** if a place is open (pot info stays under the bed) | rare: a few per game |
| ↩ Return a seed (on the seed card) | 1 | **+1** if a place is open | rare (the soft-lock net) |
| Hive: replant flowers while watching its slots | 1 per plot | same flower **0**; different flower **+1**, and the Hive view goes | occasional |
| "Almanac ›" shortcut, builder chip (#44) | switches place | switches place (same) | — |

**Verdict: KC's assumption mostly holds.** You plant from the bed, not the panel, so a place and the
seeds are rarely needed together. The real exceptions are **changing seed right after visiting a
place** (+1, the common one), **line seeds from the Meadow** (+1), and the rare herb-pot and Return
cases (+1). The bigger cost isn't a click but a **blind spot**: with the Well open you can't see what a
plot tap will plant. A wrong plant is undoable (4s Undo), but it's a surprise.

### How B softens the exceptions (all small; my recommendation for the build)
1. **The Seeds rail entry shows the picked seed as its live status**: "🫜 Radish · 3 left",
   "🫜 Radish · −2 🪙", short: "🎃 Pumpkin · need 3 🪙", a line: "Pip's 🎃 · 3". What a plot tap
   plants is always on screen. Closes the blind spot at 0 clicks.
2. **Taking line seeds picks her line** (the toast adds "Tap an empty plot to plant"). Meadow → plot
   becomes 1 click, better than today's 2. (A selection rule; game designer to nod.)
3. **Desktop opens on Seeds**; no hash = Seeds (#29).
4. **No automatic jump back to Seeds** after starting a build or study: a panel swapping under the
   pointer is worse than one click.
5. Copy: ~~the empty-pot hint reads "Pick an herb in 🌱 Seeds, then tap the pot"~~ (overtaken by
   D48: an empty pot with no herb picked picks one itself, and the pick shows in the Seeds status
   line); the well-too-small callout gets a "Well ›" shortcut like "Almanac ›" (already specced in the
   [polish batch](2026-12-11-polish-batch.md) #51 audit, with the need line's 🪣 Well link).
6. Rail order: **Seeds first**, then Well, Meadow, Hive, Almanac (5 × 72px fits in 650px). Icon 🌱
   on primary-soft, name "Seeds".

With 1 and 2, B costs at most +1 click per check-in, and only when you change seed. The ~650px
pointer trip from packet to plot when you change seed stays; that's B's built-in cost.
KC approved the softening list (D47, batch 8 round). The build spec is below and in the style guide
(§4 "Seeds rail entry" / "Seeds panel", §7 "Desktop").

## For the developer (B)
Spec render of the current build with B faked in (rail entry added, dock moved into the panel, the CSS
below): [1280×650](mockups/desktop-fit-b-spec-1280.png) ·
[1280, long tray + short seed](mockups/desktop-fit-b-spec-long-1280.png) ·
[1200×650](mockups/desktop-fit-b-spec-1200.png) · [1440×800](mockups/desktop-fit-b-spec-1440.png) ·
script [desktop-fit-b-spec-render.js](mockups/desktop-fit-b-spec-render.js). The status lines in the
render are typed in, not computed. Two changes from KC's mock, both found by measuring the current
build: packets in the panel are **66×76, 5 across** (the mock's 80×84, 4 across pushed the seed card
under the fold with 12 veggies), and the seed card **sticks to the bottom of the window** when the
tray is taller than the window.

### Measured (spec CSS on the current build)
| Window | Tile | Page | Seed card bottom (8 seeds / 12 seeds + short) |
|---|---|---|---|
| 1200×650 | 121 | 650 (no scroll) | 570 / 650 (pinned) |
| 1280×650 (1280×720 laptop) | **141** | 650 (no scroll) | 570 / 650 (pinned) |
| 1366×680 | 150 | 680 / 684 with the long tray | 570 / 664 |
| 1440×800 | 150 | 800 | 570 / 664 |
A 4th bed row at 1280×650: tile 113 (the clamp divides the height by `--plot-rows`).

### Breakpoints: what changes where
| Width | Layout | Changes? |
|---|---|---|
| **< 760px (phone)** | dock under the bed, places under the garden in a 2-column grid | **No.** No Seeds entry, packets 66×76, tray gap 10px. Must be pixel-identical to today. |
| **760–1199px (tablet)** | phone layout, 600px column | **No.** Same as phone. |
| **≥ 1200px (desktop)** | scene (bed only) · rail 200 · panel 400; Seeds first in the rail, open by default | Yes: everything below. |

### Tokens for `src/theme.css` (not edited here: a developer is changing theme.css on a branch)
Add to `:root` (phone and tablet value, unchanged look):
```css
--gap-tray: 10px;   /* gap between seed packets (today a literal 10px in .seeds) */
```
In the `@media (min-width: 1200px)` block:
```css
/* B (D47): the scene is the bed only, so the clamp no longer budgets 440px for the dock.
   160 = top bar 78 + scene padding 2×22 + bed padding/border 2×16 + lift 3 + 3 slack.
   116 = scene side padding 2×24 + bed padding/border 2×16 + 3 column gaps 3×12. */
--plot: clamp(112px, min((100dvh - 160px - (var(--plot-rows) - 1) * var(--gap-plot)) / var(--plot-rows), (100vw - var(--rail-w) - var(--panel-w) - 116px) / 4), 150px);
--gap-tray: 6px;    /* 5 packets across the 360px panel content */
```
**Remove** from the ≥1200px block: `--icon-packet: 44px; --icon-packet-glyph: 38px;` and
`--packet-w: 84px; --packet-h: 92px;` (on desktop the tray now lives only in the Seeds panel and uses
the phone size, 66×76 with a 36/32 sprite). Update the `:root` comments that say "84×92 on desktop"
and "44 / 38 on desktop".
**Unchanged:** `--rail-w` 200px, `--panel-w` 400px, `--plot-h` (= `--plot`), `--gap-plot` 12px,
`--pad-bed` 14px, chip height 38px (desktop), all colours. The Seeds tint is `--color-primary-soft`
(as the Almanac's); no new colour.

### CSS (≥1200px only; values are tokens or the existing literals)
```css
/* The dock in the Seeds panel drops its sticker frame: the panel is the paper. */
.place-panel .dock { background: none; border: none; box-shadow: none; border-radius: 0; padding: 0; gap: var(--space-5); }
.seeds { gap: var(--gap-tray); }                    /* all sizes; 10px below 1200 */
.place-panel .kind { flex: 1 1 auto; padding: 0 var(--space-3); font-size: var(--text-sm); white-space: nowrap; }
.place-panel .kinds { display: flex; width: 100%; } /* keeps flex-wrap: wrap (a 5th kind wraps) */
/* Seed card: name + Return on row 1, the ledger under them, full width. */
.place-panel .seed-info-row {
  display: grid; grid-template-columns: 1fr auto; align-items: center; gap: var(--space-4);
  margin-top: var(--space-2); padding: var(--space-5) 0; border-top: 1.5px dashed var(--color-border);
  position: sticky; bottom: 0; z-index: 2; background: var(--color-bg); /* pinned when the tray is long */
}
.place-panel .recipe { display: contents; }
.place-panel .recipe-who { grid-column: 1; grid-row: 1; }
.place-panel .seed-info-row > button { grid-column: 2; grid-row: 1; }
.place-panel .ledger { grid-column: 1 / -1; grid-row: 2; }
/* Seeds rail status: the plant, then the detail; the detail never breaks inside itself. */
.place-status .pick-detail { white-space: nowrap; }
```
4 kinds measured 355px wide in the 360px panel content at `--text-sm`; they fit on one line.

### Behaviour (one rule each)
1. **Where the dock mounts:** once. At ≥1200px inside the Seeds panel; below 1200px under the bed
   as today. Don't render it twice and hide one (two trays confuse screen readers and the e2e tests).
   A `DESKTOP = '(min-width: 1200px)'` next to `PHONE` in `common/useMediaQuery.ts` fits.
2. **The place list:** `Place` gains `'seeds'`. Seeds is first in the rail and exists **only at
   ≥1200px**. It has no locked, "Opens soon" or build state.
3. **On load:** desktop opens on **Seeds**, whatever place was remembered. Below 1200px, the
   remembered place (or the Well) as today. `savePlace` never stores `'seeds'`, so a phone's
   remembered place stays a real place.
4. **Crossing 1200px** (resize, rotate): going down with Seeds open shows the remembered place (or the
   Well); going up keeps whatever place is open (no forced jump to Seeds mid-visit).
5. **No automatic jump back to Seeds** after starting a build or study, after the builder chip, an
   "Almanac ›" / "Well ›" shortcut or any place link. The player goes back with one click.
6. **A plot tap plants the picked seed whatever place is open** (unchanged: `ui.selectedSeed` /
   `activeLine`). The Seeds status line is what tells the player what that is.
7. **Line seeds (pending the game designer's nod):** taking a mother's line seeds also picks her line
   (`selectedLine` = her index, `kind` = her plant's kind). Toast: `+3 🎃 Pip's seeds · tap an empty
   plot to plant` (Undo as today; undoing empties the pouch, so the pick falls back to the seed by
   the existing `activeLine` rule). A full pouch (tap greyed) changes nothing.
   Recommended at every size (one selection rule; on phone the dock shows the pick under the bed).
   If the PM reads "phone must not change" strictly, desktop-only is fine.
8. **Herb pots (D48):** an empty pot with no herb picked picks one and switches the tray to Herbs, but
   never switches the panel; on desktop the Seeds status line shows the herb.
9. **#29 routing (b), when it's built:** at ≥1200px no hash = Seeds; `#seeds` = Seeds; `#well` etc.
   as places. Below 1200px `#seeds` is treated as no hash.
10. **Focus:** Seeds behaves like any rail entry (focus stays on the entry; `aria-current="page"`).
    Things that open a place (builder chip, place links) still move focus to that panel's title.

### Seeds status line (what a plot tap plants)
First match wins. Visible text is `aria-hidden`; the entry carries the sentence in `.sr-only`.
Not `aria-live`. Plant part and detail are two spans (`.pick-detail` doesn't break).
| Picked | Visible | Screen reader (after "Seeds.") |
|---|---|---|
| A line with seeds | `Pip's 🎃 · 3 left` | "Picked: Pip's pumpkin, 3 left." |
| Well too small for it | `🎃 Pumpkin · well too small` | "Picked: Pumpkin; your well is too small." |
| Not owned, short on coins | `🎃 Pumpkin · need 3 🪙` | "Picked: Pumpkin, need 3 more coins." |
| An herb with no empty pot (D49) | `🌿 Basil · need a 🪴 pot` | "Picked: Basil, needs an empty pot." |
| Owned | `🫜 Radish · 3 left` | "Picked: Radish, 3 left." |
| Not owned, can pay | `🫜 Radish · −2 🪙` | "Picked: Radish, 2 coins each." |

**Superseded in part (2026-12-10):** D84 drops the last row's price (`🫜 Radish` alone, "Picked: Radish."), and #135 capitalises the details (`Well too small`, `Need 3 🪙`, `Need a 🪴 pot`) and the Well ("your Well is too small"). The style guide §4 "Seeds rail entry" is current.
Short on water right now shows the normal line (as the packet does, D36: water refills by itself).
`need N 🪙` uses the same missing amount as the card's need line. It wraps to 2 lines in the 200px
rail (plant on line 1, detail on line 2); the entry grows to ~74px. 5 entries still fit in 650px.

### Flows to verify (developer self-check; the tester's pass covers it fully)
- [ ] **Phone 390×844 and tablet 900×1000 unchanged:** before/after screenshots match (no Seeds entry,
      dock under the bed, packet 66×76, gap 10px, places grid).
- [ ] 1280×650 mid-game: no page scroll, tile 141, seed card fully visible, Seeds current.
- [ ] 1200×650 (tile 121), 1366×680 and 1440×800 (tile 150); a 4-row bed at 1280×650 fits (tile ~113).
- [ ] 12+ seeds in one kind: the card stays pinned at the window bottom; the scene stays put.
- [ ] Reload on desktop after leaving the Well open: opens on Seeds. Same on phone: opens on the Well.
- [ ] Pick Radish → Well → Raise → tap an empty plot: plants Radish; the status line goes 3 → 2 left.
- [ ] Each status line row above, including a line seed, a short seed and an herb with no pot.
- [ ] Meadow → take line seeds: status shows her line; a plot tap plants it; Undo restores.
- [ ] Start a build or study: the panel stays on that place (no jump to Seeds).
- [ ] Empty pot, no herb picked, Well open: the herb shows in the status line; the panel stays on Well.
- [ ] Return a seed from the Seeds panel; open the Well; Undo still works.
- [ ] Resize 1300 → 1000 with Seeds open: remembered place shows, dock under the bed; 1000 → 1300
      keeps the place.
- [ ] Keyboard: Seeds is the first rail stop, focus ring visible; a screen reader reads the sentence.
- [ ] Reduced motion: nothing new moves (the panel swap uses the existing place-select fade or none).

### Still open
- **Game designer's nod on behaviour 7** (line seeds picked on take), and whether it applies on phone.
- **Seeds icon 🌱** is also the seedling stage on a plot. Fine in the rail (a word sits next to it);
  revisit with real art.
- `100vw` counts a classic (non-overlay) scrollbar. If the page scrolls (long tray) on Windows, the
  bed can run ~15px into the scene's padding. Watch for it in play; fix is a 16px slack in the 116.

## Decision
**B, seeds become a place, with the softening list (KC, 2026-12-11; D47)**: "you're never going to be
doing both hive/well/almanac and seeds or anything simultaneously, so I think this makes the most
sense." Desktop (≥1200px) only; phone and tablet keep the dock under the bed. KC approved the
softening list (items 1–4 and 6; item 5's pot hint replaced by D48) in the batch 8 round.
Rejected: **A** (bench beside the bed; seeds and a place aren't used together, so the seeds can have
the panel), **C** (drawer; reverses the always-open panel, biggest build).


**Line seeds pick their line (game designer, 2026-12-11):** yes, at every screen size: it only sets a default after the player already chose the seeds over the gift. Condition: auto-pick only when seeds were actually added to the pouch; a full pouch keeps the current selection.
