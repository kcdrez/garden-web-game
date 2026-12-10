# A phone tab bar instead of scrolling (#180, open question #62)

**Date:** 2026-12-10 · **By:** artist · **For:** KC (whether to change D47 for phones is KC's, #62) · **Build:** after test 2 and
the glossary batch, before D29 slice 1 (D119).
**Brief:** [2026-12-10-phone-tab-bar.md](../briefs/2026-12-10-phone-tab-bar.md) · **Feedback:** [#180](2026-12-09-kc-feedback-l3.md)
**Mockups:** the live build (main 9191fc7, test 2 merged) with [tabs.css](mockups/tabs.css) and a tab bar injected by
[tabs-render.cjs](mockups/tabs-render.cjs). Phone 390×844 first, then 360×740 and a tablet at 820. Badges in the mocks are
placed by hand.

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
Pending (KC, #62).
