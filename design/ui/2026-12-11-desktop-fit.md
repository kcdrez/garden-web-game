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

## Decision
Pending.
