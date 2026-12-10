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

## #165 · The keep mark: drawn, one mark everywhere (two looks for KC, question #60)
KC: "off center in the circle … covering too much of the seed packet. Not sure smaller is the right solution". The
emoji can't be centred in a disc (its side bearing), so **both looks draw the heart** (inline SVG, one path, below) and
both use it everywhere: seed packets, line packets, the seedling packet and the seed card's inline note (D103).
| | Look | Phone | Desktop | Pros | Cons |
|---|---|---|---|---|---|
| A | **Corner stamp:** a rose triangle filling the packet's top-left corner (`--keep-stamp` 30px, inside the border), a cream heart in it; inline: a 20px rose rounded square with the cream heart | [390](mockups/b17-keep-a-phone.png) | [1440](mockups/b17-keep-a-desktop.png) | Nothing hangs off the packet; feels like a printed seed-packet corner | The heart ends up small (KC's "not smaller"); wide sprites (🫜, 🎃) still reach into the corner; on rose packets (line, seedling) the corner merges with the border |
| **B** (rec.) | **The heart is the mark:** a rose heart with an ink edge, no disc (`--keep-heart` 22px), sitting on the packet's top edge, centred, 70% above it like a seal; inline: the same heart at 22px | [390](mockups/b17-keep-b-phone.png) | [1440](mockups/b17-keep-b-desktop.png) | Centred by construction; the same size as today but ~40% less area (no disc); the heart reads at a glance; clear of the ×N badge (top-right) and the neighbour | Overhangs 15px above the packet (the tray row gap is 14px: fine, as today's disc) |
**Recommendation: B.** Path (viewBox `0 0 24 22`):
`M12 20.5 C 5.5 15.5 1.5 11.6 1.5 7.2 C 1.5 3.9 4 1.5 7.1 1.5 C 9.2 1.5 11 2.7 12 4.4 C 13 2.7 14.8 1.5 16.9 1.5 C 20 1.5 22.5 3.9 22.5 7.2 C 22.5 11.6 18.5 15.5 12 20.5 Z`.
B: fill `--color-friend`, stroke `--color-outline` 1.6. CSS for both in [hatch-spec.css](mockups/hatch-spec.css) §9
(scoped `[data-keep]` until KC picks; the chosen one loses the scope). `KeepMark` renders the SVG instead of the 💛; still
`aria-hidden` (the packet label says ", can be kept"). Rose heart on an accent-soft packet 4.9:1, on surface 5.7:1, ink edge 12.7:1 (UI shape ✓).
**Note:** the `💛 Keep this radish` button and the voice keep their emoji (a word sits beside them); the icon table says
"drawn heart on packets and the keep note, 💛 elsewhere".

## #164 / D110 · Rocky plots: the bed's soil with rocks on it
**Direction (D110):** not gray (it says disabled); soil, the big 🪨, scattered pebbles. The fenced More land stays green
and striped (that one *is* locked), so the two stop looking alike.
| | Look | Phone | Desktop |
|---|---|---|---|
| Before | grass-dark, dashed wood edge: reads as grass, like the locked land beside it | [390](mockups/b17-rocks-before-phone.png) | [1440](mockups/b17-rocks-before-desktop.png) |
| **A** (rec.) | **Pebbles all over:** plain untilled soil (`--color-soil-empty`, no furrows: that's how it differs from an empty plot), 7 pebbles of different sizes scattered around the big 🪨, each with a soil-dark under-edge | [390](mockups/b17-rocks-a-phone.png) | [1440](mockups/b17-rocks-a-desktop.png) |
| B | **A pile:** the same soil with a darker patch under the rock and 5 pebbles heaped at its foot | [390](mockups/b17-rocks-b-phone.png) | [1440](mockups/b17-rocks-b-desktop.png) |
**Recommendation: A**: it's KC's "covered in rocks in a fun way"; B is tidier but reads as one rock with crumbs.
- **CSS:** [b17-rocks-a.css](mockups/b17-rocks-a.css) (one background stack on `.plot.locked.clear`, so a reskin is one
  image). Pebbles scale with the tile (`--pebble: calc(var(--icon-plot) * .1)`), so desktop's bigger tiles get bigger
  pebbles. Edge: 2px dashed `--color-soil-dark` (dashed = "not ready to plant", as before), `--shadow-plot`. Hover:
  brightness 1.05 (soil, not grass). The `Clear · 25 🪙` tag, the 🪨 and the tap behaviour are unchanged.
- **New token:** `--color-pebble: #C8B9A3` (warm stone; decoration only, 2.8:1 on soil-empty, never carries meaning).
- **Not colour alone:** the 🪨, the pebbles' shape and the `Clear` tag say it; soil vs grass is extra.
- **Colour blindness:** pebble (light) on soil (dark) is a value contrast; it reads in every simulation, as the soil does.
- **Held plot (D64), building plot (🛠️) and the fenced land:** unchanged.

## Discussion

## Decision
Pending: #60 (A or B for the keep mark) and the rocky look are KC's picks; #163 is a fix (after-screenshot above, D88).
