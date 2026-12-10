# The ripening 🎁 corner mark reads as "on its way" (#176)

**Date:** 2026-12-10 · **By:** artist · **For:** developer, after test 2 merged (`style.css`, `GiftMark.tsx`) · **Lean:** the PM's (KC
can override) · **Feedback:** [#176](2026-12-09-kc-feedback-l3.md) ("Gift icon on a rooted plant makes it seem like a gift is
ready to get before it has a progress on it")

| Before (~0%) | After (~0%) |
|---|---|
| ![before phone](mockups/b18-gift-before-phone.png) | ![after phone](mockups/b18-gift-after-phone.png) |
| ![before desktop](mockups/b18-gift-before-desktop.png) | ![after desktop](mockups/b18-gift-after-desktop.png) |

**Spec.** While a kept plant's gift ripens, the 🎁 in the tile's top-right corner mark is **grey**: the glyph sits in its
own `<span class="gift-glyph" aria-hidden="true">` inside `.gift-mark` and takes `filter: var(--icon-waiting-filter)`
(`grayscale(1)`, the same treatment as the unwatered petal mark). The disc, the ink hairline and the **rose progress ring
stay in full colour**, so the only colour on the mark is how far it has come. Full colour belongs to the ripe state, the
sunflower `✓ Gift` pip that replaces the mark (D92). The filter goes on the inner span, not on `.gift-mark`, which would
grey the ring too. The mark's `role="img"` and `aria-label` stay on the outer span, so screen readers hear the same as
today. No motion: the colour doesn't fade in as it ripens. The pip's arrival is the change, and a slow fade would make
"almost ripe" look ripe again. **Meadow spot chip** (dashed `🎁 1h 10m`, checked as asked): its dashed edge and time
already say "waiting", and a ripe Meadow gift shows the currency (`🍯 ×16`), never 🎁. So a grey 🎁 there would add a
second meaning for nothing. It stays as it is, and so does the details chip (words, D113 icons). **Contrast:** the ring is
the UI shape, unchanged (rose on surface 5.7:1, track 4.5:1). The grey present keeps its dark outline and ribbon, and the
label carries the meaning. **Colour blindness:** better than before, because ripe vs ripening is now grey vs colour *and*
disc vs `✓ Gift` pip. Token: `--icon-waiting-filter` (new, `src/theme.css`). The petal mark can switch its literal
`grayscale(1)` to it in the same change.

## Decision
PM lean taken as the spec (2026-12-10). KC can override.
