# Looks slice: the art spec (hue names, pattern masks, the 3:1 rule, nursery spots)

**Date:** 2026-12-10 · **Author:** Arthur · **For:** Devin ([brief](../briefs/2026-12-10-looks-slice.md), D182–D183)
**Builds on:** [looks dials art read](2026-12-10-looks-dials.md) · **Mockup:** [looks-slice.html](mockups/looks-slice.html),
[phone](mockups/looks-slice-phone.png), [desktop](mockups/looks-slice-desktop.png)
**Status:** spec for an approved brief. No options here; the choices are small and inside the brief. Names are
`[PLACEHOLDER: names last]`.

**The feel:** a patterned friend should look *painted*, like a folk-art gourd: bold, flat marks inside the ink
outline, never a texture or gradient. Every look is said in words too, so nobody has to read colour.

## 1. The 16 colour names

The colour is not snapped. Its **name** is the entry whose centre hue is nearest on the wheel (circular distance on
`hue`, 0–359). A tie goes to the entry listed first (so 8° is Poppy and 345° is Poppy). Saturation and brightness don't
change the name. The reference colour is for the style guide, the unit test (§3) and this page; the game never draws it.

| # | Name | Centre hue | Covers | Reference (H/S/B) | Hex |
|---|---|---|---|---|---|
| 1 | Poppy | 0 | 345–8 | 0 / 75 / 80 | `#CC3333` |
| 2 | Persimmon | 16 | 8–23 | 16 / 80 / 78 | `#C75228` |
| 3 | Apricot | 30 | 23–36 | 30 / 55 / 95 | `#F2B06D` |
| 4 | Marigold | 42 | 36–48 | 42 / 85 / 85 | `#D9A121` |
| 5 | Butter | 54 | 48–61 | 54 / 50 / 98 | `#FAED7D` |
| 6 | Pear | 68 | 61–79 | 68 / 70 / 75 | `#ADBF39` |
| 7 | Pea | 90 | 79–105 | 90 / 55 / 78 | `#90C75A` |
| 8 | Clover | 120 | 105–135 | 120 / 60 / 55 | `#388C38` |
| 9 | Mint | 150 | 135–162 | 150 / 35 / 88 | `#92E0B9` |
| 10 | Teal | 175 | 163–186 | 175 / 75 / 55 | `#238C83` |
| 11 | Sky | 198 | 187–210 | 198 / 40 / 92 | `#8DCEEB` |
| 12 | Cornflower | 222 | 210–235 | 222 / 70 / 78 | `#3C65C7` |
| 13 | Indigo | 248 | 235–260 | 248 / 65 / 50 | `#382D80` |
| 14 | Violet | 272 | 260–284 | 272 / 40 / 85 | `#B082D9` |
| 15 | Plum | 296 | 284–313 | 296 / 55 / 45 | `#6F3473` |
| 16 | Raspberry | 330 | 313–345 | 330 / 70 / 70 | `#B33674` |

- Spacing is uneven on purpose: HSB hue packs many visible steps into reds and yellows and few into greens and blues.
- Neighbouring references alternate light and deep, so wheel neighbours differ in lightness too.
- Every reference clears the soil (CIEDE2000 ≥ 15 from `--color-soil` `#7A4E2E`; Persimmon is the closest at 17.5).
- **Where it lands with today's start:** Bramble (2°) Poppy, Biscuit (55°) Butter, Moss (225°) Cornflower, Pip (330°)
  Raspberry. Blends: Bramble × Biscuit ≈ 28° Apricot, Biscuit × Moss ≈ 140° Mint, Bramble × Moss ≈ 294° Plum.
- The table lives in `content.ts` as HSB numbers (like `PLANT_COLOURS`), not in CSS: no new theme tokens.

## 2. The look in words

`{Colour} {kind}` then, if patterned, `, {pattern colour} {pattern}`. The pattern colour is lower case.

| Pattern | Words | Example |
|---|---|---|
| plain | (nothing) | `Plum pumpkin` |
| spots | `{c} spots` | `Plum pumpkin, butter spots` |
| stripes | `{c} stripes` | `Poppy pumpkin, mint stripes` |
| rings | `{c} rings` | `Raspberry radish, sky rings` |
| patches | `{c} patches` | `Butter pumpkin, plum patches` |
| dipped | `dipped in {c}` | `Cornflower pumpkin, dipped in butter` |
| (hybrid) | `{Colour} hybrid` | `Mint hybrid` (no pattern words) |

Shown as text (it's the screen-reader text too; the SVG stays `aria-hidden`):
- **Friend card** (FriendDetails): under the title, `--text-sm`, weight 700, `--color-text`.
- **Nursery spot, opened:** a label under the art (§5).
- **Seedling card and tray seed** (SeedlingCard, SeedInfo, the packet's accessible name): the look words are the
  sub line, before the parents (`Plum pumpkin, butter spots · Bramble × Moss`).
- **Lineage line**, if built: under the look line, `--text-sm`, weight 600, `--color-text-muted` (6.15:1 on
  `--color-surface`). Words are Desmond's.

## 3. Pattern colour: the 3:1 rule

The rules store the pattern colour as a full `PlantColour` (the paint-mix of the parents' pattern colours; a plain
parent counts its body colour). The art never draws it raw; it draws `patternInk(body, pattern)`:

```
lum(c)        = WCAG relative luminance of plantRgb(c)
ratio(a, b)   = (max(lum a, lum b) + 0.05) / (min(lum a, lum b) + 0.05)
patternInk(body, p):
  if ratio(p, body) >= 3: return p                       // already reads: keep it as bred
  if lum(body) >= 0.18:                                  // a light body: go deeper
    lower p.brightness by 2 (floor 0) until ratio >= 3
  else:                                                  // a deep body: go paler
    set p.brightness = 100, then lower p.saturation by 2 (floor 0) until ratio >= 3
  return p                                               // hue never changes, so the name never changes
```

- It always ends at ≥ 3:1: at 0.18 black gives 4.6:1 and white 4.56:1.
- Put it beside `plantRgb` in `src/game/colourDistance.ts` (pure, testable), with `lum` and `ratio`.
- **Unit test:** over all 16 × 16 reference pairs from §1, `ratio(patternInk(body, p), body) >= 3` (my check: the
  minimum is 3.00, 202 of 256 pairs adjusted). A random sweep of 200,000 pairs (brightness 25–90) also never fell under 3.
- Examples: Butter body, plum pattern → kept, `#6F3473`. Cornflower body, butter → kept, `#FAED7D`. Poppy body,
  persimmon → paled to 16/38/100 `#FFB89E`. Mint body, sky → deepened to 198/40/54 `#53798A`.
- The name uses the stored hue (unchanged by the rule), so "butter spots" are always butter-named.
- **Starters' patterns** (the brief's, with one change): Biscuit's spots deep plum `{296, 55, 45}`; Moss's stripes
  pale butter `{54, 35, 98}` (5.02:1 on Moss). "Cream" isn't one of the 16 names; at hue 42 it would read
  "marigold stripes", so I moved it to butter. Desmond may change both.

## 4. The six pattern masks

**How it draws** (generalises today's `Dipped`). Each sprite gets a body table, and the pattern sits between the
body's fill and its outline:

1. what's under the body today (pumpkin's stem; the radish's leaf tuft; a sprout's two leaves)
2. the body shapes, `class="art-body"` (fill `--plant-tint`, ink outline, as now)
3. `<clipPath id=…>` holding the same body shapes (the union clips), then `<g class="art-pattern" clip-path=…>` with
   the mask's shapes
4. the body shapes again, `class="art-line"` (fill none, ink stroke), so ribs and outline sit on top of the marks

New CSS (style.css, next to the `.plant-art` rules):
```css
.plant-art .art-pattern > * { fill: var(--pattern-tint); stroke: none; }
.plant-art .art-pattern > .ring { fill: none; stroke: var(--pattern-tint); stroke-width: 2.2; }
.plant-art .art-line { fill: none; }
```
`--pattern-tint` is set inline next to `--plant-tint` (from `cssColour(patternInk(...))`). Plain draws nothing in
steps 3–4. **The hybrid never gets a pattern** (its built two-tone stays as is).

**Body table** (32-unit viewBox; `box` = [x0, y0, x1, y1]; masks use `cx, cy` = `centre`):

| Kind, stage | Body shapes (today's) | box | centre |
|---|---|---|---|
| pumpkin, grown | the 3 lobe ellipses | 3, 9.5, 29, 28.5 | 16, 19 |
| pumpkin, sprout | ellipse 16,24 r 6×4.5 | 10, 19.5, 22, 28.5 | 16, 24 |
| radish, grown | the root path | 7.5, 12, 24.5, 25 (bulb, tail left out) | 16, 18.5 |
| radish, sprout | the peeking root path | 10, 22.5, 22, 27 | 16, 25 |

**The masks** (sizes are fixed units so they read at 36px; positions come from the centre, so one mask fits every
body, and a sprout simply shows a window of it):

| Pattern | Shapes | Reads as |
|---|---|---|
| plain | none | |
| spots | circles r 2.1 on a staggered grid: rows `k` = −2…2 at `cy + 6k`; columns `j` = −3…3 at `cx + 7j`, shifted +3.5 on odd rows | 5–7 dots on a pumpkin, 3–4 on a radish |
| stripes | 6 vertical rects, width 2.4, full height (y 0–32), centred at `cx` ± 2.75, ± 8.25, ± 13.75 | melon bands; none sits on a pumpkin rib (ribs at x ≈ 10 and 22) |
| rings | 2 circles `class="ring"` at (`cx`, `cy`), r 3.6 and 8.6, stroke 2.2, no fill | a bullseye; open centre tells it from a spot |
| patches | 5 ellipses: (`cx`−6, `cy`−4.5) 4.6×3.6 rotated −20°; (`cx`−3.6, `cy`−6) 2.6×2.2; (`cx`+6.5, `cy`+1.5) 4.2×5 rotated 15°; (`cx`+4.2, `cy`+5) 2.4×2.2; (`cx`−3, `cy`+7.5) 3.2×2.4 | three big calico blobs, off-centre |
| dipped | one path: everything **above** a wave at `split = y0 + (y1 − y0) × 0.42`: `M0 {split} q 2 2.2 4 0 t 4 0 …(8 times) V0 H0 Z` | the top dipped in paint |

- **Dipped goes on the top, not the bottom.** The hybrid's Dipped is the *bottom* in a pale tone of its own colour;
  a bottom-dipped radish would be a hybrid look-alike. A top-dipped body in a 3:1 colour can't be mistaken for it
  (mockup, last two rows).
- All mask shapes are exact geometry; the exact JS is in the mockup's `mask()` function, which Devin can lift as is.

## 5. The nursery with 2–4 spots

The single busy clearing becomes a **nursery row**: the `🌱 Nursery` sign once at its top-left (as built), spots in a
grid under it. Each spot is today's clearing look shrunk to a cell: the sunny oval
(`radial-gradient(closest-side, var(--color-accent-soft), transparent)`), the soil dimple, art bottom-aligned.

| | Phone and tablet (< 1200px) | Desktop (1200px+) |
|---|---|---|
| Columns | 2 (3 spots: 2 + 1, the 3rd left-aligned under the 1st; 4 spots: 2 × 2) | 4 in one row |
| Spot min-height | 156px | 176px (art is 80px there) |
| Gap | `--space-4` | `--space-4` |
| Padding | 26px top (room for the New mark), `--space-2` sides, `--space-3` bottom | same |

Spots keep their order; a new pairing takes the first free spot. The nursery always shows: the open spots, plus
**only the next** spot that's not open yet (none once all 4 are open).

**The four looks** (all existing tokens; text contrast in brackets):

| Spot | Looks like | Words | Interactive |
|---|---|---|---|
| **Free** (open, empty) | the sunny oval and an empty soil dimple (52 × 12, `--color-soil`, as `.hatch-art::after`) | `Free` pill: `--text-xs` 700, `--color-text-muted` on `--color-surface`, `--border-hair` (6.15:1) | No (a `div`; pairing still starts from a friend) |
| **Not open yet** | no sunny oval; a 2px dashed `--color-grass-dark` oval outline; the dimple in `--color-grass-dark` with a 1.5px dashed `--color-border-strong` edge | `Opens after N more pairings` (`pairing` at 1), `--text-xs` 700, `--color-text-muted` on `--color-surface-sunken`, `--radius-pill`, max-width 120px, may wrap to 2 lines (5.10:1) | No |
| **Closed seed** (pairing) | as built: the seed in its dimple | `Bramble × Moss` pill over `Opens in 40s` chip, **stacked** (one row is too wide for a cell) | Yes, as built |
| **Opened** (seedling waiting) | as built: the seedling in its shell and flowers, now with its pattern | the look label (`--text-xs` 700, `--color-surface`, `--border-hair`, `--radius-sm`, centred, up to 2 lines), then the `Bramble × Moss` pill | Yes, as built |

- The dashed outline (1.24:1 on grass) is decoration only; the words carry the meaning, so this isn't a contrast fail.
- Focus, hover and pressed on the busy spots: exactly as `button.meadow-clearing` today, per spot. Each busy spot
  stays a ≥ 44px target (it's the whole cell).
- **A spot opens:** the toast `🌱 A new nursery spot!` (the existing ok toast); the spot gets the `New` mark
  (`.new-mark`, centred at its top) until a pairing lands in it; the spot pops once, scale .85 → 1 over `--dur-pop`
  with `--ease-bounce`. Reduced motion: no pop, a fade-in over `--dur-base`. The next not-yet-open spot appears behind
  it with no motion.
- Screen readers: a free spot reads `Nursery: free spot`; a waiting one `Nursery: opens after 2 more pairings`.
- The bee (bee-path spec) flies to the spot of the pairing it serves. One bee per pairing is fine (same size, route
  and reduced-motion rest as today); if that's costly, one bee serving the newest pairing is fine for the POC.

**Tap counts (unchanged from today):** start a pairing: friend → Pollinate → partner (3). Take a seedling: spot →
Take the seedling (2). See a seedling's look: 0 (it's on the spot). What's tucked away: the parents' details stay on
the card, not the spot.

## 6. Tokens for `src/theme.css` (no new hex)

To add with the build (I'll mirror them in the style guide when the slice lands):
```css
--nursery-spot-min-h: 156px;   /* a nursery spot (Looks slice); 176px at 1200px+ */
--nursery-cols: 2;             /* 4 at 1200px+ */
--nursery-later-ring: var(--color-grass-dark); /* the not-yet-open spot's dashed oval (decoration) */
```
`--pattern-tint` is per sprite (inline, like `--plant-tint`), not a theme token.

## 7. What I'll check on the spot-check

Patterns at 36px (packets, tray) and 64/80px (Meadow); spots vs rings vs patches distinct at 36px; top-dipped never
reads as the hybrid; look words everywhere the brief lists; the 2/3/4-spot grid at 390px and 1280px; reduced motion.
Known soft spot from the mockup: the radish body is narrow, so its patterns are small at 36px. They still read in the
mockup; if they don't in the build, I'll scale the radish's mask 1.15× around its centre rather than change the rule.
