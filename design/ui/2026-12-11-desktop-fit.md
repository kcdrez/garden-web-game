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
5. Copy: the empty-pot hint reads "Pick an herb in 🌱 Seeds, then tap the pot"; the well-too-small
   callout gets a "Well ›" shortcut like "Almanac ›" (optional).
6. Rail order: **Seeds first**, then Well, Meadow, Hive, Almanac (5 × 72px fits in 650px). Icon 🌱
   on primary-soft, name "Seeds".

With 1 and 2, B costs at most +1 click per check-in, and only when you change seed. The ~650px
pointer trip from packet to plot when you change seed stays; that's B's built-in cost.
I'll write B into style guide §7 and theme.css (the `--plot` clamp from `OPTIONS.b` in
[desktop-fit-render.js](mockups/desktop-fit-render.js)) once KC confirms the softening list.

## Decision
**B, seeds become a place (KC, 2026-12-11)**: "you're never going to be doing both hive/well/almanac
and seeds or anything simultaneously, so I think this makes the most sense." Desktop (≥1200px) only;
phone and tablet keep the dock under the bed.
Rejected: **A** (bench beside the bed; KC's reason above: seeds and a place aren't used together, so the seeds
can have the panel), **C** (drawer; reverses the always-open panel, biggest build).
Open: the softening list above (Seeds status line, line seeds picked on take, open on Seeds).
