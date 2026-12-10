# Phase 3 words: the final strings for the batch

**Date:** 2026-12-10 · **By:** artist · **For:** the developer (swap), KC (the Meadow before/after, §1)
**Brief:** [playtest phase 3](../briefs/2026-12-10-playtest-phase3.md), items 1–7 · decisions D155, D159–D164 ·
designer's [seeding words](../proposals/2026-12-10-seeding-words.md) and [unlock signposts](../proposals/2026-12-10-unlock-signposts.md)
**Base:** main at ded2dfc plus the developer's working tree (file:line below is the working tree as of this writing;
the developer has already put the designer's suggested lines in as placeholders, so "current" means what's on disk).
**Rules applied:** one line, never wrap, for buttons, tags, chips and sublines (prose wraps); a capital after ` · `;
`or` lists; no `!` in UI text; no full stop on toasts; they/them for plants. Widths are measured in Nunito at the
build's sizes, an emoji counted at its inline size (20px, or 1.4× text). The 360px limits: a wide details button
**292px**, a details head note **~304px**, a details-box row **~270px**, a toast **304px** (no Undo) or **~234px**
(with Undo), the Almanac shelf's result line **144px × 2 lines**, its goal line **192px**, a seed-card note **~330px**.

## Swap table

| # | Where | Current (on disk) | file:line | New | Width at 360px |
|---|---|---|---|---|---|
| 1a | The Well, Meadow row, under the cups | `−6 💧/hr from the flow` | `src/ui/mothers/meadowWaterLabels.ts:8` | `−6 💧/hr for awake plants` | 175px, one line ✓ |
| 1b | The Meadow place, cups note | `Awake plants use 6 💧/hr in all.` | `src/ui/mothers/meadowWaterLabels.ts:11` | `Awake plants drink 6 💧/hr in all.` | 224px, prose ✓ |
| 1c | The Well's More info: upkeep | `Everyone awake in the Meadow: 1 💧/hr each. Resting costs nothing.` | `src/ui/mothers/meadowWaterLabels.ts:14-15` | `All plants awake in the Meadow drink 1 💧/hr each. Resting plants drink nothing.` | prose, 2 lines ✓ |
| 1d | More info: planting's share | `Planting always gets 75% of the flow (15 of 20 💧/hr), so 5 can be awake.` | `src/ui/mothers/meadowWaterLabels.ts:18-21` | `The Well keeps most of its Water for planting, so up to 5 can be awake.` (the number is `seats`; no share, no flow) | prose, 2 lines ✓ |
| 1e | More info: who wakes next (someone waiting) | `Next to wake when there's Water: Moss.` | `src/ui/mothers/meadowWaterLabels.ts:25` | `Moss wakes next, when the Well has room.` | prose, 283px ✓ |
| 1f | … no room | `No Water for more awake: the next to move to the Meadow rests.` | `…:26` | `No room to spare: the next plant to move to the Meadow rests.` | prose, 2 lines ✓ |
| 1g | … room for 1 | `Water for 1 more awake: the next to move to the Meadow is awake.` | `…:27` | `Room for 1 more: the next plant to move to the Meadow is awake.` | prose ✓ |
| 1h | … room for N | `Water for 2 more awake: the next 2 to move to the Meadow are awake.` | `…:28` | `Room for 2 more: the next 2 to move to the Meadow are awake.` | prose ✓ |
| 2a | Seedling's seed card, Get row | `🪙 109` (tag already off for seedlings) | `src/ui/garden/recipe.ts:113` | keep: plain number ✓ | — |
| 2b | Seedling's seed card, note under the rows | `Generous: sells for 15% more 🪙` / `Eager: grows in 15% less time` | `src/ui/friends/labels.ts:41-45` | **keep as built** (final). No full stop: ledger notes are labels, like `Generous, like Pip` | 220 / 197px, one line ✓ |
| 2c | Seedling card (clearing), head note | the same line | `src/ui/pairing/SeedlingCard.tsx:42` | keep as built ✓ | 220px of ~304 ✓ |
| 2d | Seedling's screen-reader sentence | `… Generous: sells for 15% more 🪙.` | `src/ui/garden/recipe.ts:113` | `… Generous: sells for 15% more Coins.` (spoken words, never the emoji; as every other sentence: "4 Coins or 2 Honey") | — |
| 2e | **Line seed** card (artist call, PM scope) | Get `🪙 21 · Generous` + note `Generous, like Pip` | `src/ui/garden/recipe.ts:114-115`, `:167` | Get plain `🪙 21`; note `Generous, like Pip: sells for 15% more 🪙` (Eager: `Eager, like Pip: grows in 15% less time`). Same shape as the seedling, so a boosted number never carries a tag anywhere | 275 / 286px (long name `Thimble` ~300) of ~330 ✓ |
| 3a | Go to seed button, main line | `🪻 Lavender · 4m` | `src/ui/garden/seedingLabels.ts:17` | keep (result first, D76) | 136px ✓ |
| 3b | … subline | `Goes to seed · Birds bring it` | `seedingLabels.ts:20` | `Goes to seed · Birds bring it · No harvest` (the cost stays on the button: it's the choice) | **262 of 292px** ✓ |
| 3c | … spoken label | `Let it go to seed. Birds visiting the seed head bring lavender, 4 minutes. Gives up this harvest.` | `seedingLabels.ts:23-24` | `Let it go to seed. Birds bring lavender in 4 minutes. Gives up this harvest.` | — |
| 3d | First-time New line (prose) | `Your garden's grown, and the birds have noticed. Let this one go to seed, and they'll bring 🪻 lavender.` | `seedingLabels.ts:27-28` | keep as built ✓ (true at Soil 2 and later; "they'll" is the birds) | prose, 3 lines ✓ |
| 3e | Start toast (Undo) | `🌻 Sunflower is going to seed · Birds will bring 🪻 lavender` | `seedingLabels.ts:42-43` | keep as built ✓; drop the `[PLACEHOLDER]` | 462px: 2 lines with Undo (as today's) |
| 3f | Seeding tile, spoken | `Sunflower, going to seed. Lavender arrives in 2 minutes` | `seedingLabels.ts:31-32` | `Sunflower, going to seed. Birds bring lavender in 2 minutes` (the same verb as the details row) | — |
| 3g | Seeding details, head subline | `Going to seed` | `seedingLabels.ts:35` | keep ✓ | — |
| 3h | Seeding details, **box title** | `Going to seed` (repeats the subline) | `src/ui/garden/SeedingDetails.tsx:23` | `Seed head` (new constant `SEED_HEAD_TITLE`; says each fact once) | 79px ✓ |
| 3i | Seeding details, box row | `Birds bring 🪻 lavender in 2m` | `seedingLabels.ts:38-39` | keep as built ✓ | 226px (`🍀 clover in 12m 30s` 247) of ~270 ✓ |
| 3j | Done toast | `The birds left 🪻 lavender · In your seeds for good` | `seedingLabels.ts:46` | `🐦 The birds left 🪻 lavender · In your seeds for good` (a toast starts with its emoji; 🐦 is the birds' one icon, below) | 414px: 2 lines (as today's, 436) |
| 4 | Soil 2's Almanac row (`unlocks`) | `🌱 Bigger garden: plots 7–12 · Going to seed` | `src/game/content.ts:466` | keep as built ✓; drop the `[PLACEHOLDER]` comment. Shelf goal line = `Next: 🌱 Bigger garden` (up to the first colon) | goal 159 of 192 ✓; result line 2 lines at 390, **3 lines at 360** (accepted, see §4) |
| 6 | Dev panel pace labels | `Stages · 56h+`, `Gifts · 12h`, `Pairing · 12h`, `Upkeep · 1h` | `src/ui/dev/paceDesign.ts:20` | keep as built ✓ (read from content, so they follow the numbers) | 89px max, fits beside 3 buttons ✓ |
| 7 | Herbs tab, `🪴 Place a pot` button | shows whenever the Herbs tab shows | `src/ui/garden/SeedBar.tsx:38` | also hide it **while a pot is waiting** or **while the picked herb's card shows the pot need line** (§7) | — |
| 8 | Seed tabs: the sign, its card, source lines | new (D164) | new | §8 | §8 |

New icon (icon table, §5 of the guide): **🐦 birds** (going to seed: the done toast, the source line, the Flowers
sign's card; D162). Screen reader: `aria-hidden` wherever the words say "birds". Nothing else uses 🐦.

---

## 1. The Meadow helper text (item 3, D155)

**The feel:** the Well's Meadow rows should read like a gardener talking about water and room, not a spreadsheet.
Three changes do it: plants **drink** (the cups already say so), the Well **has room** (the Resting subline's own words,
`… until the Well has room`, D148), and the share math is gone.

**Before / after for KC** (example: 5 plants, 3 awake, flow 20 💧/hr):

| | Before | After |
|---|---|---|
| Row | ☀️ 3 of 5 awake · cups · `−3 💧/hr from the flow` | ☀️ 3 of 5 awake · cups · `−3 💧/hr for awake plants` |
| More info 1 | Everyone awake in the Meadow: 1 💧/hr each. Resting costs nothing. | All plants awake in the Meadow drink 1 💧/hr each. Resting plants drink nothing. |
| More info 2 | Planting always gets 75% of the flow (15 of 20 💧/hr), so 5 can be awake. | The Well keeps most of its Water for planting, so up to 5 can be awake. |
| More info 3 | Water for 2 more awake: the next 2 to move to the Meadow are awake. | Room for 2 more: the next 2 to move to the Meadow are awake. |
| (someone resting for the Well) | Next to wake when there's Water: Moss. | Moss wakes next, when the Well has room. |
| Meadow place note | Awake plants use 3 💧/hr in all. | Awake plants drink 3 💧/hr in all. |

Napping is gone (D148/D153): none of these lines says nap. "Room" is the one word for the Well's limit, everywhere.
The brief quoted the share line as "25% … 5 of 20"; the build says 75% to planting. Either way it's gone.

## 2. The seedling perk line (item 2)

Built as proposed, and I'm keeping the words: `Generous: sells for 15% more 🪙`, `Eager: grows in 15% less time`.
No full stop (a ledger note and a head note are labels). Two small calls:
- **2d:** the screen-reader sentence says "Coins", not 🪙.
- **2e (recommend, PM's scope):** line seeds still show `🪙 21 · Generous`, so the same personality reads two ways in
  the same tray. Giving line seeds the seedling's shape (`Generous, like Pip: sells for 15% more 🪙`, plain number) is
  a two-line change and fits at 360. If the PM keeps the batch to seedlings, it waits; nothing breaks.

## 3. Going to seed, told as birds (D159, D162)

Most of the designer's lines are already in and I'm keeping them. What I changed, and why:
- **3b subline:** `Goes to seed · Birds bring it · No harvest`. The built `Goes to seed · Birds bring it` dropped the
  cost, and giving up the harvest is the whole choice. It fits (262 of 292px).
- **3c, 3f spoken:** one verb, "bring", everywhere (the button, the tile, the details row). "Arrives" and "visiting
  the seed head" were two more ways to say the same thing.
- **3h box title:** `Seed head`, so the details don't say `Going to seed` twice.
- **3j done toast:** starts with 🐦 (the toast rule), and keeps "for good".
- Not used anywhere: "for lavender", "turns into".

**One to watch, no change now:** the seeding tile's `→ 🪻` pill sits next to the bowed sunflower. If KC still reads
"sunflower becomes lavender" on the tile after the new words, swap the `→` for a small 🐦 in that pill. It's one glyph,
not new art.

## 4. The Soil 2 gate (D160)

Row: `🌱 Bigger garden: plots 7–12 · Going to seed` (as built). It follows the shelf spec's goal-line rule: the spine
shows `Next: 🌱 Bigger garden` (159px of 192). "Going to seed" uses the button's own words, so the player can match them.
**Cost:** in the shelf's row at 360px (144px column) this result line takes 3 lines, the only one that does; at 390px
and on desktop it takes 2. I'm accepting that instead of a vaguer word (`· Seeding` fits in 2 but names nothing the
player sees). I'll add the exception to the [shelf spec](2026-12-10-almanac-shelf-spec.md)'s "every line fits in two"
note when the shelf is built. The learned toast joins unlocks with ` · `, so it reads `🌱 Bigger garden: plots 7–12 ·
Going to seed` with no change. No lock line goes on the ready sunflower before Soil 2: the Flowers sign (§8) says it,
and one locked thing per place is enough.

## 5. The locked lavender packet (D163) → replaced by D164

D164 turns D163's ghost packet into the Flowers sign, showing the next flower faded. The look and words are in §8.
D163's card line keeps its shape there as the sign's `Next:` line.

## 6. The dev panel (item 4)

As built: `Stages · 56h+`, `Gifts · 12h`, `Pairing · 12h`, `Upkeep · 1h`, read from content. Fine, and no new
words needed. One optional tidy for the developer: a fixed label width (`.dev-row .muted { min-width: 96px }`) so the
`1× 60× 720×` buttons line up down the four rows.

## 7. Clutter: one action, three entries (artist call)

**What the player sees** (Herbs tab, a pot waiting, 🌿 basil picked): the chip under the bed `1 🪴 pot waiting · Place`,
the `🪴 Place a pot` button under the packets, and the card's need line `Need an empty 🪴 pot · Place one`. All three
enter the same placing mode. The button and the need line sit right next to each other in the dock.

**Call:** keep two, each with its own job, and hide the tray button when either of the others is showing.
- **Keep the chip.** It's the bed's state ("you have a pot, it's not down yet"), and it shows on every tab.
- **Keep the need line and its `Place one` link.** It's the picked seed's reason it can't plant, on the card you're
  reading (the rule: a blocked thing says why, and the fix is right there).
- **Hide `🪴 Place a pot`** while a pot is waiting, or while the picked herb's card shows the pot need line. It stays
  for its real job: making a new pot when none is waiting and nothing is asking for one.

Rejected: dropping the need line's link (you'd have to hunt for the chip, which sits under the bed, far from the
Seeds panel on desktop); hiding the chip on the Herbs tab (the bed's state would come and go with the tab).
**Taps, unchanged:** set the waiting pot down = 3 (chip or `Place one`, ＋ preview, ＋), then plant basil = 1.
**Hidden:** one button, only while another way in is already showing.

## 8. Unlock signs (D164; the designer's option B, with the next flower faded on the Flowers sign)

Mockups: [phone](mockups/unlock-signs-phone.png) · [desktop](mockups/unlock-signs-desktop.png) ·
[HTML](mockups/unlock-signs.html).

**The feel:** a garden row marker, the little wooden label you push into the soil at the end of a row. It reads as a
**sign, not a seed**: no packet body, no wood edge, no price, it stands on a stake, and it's tilted. This is ours: a
"coming soon" slot is a locked box, but this is a label in a garden bed, and on Flowers it carries the picture of the
next plant, the way real seed markers do.

### Look (tokens only, nothing new)
| Part | Spec |
|---|---|
| Hit area | `.sign` button, `--packet-w` × `--packet-h` (66×76, the packet's slot, ≥44 ✓), transparent, no border, no lift; `margin-left: --space-4` on top of the tray gap so it stands a step apart from the seeds. Always last in the row; on a full row it wraps like a packet |
| Board | 60px wide, `--color-surface`, 1.5px `--color-border-strong` (4.1:1 on surface, 3.9:1 on bg ✓ UI), `--radius-sm`, `rotate: -4deg`; words `--text-xs` 800 `--color-text-muted` (6.2:1 ✓), centred, two lines, never wrapping beyond them |
| Stake | 6×20px, `--color-surface-sunken`, the same 1.5px border-strong edge, no top edge, `0 0 3px 3px` radius, centred under the board, down to the row's foot |
| Face, Veggies | `More` / `veggies`. **Quietest:** never a picture, never a Next line. It follows the priced next seed (dashed), which stays the only "not yet" packet in that tab |
| Face, Fruits | `More` / `fruits` |
| Face, Flowers | the **next flower, faded**: its emoji (or art) at 22px, `opacity: --ghost-opacity` (.55) + `grayscale(.35)`, over the word `More`. With no next flower: `More` / `flowers` |
| Hover | board `--color-surface-sunken` (muted text 5.1:1 ✓) |
| Pressed | board drops 1px (`translate: 0 1px`) |
| Focus | `--focus-ring` on the 66×76 hit area |
| Showing its card | board `--color-primary-soft`, `--color-outline` edge and stake, text `--color-text` (12.3:1); the face's flower goes to `.8` opacity. It doesn't stand up like a picked packet: it isn't a seed |
| Motion | none. When birds bring the next flower, the face swaps at once (to clover, or to `More / flowers`); the new packet pops in with `New` as today. Reduced motion: nothing to change |
| Desktop | identical, inside the Seeds panel's packet grid (5 across) |

**Tap:** the sign shows its card in the seed card's slot and stays "on" (`aria-pressed="true"`). **The picked seed stays
picked**: a plot tap still plants it, and the card goes back to that seed. A tap on any packet, or on the sign again,
turns the sign off. So reading a sign costs 1 tap and 0 to get back to planting. No `selectedSeed` value for signs,
and no "nothing picked" state.
**Screen reader:** `More veggies` · `More fruits` · `More flowers, next: lavender` (or `More flowers`). The card is
plain text, and its links are real links.

### Card words (title, then up to two lines; prose, wraps; `--text-sm` 700)
The title is the tab's icon and `More …` in the card's name slot (`recipe-who`). The `Next:` line (text colour) comes
**first** when there is one, because it's what the sign's face shows. The "how more come" line follows, muted.

| Tab | Next line (only when D163's rule picks one) | How more come |
|---|---|---|
| 🥕 Veggies | never (the priced packet already is the next one; say it once) | `🪙 New veggies show up as you earn coins.` |
| 🌸 Flowers, before 🌱 Soil 2 | `Next: 🪻 Lavender · Birds bring it when [🌻 Sunflower] goes to seed · After [🌱 Soil 2].` | `🐦 Birds bring new flowers when a plant goes to seed. Some come from the [📖 Almanac].` |
| 🌸 Flowers, after Soil 2 | `Next: 🪻 Lavender · Birds bring it when [🌻 Sunflower] goes to seed.` (clover: `Next: 🍀 Clover · Birds bring it when [🫛 Peas] goes to seed.`) | the same |
| 🌸 Flowers, nothing next | no line | the same |
| 🍓 Fruits | none until D29 slice 2 | `📖 New fruits come from studying in the [📖 Almanac].` |

The parent in a link is the kind's label (`[🌻 Sunflower]`, `[🫛 Peas]`), as in D163 and D164, so one sentence shape
works for every pair, with no a/an/plural to get wrong. Links: the parent goes to its seed (it's in your seeds, by
D163's rule), and Soil 2 to its Almanac row. No Herbs sign (no Herbs tab before the first herb).

### "Where it comes from" on seed cards (D164)
The last note on the seed card (`ledger-note`, under the rows and before the keep note), one per card, no full stop.
| Seed | Line | Width at 360 |
|---|---|---|
| A plant birds brought (🪻 lavender, 🍀 clover; every future Relative) | `🐦 Birds brought it from your [🌻 Sunflower]` | 296 of ~330 ✓ |
| A seed an Almanac level opened (🌽 corn, 🪷 water lily, fruits) | `📖 From [🌱 Soil 1] in the Almanac` | 232 ✓ |
| A shop or starting seed (it has a price) | none: the price already says it | — |
| A line seed | none new: `Generous, like Pip` already says whose | — |
| A seedling | none new: its title names both parents | — |

The Almanac lines will change once in slice 2, when sources move (the designer's note). They're cheap and true now.
If the PM trims, ship the birds line only: it's the one KC asked about.

### What I drew from, and what's ours
Seed-row markers from real vegetable gardens, and the "more coming" slot from shop UIs. Ours: it's a label stuck in
the soil at the end of your own row, and the Flowers one shows the actual next plant, faded, so the tray reads as a
garden with more to come rather than a store with locked shelves.

---

## Style guide changes once this lands
§4 seeding plot row (the new words, the `Seed head` box title, the done toast), the Meadow rows in "Kept plant words"
(the Well row and Meadow panel note), the seedling card, the 🪴 placing-mode entry rule (§7), a new **Unlock sign**
component row (§8), the 🐦 icon-table row, and the §8 tap counts (sign: 1 to read, 0 to resume planting).
`src/theme.css` needs nothing new.

## Discussion

## Decision
Pending (D155, D159–D164 already set the direction; these are the final strings).
