# Spot-check: corn body (first-friend slice) and the Meadow hide build

**Date:** 2026-12-11 · **Author:** Arthur · **Builds:** `5bbfac8` (corn, [brief](../briefs/2026-12-11-first-friend-slice.md)
item 9, D208) and `3bda3c0` (hide build, D185) · **Checked on:** meadow-dev at :4176, fresh saves in a throwaway
browser, phone 390×844 and desktop 1280×800. Walked: first choice → Bramble's seed → keep → plant → name → leaves →
flower-ready; Meadow, Well and Garden on both sizes. Art is parked until sprites (D184), so this lists real problems
and polish only. Screenshots stayed in scratch, not the repo.

## 1. The corn body

**Style guide fit: yes.** Ink outline (`--color-outline`), husks in `--color-primary`, tassel in `--color-wood`, the
tint and pattern layers in the order the Looks spec §4 sets (body, clipped pattern, outline on top). No raw hex, no new
tokens. The 3:1 pattern rule is untouched (`patternInk`), and spots clip cleanly to the cob: about seven spots in a
staggered column, which reads well (almost like kernels).

**Light and pale bodies: fine.** I rendered the cob at sprout, leaves and grown for the three elders plus pale butter,
near-white, pale sky, the Mint and Apricot blends, Clover, Plum and deep Indigo, on the meadow green, the pink detail
card and the soil. The ink outline carries every one; nothing vanishes into a background. Clover (green) corn sits
against green husks but the outline keeps them apart and Clover is much deeper than the husks. Spotted versions all
clear 3:1 against the body.

**Does it read as corn? Not yet, and this is the one thing I'd fix before art.** The cob is a smooth ellipse with the
husks drawn *behind* it and a dark wood "crown" on top, so:
- **Grown (in the Meadow):** red reads as a beet or pine cone, blue as an eggplant or a bird. Only yellow says corn.
- **Leaves (on the bed):** the cob between two husks reads as a **closed tulip bud**. With the "🌸 Flower in…" step
  under it, it looks like a flower.
- **Sprout (on the bed, 22 px):** a small red egg under two leaves reads as a **radish or a cherry**, and the garden
  already has radishes next to it.

Not blocking (the brief asks only "reads as corn", and the labels say "Poppy corn" everywhere), but cheap to fix:
1. **Kernel lines on top:** three or four short horizontal ink arcs and one vertical centre line inside the cob, drawn
   in the `art-line` layer (as the pumpkin's ribs are) at stroke ~0.75, so they sit over any pattern. This is the cue
   that says corn at every size.
2. **Husks in front:** draw the husk pair after the body, covering the lower third of the cob, so it reads as an ear
   in its wrapper rather than a bud between leaves. The pattern still clips to the cob; the husks just cover part of it.
3. **Tassel lighter:** the `--color-wood` tassel with an ink outline turns into a black crown at 36 px. Thinner strokes
   (or no outline on the tassel) would do; a straw colour can wait for sprites.

## 2. The hide build (D185)

Mostly clean. The tab bar (Well, Garden, Meadow), the desktop rail (Seeds, Well, Meadow), the header (Water, Coins,
builder) and the Well have no gaps, empty rows or leftover honey or Notes words.

**One orphan (a real problem, small): an elder's "More info ▸" opens nothing.** On Bramble, Biscuit or Moss, tapping
More info shows an empty box with a dashed rule under it (`.more-info[data-role="gift-details"]` renders empty). In
`MotherBody.tsx` it holds only the gift details (hidden by `SHOWS.gifts`) and `PerkLine`, which renders nothing for the
elders' personalities on this build. A link that opens nothing feels broken. **Fix:** don't render More info when it has
no content (Devin's call how). A friend's More info (Pip) is fine; it keeps its "seeds later" line.

Not checked: the harvest choice sheet (the bees and Notes uses). The unit tests cover `HIDDEN_USES`, and no crop was
ready in my walk.

## Polish list (non-blocking, in order)

1. Elder More info opens empty (above). Hide it when empty.
2. Corn reads as corn: kernel lines, husks in front, lighter tassel (above).
3. **"Corn spro…"** is cut off on the unnamed-sprout plot label at phone width. Use "Sprout" (the card title can keep
   "Corn sprout") or let the label wrap to two lines.
4. **The elder's line card in a new friend's sheet** ("Bramble: 'Look at that colour…'") has about 24 px of extra
   space above and below its two lines; it should hug its text like the voice bubble above it. The elder's face in it
   is about 20 px, where the corn reads as a strawberry; `--icon-ui` (the size the notes use) would help.
5. **Desktop Meadow:** the three "The gardener's" captions nearly touch at 1280 (about 110 px columns). Allow two lines
   or tighten the caption to `--text-xs`.

Nothing blocks KC's playtest.
