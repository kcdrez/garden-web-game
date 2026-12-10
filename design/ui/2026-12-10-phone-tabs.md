# A phone tab bar instead of scrolling (#180, open question #62)

**Date:** 2026-12-10 · **By:** artist · **Decided:** D120 (KC, 2026-12-10): **A "Rooms" with C's raised Garden button in
the centre.** · **Build:** after the glossary batch, before D29 slice 1 (D119).
**Brief:** [2026-12-10-phone-tab-bar.md](../briefs/2026-12-10-phone-tab-bar.md) · **Feedback:** [#180](2026-12-09-kc-feedback-l3.md)
**Mockups:** the live build (main, test 2 merged) with [tabs.css](mockups/tabs.css) and a tab bar injected by
[tabs-render.cjs](mockups/tabs-render.cjs). Badges in the mocks are placed by hand.

## Build spec (D120)

| Garden (home, current) | Meadow, the Garden badge on the raised button | Well |
|---|---|---|
| ![final garden](mockups/tabs-final-garden-390.png) | ![final meadow](mockups/tabs-final-meadow-390.png) | ![final well](mockups/tabs-final-well-390.png) |

360×740: [garden](mockups/tabs-final-garden-360.png) · [meadow](mockups/tabs-final-meadow-360.png) · first minutes (Hive,
Almanac and Meadow still locked): [early](mockups/tabs-final-early-390.png) · tablet: [820](mockups/tabs-final-tablet-820.png) ·
a sixth room (`More`, future): [more](mockups/tabs-final-more-390.png)

### Order: 🪣 Well · 🐝 Hive · 🌼 Garden (raised) · 📖 Almanac · 🌳 Meadow
- **Garden in the centre:** it's home and the most-used tab by far, since every check-in starts and ends there. The
  centre is the one slot both thumbs reach easily, and the raised disc makes it findable without reading.
- **Left to right is still unlock order** (Well, Hive, Almanac, Meadow; D67), the same as the desktop rail, so a player
  who uses both learns one sequence. The Meadow stays last, which keeps D67's reason: the farthest-off place doesn't sit
  next to home as if it were next.
- **Thumb reach:** for a right thumb (most players) the stretch is the bottom-left corner. That's the **Well**, the
  least-visited room: its number is in the top bar, and Make bigger is also reachable from the builder tag. The
  **Meadow**, visited every check-in for gifts, sits in the bottom-right corner, an easy reach for a right thumb. Hive
  and Almanac sit either side of home. Left-handers get the mirror: the Meadow corner is the stretch, but it's one
  corner tap, not a scroll.
- Rejected: Well · Hive · Garden · Meadow · Almanac (the Meadow next to home). It's slightly better reach, but it breaks
  unlock order and D67, and for a new player a locked tab would sit beside home for days.

### The bar
- `<nav class="tabbar" aria-label="Places">`, fixed at the bottom, on phones and tablets (< 1200px). Height
  `--tabbar-h` (64) + `env(safe-area-inset-bottom)`, which needs `viewport-fit=cover` in `index.html`'s viewport meta.
  Background `--color-surface`, top edge `--outline`, horizontal padding `--space-2`.
- **Five slots, always. It never scrolls sideways** and never adds a sixth slot (see "A sixth room").
- **A side tab** (`button.tab`, `flex: 1`, margin `--space-2` `--space-1`: 64px wide at 360, 72 at 390, 120 on tablet, and
  54px tall inside the bar, so ≥ 44×44): the
  `--tab-icon` 36px tinted disc (`.tint-well`, `-bees`, `-research`, `-mothers`, the rail's tints) with a `--border-hair`
  ink edge, glyph `--tab-icon-glyph` 22; under it the name, `--text-xs` 800, `--color-text-muted`.
  - **Current:** `--color-primary-soft` background, `--outline` edge, `--radius-lg`, `--lift-sm`, name in `--color-text`,
    `aria-current="page"`. That's a sticker, so it's never colour alone.
  - **Hover** (`@media (hover: hover)`): `--color-surface-sunken` background. **Pressed:** `translateY(var(--press-depth))`
    with no lift (`--dur-fast`). **Focus:** `--focus-ring` on the tab.
  - **Locked** (the rail's "later"): a dashed disc, `grayscale(.8)`, transparent fill, muted name. It still opens, to its
    lock line. Screen readers hear "Meadow, opens later".
- **The raised Garden button** (`button.tab.home`):
  - Slot `--tab-home-slot` (76px) wide. The disc is `--tab-home` 60px, glyph 🌼 at `--tab-home-glyph` 32, `--outline`
    and `--lift`, and it rises `--tab-home-rise` (16px) above the bar's top edge. The label "Garden" sits under it, inside
    the bar.
  - **Tap target:** the whole slot, 76 wide by 74 tall (the bar's 54 plus the rise, plus the side tabs' bottom margin),
    which is above 44×44. The part of the disc above the bar is part of the button. Its padding-bottom is 0, so the
    "Garden" label sits on the same baseline as the side tabs' names.
  - **Away** (another room open): `--color-accent-soft` fill, raised with `--lift`, muted label.
  - **Current:** **pressed in**. The disc drops by `--press-depth` and loses its lift, the fill becomes
    `--color-primary-soft`, the label goes to `--color-text` 800, and it gets `aria-current="page"`. Current is shown by
    shape and shadow, not colour alone. There's no pill behind it, since the disc is the sticker.
  - **Badge while away:** the same pip as the other tabs, on the disc's top-right (`top: -14px`, `left: calc(50% + 14px)`).
    Hidden while the Garden is current, because the bed is on screen.
  - **Focus:** `--focus-ring` drawn on the disc (round), not on the slot.
  - **Safe area:** the disc rises *up* from the bar, so the home indicator never sits under it. The label sits above
    `env(safe-area-inset-bottom)`. Pages pad their bottom by `--tabbar-h + --tab-home-rise + safe area`, so nothing ends
    under the disc. Toasts, callouts and the dev widget clear the same height.
- **Badges** (`.tab-badge`): `--tab-badge-h` 20px, `--color-accent` fill, `--border-hair` ink, `--radius-pill`,
  `--text-xs` 800 tabular text, padding `0 --space-3`. **Position (side tabs):** astride the bar's top edge, its right
  edge 32px right of the tab's centre, growing leftwards: `top: calc(var(--space-5) * -1)`, `left: auto`,
  `right: max(0px, calc(50% - 32px))`. So it never covers the glyph, never crosses into the next tab, and `✓ 12` still fits
  in the Meadow corner at 360 (the right edge clamps to the tab). Text only: `✓ N` or `New`, never an emoji (the
  builder-badge exception to the 20px inline-icon rule). Badges only for things **ready for you**:
  | Tab | Badge | Source | Screen reader (added to the tab's name) |
  |---|---|---|---|
  | Garden | `✓ N`: ready plots plus ripe `✓ Gift` pips on the bed; only while away | the bed's ready count | ", 2 ready" |
  | Meadow | `New` when a seedling has hatched (wins), else `✓ N` ripe gifts | `PlaceInfo.seedling`, `.gifts` | ", new seedling" / ", 1 gift ready" |
  | Well, Hive, Almanac | `New` once, when the place opens, until first visited | the open-glow trigger (D65) | ", new" |
  No red dots, no "you could…" counts. A place that opens on screen also gets the rail's one accent glow (`open-glow`) on
  its tab.
- **Dropped status lines on phones:** `80/160`, `Send flowers`, `Pick a chapter`, `Honey in 3m`, `5 of 7 awake`. Each one is
  in its room's first lines. Desktop's rail keeps them.

### Rooms
- **Garden:** the bed and the Seeds dock, exactly as today. The 2×2 place grid is gone on phones. It scrolls a little if
  the tray is tall; the bed never scrolls under the bar.
- **Well, Hive, Almanac, Meadow:** the place panel alone, full width under the top bar (the top bar and its hanging tags
  stay on every tab). The scene is not rendered (or `hidden`) while a room is open.
- **The switch is instant**, with no slide, as the rail is today. It scrolls to the top on open. Tapping the current tab
  again scrolls its room to the top. Reduced motion: nothing changes, since there's no motion.
- **Remembered tab** (phone and tablet): restore the last tab on load, as the place is remembered today; no saved tab =
  Garden. With #29 routing: no hash = Garden, `#well`, `#hive`, `#almanac`, `#meadow`.
- **The hatch:** the live 1.6s opening plays only if the Meadow tab is current when the seed opens (test 2's in-view
  rule). Otherwise the Meadow tab shows `New`, and the room greets you with the smaller come-back beat.

### A sixth room: `More` (specified now, built only when a sixth room exists)
- **The bar never scrolls horizontally and never grows past five slots** (KC's concern, D120). Land (the D29 Field) is
  part of the Garden room. Neighbours are other gardens, reached from the garden-name tag, not a room. So a sixth slot
  is needed only for a sixth *room*.
- **When it comes, `More` takes the far-left slot**, the Well's (the least-visited room, the hardest thumb reach).
  Nothing else moves, so muscle memory survives and the bar stays symmetric: two tabs, home, two tabs.
- **The `More` tab:** a disc with `⋯` (text, 800, `--color-text`) on `--color-surface-sunken`, label "More". Its badge
  rolls up its rooms' badges (`✓ N` summed, or `New`). It's current (`aria-current`) while its sheet is open or one of
  its rooms is open.
- **What it opens:** a paper sheet above the bar (`--color-bg`, `--outline` without the bottom edge,
  `--radius-xl` top corners), over a `--color-scrim`. The title is `More places` (`--text-lg`). It lists the rooms as the
  **rail's rows** (`.place`: tinted icon, name, and the live status line, which returns here because there's room),
  full width, in unlock order, the Well first. Tap a row to open that room and close the sheet. A tap on the scrim, Esc,
  or the `More` tab again closes it. Focus moves to the first row and returns to `More` on close. Radix Dialog (modal,
  non-alert), so it's an `aria-modal` dialog labelled "More places". Motion: it rises `--space-4` with a fade over
  `--dur-base` `--ease-out`; with reduced motion it only fades.
- **Taps:** a room in More = 2 (More, row). The four bar rooms stay at 1.

### Everything that moves with it
- **Place links and shortcuts** (D40 links, `Hive ›`, `Well ›`, Next step's `🌳 Meadow`, the builder tag's job jumps)
  switch tabs and keep their target glow. A link to a room inside `More` opens that room directly (More shows as current).
- **Toasts:** the bottom toast sits `--space-4` above the bar and the rise. The Undo toast stays at its plot (placement
  B), clamped so it never overlaps the bar.
- **Callouts:** clamped above the bar the same way.
- **Details popovers:** unchanged, anchored at the tile or spot, with bottom collision padding = the bar + the rise +
  the safe area. They sit above the bar (z 40 over the bar's 30). Switching tabs closes any open popover.
- **Dev widget:** bottom right, `--space-4` above the bar.

### Tablet (760–1199px)
The same bar and rooms in the 600px column. Each slot is at most `--tab-max-w` (120px) wide, Garden's included, and the
five are centred, so the bar doesn't stretch across a wide screen. The disc keeps its phone size.

### Desktop (≥1200px)
Unchanged (D47): the rail, the Seeds place, the bed always on screen. No tab bar.

### Tap counts (from the Garden)
| Loop | Today | D120 |
|---|---|---|
| Harvest 3 and replant 3 | 6 | 6 |
| Harvest one to the Hive | 2 | 2 |
| Open the Well, Make bigger | 2 + scroll | 2 |
| Study in the Almanac | 2 + scroll | 2 |
| Take a Meadow gift | 3 + scroll | 3 |
| Pollinate | 4 + scroll | 4 |
| Meet the seedling, take it, plant it | 4 + 2 scrolls | 5 |
| Back to the bed | scroll up | 1 (the raised button) |
| A room inside `More` (future) | — | 2 |
Hidden to get there: the other rooms' status lines (in their rooms) and the bed while a room is open (the Garden badge
stands in).

### Accessibility
- Side tabs are ≥ 64×54, and the Garden slot is 76×74.
- Contrast: muted name on surface 6.2:1; badge text on accent 8.5:1; current name (text) on primary-soft ≥ 12:1; the
  ink edges are the UI shapes.
- Current is never colour alone: the sticker on side tabs, pressed-in on Garden, and `aria-current` on both.
- Tab names read as "Meadow, 1 gift ready" and "Hive, opens later".
- The bar is buttons in a `nav`, which become links once #29 routing lands.

### Tokens (in `src/theme.css`, guide §3)
`--tabbar-h` 64 · `--tab-icon` 36 / `--tab-icon-glyph` 22 · `--tab-badge-h` 20 · `--tab-home` 60 / `--tab-home-glyph` 32 ·
`--tab-home-rise` 16 · `--tab-home-slot` 76 · `--tab-max-w` 120 (tablet). Everything else is existing tokens. The mock CSS in
[tabs.css](mockups/tabs.css) (the `.optF` rules, the bar, `.more-sheet`) is a starting point, not a drop-in: the mock hides
the rail with CSS, while the build shouldn't render it below 1200px.

### Files and components (developer; for the PM's sizing)
- **New:** `src/ui/panels/TabBar.tsx` (the nav, five `Tab`s, Garden as `home`), `src/ui/panels/Tab.tsx` (disc, name,
  badge, `aria-current`, label), a pure `src/ui/panels/tabBadges.ts` (+ test: badge per tab from `placeList` and the bed's
  ready count). Later, with a sixth room: `MoreSheet.tsx` and a `tabSlots` rule (five rooms or fewer = as listed; six or
  more = More in slot 1).
- **Shell:** `src/ui/App.tsx` (render `TabBar` below 1200px; show the scene only on Garden), `src/ui/panels/Panels.tsx`
  (no rail below 1200px; the panel is the room), `PlaceRail.tsx` and `PlaceEntry.tsx` (desktop only now; the More sheet
  reuses `PlaceEntry`), `places.ts` (order and `open` reused for the tabs), `uiState.ts`, `seedsPlace.ts` and
  `usePlaceForWidth.ts` (a Garden value for phones: the phone's "no room open"; the developer picks whether it reuses
  `seeds` and raises it to the PM if it's a refactor), `src/storage.ts` (the remembered tab).
- **Links and focus:** `src/ui/actions/linkActions.ts` and `panelActions.ts` (a link switches tabs, then scrolls to the top),
  `src/ui/panels/useGlowScroll.ts` (the scroll target is now the room top, not the panel below the bed).
- **Overlays:** `src/ui/useToastPlacement.ts` / `toastPlacement.ts` (clamp above the bar), `src/ui/callout/Callout.tsx`
  (clamp), `src/ui/details/DetailsPopover.tsx` (bottom collision padding; close on tab switch), the dev widget's position.
- **Markup and CSS:** `index.html` (`viewport-fit=cover`), `src/style.css` (a new "Tab bar" section; remove the phone
  rail's 2×2 grid and its card styles below 1200px; body bottom padding; toast, dev and scroll-margin offsets).
- **Tests:** unit tests for `tabBadges`; the tester's e2e (`e2e/`) navigation steps change from "scroll and tap a card"
  to "tap a tab".

---

# History: the proposal KC chose from (the build spec above wins where they differ, e.g. the order and the badge on the raised button)

## The question
KC: "For mobile, I'm not sure if the scrolling nature is the right solution. Many mobile apps have a toolbar on the bottom
to switch between. I think id prefer that over the up and down scrolling. Would that work for us?"

**Short answer: yes.** It also gives test 2's hatch a proper home.

## The problem (what the player sees today)
The phone page is one long column, about 1,500px on an 844px screen: the bar, the bed, the Seeds dock, a 2×2 grid of place
cards, then the open place. The Meadow (the bee, the seed opening, the gifts) is at the very bottom. Opening a place scrolls
the bed off the top, and getting back is a long thumb-scroll up. It feels like a web page, not a garden you visit.

**The feel we want:** a small, calm app. The garden is home and the places are rooms next door, each one thumb-tap away.
Nothing is hunted for.

## Options

### A. Rooms: a tab swaps the whole screen (recommended) · size: medium-large
Five tabs: **🌼 Garden · 🪣 Well · 🐝 Hive · 📖 Almanac · 🌳 Meadow**, in the rail's unlock order (D67). Garden is the bed
plus the Seeds dock, as today. Each place gets the whole screen under the top bar.

| Garden | Meadow (the hatch) | Well |
|---|---|---|
| ![A garden](mockups/tabs-a-garden-390.png) | ![A meadow](mockups/tabs-a-meadow-390.png) | ![A well](mockups/tabs-a-well-390.png) |

360×740: [garden](mockups/tabs-a-garden-360.png) · [meadow](mockups/tabs-a-meadow-360.png) · first minutes (Hive and
Meadow still locked, dashed): [early](mockups/tabs-a-early-390.png) · tablet: [820](mockups/tabs-a-tablet-820.png)

- **Pros:** The bed stays full size, and so do the plants (the heart of the game). The Meadow gets a screen as big as the
  bed's, so the clearing and the hatch sit near the top with no scrolling. Everyone already knows this pattern. It matches
  the desktop's idea (the rail is the tab bar turned on its side) and the hash URLs (#29) one to one.
- **Cons:** In a place the bed is out of sight, so the Garden tab needs a ready badge. Planting the seedling you just took
  is one more tap (Garden tab). The Garden tab still scrolls a little when the tray has three rows of packets (about 80px
  at 844, more at 740). That's much less than today, and the bed never scrolls.

### B. The bed stays: tabs swap only the lower half · size: large
The bed is pinned under the top bar at a smaller size (66px rows instead of 100). The tabs are **🌱 Seeds · Well · Hive ·
Almanac · Meadow**, the desktop rail's set exactly, and they swap the half below the bed.

| Seeds | Meadow |
|---|---|
| ![B seeds](mockups/tabs-b-seeds-390.png) | ![B meadow](mockups/tabs-b-meadow-390.png) |

360×740: [meadow](mockups/tabs-b-meadow-360.png)

- **Pros:** The bed is always on screen, so there's no Garden badge, and planting a taken seedling is one tap. It works
  like the desktop exactly ("a plot tap plants the pick whatever place is open").
- **Cons:** **It shrinks the plants**, which hurts the thing the game is about. At 66px, plant art drops from 46 to 26px
  and the tile has no room for its name and tag, so the price, `Plant` and names have to move or go. The kept plant's
  corner marks crowd. The lower half is about 300px at 740 tall, so the Meadow's clearing sits under the fold, which is
  worse than A for test 2's moment. Every tile, pot and popover needs a second phone size.

### C (bold). Home in the middle: places are sheets over the garden · size: medium-large, plus sheet work
The **Garden is a raised round button in the centre** of the bar (Well · Hive · **Garden** · Almanac · Meadow). A place
opens as a paper sheet that slides up over the garden, with the top of the bed still showing above it. Tap that strip, or
the centre button, to drop back home.

| Garden | Meadow sheet |
|---|---|
| ![C garden](mockups/tabs-c-garden-390.png) | ![C meadow](mockups/tabs-c-meadow-390.png) |

360×740: [meadow](mockups/tabs-c-meadow-360.png)

- **Pros:** You never feel you've left the garden: home is literally underneath. The centre button is a strong, original
  shape, like a garden gate in the middle of the path, and it isn't the stock app-store bar.
- **Cons:** The peek costs 64px on every place and only shows the tops of the tiles, so it hints at the bed without being
  useful. `✓ Ready` pips get cut off, so the Garden badge is still needed. A sheet over content feels half modal. The
  centre button breaks the left-to-right unlock order (Garden lands third). And on a phone the raised button sits
  close to the home indicator.

## Answers to the brief, for A (B and C differ where noted)

**1. Tabs and later places.** Garden, Well, Hive, Almanac, Meadow are all visible from the first minute, like the rail
today (D56, D67). A place that isn't open yet wears the rail's "later" look: a dashed, grey icon and a muted name. Tapping
it opens the room with its lock line (`A home for plants you keep, once they've grown roots.`). A place that opens gets the
rail's one accent glow, and a `New` badge until you first visit it.
**A sixth place:** the D29 Field is land, so it lives in the Garden tab (the bed and the field are both "the garden", and
the Garden tab scrolls for it as the desktop scene does). Neighbours are other gardens, not a room in ours, so they go
through the garden-name tag at the top left. If a sixth *room* ever comes, the fifth slot becomes `More` (a list sheet).
That's a later design pass, not now. Five is the cap: at 360 each tab is 70px wide.

**2. Is the garden always visible?** In A, no, and I think that's right. D47's reasoning holds: on a phone you're doing one
thing at a time. The harvest choice (`Hive`, `Sell`) is on the plot itself, so feeding the Hive never needs the Hive
open. What you lose is *seeing* ready plots from another room, so the Garden tab gets the badge. B keeps the bed by
shrinking it, and I recommend against that (see B's cons).

**3. Status lines become badges.** A tab has room for an icon, a word and one badge. **Badges only for things that are
ready for you**, never for things you could do. That keeps it cozy, with no to-do list nagging.
| Tab | Badge | Screen reader |
|---|---|---|
| Garden | `✓ N`: ready plots plus ripe `✓ Gift` pips on the bed; only while another tab is open | "Garden, 2 ready" |
| Meadow | `✓ N` ripe gifts; `New` when a seedling has hatched (it wins over the count) | "Meadow, 1 gift ready" / "Meadow, new seedling" |
| Well, Hive, Almanac | none; `New` once when the place opens | "Hive, new" |
Dropped on phones: `80/160` (the top bar shows it), `Send flowers`, `Pick a chapter`, `Honey in 3m`, `5 of 7 awake`. Each is
already in its room's first lines, one tap away. The builder's work stays on the builder tag in the top bar.
**Badge look:** a sunflower `--color-accent` pill with an ink hairline, 20px tall, 12px 800 text, overlapping the icon's top
right, the same family as the `✓ Ready` pip. The ✓ and the number carry the meaning, so it never relies on colour. No red
dots.
**The selected tab:** primary-soft background, ink outline and `--lift-sm` (a sticker, per the storybook rule), with the
label in text colour, plus `aria-current="page"`. Unselected tabs have a tinted icon disc and a muted label. Tabs aren't
outlined, since they're the bar, like the rail.

**4. Tap counts** (from the Garden; "scroll" means a thumb-scroll of 300–700px)
| Loop | Today | A | B | C |
|---|---|---|---|---|
| Plant a seed (seed picked) | 1 | 1 | 1 | 1 |
| Harvest 3 and replant 3 | 6 | 6 | 6 (+1 if not on Seeds to change seed) | 6 |
| Harvest one to the Hive | 2 | 2 | 2 | 2 |
| Open the Well, Make bigger | 2 + scroll | **2** | 2 | 2 |
| Builder (chip, then Raise) | 2 | 2 | 2 | 2 |
| Study in the Almanac | 2 + scroll | **2** | 2 | 2 |
| Take a Meadow gift | 3 + scroll | **3** | 3 | 3 |
| Pollinate (Meadow, spot, `🐝 Pollinate`, face) | 4 + scroll | **4** | 4 | 4 |
| Meet the seedling, take it, plant it | 4 + 2 scrolls | **5** (Meadow, clearing, Take, Garden, plot) | 4 | 5 |
| Back to the bed | scroll up | **1** | 0 | 1 |
**Hidden in A to get there:** the other places' status lines (one tap away in their room), and the bed while a room is
open (the badge stands in for it). The hatch loop's extra tap is the honest cost. I'd keep it rather than jump to the
Garden by itself after `Take the seedling`, because a screen that swaps on its own breaks the "nothing jumps" rule we set
on desktop. If KC's play says otherwise, the Take toast can carry a `Plant ›` link (D40 style) at no extra clutter.

**5. What moves with it**
- **The top bar** stays at the top on every tab, with the garden-name and builder tags hanging from it.
- **The tab bar:** fixed at the bottom, 64px plus `env(safe-area-inset-bottom)` (it needs `viewport-fit=cover` in the
  viewport meta). Surface paper, 2px ink top edge. The page gets the same bottom padding.
- **Place links** (D40) and shortcuts (`Hive ›`, `Well ›`, Next step's `🌳 Meadow`)
  switch tabs, scroll to the top, and keep their target glow. Tapping the current tab again scrolls its room to the top.
- **Toasts:** the bottom toast sits `--space-4` above the bar. The Undo toast stays at its plot (placement B) and is clamped
  above the bar. Callouts are clamped the same way.
- **Details popovers:** unchanged (anchored at the tile or spot), with their collision padding at the bottom set to the
  bar's height. They sit above the bar (z 40 over 30). Switching tabs closes any open popover.
- **The dev widget** sits `--space-4` above the bar, bottom right.
- **Motion:** none for the switch. The room swaps instantly, like the rail today. A slide would add nothing and costs
  reduced-motion handling. The place-opened glow and the hatch keep their own motion. The hatch plays live only when the
  Meadow tab is open as the seed opens (test 2's in-view rule). Otherwise you get the smaller `New` greeting.
- **Remembered place** (phone and tablet): the last tab is restored on load, as the panel is today. Desktop is unchanged.

**6. Tablet (760–1199px): tabs.** It's the same layout as the phone, centred in the 600px column, with the five tabs
centred, 120px each ([820 mock](mockups/tabs-a-tablet-820.png)). The desktop rail needs 1,200px for rail plus panel plus a
full-size bed. Tablets are touch devices, and one phone and tablet code path is simpler. Tablet landscape (1024–1199)
keeps tabs too.

**Accessibility.** Tabs are 70–78px wide and 56px tall (≥44×44). Focus is the standard `--focus-ring` on the tab. Contrast, from the guide's table: muted label on surface 6.2:1, badge text on accent 8.5:1, selected label (text) on primary-soft ≥12:1, the ink sticker edge on surface for the selected shape. The selected tab is never colour alone: it has an outline, a lift and `aria-current`. The bar is a `<nav aria-label="Places">` of buttons (links once #29 routing lands).

**Desktop (≥1200px): stays as it is (D47).** The rail already is this idea turned sideways, with the same five slots
(Seeds there, Garden here) in the same order. I see no reason to change it.

## Inspiration and what's ours
The bottom tab bar is the standard iOS and Android pattern; Animal Crossing's NookPhone and cozy farm games use rooms you
switch between. What's ours: the tabs are tinted icon discs from our place rail, the selected one is an ink sticker, the
badges are the same sunflower pips as `✓ Ready`, and the badges only ever say something is ready for you, never "you
should".

## Recommendation
**A, Rooms.** It keeps the plants full size, gives the Meadow and the hatch a whole screen, and answers KC's ask with
the pattern KC named. B buys a visible bed by shrinking every plant, the wrong trade for this game. C's centre button is
the most original shape, and if KC likes it, it can be laid onto A later as a pure look change (a raised Garden button
in A's bar). I don't recommend C's sheets.

Proposed tokens (go into `src/theme.css` and §3 of the guide once KC picks): `--tabbar-h: 64px`, `--tab-icon: 36px`,
`--tab-icon-glyph: 22px`, `--tab-badge-h: 20px` (C adds `--tab-home: 60px` and `--sheet-peek: 64px`; B adds
`--bed-compact-h: 66px`). The 12px badge text follows the builder badge's exception to the 20px inline-icon rule: the
badges have no emoji, only `✓`, digits and `New`.

## Discussion
- PM brief (2026-12-10): asked for a pick on tablets and on what to do with the status lines. Both are answered above.

## Decision
**D120 (KC, 2026-12-10):** "A with the raised garden in the center from c. minor concern with that is when/if we add another
one a scroll horizontal will be weird." Taken: A's rooms, C's raised Garden button. KC's concern is answered by the `More`
slot (the bar never scrolls). Spec above.
**Rejected:** B "Bed stays" (it shrinks every plant to keep the bed visible, and the Meadow's clearing falls below the
fold). C's sheets over the garden (the 64px peek costs space on every room without showing the pips, it feels half
modal, and it breaks unlock order). Only C's raised button was kept.
