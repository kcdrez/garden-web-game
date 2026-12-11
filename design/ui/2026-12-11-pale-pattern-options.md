# Pale pattern colours on light bodies: options

**Date:** 2026-12-11 · **Author:** Arthur · **For:** KC (backlog "Now": pale patterns turn olive, checked 2026-12-11)
**Builds on:** [looks-slice spec §3](2026-12-10-looks-slice-spec.md#3-pattern-colour-the-31-rule),
[looks dials](2026-12-10-looks-dials.md), [spot-check polish #2](2026-12-10-looks-slice-spotcheck.md)
**Mockup:** [pale-pattern-options.html](mockups/pale-pattern-options.html) → [png](mockups/pale-pattern-options.png)
**Status:** options. KC decides.

## The problem (what the player sees)
Moss's pale butter stripes, passed on to a Biscuit × Moss child, are drawn **olive-grey `#666242`** on its bright mint
body. The card says "butter stripes" and the paint says olive. The stripes read, but the name and the colour disagree,
and it looks muddy, not painted. This comes from my rule (spec §3), not from Devin's build.

## What the code does
`patternInk(body, pattern)` in `src/game/colourDistance.ts` (drawn by `tints()` in `src/ui/PlantArt.tsx`):
if the pattern is under 3:1 on the body, then **on a body with luminance ≥ 0.18 it lowers HSB brightness by 2** until
3:1, else it goes to brightness 100 and drains saturation. The hue and saturation stay fixed while brightness drops.

## What actually goes wrong (computed, all 16 × 16 reference pairs from spec §1)
I ran the real rule over the 256 reference pairs (my scratch script copies `patternInk` exactly). 202 pairs get
adjusted, 146 of them on "light" bodies. Two separate faults:

1. **Pale on truly light bodies goes olive or brown.** A pale colour on a light body has nowhere to go but deep, and
   dark yellow *is* olive. Brightness-only darkening also keeps saturation fixed, so chroma collapses: Butter → olive
   (`#7A743D`), Apricot → mud brown (`#825E3B`), Mint → grey-green (`#426654`), Sky → slate (`#4D7080`). By OKLCH hue
   and lightness, 19 pairs land in olive; 42 land dull or near-black (chroma < 0.06, L < 0.6).
2. **Mid bodies just over the 0.18 cliff go near-black (the worst cases, and a surprise).** Persimmon (lum 0.183),
   Clover (0.199) and Teal (0.208) count as "light", so a pale mint, sky or apricot pattern is pushed almost to black
   (`#1E2E26`, ΔE 67 from its name). Going *paler* would have reached 3:1 with a tiny change: pale mint on Persimmon is
   already 2.91:1. **The rule picks the direction by the body, not by which way is shorter.**

The faults hit these bodies: Butter, Mint, Sky, Apricot, Pea, Pear, Marigold, Violet (fault 1); Persimmon, Clover,
Teal (fault 2). Deep bodies (Poppy, Cornflower, Indigo, Plum, Raspberry) are fine: their patterns go pale, which keeps
the hue's character.

### Worst cases, before and after (hex; contrast on the body in brackets)

| Body | Pattern as bred | Now (spec §3) | A: short way + own deep shade | B / C: as bred + edge |
|---|---|---|---|---|
| Mint, live Biscuit × Moss `#35D46A` | butter `#FAF1A2` (1.69) | `#666242` olive-grey (3.18) | `#7A5D12` bronze (3.17) | `#FAF1A2` + ink edge (7.93) |
| Mint `#92E0B9` | butter `#FAED7D` (1.29) | `#7A743D` olive (3.09) | `#946E0F` mustard (3.02) | `#FAED7D` + ink edge (9.99) |
| Marigold `#D9A121` | butter `#FAED7D` (1.93) | `#5C572E` olive (3.17) | `#70540B` bronze (3.06) | `#FAED7D` + ink edge (6.67) |
| Violet `#B082D9` | butter `#FAED7D` (2.48) | `#4D4926` dark olive (3.07) | `#5C4409` dark bronze (3.08) | `#FAED7D` + ink edge (5.18) |
| Butter `#FAED7D` | apricot `#F2B06D` (1.56) | `#AB7C4D` mud (3.05) | `#BA722B` terracotta (3.16) | `#F2B06D` + ink edge (12.85) |
| Sky `#8DCEEB` | mint `#92E0B9` (1.12) | `#4C7561` grey-green (3.02) | `#1F7A4D` jade (3.08) | `#92E0B9` + ink edge (8.94) |
| Persimmon `#C75228` | mint `#92E0B9` (2.91) | `#1E2E26` near-black (3.17) | `#A6FFD2` pale mint (3.83) | B: same as A · C: `#92E0B9` + ink edge (3.43) |
| Clover `#388C38` | sky `#8DCEEB` (2.44) | `#223138` near-black (3.18) | `#A3E3FF` pale sky (3.01) | B: same as A · C: `#8DCEEB` + ink edge (3.66) |
| Teal `#238C83` | apricot `#F2B06D` (2.18) | `#402E1D` near-black (3.17) | `#FFD7B0` pale apricot (3.03) | B: same as A · C: `#F2B06D` + ink edge (3.79) |

Ink edge = `--color-outline` `#2A2320`; C's edge on deep bodies = `--color-surface` `#FFF8EC`. No new hex.

**Summary over all 256 pairs:**

| | Mean ΔE from bred | Max ΔE | Olive | Dull / near-black | Min contrast |
|---|---|---|---|---|---|
| Now | 26.2 | 67.5 | 19 | 42 | 3.00 |
| A | 20.2 | 54.8 | 8 | 2 | 3.00 |
| B | 0 for 101 edged pairs; the rest as A's paler path | 11 (paler path) | 0 | 0 | edge ≥ 5.18 |
| C | 0 (always as bred) | 0 | 0 | 0 | edge ≥ 3.43 |

A random sweep of 100,000 pairs (body brightness 25–90) also never fell under 3:1 for A, and B's edge never under 5.15:1.

## Option A: short way, and darken toward the hue's own deep shade (small)
Rule-only change in `patternInk`:
1. **Take the short way.** Try both directions. Keep whichever reaches 3:1 with the smaller change (CIEDE2000 from the
   bred colour, `colourDistance` already exists). This alone fixes the near-black rows.
2. **When it must go deep, go jewel-deep, not grey.** Each step: brightness −2, saturation +2 (cap 90), and a yellow
   (hue 44–80) bends 1° toward amber (floor 43). Butter becomes mustard/bronze, mint becomes jade, sky becomes deep
   teal-blue. The stored hue (and so the name) never changes.

- **Pros:** no art change and no new look; fixes the worst cases fully; cuts olive 19 → 8 and dull 42 → 2; the unit
  test from spec §3 still holds as is.
- **Cons:** **doesn't fix the reported case.** Dark butter can't look like butter: olive becomes bronze. It's warmer
  and cleaner, but "butter stripes" still look brown on a mint pumpkin. The hue bend is a small special case for yellows.
- **Cost:** art none. Dev small (one function, two extra test cases). **Size: small.**

## Option B: short way, and an ink edge instead of going deep (medium; my recommendation)
The pattern is **never darkened**. The rule becomes:
1. Reads at 3:1 → draw as bred (as now).
2. Else, if going paler reaches 3:1 → paler (A's short way; the Persimmon/Clover/Teal rows).
3. Else (a pale pattern on a light body) → **draw it as bred and give each mark a thin ink edge**, the same ink the
   body's outline uses. The 3:1 lives in the edge (WCAG 1.4.11 asks for the shape's boundary to contrast; it does, at
   5.18:1 or more), and the fill keeps its true colour.

How it draws: `patternInk` returns `{ colour, edged }`. An edged sprite gets `class="edged"`:
```css
.plant-art.edged .art-pattern > *:not(.ring) { stroke: var(--color-outline); stroke-width: 1.6; paint-order: stroke; }
.plant-art .art-pattern > .ring-edge { fill: none; stroke: var(--color-outline); stroke-width: 3.8; }
```
(rings get a wider ink ring drawn under each pale ring; the clip trims anything outside the body).

- **Pros:** the name and the colour always agree; butter stripes on mint look like butter. It fits the feel: painted
  marks **inked like the body**, the folk-art look from spec §4. Zero olive, zero mud. Deep bodies and patterns that
  already read look exactly as today.
- **Cons:** two looks for marks (edged on light bodies, plain elsewhere). 101 of 256 pairs are edged, so it's common,
  not rare. Edged spots at 36px get busy (see the mockup's packet column); edged rings read as double lines at 64px,
  still distinct from spots. Low-vision players see mostly the inked shapes on pale-on-light, not the hue (the words
  carry the hue, as everywhere).
- **Cost:** art small (edge weight checked at 36px; I'd raise spot radius 2.1 → 2.4 on edged sprites if the build
  looks clogged). Dev small–medium (return type, a class, the ring duplicate, tests: every edged pair's body vs ink
  ≥ 3:1). **Size: small–medium.**

## Option C (bold): every mark inked, colour always as bred
Drop the colour maths entirely. Every pattern is drawn exactly as bred, and **every** mark gets an edge: ink on bodies
with luminance ≥ 0.18, cream `#FFF8EC` below. The edge always clears 3:1 (≥ 3.43 ink, ≥ 4.86 cream; sweep ≥ 3.38).

- **Pros:** one consistent "stamped and inked" style; names and colours always agree; `patternInk` shrinks to a
  one-line edge pick; no search loop, nothing to tune later.
- **Cons:** busiest look. Cream edges on deep bodies read as stickers (the Cornflower row in the mockup) and fight the
  cozy, soft feel. Patterns that already read fine today get an edge they don't need. Spots at 36px are crowded on
  every friend, not just some.
- **Cost:** art medium (rework mask sizes for edges everywhere, recheck the hybrid look-alike and top-dipped). Dev small.
  **Size: medium.**

## Recommendation
**B.** It fixes the thing KC saw (butter stays butter), removes the near-black cases for free, and keeps every friend
that looks good today exactly as it is. A is the fallback if KC dislikes edged marks: it's cheaper and makes the mud
cleaner, but olive just becomes bronze. C is the bold one; I'd only take it if KC wants the inked style everywhere as a
deliberate look.

Either A or B fixes a real rule bug (direction by body instead of the short way); I'd do that part whatever KC picks.
Spec §3 and its unit test get updated with whichever is chosen.

## Discussion

## Decision
Pending.
