# Meadow lift (#120) and the rest marks (#121)

**Date:** 2026-12-10 · **Owner:** artist · **For:** KC (PM scopes) · **Status:** **decided (D81): B with C's lively feel, M1 marks**; words per D78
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

### B · One fenced meadow (recommended; **chosen, made lively**, see "Spec for B, lively") · size: medium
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

## Spec for B, lively (approved, D81) · what the developer needs
**Mockups** (the real build in the mid-game save, field drawn with the tokens below; script
[meadow-lively-render.cjs](mockups/meadow-lively-render.cjs)):
[phone](mockups/meadow-lively-phone.png) · [phone, all 10](mockups/meadow-lively-phone-ten.png) ·
[phone, spot states](mockups/meadow-lively-phone-states.png) · [phone, a resting plant's details](mockups/meadow-lively-phone-details.png) ·
[desktop](mockups/meadow-lively-desktop.png) · [desktop, a napping plant's details](mockups/meadow-lively-desktop-details.png) ·
[colour-blind check](mockups/meadow-lively-colourblind.png). (The earlier `meadow-lift-b-*` shots are the plain B, kept for the record.)

**What "lively" adds to B** (from C, without C's scene swap): a **sky band** with two clouds, a hill and the fence on
the horizon; **more flowers** (a row along the fence, a tuft beside every mound, a verge along the bottom); **fuller,
bigger art** (64px on a phone, 80px on desktop, on a rounder mound with a lit top edge); and a gentle **picture-book
stagger** (the middle column sits a little lower, so rows don't read as a table). Nothing moves; it's a still picture.

**Words (D78):** under each plant `awake` / `napping` / `resting` (lower case, as today's tile). Cups line `☀️ 5 of 8 awake`.
Switch `☀️ Wake | 🌙 Rest`. Kind line `Eager radish · Rooted · 🌙 Resting` (sleep marks as inline discs, below).

### Tokens (now in the guide §1–§3 and `src/theme.css`)
| Token | Phone | ≥1200px | Use it for |
|---|---|---|---|
| `--color-nap` | `#5A4A3E` | | The 😴 napping mark's disc |
| `--color-rest-shade` | `#4D4A8C4D` (dusk at 30%) | | The soft dusk oval behind a resting plant (decoration) |
| `--color-awake-soft` | `#FFF0C4` | | The chosen `☀️ Wake` half of the switch (was water-soft under "Drink") |
| `--meadow-art` | 64px | 80px | A rooted plant's sprite slot (square; the art fills it, `font-size` = the slot) |
| `--meadow-mound-w` / `-h` | 78 / 18px | 96 / 20px | The soil mound under the art (never wider than the spot − 8px) |
| `--meadow-sky-h` | 56px | 68px | Sky band, hill included |
| `--meadow-hill-h` | 22px | 26px | The hill's rise at the bottom of the sky band; the fence stands on it |
| `--meadow-clearing-h` | 46px | 52px | The sunny clearing (test 2's hatch lands here) |
| `--meadow-stagger` | 14px | 18px | Extra top padding on the middle column's spots |
| `--mark` / `--mark-glyph` | 30 / 17px | 34 / 20px | The sleep disc on a plant in the Meadow / its emoji |
| `--mark-inline` / `--mark-inline-glyph` | 22 / 13px | same | The sleep disc beside a word (switch, kind line, state line, Who rests) |

### The field (top to bottom; one `div`, `aria-hidden` except the spots)
| Part | Look |
|---|---|
| Field | `--color-grass` + the scene's dot texture, `--outline`, `--radius-bed`, `--lift` + inset 4px `--color-grass-dark`; `overflow: hidden`; side padding `--space-4` (phone) / `--space-5` (≥1200) |
| Sky band | full width, `--meadow-sky-h`, `--color-sky`; two clouds (`--color-surface` ellipses, upper left and right). **No sun**: ☀️ now means Awake |
| Hill | bottom `--meadow-hill-h` of the band, a wide `--color-grass-dark` arc (50% / 100% top radius), 8% wider than the field on each side |
| Fence | on the hill: two 3px `--color-wood-dark` rails; 6px `--color-surface` pickets with 1px `--color-wood-dark` sides, every 26px (wood-dark edges keep them visible on the pale sky) |
| Fence flowers | a 14px strip at the hill's foot: dot flowers every 23px, alternating surface and friend-soft petals |
| Clearing | `--color-accent-soft` radial oval, 62% wide, `--meadow-clearing-h` tall, pulled up 6px into the hill; two dot flowers at 12% from each side; the middle stays empty for the hatch |
| Spots | 3 columns, `gap 10px 4px`, `align-items: start` (below) |
| Verge | 22px strip of dot flowers along the bottom |

**Dot flower** (the only flower drawing): an 11px circle, `--color-accent` centre (2px) and `--color-surface` or
`--color-friend-soft` petals (to 5px), no outline (scenery, so it never reads as tappable). **Not emoji on purpose:**
🌼 🌷 are seeds you grow; a marigold in the meadow would read as "did I plant that?". One CSS gradient each, so the
reskin swaps them with one image.

### A spot (the button)
`<button>` per plant, the whole spot is the hit area: **102 × 162px on a 390 phone** (middle column 176), **108 × 180 on
desktop**. Inside, centred, top to bottom, `gap 3px`, padding `6px 2px 8px` (middle column `+ --meadow-stagger` on top):
1. **Art box** `--meadow-mound-w` × (`--meadow-art` + 12px): mound at the bottom (`--color-soil`, `--border-hair`, 50% radius,
   `inset 0 3px 0 --color-soil-empty` for the lit top); the sprite slot centred, 7px above the bottom. Mark (if any) at its
   top-left corner. A flower tuft (two dot flowers, 22×16) at the mound's lower right; mirrored on even spots.
2. **Name pill** (`.ribbon` look: `--color-friend-soft`, 1.5px `--color-friend`, pill, 19px line, `--text-xs` 800; ellipsis if long).
3. **Word** `--text-xs` / 800 / `--color-text` (`--text-sm` at ≥1200px). Room for 10 characters.
4. **Gift chip** 26px tall, `--text-xs` (28px, `--text-sm` at ≥1200px), so `🎁 8h 59m` fits.

| State | Look | Not colour alone because |
|---|---|---|
| Awake | soil mound, solid ink edge, lit top; **no mark** (the everyday state) | word `awake`; the cups line counts them |
| Napping | mound `--color-soil-empty`, **dashed** ink edge, no lit top; sprite −12° (from its base), `grayscale(.35)`, opacity .85; **😴 disc** (`--color-nap`) | tilt + dashed mound + disc + word |
| Resting | **🌙 disc** (`--color-rest`); a `--color-rest-shade` oval behind the art (50% radius, fading from 55%) | disc + word |
| Gift ripe | mound ring: 3px `--color-accent` + 1.5px ink outside it; chip `ripe` (sunflower) | ring + chip words (`×192`) |
| Hover (pointer only) | spot fills `--color-surface` at 35%, `--radius-lg` | (hover adds only) |
| Pressed | art box moves down `--press-depth`, `--dur-fast` | |
| Focus | `--focus-ring` on the spot's `--radius-lg` box | |
| Selected (details open) | `--color-surface` at 45% + 2px ink ring (`0 0 0 2px --color-outline`) | ring |
| Disabled | never: a spot always opens their details | |

### Marks (M1) everywhere a sleep state shows
One rule: **a sleep mark keeps its dark disc wherever it sits; awake stays light.** Discs have a `--border-hair` ink edge.
- Meadow spot: `--mark` disc, top-left of the art box.
- Switch `☀️ Wake | 🌙 Rest`: the 🌙 sits in a `--mark-inline` disc on both halves (chosen or not); ☀️ stays a plain emoji.
  Chosen Wake half: `--color-awake-soft`, ink text; chosen Rest half: `--color-rest-soft`, `--color-rest` text (unchanged). ✓ badge as today.
- Kind line, state line (`🌙 Resting: …`, `😴 Napping: …`), Who rests instead?, toasts on paper: inline disc.
  Toasts on the dark toast background keep the plain emoji (the toast is already dark).
- **☀️ never stands alone.** It's pale yellow on paper (1.5 : 1), which is fine beside its word (the word carries it,
  as 💧 did) but not as a mark. So no ☀️ badge on awake plants and no sun in the sky.

### Phone, 10 plants
4 rows (3 + 3 + 3 + 1), the 10th alone at the left. Field 334 × 844px on a 390 phone; the page scrolls, as today,
with the cups line above it. Nothing shrinks with the count. Past 12 (not in test 2): same field, more rows.

### Desktop (≥1200px) and tablet (760–1199px)
Desktop: same field in the 400px place panel (359px wide), the bigger values above; the panel scrolls. Tablet uses the
phone values. Details open beside the spot (left), as today.

**Screen reader:** each spot's label is `Name, awake|napping|resting, gift …` (today's tile label with the new word); sky,
fence, flowers, clearing and marks are `aria-hidden`. The switch group's label becomes `Bramble: wake or rest`.
**Motion:** nothing new; the field is still. Pressed uses the usual press. Reduced motion: unchanged.
**Rebuild at the reskin:** five pieces, each one CSS background or one image: sky band (incl. hill and fence), dot
flower, mound, sleep disc, clearing. The plant sprite is the same slot as on the bed.

### Contrast (checked 2026-12-10)
| Pair | Ratio | Needs |
|---|---|---|
| 🌙 / 😴 yellow (`#F8C838`, sampled) on rest / nap disc | 5.0 / 5.4 | 3 ✓ |
| rest / nap disc vs grass; vs surface | 3.9 / 4.2; 7.4 / 8.0 | 3 ✓ |
| ink word on grass / on the rest shade (`#849E7F`) | 7.7 / 5.3 | 4.5 ✓ |
| ink on hover / selected fill | 9.8 / 10.4 | 4.5 ✓ |
| name pill text on friend-soft; friend edge vs grass | 12.3; 3.0 | 4.5 ✓; 3 ✓ |
| soil mound vs grass; ink edge vs grass | 3.5; 7.7 | 3 ✓ |
| ripe ring: accent vs soil; ink outside vs grass | 3.9; 7.7 | 3 ✓ |
| focus ring vs its surface gap | 6.3 | 3 ✓ |
| ink on awake-soft (chosen Wake half) | 13.6 | 4.5 ✓ |
| ☀️ on surface / awake-soft | 1.5 / 1.4 | **n/a: never alone**, always beside "Wake" / "awake" |
| sky, clouds, hill, dot flowers vs grass | 1.2–1.9 | **n/a: decoration only**; wood-dark fence edges vs sky 6.8 |
| nap disc vs rest disc | 1.1 | **n/a**: never told apart by colour (emoji, word, tilt) |

**Colour blindness** ([check](mockups/meadow-lively-colourblind.png), Machado 2009): the dusk disc stays blue under
protan/deutan and slate under tritan; the nap disc stays brown. Tritan turns the grass teal and the sky pale; the sky
still reads as sky by its clouds and fence. No colour-blind mode needed.

### Wording calls on the D78 / D79 / D82 build (2026-12-10, asked by the coordinator)
Held to the rules I'd propose for the capitalisation and punctuation pass (pending the PM): buttons start with their
verb and have no full stop; notes and lines in boxes are sentences with a full stop; a `Label: sentence.` line keeps
one shape across its siblings; toasts lead with the gain, then a lower-case hint after ` · `, no full stop.
| # | Where | Today in the build | Call |
|---|---|---|---|
| 1 | Line seeds take buttons | `Or take 3 🎃 seeds` / `Take 1 🎃 seed + 128 🪙` | **One style, no "Or":** `Take 3 🎃 seeds` / `Take 1 🎃 seed + 128 🪙`. The secondary button under Collect already says "instead"; "Or" makes the label start with a connector |
| 2 | Its subline | `Pip's pouch: 4 of 5` | **Yes, show the change:** `Pip's pouch: 4 → 5 of 5`, the after number in `--color-success` (the knob pattern "→ 185 💧"). When nothing changes (pouch full): `Pip's pouch: 5 of 5` |
| 3a | Well row, no cup | "All cups taken: the next to put down roots naps." | Keep |
| 3b | Well row, cups free | "1 free: the next one is awake." | `1 cup free: the next to put down roots is awake.` (2+: `2 cups free: the next 2 to put down roots are awake.`) Same shape as 3a; "the next one is awake" read as someone already here |
| 3c | Meadow note `[PLACEHOLDER]` | "Awake, they use 6 💧/hr. Tap one …" | `Awake plants use 6 💧/hr in all. Tap one for their gift or to rest them.` ("Awake, they" reads as an aside; "in all" says 6 is the total). Keep the placeholder mark: the game designer owns the words |
| 3d | Take toast | `+1 🎃 Pip's seed + 128 🪙 · tap an empty plot to plant` | Keep (gain first, hint after ` · `, no stop) |
| 3e | seat → cup | | Keep; "cup" everywhere matches the cups line |
| 4 | Care box vs More info | "a little bigger" vs "+1½ portions" | Drop "a little": `Their next gift: bigger and sweeter (more 🍯).` / `Until their gift ripens: bigger, more 🍯.` The number stays in More info only (no player maths on the box) |
| 5 | Style guide | `💧 Drink \| 🌙 Rest`, `💧 Drinking`, `Water · 2 💧`, "about +1" | Done: guide §4 now has D78's words, `Water · 6 💧`, `Need 6 💧`, and More info's +1½ line |
Also flagged (not mine to word): `💧 Wake Moss now` leads with 💧; under D78 ☀️ may fit better.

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
- Artist, after D81: decor flowers are drawn dots, not 🌼/🌷, because those are seeds the player grows. No sun in the sky
  because ☀️ now means Awake.
- Artist, for the game designer / PM (not a look call): while a plant **naps**, the switch shows **☀️ Wake ✓** (you
  chose awake; the well can't seat them). With the old "Drink" it read as a wish; with "Wake" a chosen Wake next to a
  😴 can read as a contradiction. The state line explains it, and it's worth watching in test 2. Also `💧 Wake Moss now`
  still leads with 💧; under D78 it may want ☀️ (the designer's words).
- Pushback (to the PM's "sprite at size, colour, face"): there's no separate face on the sprites today; the plant art
  *is* the face. All options keep it at bed size. A drawn face is reskin work.
- The game designer's #45 renames: no layout change needed as long as each word stays ≤ 10 characters.

## Spot check (2026-12-10)
The build at 9f20a18, mid-game save with 10 rooted plants (5 awake, 2 ripe, 1 resting, 4 napping), at 390×844 and 1280×800.
Scratch shots only (not kept).

**Matches the spec:** spot sizes 102×162 (middle column 176) on the phone and 108×180 (198) at 1280; art 64 / 80px;
sleep discs 30 / 34px on the spot, 22px inline; chips 26 / 28px, `🎁 8h 59m` fits at both sizes with no ellipsis; words
12 / 14px; field 334×844 on the phone and 359px wide in the desktop panel. 10 plants lay out 3 + 3 + 3 + 1 at both sizes, the
10th alone at the left, nothing shrinks. Sky, fence, dot flowers, clearing and verge as drawn in the mockups. Every spot
state reads as specified: awake (no mark), napping (tilt, grey, dashed pale mound, 😴 disc), resting (🌙 disc, dusk oval),
ripe (accent ring), hover, pressed, focus (paper gap + blue ring), selected (paper fill + ink ring). Discs appear on the
spot, the 🌙 Rest half (chosen or not), the kind line and the state line; ☀️ is plain and always next to its word; the switch
colours (awake-soft / rest-soft with dusk text) match. Spot labels read `Bramble, resting, gift ⏸ 9h`. Wording calls 1, 2,
3b, 3c, 4 are in, and `☀️ Wake Sorrel now` now leads with ☀️. Contrast re-measured from the theme: all pairs in the table
hold (focus ring 6.3 on paper, 3.3 on grass).

**Must fix**
1. **Kind line: the disc wraps away from its word** (phone and desktop). The details header reads `Eager radish · Rooted · 🌙`
   on one line and `Resting` on the next, so the mark sits alone at a line end. Keep the mark and its word together: wrap
   `<StateMark/>{word}` in one `white-space: nowrap` span (`src/ui/mothers/RootedState.tsx`; same for the state line if
   it's ever narrower). The kind line may still wrap before the `·`.

**Follow-ups (not blocking)**
- Desktop: a top-row plant's details, opened after the panel has scrolled, ride up over the top bar (Bramble at 1280: the
  popover's top sits at y 8, over the Builder chip). It should keep below the bar like the other popovers (collision padding
  = the bar's height). Probably not new with the Meadow; worth a look by the tester.
- The napping mound's fill (`--color-soil-empty`) is 2.7 : 1 on grass; the shape passes through its dashed ink edge (7.7 : 1).
  No change; added here for the record.
- "Who rests instead?" with no disc is **fine**: it only lists awake plants, so there's no sleep state to mark; the header
  above already carries the 😴 disc, and Cancel's `Sorrel keeps napping` is a subline whose word says it.
- The care total in the build's note is `5 💧/hr` (1 each) in this save; that's the numbers, not the look.

**Theme clean-up:** `--mother-w`, `--mother-h` and `--icon-face` had no use in `src/` (grep, 2026-12-10); removed from
`src/theme.css`, and the guide marks them retired ("Who rests instead?" faces use `--icon-ui`, as built).

## Decision
**KC, 2026-12-10 (D81):** *"b with the lively feel"*: B (one fenced meadow in the panel, no scene swap), borrowing C's
liveliness (sky band, more flowers, fuller and bigger art). Marks: **M1** (dark discs). Words: **D78** Awake / Napping /
Resting (☀️ 😴 🌙), switch `☀️ Wake | 🌙 Rest`. Spec above; guide §1–§5 and `src/theme.css` updated.
Rejected: **A** (patch cards): fixes "paper" but stays a grid of tiles. **C** (scene swap): changes the settled D47
layout and the swap happens off-screen on a phone; its liveliness was kept, its swap wasn't. **M2** (drawn marks): two
new SVGs and breaks "emoji chosen once". **M3** (state pill): competes with the gift chip and squeezes the words.
