# Batch j and D174: spot-check

**Date:** 2026-12-10 · **By:** Arthur (artist) · **Build:** main at `276d6b3` (j1–j3, item 5, the bee) and `edf37f2`
(D174), on my own Vite server (port 5196) plus a production preview (port 5197), both stopped afterwards ·
**Sizes:** 360×780, 390×844, 1280×800, 1440×900, and 390 with reduced motion · **Against:** [j words](2026-12-10-j-words.md),
the [style guide](style-guide.md). Must-fixes only. Presets `After tutorial` and `First honey made`, dev Skip; measured in
the page (boxes, `scrollWidth`, a MutationObserver on the bee). Screenshots are scratch (not kept).

## Pass / fail

| Item | Result | Notes |
|---|---|---|
| j1 Meadow lock line | **Pass** | Two sentences, both levels as chapter-mark links; 72px tall at every size |
| j1 seed card note | **Pass** | `🔒 Can be kept once you learn (🌱) Soil 1 or (💧) Water 1`, two lines, muted, links reachable |
| j1 toast hint | **Pass** | `+4 🪙 · To keep one, learn (🌱) Soil 1 or (💧) Water 1` + Undo, one 52px pill (344px at 360). **Capital T is right** (D154 d1 supersedes my spec's lower case; guide fixed, and the stale lower-case line on Pip's take toast with it) |
| j1 Soil 1 / Water 1 `Also:` line | **Pass, see J1** | Spoken "Also opens keeping a plant, and Notes." At 360 it wraps as `Keep a` / `plant` |
| j2a Soil 1 seed lines | **Fail at 360 (J1)** | 1280/1440: one line each (195px). 360: `Plant −95 🪙 −30` / `💧`: the water icon is cut off from its number |
| j2b Busy wings | **Pass** | Devin moved the meaning outside the clamp: at 360 it's 3 lines, the pair 2 (`🌻 Sunflower:` / `1m → 48s`), all numbers whole, nothing clipped; 1280: 2 + 1. Row 158px at 360, fine in an open book |
| Rich comb words unchanged | **Accepted** | `🌻 Sunflower makes 2 → 3 🍯` already says what it means; a meaning line would only add height. Guide updated (Busy wings only) |
| Item 5 Hive button | **Pass** | `Hive` / `Honey later`, 100×53 at 360, 105×53 at 1280 |
| j3 planting Undo toast | **Pass** | `−1 🪙 −1 💧` + `↩ Undo`, bottom centre at all four widths (centred on x). Read as shown, like the sale toast: accepted. Watch item below |
| D174 Hive slots during the build | **Pass visually, J3 spoken** | `Beehive` + bar, five slots, the sunflower in the plain waiting tint, no bar |
| D174 bee fly-off | **Production pass, dev fail (J2)** | Production: the bee stays on the emptied tile and fades up over ~420ms. Reduced motion: hidden at once. Dev server: gone 1ms after it mounts |

## Must-fixes (for Devin; `src/`)

| # | Where | Change | Why |
|---|---|---|---|
| J1 | `SeedBlock` (seed lines) and `AlsoKeep` | Wrap each price tag (`−95 🪙`, `−30 💧`, `🪙 380`, `−8 💧`) and each `Also:` item (`♥ Keep a plant`, `📖 Notes`) in a nowrap span (`.nums` already does this). Result at 360: `Plant −95 🪙` / `−30 💧` | A lone `💧` on its own line reads as a separate thing and the `−30` loses its unit: the line is the cost the player is deciding on. Same rule as the before → after pair, which never splits |
| J2 | `RestingBee` / `useBee` | Don't call `onLeft` from the effect's cleanup. Let the bee state own the leave: when it turns `leaving`, a 450ms timer (cleared and re-set by the effect) clears it; `onAnimationEnd` may still clear it sooner. Keep the reduced-motion `display: none` | React's StrictMode runs every effect's cleanup once right after mount, so on the dev server (where KC plays) the cleanup calls `onLeft` at once and the bee vanishes: the exact thing D174 follow-up 3 fixed. Production is fine, which is why the tests pass |
| J3 | `HiveSlot` | A filled slot gets `role="img"` and an `aria-label`: building `Sunflower, waiting for the Hive to be built`; built, waiting `Sunflower, waiting, 2 Honey`; working `Sunflower, making 2 Honey, 48 seconds left`. Empty slots `aria-hidden`. Keep the `title` | Today a screen reader hears only the emoji's name, and the `title` is mouse-only: nothing says the flower is waiting for the build, which is D174's promise. Required by our every-icon-has-a-label rule |
| J4 | `ResultText` (knob pair) | Give the pair a spoken version and hide the visible pair: "A sunflower: 1 minute now, 48 seconds after." (at max "A sunflower: 24 seconds."). Rich comb's pair can stay as read (`2 → 3` honey reads fine) | `1m → 48s` is read "1 m right arrow 48 s"; `1m` can come out as "1 metre". The words were in the spec |

## Not must-fixes (noted)

- **Planting toast at 360×780:** bottom centre lands on the tray's second row (onion, melon, the `More` sign) for 6s,
  with Undo over the melon packet. At 390×844 it sits on the seed card instead, as planned. A replant run taps the bed,
  so it's rare; Manny, please watch for a misfired Undo.
- **For Paige (older than j, toast B):** a plot-anchored toast stays where it is when you switch tabs, so the harvest
  toast sits over the Meadow's lock line and the Hive tab's text for its 6s (9s with the hint). Worth a look with
  toast placement.

## Calls on Devin's notes

1. Capital T: right. 2. Busy wings outside the clamp: right, it looks fine. 3. Soil 1's 💧: J1. 4. Spoken labels: J3,
J4. 5. Rich comb unchanged: accepted. 6. Planting toast read as shown: accepted. 7. Bee: J2; Hive slots: J3; Undo
toast placement: pass.

## Discussion
- None yet.

## Decision
Pending (Paige scopes the four fixes into the next build).
