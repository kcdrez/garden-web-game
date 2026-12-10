# Batch 17: the coin bar, the keep mark, rocky plots (#163, #165, #164)

**Date:** 2026-12-10 · **By:** artist · **Triage:** [feedback log, batch 17](2026-12-09-kc-feedback-l3.md) (#163–#165, D110,
question #60) · **Sibling of:** [the hatch spec](2026-12-10-hatch.md) (same packet and tile CSS; build after test 2 merges).
Measured on the live build (my own Vite, Chromium, preset `After tutorial`; keep marks on `Meadow (mixed)`), 390×844 and
1440×900. Shots: [b17-render.cjs](mockups/b17-render.cjs), keep looks in [hatch.html](mockups/hatch.html)`?screen=keep&opt=a|b`.

## #163 · The coin bar on a short packet (third report, D88)
**The problem, measured** (packet-relative px; the packet is 76 tall, border-box; the same at 390 and 1440):
| Thing | Before | After |
|---|---|---|
| Price `.ic` box (the 20px 🪙's inline box, #150) | 47.8–74.8 | 47.8–74.8 (unchanged) |
| The 🪙's drawn ink (zoomed, guide lines) | ~50–68 | ~50–68 |
| `.price` line box | ends 69.8 | ends 69.8 |
| `.save-line` | **68–72**, across the coin's lower edge | **72–76**: it *is* the bottom edge |
Before / after: [390](mockups/b17-coinbar-before-phone.png) → [390](mockups/b17-coinbar-after-phone.png) ·
[1440](mockups/b17-coinbar-before-desktop.png) → [1440](mockups/b17-coinbar-after-desktop.png) · zoomed
[before](mockups/b17-coinbar-before-zoom.png) → [after](mockups/b17-coinbar-after-zoom.png).

**Spec** (the PM's lean, which I agree with): the bar replaces the middle of the dashed bottom border, so it can never meet
the price, whatever size the coin is drawn at:
```css
.save-line { left: 14px; right: 14px; bottom: -2px; height: 4px; z-index: 1; } /* over the 2px border; 14px clears the 16px corner curve */
```
Track `--color-border`, fill `--color-accent-text` (unchanged). Sprite and price stay where every packet has them (#133).
A seedling packet never has a bar (it's free), so its parent faces can't meet it.
**Tester's geometry check:** on every `.packet.short`, `save-line.top − .price.bottom ≥ 2px` (use the price's line box,
not the `.ic` box: the emoji's inline box runs past its ink by design, line-height 0).

## #165 / #60 · The keep mark: Q2, a small drawn heart in the corner (KC, 2026-12-10)
**Decided:** KC picked **Q2**. It is the only keep mark, the same everywhere: seed packets, line packets, the seedling
packet (D105) and the seed card's inline note (D103). Mockups: [390](mockups/b17-keep2-q2-phone.png) ·
[1440](mockups/b17-keep2-q2-desktop.png).
- **The heart:** drawn, not the emoji, so it centres exactly. Inline SVG, viewBox `0 0 24 22`, path
  `M12 20.5 C 5.5 15.5 1.5 11.6 1.5 7.2 C 1.5 3.9 4 1.5 7.1 1.5 C 9.2 1.5 11 2.7 12 4.4 C 13 2.7 14.8 1.5 16.9 1.5 C 20 1.5 22.5 3.9 22.5 7.2 C 22.5 11.6 18.5 15.5 12 20.5 Z`.
  Fill `--color-friend`, stroke `--color-outline` 1.8, round joins. No disc.
- **On a packet:** `--keep-heart-small` (14px) wide, 13px tall, absolute at **top 4px, left 4px** inside the packet
  (the sprite's empty corner; it never overhangs the edge or covers the sprite's middle). Above the sprite (`z-index: 1`).
- **On the seed card's note:** the same heart at 18×17, before `Can be kept when it's ready`, `vertical-align: -3px`,
  6px gap.
- `KeepMark` renders the SVG in place of the 💛, still `aria-hidden` (the packet label keeps ", can be kept"; the note's
  words say it). D103's rule is unchanged (shown once keeping opens).
- **Retire** `--mark-packet` / `--mark-packet-glyph` and the rose-disc `.keep-mark` styles when this is built. The
  `💛 Keep this radish` button and the voice keep their 💛 (a word sits beside them).
- **Contrast:** the heart's ink edge vs accent-soft, friend-soft or surface is ≥ 12:1 (UI shape ✓); the rose fill vs
  those is 4.8–5.7:1. **Colour blindness:** it is a heart shape with an ink edge, so it reads with no colour.
- CSS: [hatch-spec.css](mockups/hatch-spec.css) §9.
- **History:** look A (corner stamp) was not chosen. Look B (the heart on the top edge) was built, and KC found it "too
  loud/obnoxious". Q1 (stitched rose edge) and Q3 (heart in the price row) were not chosen. Their mockups stay in
  `mockups/` (`b17-keep-*`, `b17-keep2-q1-*`, `b17-keep2-q3-*`) for the record.

## #164 / D110 · Rocky plots: the bed's soil with rocks on it
**Direction (D110):** not gray (it says disabled); soil, the big 🪨, scattered pebbles. The fenced More land stays green
and striped (that one *is* locked), so the two stop looking alike.
| | Look | Phone | Desktop |
|---|---|---|---|
| Before | grass-dark, dashed wood edge: reads as grass, like the locked land beside it | [390](mockups/b17-rocks-before-phone.png) | [1440](mockups/b17-rocks-before-desktop.png) |
| **A** (KC's pick, #61) | **Pebbles all over:** plain untilled soil (`--color-soil-empty`, no furrows: that's how it differs from an empty plot), 7 pebbles of different sizes scattered around the big 🪨, each with a soil-dark under-edge | [390](mockups/b17-rocks-a-phone.png) | [1440](mockups/b17-rocks-a-desktop.png) |
| B | **A pile:** the same soil with a darker patch under the rock and 5 pebbles heaped at its foot | [390](mockups/b17-rocks-b-phone.png) | [1440](mockups/b17-rocks-b-desktop.png) |
| **A, final** | A with the **centre rock at full sprite size** (KC: "larger"): `.plot-icon.rock { font-size: var(--icon-plot-glyph); }` (was × .65), so 46px on a phone tile and about 68px at 1440. The pebbles sit around it, and the tag is untouched | [390](mockups/b17-rocks-a2-phone.png) | [1440](mockups/b17-rocks-a2-desktop.png) |
**Decided: A with the larger rock (KC, #61).** B was not chosen (it read as one rock with crumbs).
- **CSS:** [b17-rocks-a.css](mockups/b17-rocks-a.css), including the rock size line (one background stack on `.plot.locked.clear`, so a reskin is one
  image). Pebbles scale with the tile (`--pebble: calc(var(--icon-plot) * .1)`), so desktop's bigger tiles get bigger
  pebbles. Edge: 2px dashed `--color-soil-dark` (dashed = "not ready to plant", as before), `--shadow-plot`. Hover:
  brightness 1.05 (soil, not grass). The `Clear · 25 🪙` tag, the 🪨 and the tap behaviour are unchanged.
- **New token:** `--color-pebble: #C8B9A3` (warm stone; decoration only, 2.8:1 on soil-empty, never carries meaning).
- **Not colour alone:** the 🪨, the pebbles' shape and the `Clear` tag say it; soil vs grass is extra.
- **Colour blindness:** pebble (light) on soil (dark) is a value contrast; it reads in every simulation, as the soil does.
- **Held plot (D64), building plot (🛠️) and the fenced land:** unchanged.

## Discussion

## Decision
**KC, 2026-12-10:** #60, the keep mark is **Q2** (B was built and turned down as too loud; A, Q1 and Q3 not chosen). #61, rocky plots are **A with a larger centre rock** (B not chosen). #163 is a fix (after-screenshot above, D88).
