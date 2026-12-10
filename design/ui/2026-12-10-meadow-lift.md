# Meadow lift (#120) and the rest marks (#121)

**Date:** 2026-12-10 · **Owner:** artist · **For:** KC (PM scopes) · **Status:** proposal, KC decides
**Source:** [KC feedback batch 13](2026-12-09-kc-feedback-l3.md) #120, #121 · open question #49 ([open-questions](../open-questions.md)).
**Brief:** none for this one. The PM's read of #120 stands in: rooted plants keep the look they had on the bed (sprite at
size, colour, face, name) so the Meadow reads as a place, not a list. It has to fit 5–10, stay plain enough to redo at the
reskin, and be in place before test 2, because the hatch happens there.
**Mockups:** the real build in a mid-game save (8 rooted plants: 5 drinking, 1 resting, 2 napping, 2 gifts ripe), with
the Meadow redrawn in place. Script: [meadow-lift-render.cjs](mockups/meadow-lift-render.cjs) +
[meadow-lift-state.cjs](mockups/meadow-lift-state.cjs). Marks board: [meadow-marks.html](mockups/meadow-marks.html).

## The question
KC: *"Meadow needs a visual lift. They went from being cute in the garden to just a bunch of tiles."* And: *"Rest moon
icon hard to see on the beige or white bg."*

## What the player sees today, and why it feels like that
[Phone](mockups/meadow-lift-now-phone.png) · [desktop](mockups/meadow-lift-now-desktop.png)

On the bed, a kept plant stands **in soil**, wears the **rose name pill** (`💛 Wren`), and is one of a row of living
things. Once they put down roots they become a **cream card**: the same art, but on paper, with a plain name, a little
badge, a state word with its own small emoji, and a chip. Three things make it read as a list:
1. **No ground.** Paper cards on a paper panel. Nothing says "outside".
2. **The name pill is gone.** The rose pill is *the* sign of "this one is yours" on the bed. In the Meadow they're plain names.
3. **Every card says everything twice.** 💧 badge + `💧 drinking` on each of six drinking cards: twelve drops, all equal
   weight, so the two that matter (the napper and the rester) don't stand out.

**#121, measured:** the 🌙 and 😴 emoji are pale yellow (≈ `#F8D858`, sampled from the rendered emoji). On their current
backings they're at **1.12 : 1** (moon on `--color-rest-soft`), **1.10 : 1** (😴 on `--color-surface-sunken`) and
1.2–1.3 : 1 on paper and surface. A mark has to reach 3 : 1. (For the record: the 💧 drop on `--color-water-soft` is 2.1 : 1.)

## The feel
**Walking out to the back meadow where your old friends live.** Grass under them, each one standing in their own little
mound of soil, the same rose name pill they wore on the bed, and the ones taking a break *look* like they're taking a break.
It should feel like a place you visit, quieter than the bed: no bobbing, no new motion, nothing asks for a tap except a
ripe gift.

Rules that hold in every option:
- **Same art at the same size as the bed** (50px on a phone, which is bigger than the bed's 82px phone tile shows it).
- **The rose name pill comes back** (`.ribbon`, unchanged; the phone drops the 💛 as on the bed).
- **Only the exceptions wear a mark.** Drinking is the everyday state: it keeps its word, and the cups line counts it,
  but it loses its corner badge and the second 💧. Napping and resting wear a mark (#121 below), so they're what you see.
- **The state word has no emoji in front of it** (the mark already says it). The words are plain text in one place
  (`STATE_TEXT` / `STATE_WORD` in `mothers/labels.ts`), so the game designer's renames (#45) drop straight in. Every
  layout below leaves room for **up to 10 characters at 12px** (about 70px) under a plant; nothing in the look depends on the words.
- **Napping looks sleepy, not broken:** the plant tilts −12° and fades a little (today's filter), its mound edge turns
  dashed. Shape, mark and word, so it never relies on colour.
- **Kept data, unchanged:** the cups line and note on top, the gift chip (ripening / ripe / paused) on each plant, and
  their details popover with the Drink | Rest switch, opened by one tap.

## Options

### A · Patch cards · size: small
Each card becomes a **patch of meadow**: grass with the scene's dot texture, the plant on a soil mound, the rose name pill,
the word, the chip. Same grid, same card size, same ink outline and lift. Napping: dashed edge, grass-dark, tilted plant.
Resting: a dusk-tinted patch (`--color-grass-dusk`). Ripe: the sunflower ring, as today.

[Phone](mockups/meadow-lift-a-phone.png) · [desktop](mockups/meadow-lift-a-desktop.png)

- **Pros:** the smallest change (CSS on `.mother`, the ribbon class on the name, one conditional badge). Clearly "outside"
  and clearly theirs. Each card is still an obvious button (ink outline + lift), so nothing new to learn.
- **Cons:** it's still a grid of tiles, now green ones. Eight boxes, eight outlines: it fixes "paper" but not "a bunch of
  tiles". No natural spot for the hatch; it would be one more card.
- **Taps:** unchanged (below).

### B · One fenced meadow (recommended) · size: medium
The panel holds **one field**: grass, a little picket fence along the top (the fence the locked land on the bed already
uses, so the two read as the same family), and a **sunny clearing** under the fence. The plants stand in it in the same
3-column order, **with no card around each one**. What you tap is each plant's spot: the outlined soil mound, the rose
pill and the chip are the stickers that say "touch me" (storybook rule), and the whole spot (about 104×150 on a phone)
is the button. Resting: a soft dusk shade on the grass behind them + 🌙 mark. Napping: dashed mound, tilted plant + 😴 mark.
Ripe: the mound gets the sunflower ring (3px accent + ink), and the chip turns sunflower, as on the bed.

[Phone](mockups/meadow-lift-b-phone.png) · [desktop](mockups/meadow-lift-b-desktop.png) ·
[phone, all 10](mockups/meadow-lift-b-phone-ten.png) · [colour-blind check](mockups/meadow-lift-b-colourblind.png)

- **The clearing is where test 2's hatch lands.** Today it's decoration only (two 🌼 and a 🌱, `aria-hidden`, no outline,
  not tappable). When pairing is built, the pair and the new seedling show there, at the top, where you look first.
  It costs 56px of height and nothing else.
- **Speaking in the garden (D51, Stretch):** B doesn't add it. If it ever comes back, a field with no card edges is the
  only layout here where a bubble over a plant can sit on open grass without covering a neighbour's card.
- **Pros:** reads as one place with residents, not eight items. The plants are the brightest things in it (the D30
  rule). It fits 10 on a phone in four rows, with the page scrolling as it does today. Plain to rebuild at the reskin:
  one background, one fence strip, a mound per plant.
- **Cons:** a spot without a card box is a new kind of button. Its outline lives on the mound and the stickers, so
  hover, focus and selected need their own ring around the spot (spec below). A bit taller than A (the clearing).
- **Taps:** unchanged (below).

### C · The Meadow is a second scene (bold) · size: big
While the Meadow is the open place, the **scene swaps the bed for the meadow**: a sky band, a hill, a wooden sign
`🌳 The meadow`, the clearing on the hill, and the plants at the bed's size, four across, the second row nudged sideways
like a picture-book spread. The panel keeps the cups line and note. Pick any other place and the bed comes back.

[Phone](mockups/meadow-lift-c-phone.png) · [desktop](mockups/meadow-lift-c-desktop.png)

- **Pros:** the strongest "you went somewhere". On desktop it's lovely: the plants are as big as they were on the bed
  (86px) and the hatch would get the stage.
- **Cons:** it changes the layout we just settled (D47) for both breakpoints. **On a phone the swap happens off-screen:**
  the scene is above the rail, so you tap Meadow at the bottom and the meadow appears above you, out of view. That needs
  a scroll or a jump, which is a new tap or a surprise. The garden disappears while you're there, so a ripe crop is out
  of sight on desktop. The most to build and the most to redo at the reskin.
- **Taps:** the same on desktop; on a phone plus a scroll up to see the meadow.

### Not offered
Putting the rooted plants on the garden screen next to the bed: that's a layout and scope call for the PM, not a look,
and it fights the locked land that already sits there.

## Tap counts (all three)
Check-in in the Meadow: **1 tap** to the Meadow (rail), **1 tap** on a plant to open them, **1 tap** to Collect: 3, as
today. Rest or wake: 1 + 1 + 1. Nothing added. **What's hidden to get there:** the drinking badge and the 💧 in front of
every state word (the cups line still counts drinkers, and the word stays under each plant).

## #121 · The rest and napping marks
[Board](mockups/meadow-marks.png) (page: [meadow-marks.html](mockups/meadow-marks.html)) ·
[colour-blind check](mockups/meadow-lift-marks-colourblind.png)

| | Mark | Contrast | Pros | Cons |
|---|---|---|---|---|
| **M1 · filled disc (recommended)** | the same emoji on a **filled dark disc**: 🌙 on `--color-rest` (dusk), 😴 on `--color-nap` (a new warm brown), 1.5px ink edge | moon **5.0 : 1**, 😴 face **5.4 : 1**; ink edge vs every ground ≥ 5.3 : 1 | the emoji in the icon table stay; dark discs read as "night / asleep" next to the light, awake cards; works on any ground | needs one new colour; the disc is a little heavier than today's badge |
| M2 · drawn mark | a drawn crescent in dusk and an ink "z z" on a surface disc (SVG) | 7.4 : 1 / 8.0 : 1 | crispest; themeable for dark mode | two new SVGs; breaks "emoji are chosen once" in the icon table; the switch and kind line need them too |
| M3 · state pill | mark + word in one dark pill (`🌙 resting` in surface text) | 7.4 / 8.0 : 1 for the words | one object instead of a badge + a word | the words sit in the pill, so a long rename (#45) has to fit a corner pill; the pill competes with the gift chip |

**M1, everywhere the two marks appear** (one rule: *the mark keeps its disc wherever it sits*):
- the Meadow, 30px disc, upper left of the plant (A: on the card's corner; B: beside the plant's head);
- the **rest switch**: `🌙 Rest` gets a 22px disc on both halves' states (chosen or not);
- the **kind line** in their details (`Eager radish · Rooted · 😴 Napping`): a 22px disc;
- the Well's "Who rests instead?" and any other line that shows them.
The 💧 Drink half and the drinking word keep their plain drop: drinking no longer needs a mark in the Meadow, and in the
switch the word carries it.

**Colour blindness (Machado 2009, full severity):** the dusk disc stays blue under protan and deutan and goes slate under
tritan; the nap disc stays brown in all three. The two never meet on one ground without their emoji and word. Under
protan/deutan the radishes and pumpkins lose their tint, as on the bed, but each plant's name pill, shape and word
carry it. Napping also keeps its tilt and dashed mound. No colour-blind mode needed.

## Spec for B (if chosen) · what the developer needs
**New tokens** (to add to the guide §1 and `src/theme.css` once approved):
| Token | Value | Use it for |
|---|---|---|
| `--color-nap` | `#5A4A3E` | The 😴 napping mark's disc |
| `--color-rest-shade` | `rgb(77 74 140 / .30)` | The dusk shade on the grass behind a resting plant (decoration only) |
| `--meadow-art` | 50px phone, 60px at ≥1200px | A rooted plant's sprite (the mound is the slot's width minus 12px, 14px tall) |
| `--mark` / `--mark-inline` | 30px / 22px | The rest / napping disc in the Meadow / beside a word |

(A would also need `--color-grass-dusk: #849E7F`; C needs nothing new in colour.)

**The field:** `--color-grass` with the scene's dot texture, `--outline`, `--radius-bed`, `--lift` + a 4px inset
`--color-grass-dark` edge. The fence: two `--color-wood-dark` rails with `--color-surface` pickets, decoration only.
The clearing: a soft `--color-accent-soft` oval, 62% wide, 46px tall, `aria-hidden`.

**A spot (button):** 3 columns, `gap 12px 4px`; inside: mark (if any), mound + art, name pill (`.ribbon`), word
(`--text-xs` / 800 / `--color-text`; `--text-sm` at ≥1200px), gift chip (26px, `--text-xs` on a phone so `🎁 8h 59m` fits).
| State | Look |
|---|---|
| Drinking | soil mound with ink edge; no mark |
| Napping | mound `--color-soil-empty` with a dashed ink edge; sprite −12°, `grayscale(.35)`, opacity .85; 😴 disc |
| Resting | `--color-rest-shade` oval behind the spot; 🌙 disc |
| Gift ripe | mound ring: 3px `--color-accent` + 1.5px ink outside it; chip `ripe` |
| Hover (pointer only) | spot fills with `--color-surface` at 35% |
| Pressed | the art moves down `--press-depth`, as a plot |
| Focus | `--focus-ring` on the spot's rounded box (`--radius-lg`) |
| Selected (details open) | `--color-surface` at 45% + 2px ink ring around the spot |
| Disabled | never (a spot always opens their details) |

**Screen reader:** each spot's label is `Name, state word, gift …` (today's tile label); the field, fence and
clearing are `aria-hidden`.
**Motion:** nothing new. Reduced motion: unchanged. (The hatch's motion is test 2's spec.)
**Contrast added:** ink word on grass 7.7 : 1; rose pill text 12.3 : 1 (unchanged); mound ink edge vs grass 7.7 : 1;
dusk / nap discs as above.

## Inspiration, and what makes ours different
Drawn from picture-book allotment spreads (a fenced patch, each plant in its own mound) and the "pasture" screens of
farming games, where your animals live once they're grown. Ours differs: the residents stay in a tidy thumb-sized grid
(no roaming, no hunting for a tap target), wear the same rose name pill they had on the bed, and rest or nap in a way you
can read without colour. The clearing gives the next generation a stage rather than a slot.

## Recommendation
**B (one fenced meadow) with M1 (filled disc marks).** It's the one that answers "a bunch of tiles" rather than recolouring
them, it gives test 2's hatch a place, and it stays plain enough to rebuild. A is the fallback if the PM wants the
smallest build before test 2; it takes the same marks, pill and words, so B can follow later without redoing them. C is
too much layout for this pass, and on a phone the swap happens out of sight.

**Small follow-up, any option:** the gift chip on a 390 phone today truncates (`🎁 8h 5…`, see the "now" mock); B and A
use a 26px chip at `--text-xs` so it fits.

## Discussion
- Pushback (to the PM's "sprite at size, colour, face"): there's no separate face on the sprites today; the plant art
  *is* the face. All options keep it at bed size. A drawn face is reskin work.
- The game designer's #45 renames: no layout change needed as long as each word stays ≤ 10 characters.

## Decision
Pending.
