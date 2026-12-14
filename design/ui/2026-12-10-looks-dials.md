# Looks dials: an art-cost read (#92 round 2)

**Date:** 2026-12-10 · **Author:** Arthur · **For:** KC's pick on [plant friends R2.1–R2.2](../proposals/2026-12-10-plant-friends.md#round-2-looks-a-spend-currency-and-reveal-pacing-2026-12-10)
**Status:** a read, not a proposal. Nothing here is decided.

## How our art draws a friend today
`PlantFace` → `PlantArt`: one small SVG per kind (32×32 viewBox, sprout and grown), made of a few ellipses and paths.
The body gets `--plant-tint` (one CSS colour), leaves are always `--color-primary`, every shape has a 1.5 ink outline.
The hybrid's two-tone "Dipped" look already **clips a second tone to the body lobes** with a `clipPath`: that is
exactly how patterns would work. Sizes: 64px in the Meadow (`--meadow-art`), 36–40px on packets and pickers.
There are **no drawn faces** yet: the sprite is the face. So the "faces must fit each body" cost is still in the future.

## Each dial, and what it costs
| Dial | How it's drawn | Cost |
|---|---|---|
| **Colour** (16 hues) | Already built: `--plant-tint`. Swap the HSB roll for 16 named tokens (`--hue-plum`…) in `theme.css`, each checked against soil and surface. | **Cheap** |
| **Pattern** (6) | One SVG mask per pattern (circles, bands, blobs), drawn once in the 32-unit box and clipped to any kind's body, like Dipped. Works on every kind and every future shape for free. | **Cheap–medium** (6 small masks; sizing them to read at 36px is the work) |
| **Pattern colour** | A second tint on the mask. Free to draw; the cost is the contrast rule below. | **Cheap** |
| **Leaves** (~12) | Swap the `art-leaf` group. Needs one anchor point per kind (the pumpkin has a stem, not a tuft). | **Medium** (~12 tufts, shared across kinds) |
| **Shape** (4–6 per kind) | A new body per kind per stage; anchors for leaves move; later faces and bounces multiply by it. | **Expensive** (kinds × shapes × 2 stages, and grows with every kind) |
| **Folk forms** | A bespoke sprite each (sprout + grown), but still wearing the player's colour and pattern, so it stays *their* friend. | **About one kind's art each** |
| **L2 part rig** | Anchor slots per part (head, arms, feet, tail) on every body, every part drawn to fit every slot. | **Big**; also the cute risk (parts must stay plant parts: tendrils, tassels, roots, never limbs) |

## Are 16 hues readable and accessible?
- **Readable at 64px, mostly; tight at 36px.** Wheel neighbours (coral vs tomato, teal vs sky) blur at packet size.
  I'd pin the 16 across **light and deep** values, not one ring of hues, so neighbours differ in lightness too.
- **Not colour-blind safe on hue alone.** Under red-green colour blindness (the common kind), red, orange, olive and
  green fold into a few browns and yellows: 16 hues read as about 8. So **the name must be in words** wherever looks
  matter ("Plum, butter spots"), and "matching parents step one neighbour" must say the neighbour's name, never ask
  the player to see the wheel.
- **Pattern carries meaning; colour doesn't.** Spots vs stripes is a shape, safe for everyone. That's another reason
  pattern belongs in slice 1.
- **Pattern colour needs a lightness rule, not a hue rule (L6).** Hue distance can vanish for a colour-blind player.
  Rule: the pattern keeps its hue name, but the art sets its lightness to **at least 3:1 against the body** (pale spots
  on a deep body, deep spots on a pale one). The rules never see it; the art guarantees it.
- **Speckles vs spots** merge at 36px. Swap speckles for **dipped** (already built) or **blush**.

## Two folk forms, in words
- **Pup gourd:** a round pumpkin body, slightly squat. Its two leaves hang down either side like soft ears, and a
  curly vine at the back ends in a loop that wags (a 2° sway, off under reduced motion). Still a pumpkin: ribs, stem.
- **Bunny radish:** a round root with two tall upright leaves for ears and a little white root-tail tuft at the
  bottom. A hop on harvest instead of the usual pop. Real-plant root: radishes do grow round with paired leaves.

## Recommendation
Go with **Desireé's slice: colour, pattern, pattern colour**. All three are cheap in our art (one is already built;
patterns reuse the Dipped clip). With three changes: (1) 16 hues as named tokens spread in lightness, always named in
words; (2) pattern colour is auto-contrasted to 3:1; (3) speckles swapped for dipped. **Leaves next** (medium, shared).
**Shape last**, and only after faces exist, since it multiplies every later art job. Two folk forms are affordable for
the POC; the L2 part rig is not yet.
