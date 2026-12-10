# Garden style guide

> **Approved direction (KC, 2026-12-09, D30).** Written for **Option D "Storybook hybrid"**: B's
> storybook look with A's phone layout (see [2026-12-09-ui-audit.md](2026-12-09-ui-audit.md),
> Options → D). Next: `src/theme.css` is created to match this file one to one. Numbers and details may
> still be adjusted while building.
> Mockups: [phone screens](mockups/option-d-storybook-hybrid.html). Desktop is A's layout
> ([option-a-desktop.html](mockups/option-a-desktop.html)) in D's skin; a D desktop mockup is still to do.
> **Layout pass R2 applied (KC, 2026-12-09: "that mockup looks much better"):** Scale 2 sizes, grass +
> wooden bed, currency items without pills, Mothers as a rail place (M1), recipe strip (S1), and the
> "can't yet" states. Source: [2026-12-09-layout-pass-r2.md](2026-12-09-layout-pass-r2.md), mockups `mockups/r2-*`.
> **Batch j words (2026-12-10, D175, [spec](2026-12-10-j-words.md)):** the keeping lock lines (Meadow, seed card, Soil 1 / Water 1 rows, one toast hint), seed unlock rows with Plant / Get, the knob's two-line meaning, the Hive button's `Honey later`, planting's Undo toast (bottom centre), the bloom note and the bee for D174. Built and checked: [j spot-check](2026-12-10-j-spotcheck.md) (four must-fixes, folded in below).
> **Synced with the build 2026-12-10:** the recipe strip is replaced by **seed card B** (§4 "Seed card",
> [2026-12-09-seed-card-clarity.md](2026-12-09-seed-card-clarity.md)); the Harvest-to bar is gone (D24 note,
> KC 2026-12-09); the friend's name ribbon is a plain **name pill** (KC #30). New: §4a "Shared writing rules".
> **KC batch 5 (2026-12-11):** short seeds stay selectable and the seed card says what's short (D36, §4 "Seed card",
> "Short"); callout and error-toast times are longer and pause on hover/focus (#54, §6 "How long messages stay").
> **Speaking plants A (KC, 2026-12-11, D50):** a kept plant's voice lives in their details (§4 "Voice";
> [proposal](2026-12-11-speaking-plants.md)); W1 words, no "friend" on screen (§4 "Kept plant words"); 💛 now
> means "keep" and 🌳 is the Meadow (§5); two new tokens, `--radius-voice` and `--dur-voice-beat` (§3, §6).
> **Fruit drink (S1, D54; spot-check 2026-12-09):** the waiting fruit tile, drink box and the seed card's **Regrow** (was Again, #113)
> row (§4 "Fruit drink"). No new tokens.
> **Tutorial (D61–D65, artist spec 2026-12-10):** the master gardener's word, the gift landing, the bee on the first
> bloom, the first-bloom details, the Hive's new lock line and price, and held plots (§4 "Tutorial"; spec
> [2026-12-10-tutorial.md](2026-12-10-tutorial.md)). Four new tokens: `--color-guide`, `--color-guide-soft`, `--icon-bee`,
> `--dur-bee` (§1, §2, §6).
> **Meadow, lively B (KC, 2026-12-10, D81) and the state words (D78):** the Meadow is one fenced field with a sky band,
> dot flowers and bigger art; a rooted plant is **Awake / Napping / Resting** (☀️ 😴 🌙; since D148 only **Awake / Resting**, ☀️ 🌙), sleep marks on dark discs (M1).
> §4 "Meadow field", spec [2026-12-10-meadow-lift.md](2026-12-10-meadow-lift.md). New tokens: `--color-nap` (retired, D148),
> `--color-rest-shade`, `--color-awake-soft`, `--meadow-*`, `--mark*` (§1, §2, §3). Care is `Water · 6 💧` (D82).
> **Batch 15 (artist specs, 2026-12-10; [2026-12-10-batch15.md](2026-12-10-batch15.md)):** ☀️ gets a day disc like the 🌙
> (#141, `--color-day`); **inline icons never below 20px** (#150, `--icon-inline*`, §5) with larger marks, packets and
> "who rests" faces; the kept-plant tile's gift moves to a top-right corner mark (#138/#146 A, `--mark-corner*`); a 💛
> keep mark on the packets of kinds that can stay (#137, `--mark-packet*`, `--gap-tray-row`); the seed card's note line
> (`.ledger-note`: Regrow #148, keep #137). **Rename in place** (#58 R1, KC D98): the name becomes the field where it is, ✓ inside the field, the popover's ✕ hidden while renaming, ✓ / Enter / Done save, tapping away or Esc cancels (D154 b, amends D98); on phones the garden's name is a tag hanging from the bar's left ledge (`--garden-name-w`, `--garden-tag-max-w`, `--field-ok`; `--builder-tag-clear` 24).
> **Phone tab bar (D120, KC 2026-12-10):** phones and tablets switch rooms with a bottom bar, 🪣 Well · 🐝 Hive · 🌼 Garden
> (raised, centre) · 📖 Almanac · 🌳 Meadow; each tab swaps the whole screen; it never scrolls sideways (a sixth room takes `More`).
> §3 `--tab*` tokens, §4 "Tab bar", §7, §8. Build spec: [2026-12-10-phone-tabs.md](2026-12-10-phone-tabs.md#build-spec-d120). Built after the glossary batch.
> **Phase 2 (D147–D154, built dc5244e; spot-checked 2026-12-10):** one rest state, **Resting** 🌙, with the Well's reason
> as a note (D148, D153; 😴, "napping" and `--color-nap` are gone). **Rose means keeping and a kept plant's own things**;
> `🐝 Pollinate` is a plain sticker (D151). **One leading-icon slot** for every two-line button (`button.lead`, D151 item 3).
> **One box for a pick-one step** (partners, who rests; D151 item 5). **The keep heart** is the drawn rose heart
> everywhere, on a cream disc on rose and dark surfaces (D151 item 1). **Herb pots** have a 🪴 placing mode, a tile
> preview and a growing ring (D147 item 6, D151 item 6). **Progress fills glint** (D151 item 7). **Desktop never scrolls
> the page** (D151 item 4, §7). **Copy:** a capital after ` · `, `or` lists, colon labels, tapping away from a name
> cancels (D154, §4a). The clearing is the **Nursery** (D149, §4 "Nursery sign"). New tokens: `--icon-blocked-filter`,
> `--preview-wash`, `--dur-glint`.
> **Phase 3 (2026-12-10, D155, D159–D164; [words](2026-12-10-phase3-words.md), [spot-check](2026-12-10-phase3-spotcheck.md)):**
> going to seed is told as **birds bringing a seed** (🐦, one verb: "bring"); each seed tab ends with an **Unlock sign**
> (§4); seed cards say where a brought seed came from (**source line**); seedlings and line seeds share one **perk line**;
> the Meadow's water words say plants **drink** and the Well **has room**; `🪴 Place a pot` hides while another way in shows.
> **Phase 4 visual fixes (D170, 2026-12-10; [spec](2026-12-10-phase4-visual.md)):** a chapter or level named in a line wears
> the **chapter mark** (its book's disc, small; a bare 💧 / 🐝 means the thing itself); the Veggies (and Fruits) sign shows
> the next coin seed and the dimmed packet goes (amends D39); one green at a time (the sign or a packet); the water line
> glints; one-line clipped text uses `--leading-icon`; the researcher's badge is `.helper-badge.page`.
> **Almanac shelf (built dd820e8; [spec](2026-12-10-almanac-shelf-spec.md), [spot-check](2026-12-10-shelf-and-b-spotcheck.md)):**
> the Almanac is a shelf of books, one open at a time (§4 "Almanac book", "Study row", "Study button"). It replaces the
> old chapter row and ribbons. **Option B (D166, D167):** with herbs off there is no 🌿 Herbs book, Herbs tab or pot job.

**Feel:** a picture-book garden on a sunny morning. Peach paper, a wooden raised bed on grass,
a picket fence, ink-outlined "stickers" for everything you can touch. Cozy and a little playful,
but the plants stay the brightest thing on screen. Calm by default; small happy motion when
something is ready.

**Rules for the developer:** use only `var(--…)` tokens from this guide. Never type a hex code,
pixel size for type, or duration. If something isn't covered here, ask the UI designer, who adds
it here first.

**The storybook rule:** anything you can tap has an ink outline (`--outline`) and, if it is a
raised control, the hard sticker drop (`--lift`). Things you can't tap (scenery, decorations,
captions) have no outline. That makes "what can I touch?" readable without colour.

---

## 1. Color

Names are semantic (what it's for, not what it looks like), so a dark palette can swap values
later. Contrast ratios are WCAG 2.x, checked with the standard formula.

### Base
| Token | Hex | Use it for |
|---|---|---|
| `--color-bg` | `#FCEFD9` | Paper: page background of sheets, panels, Almanac |
| `--color-surface` | `#FFF8EC` | Stickers: pills, cards, dock, tab bar, buttons (secondary), tags |
| `--color-surface-sunken` | `#F3E2C4` | Status boxes, level badges, seed-track stones not reached |
| `--color-text` | `#2A2320` | All body text and headings (ink) |
| `--color-text-muted` | `#6B5B4E` | Secondary text: timers, hints, captions |
| `--color-outline` | `#2A2320` | Ink outline + sticker drop on every tappable thing |
| `--color-border` | `#E2CBA4` | Decorative dividers, progress tracks (never a control's only edge) |
| `--color-border-strong` | `#8A7560` | Unselected segment edges, dashed "not yet" edges (≥3:1) |

### Brand
| Token | Hex | Use it for |
|---|---|---|
| `--color-primary` | `#2F6F3E` | Primary buttons, progress fills, a studying book's line and row edge (leaf green) |
| `--color-primary-pressed` | `#24572F` | Primary pressed; active tab label; text links |
| `--color-primary-soft` | `#D9EBC8` | Selected backgrounds (tab, segment, packet, place), "Builder free" chip |
| `--color-secondary` | `#B83B26` | Tomato: rare emphasis (one per screen at most), shop sale tags |
| `--color-secondary-soft` | `#F9DCD3` | Tomato tint backgrounds |
| `--color-accent` | `#F2B632` | Sunflower: the ready ring, "✓ Ready" pill, Undo button, notification dot |
| `--color-accent-text` | `#85570A` | Honey-coloured text; "next" seed-track step; seed button edge |
| `--color-accent-soft` | `#FDE7B0` | Seed packets, "go to seed" button, milestone goal |

### Scene (the garden and yard)
| Token | Hex | Use it for |
|---|---|---|
| `--color-grass` | `#9CC27A` | Ground of the Garden and Yard screens (never behind text without a tag) |
| `--color-grass-dark` | `#86B064` | Locked meadow behind the fence |
| `--color-path` / `--color-path-edge` | `#E9D3A8` / `#D7BC88` | Paths (decoration); the ground of a **held plot** (§4 "Tutorial") |
| `--color-wood` / `--color-wood-dark` | `#A8713F` / `#6E4523` | Raised-bed frame, fence posts, packet edge |
| `--color-soil` | `#7A4E2E` | Planted plot tile |
| `--color-soil-dark` | `#4A2E19` | Plot edge, skipped-plot hatch |
| `--color-soil-empty` | `#8F5F39` | Furrow stripes on an empty plot |
| `--color-pebble` | `#C8B9A3` | Pebbles on a rocky (🪨) plot, which is untilled `--color-soil-empty` (#164 / D110, look A with the larger rock, KC #61; [batch 17](2026-12-10-batch17-packet-rocks.md)). Decoration only (2.8:1 on soil) |
| `--color-text-on-soil` | `#FFF4E2` | Text on plot tiles |
| `--color-water` | `#2E6A9E` | Water text |
| `--color-water-fill` | `#3A74AA` | Water bars (well, resource pill) |
| `--color-pot` | `#C46F45` | Herb pot body (outlined in ink) |
| `--color-sky` | `#D7ECF5` | Optional sky band (decoration; never behind loose text) |

### Friends, mothers and water (layout pass L3, KC 2026-12-09)
| Token | Hex | Use it for |
|---|---|---|
| `--color-friend` | `#A63D6B` | Rose: **keeping, and a kept plant's own things** (D151 item 2): the name pill edge, the keep heart, the Keep buttons (also the name step's Keep), 🌳 Move to the Meadow, the gift ring, line and progress line, the pollen chip, the **voice bubble and voice toast edge** (D50). Actions that *use* a kept plant (🐝 Pollinate, take seeds, rest) are plain stickers; their icon carries the meaning |
| `--color-friend-soft` | `#F9DFE8` | Name pill, Meadow header, kept-plant details header, the voice bubble's arrival halo, the voice toast's face circle |
| `--color-rest` | `#4D4A8C` | Dusk: the 🌙 resting disc, the chosen 🌙 Rest half's text |
| `--color-rest-soft` | `#E6E4F2` | The chosen 🌙 Rest half of the switch |
| `--color-rest-shade` | `#4D4A8C4D` | Dusk at 30%: the soft oval behind a resting plant in the Meadow (decoration only, D81) |
| `--color-awake-soft` | `#FFF0C4` | Morning pale: the chosen ☀️ Awake half of the switch (D78, D89) |
| `--color-day` | `#2E6A9E` | Day sky: the disc behind ☀️ wherever it sits beside a word (switch, subline, state note, cups line; #141). Same value as `--color-water`, its own name: it's a sky, and never appears without the ☀️ |
| `--color-water-soft` | `#DCEAF6` | Well tint, a filled petal mark, the 💧 Water book's disc |
| `--color-herb-soft` | `#E5EBCB` | Sage: the 🌿 Herbs book's disc (decoration; the emoji says it). Unused while herbs are off (D167) |

### The master gardener (tutorial, 2026-12-10)
| Token | Hex | Use it for |
|---|---|---|
| `--color-guide` | `#2F6F3E` | The master gardener's word: its card edge and face ring (leaf green; own name so the gardener can get their own colour and dark value without touching buttons) |
| `--color-guide-soft` | `#D9EBC8` | The master gardener's face circle |

Cards on grass keep the 2px ink outline (rose on grass is only 3.0). Contrast and colour-blind
checks: [layout pass §4](2026-12-09-layout-pass.md) and [lp-colorblind-check.png](mockups/lp-colorblind-check.png).

### States
| Token | Hex | Use it for |
|---|---|---|
| `--color-success` | `#2F6F3E` | The "after" number in a knob ("→ **185 💧**") |
| `--color-warning` | `#8F5800` | "Not enough" text ("needs 8 💧") |
| `--color-warning-soft` | `#FFF1D6` | "Not yet" boxes in details, a nudged packet / currency background (R2) |
| `--color-error` | `#B3412E` | Error toast background, Dig up text/edge/drop |
| `--color-error-soft` | `#FBEFEA` | Danger button hover |
| `--color-info` | `#2E6A9E` | Info text |
| `--color-focus` | `#1F5F99` | Focus ring (always drawn with a paper gap, see `--focus-ring`) |
| `--color-disabled-bg` | `#EFE3CF` | Disabled button / packet background |
| `--color-disabled-text` | `#7F705F` | Disabled text (exempt from AA; still 3.8:1) |
| `--color-scrim` | `rgba(42,35,32,.40)` | Behind open sheets |
| `--color-toast` | `#2A2320` | Toast background |
| `--color-active-knob` | `#F3F8EC` | Background of a knob card that is building/studying |

### Contrast (checked 2026-12-09)
| Pair | Ratio | Needs |
|---|---|---|
| text on bg / surface / sunken | 13.6 / 14.6 / 12.1 | 4.5 ✓ |
| text-muted on bg / surface / sunken | 5.7 / 6.2 / 5.1 | 4.5 ✓ |
| white on primary / primary-pressed | 6.1 / 8.5 | 4.5 ✓ |
| primary-pressed on primary-soft (active tab, links) | 6.7 | 4.5 ✓ |
| text on primary-soft | 12.3 | 4.5 ✓ |
| white on secondary; secondary on surface | 5.7 / 5.4 | 4.5 ✓ |
| text on accent (Ready pill, Undo) / accent-soft | 8.5 / 12.7 | 4.5 ✓ |
| accent-text on surface / accent-soft | 5.9 / 5.1 | 4.5 ✓ |
| text-on-soil on soil / soil-dark / soil-empty | 6.5 / 11.4 / 5.0 | 4.5 ✓ |
| success on surface | 5.7 | 4.5 ✓ |
| success / text-muted on active-knob | 5.6 / 6.0 | 4.5 ✓ |
| accent-text on bg (seed-track "next"); text-muted on accent-soft (seed button subline) | 5.5 / 5.3 | 4.5 ✓ |
| error on surface; white on error | 5.4 / 5.7 | 4.5 ✓ |
| warning on surface / bg | 5.6 / 5.2 | 4.5 ✓ |
| water on surface | 5.4 | 4.5 ✓ |
| white on toast | 15.4 | 4.5 ✓ |
| white on friend; friend on surface / bg | 6.0 / 5.7 / 5.3 | 4.5 ✓ |
| text / text-muted on friend-soft | 12.3 / 5.2 | 4.5 ✓ |
| rest on rest-soft / surface / bg | 6.3 / 7.4 / 6.9 | 4.5 ✓ |
| text / text-muted on rest-soft | 12.3 / 5.2 | 4.5 ✓ |
| text / water / text-muted on water-soft | 12.6 / 4.7 / 5.3 | 4.5 ✓ |
| 🌙 (sampled `#F8C838`) on the rest disc (D81) | 5.0 | 3 ✓ |
| rest disc vs grass; vs surface (D81) | 3.9; 7.4 | 3 ✓ |
| keep heart (rose, ink edge) on surface / friend-soft; cream disc on rose (D151 item 1a) | 5.7 / 4.8; 5.7 | 3 ✓ |
| growing-pot ring: primary vs the cream gap / the border track (D151 item 6b) | 5.7 / 3.8 | 3 ✓ |
| text on awake-soft (chosen Wake half) | 13.6 | 4.5 ✓ |
| text on the rest shade over grass (`#849E7F`); on a spot's hover / selected fill | 5.3; 9.8 / 10.4 | 4.5 ✓ |
| soil mound vs grass (Meadow spot) | 3.5 | 3 ✓ (UI shape; plus the ink edge, 7.7) |
| ☀️ (sampled `#FFCC00`) on the day disc (#141; was bare on surface / awake-soft at 1.5 / 1.4) | 3.8 | 3 ✓ |
| day disc vs awake-soft (chosen half) / surface | 5.0 / 5.4 | 3 ✓ (UI shape) |
| 💛 (`#FFCC4D`) on the rose keep disc; rose disc vs accent-soft / primary-soft / friend-soft packet (#137) | 4.0; 4.9 / 4.8 / 4.8 | 3 ✓ |
| tile corner marks (#138): surface gift disc vs soil; rose ring vs surface; border track vs soil; filled petal vs soil | 6.7; 5.7; 4.5; 5.8 | 3 ✓ (UI shape) |
| rename field focus edge (`--color-focus`) vs friend-soft / surface (#58, D98) | 5.3 / 6.3 | 3 ✓ |
| Meadow sky, clouds, hill, dot flowers vs grass | 1.2–1.9 | **n/a: decoration only**; the fence's wood-dark edges vs sky 6.8 |
| friend-soft name pill vs soil; friend line vs track | 5.7 / 3.8 | 3 ✓ (UI shape) |
| text on grass (only inside tags; for the record) | 7.7 | — |
| accent ring vs soil / wood-dark | 3.9 / 4.5 | 3 ✓ (UI shape; plus a 2px ink outline) |
| outline (ink) vs grass / paper | 7.7 / 13.6 | 3 ✓ |
| wood-dark (meadow dashes) vs grass | 4.1 | 3 ✓ |
| border-strong vs bg / surface | 3.9 / 4.2 | 3 ✓ |
| primary fill vs border track; water-fill vs track | 3.8 / 3.1 | 3 ✓ |
| focus ring vs paper / surface / grass | 5.9 / 6.3 / 3.3 | 3 ✓ (and a 2px surface gap inside) |
| warning / text / text-muted on warning-soft (R2) | 5.3 / 13.8 / 5.8 | 4.5 ✓ |
| warning on surface (saving-for price) / on accent-soft (R2) | 5.6 / 4.8 | 4.5 ✓ |
| warning on primary-soft (selected short packet's price, D36) | 4.7 | 4.5 ✓ |
| outline (ink) dashed edge vs primary-soft (selected short packet, D36) | 12.3 | 3 ✓ (UI) |
| white / surface-sunken (subline) on toast (callout, R2) | 15.4 / 12.1 | 4.5 ✓ |
| text-muted on bg (currency words, rail status, R2) | 5.7 | 4.5 ✓ |
| accent-text coin line vs border track (R2) | 4.0 | 3 ✓ (UI) |
| border-strong dashed edge vs surface / accent-soft (R2) | 4.2 / 3.6 | 3 ✓ (UI) |
| nudge ring (warning) vs its paper gap (R2) | 5.6 | 3 ✓ (UI); vs grass 2.9, which is why the gap is there |
| voice bubble: text on surface; rose edge vs surface / bg (D50) | 14.6; 5.7 / 5.3 | 4.5 ✓; 3 ✓ (UI shape) |
| voice toast: text / text-muted on surface (D50) | 14.6 / 6.2 | 4.5 ✓ |
| gardener's word: guide edge vs surface / bg / grass; text on guide-soft (tutorial) | 5.7 / 5.3 / 3.0; 12.3 | 3 ✓ (UI shape); 4.5 ✓ |
| held plot: wood-dark dotted edge vs path; path vs the wooden bed (tutorial) | 5.7; 2.8 | 3 ✓ (the edge draws the boundary, not the fill) |
| Hive rail glow (accent) vs paper (tutorial) | 1.6 | **n/a: decoration only** (the entry's words change) |
| gift label flip ring (accent) vs surface / friend-soft (D50) | 1.7 / 1.5 | **n/a: decoration only.** It lasts 1.2s and carries nothing: the label's words change and the chip keeps its own ink edge. Never use it as the only sign of a state |

### Colour blindness
Simulated protanopia, deuteranopia and tritanopia (Machado 2009, full severity) on D1 and D3:
[d-colorblind-check.png](mockups/d-colorblind-check.png). Grass, wood and soil collapse to olive
under protan/deutan, so **colour never carries a state alone**; ink outlines separate every
surface. Each state has a shape and a word:

| State | Shape / icon | Word |
|---|---|---|
| Ready | sunflower ring + ink outline + bob | "✓ Ready" pill + gain chip "+6 🪙" |
| Growing | solid progress bar | name + time left |
| Going to seed (D76, [seed head](2026-12-10-seed-head.md) A) | **striped** bar + bowed parent + drawn seed puff + dashed `→ 🪻` pill (no emoji for the process) | parent's name + time; label "Sunflower, going to seed for lavender, 2 minutes left" |
| Needs water | dashed blue edge + 💧 | "Needs 8 💧" |
| Empty | furrow stripes + dashed edge | "Plant 🫜" |
| Locked land | picket fence + dashed meadow edge + 🔒 sign | "More beds open with 🌱 Soil 2" |
| Plot to clear | grass-dark + dashed wood-dark edge + 🪨 | `−30 🪙` |
| Held plot (tutorial, D64) | sand + **dotted** wood-dark edge + 🪧 | the 🪧 sign, and a tap says `Opens when your first 🎃 pumpkin comes in` (the `After 🎃` tag went with D144) ([check](mockups/tutorial-6-colourblind-check.png)) |
| First bloom before the Hive (D65) | 🐝 resting on the flower | tile label "A bee is resting on it"; rail `Ready to build` |
| Selected (segment, packet, place, tab) | ink outline + ✓ badge (segment, place) or raised sticker | `aria-checked` / `aria-selected` / `aria-current` |
| Kept plant's gift ripening / ripe (#138 A, #176) | grey 🎁 corner disc with a filling rose ring / full-colour ✓ Gift pip + ready ring | the pip's "✓ Gift" |
| Rooted plant awake / resting (D78, D81, D148) | no mark / 🌙 on a dusk disc + the dusk oval; the Well's case adds its note in details | `awake` / `resting` ([check](mockups/meadow-lively-colourblind.png)) |
| A plot a pot would help (placing mode, D151 item 6) | primary-soft 2px inner edge + leaf wash + the herb's icon in the corner | the herb icon; the ＋'s label names the plots it helps |
| A blocked pick (a resting partner, a resting plant's 🐝) | disabled-bg, dashed edge, the face or icon greyed and paled (`--icon-blocked-filter`), 🌙 disc | the subline `Wake first` / `Wake Pip first` |
| Helper free / busy (#44 builder, #67 researcher) | dashed chip + 💤 / solid chip + 🔨 (builder) or the page-turning 📖 (researcher) + progress line; the researcher is told apart by 🧑‍🌾 + its always-on 📖 and its fixed place (left of the builder) | "Builder free" / "Well getting bigger · 29m left"; "Free to study" / "Studying 🌱 Soil 2 · 9m 59s left" (phone: "Free" / "29m") |

No separate colour-blind mode is needed (stretch goal stays parked).
R2 check: [r2-colorblind-check.png](mockups/r2-colorblind-check.png). "Saving for" stays distinct by its
dashed edge + coin line; the nudge by its ring + callout + shake; clear-able vs research-locked plots
by rock vs padlock + tag text.

---

## 2. Typography
| Token | Value |
|---|---|
| `--font-ui` | `'Nunito', ui-rounded, 'SF Pro Rounded', system-ui, sans-serif` |
| `--font-display` | `'Baloo 2', 'Nunito', ui-rounded, system-ui, sans-serif` (titles, place tags, dock label, chapter titles) |
| `--font-num` | `font-variant-numeric: tabular-nums` on every number that ticks |

Load Nunito 600/700/800 and Baloo 2 700/800 from Google Fonts with `display=swap`.

| Token | Size / line height | Weight | Used for |
|---|---|---|---|
Scale 2 (layout pass R2, 2026-12-09): every size one step up, the plant the most.

| Token | Size / line height | Weight | Used for |
|---|---|---|---|
| `--text-xs` | 12px / 1.3 | 800 | Badges, Ready pill, counts, currency words |
| `--text-sm` | 14px / 1.35 | 700–800 | Timers, sublines, captions, tags; tile labels on phone use `--text-tile` 13px |
| `--text-md` | 16px / 1.4 | 700 | Body, buttons, plot names (desktop), toasts |
| `--text-lg` | 18px / 1.35 | 800 | Rail names, knob names, dock label, section titles (`--text-section`) |
| `--text-num` | 20px | 800 | A currency's number in the top bar |
| `--text-xl` | 22px / 1.15 | 800 display | Popover / dock titles |
| `--text-2xl` | 28px / 1.1 | 800 display | Logo, sheet titles |
| `--text-title` | 32px / 1.05 | 800 display | Place panel title |
| `--icon-plot` | `calc(var(--plot) * .53)` slot, glyph .85 of it: 80 / 68 at a 150px tile (desktop) · 52 / 46 (phone) | | Plant on a plot |
| `--icon-ui` | 28px slot, 24px emoji | | Buttons, segments, tabs, gift chip height |
| `--icon-res` | 30px slot, 26px emoji (desktop) · 26 / 22 (phone) | | Currency icons |
| `--icon-packet` | 40px slot, 36px emoji, every size (#150; was 36 / 32) | | Seed packet sprite |
| `--icon-pick` | 40px slot, 36px emoji (#150; was `--icon-ui`) | | A face you pick from a grid ("Who rests instead?") |
| `--icon-next-glyph` | 22px emoji, every size (phase-3 spot-check, F5; in `theme.css`) | | A plant you'll get, shown small: the go-to-seed button's result emoji and the Unlock sign's faded next flower |
| `--icon-inline` / `--icon-inline-min` | 1.4em / 20px: `font-size: max(var(--icon-inline-min), var(--icon-inline))` | | **Any emoji inside text** (#150, §5 "Inline icons") |
| `--leading-tag` | line-height 20px | | Every `.tag`: fits a 20px inline emoji (§5 "Inline icons") |
| `--leading-icon` | line-height `max(1.5em, 24px)` | | Text that wraps and may hold an emoji (§5 "Inline icons"); **also any one-line `overflow: hidden` text that may hold an emoji** (an ellipsis line clips at its line box: D170 item 8) |
| `--icon-build` | 34px slot, 30px emoji, every size | | The 👷 on a build button (#128) |
| (retired 2026-12-10) `--icon-face` | | | Removed with the tiles; "Who rests instead?" faces use `--icon-pick` (#150) |
| `--meadow-art` | 64px slot (phone, tablet) · 80px (≥1200px); the art fills it | | A rooted plant in the Meadow field (D81) |
| `--mark` / `--mark-glyph` | 32 / 20px (phone) · 36 / 24px (≥1200px) (#150; were 30 / 17 · 34 / 20) | | A sleep disc on a Meadow spot |
| `--mark-inline` / `--mark-inline-glyph` | 28 / 20px (#141/#150; were 22 / 13) | | A state disc beside a word: ☀️ day, 🌙 dusk, one box for both; also the keep heart's cream disc on a rose button or the dark toast (D151 item 1a; heart 18px inside) |
| `--mark-corner` / `--mark-corner-glyph` | 28 / 20px (phone) · 34 / 24px (≥1200px); ring `--mark-corner-ring` 3px | | A kept-plant tile's corner marks: 💧 petal (top-left), ripening 🎁 (top-right) (#138 A) |
| `--icon-waiting-filter` | `grayscale(1)` | | #176: a mark that's still on its way is grey: the ripening 🎁's glyph (on its inner `.gift-glyph` span, never the ring) and the unwatered petal. Full colour means ready |
| `--icon-blocked-filter` | `grayscale(1) opacity(.55)` | | D151 items 2 and 5: art on a **blocked** choice (a resting partner's face, the 🐝 on a blocked Pollinate). Paler than waiting, so dark art (a radish) never reads as a black silhouette; it sits on `--color-disabled-bg` |
| `--preview-wash` | 16% | | D151 item 6: how much `--color-primary-soft` washes a plot a pot would help. Light on purpose: the plant must not look disabled |
| `--mark-packet` / `--mark-packet-glyph` | 26 / 20px, every size | | The 💛 keep mark on a seed packet (#137) |
| `--icon-place` | 52px slot | | Yard places |
| `--icon-hero` | 56px slot | | Plot sheet title |
| `--icon-chapter` | 96px slot | | Almanac chapter art (later; the shelf uses `--book-disc`) |
| `--book-disc` / `--book-disc-glyph` | 44 / 24px, every size | | An Almanac book's tinted chapter disc |
| `--chapter-mark` / `--chapter-mark-glyph` | 22 / 14px, every size | | The chapter mark: a chapter or level named in a line (D170 item 6, §4 "Chapter mark") |

Text never goes below 12px (R2); 12px is only for short badges and the currency words.

## 3. Spacing, radius, shadow, border
- **Spacing** (`--space-N`): 1 = 2px · 2 = 4px · 3 = 6px · 4 = 8px · 5 = 12px · 6 = 16px · 7 = 24px · 8 = 32px.
  Screen edge padding 10px (scene screens) / 16px (sheets) / 32px (desktop). Plot gap 8px; bed padding 10px.
- **Radius:** `--radius-sm` 8px (badges) · `--radius-md` 12px (packets, kind picker) · `--radius-sticker` 14px
  (buttons, pills, segments, plots, tabs) · `--radius-lg` 16px (knob cards) · `--radius-bed` 20px
  (bed, meadow) · `--radius-xl` 24px (sheet/panel top corners, dock 22px) · `--radius-pill` 999px ·
  `--radius-voice` 16px (the voice bubble, D50; its own token so the voice can get its own shape later without
  touching knob cards).
  Big scenery stickers (bed, places) may use slightly uneven corners (e.g. `20px 22px 20px 24px`) for a hand-cut look.
- **Shadow (hard, no blur — the sticker look):** `--lift` `0 3px 0 var(--color-outline)` (buttons, dock,
  bed, places, knob primary) · `--lift-sm` `0 2px 0 var(--color-outline)` (pills, chips, cards) ·
  plots use `inset 0 -4px 0 rgba(0,0,0,.18)` (raised soil). Toast uses `0 3px 0 rgba(0,0,0,.25)`.
  The details popover (`--shadow-pop`) adds a soft `0 10px 30px` ink shadow (18%) under `--lift`, so it reads as
  lifted off the garden; it's the only blurred shadow. Popover width `--pop-w` 340px.
- **Border:** `--outline` `2px solid var(--color-outline)` (every tappable sticker) · `--border-hair` 1.5px
  ink (tags, small chips) · `--border-control` 2px border-strong (unselected segment) · `--border-plot`
  2px soil-dark · ready ring 3px accent + 2px ink · active knob 3px primary.
  **Dashed = "not yet"** (empty, locked, builder free, skipped, disabled). **Solid = here and usable.**
- **Sizes (R2):** `--plot` tile (below) · `--packet-w/h` 66×76 everywhere (since D47 the desktop tray lives in the
  Seeds panel; the old 84×92 desktop size is gone) · `--gap-tray` 10px, 6px at ≥1200px (5 packets across the panel) ·
  `--control-h` 48 (every control) · `--control-h-primary` 52 (primary buttons, currency items) · `--rail-w` 200 ·
  `--panel-w` 400 · `--pop-w` 360 · `--gap-tray-row` 14px (row gap between packet rows, room for the 💛 mark, #137) ·
  `--garden-name-w` 300px (760px+: the top bar's name slot, the same at rest and while renaming; #58, D98) ·
  `--garden-tag-max-w` 55% (phones: the hanging garden-name tag) · `--field-ok` 32px (the ✓ disc inside a rename field).
- **Almanac shelf:** `--book-head-h` 64 (a book's spine: min height and its tap target) · `--book-progress-h` 4 (the
  studying line along a spine's bottom edge) · `--study-w` 128 (the study button's min width; `Need 12 more 🍯` fits,
  it grows past for three-digit prices).
- **Meadow field (D81), phone / ≥1200px:** `--meadow-mound-w` 78 / 96 · `--meadow-mound-h` 18 / 20 · `--meadow-sky-h`
  56 / 68 · `--meadow-hill-h` 22 / 26 · `--meadow-clearing-h` 46 / 52 (§4 "Meadow field"; `--meadow-stagger` retired by D100).
  `--mother-w/h` and `--icon-face` were retired on 2026-12-10 (the field is built).
- **Pollinating and the hatch (test 2, D104/D105/D111; [spec](2026-12-10-hatch.md)), phone / ≥1200px:**
  `--meadow-clearing-busy-h` 112 / 132 (the clearing while it holds a seed or seedling) · `--hatch-seed` 40 / 48 (the
  closed seed) · `--clearing-bee` 24 / 28 (the pollinating bee) · `--packet-parent` 20px (a seedling packet's parent
  faces) · `--family-link-near` 4px (the seedling card's line to the parent it takes after) · `--two-tone-mix` 40% (a
  hybrid's pale second tone: its own colour mixed into `--color-surface`).
- **Keep mark (#60, KC: Q2):** a drawn rose heart with an ink edge, `--keep-heart-small` 14px, inside a packet's top-left
  corner (18px inline before the seed card's note). It replaces the 💛-on-a-disc; `--mark-packet*` retire when it's built.
  [Batch 17](2026-12-10-batch17-packet-rocks.md).
- **Rocky plot (#164 / D110, KC #61: A):** untilled `--color-soil-empty`, seven `--color-pebble` pebbles sized
  `--pebble: calc(var(--icon-plot) * .1)`, the 🪨 at full `--icon-plot-glyph`, a 2px dashed soil-dark edge.
- **Tile pills and ghosts (D144, 2026-12-10):** `--tag-pad-tight` 6px (a tag's inline padding on a narrow tile, so a
  4-digit cost like `−1800 🪙` fits 65px of tile content at 360; the usual tag padding is 10px) · `--ghost-opacity` .55
  (an empty plot's and an empty pot's ghost sprite, with `saturate(.6)`; it says "plant here" alone now that the `Plant`
  pill is gone; was .45).
- **Nudge (R2):** `--nudge-ring` `0 0 0 2px var(--color-surface), 0 0 0 5px var(--color-warning)`: paper gap like the
  focus ring, amber-brown instead of blue, always with a callout, so the two never mix up.
- **Raw values still in `src/style.css`** (open, 2026-12-10; not tokens yet): grass dots `rgb(255 255 255 / .22)`
  and `rgb(40 70 20 / .10)`; meadow fence slats `rgb(110 69 35 / .28)`; plot bar track `rgba(0,0,0,.32)`;
  raised-soil inset `rgba(0,0,0,.18)`; toast drop `rgba(0,0,0,.25)`; and a few px sizes (seed card row gap 6px
  and chip gap 5px, chip heights 38/34, the phone gift chip 22h, rail badge line 20px). Proposed names when
  they're tokenised: `--color-grass-dot-light/-dark`, `--color-fence-slat`, `--color-track-on-soil`,
  `--shadow-soil`, `--shadow-toast`, `--chip-h` / `--chip-h-phone`. The text-field style is also still to define.
- **Tab bar (D120; phones and tablets):** `--tabbar-h` 64 (+ safe area) · `--tab-icon` 36 / `--tab-icon-glyph` 22 · `--tab-badge-h`
  20 · the raised Garden button `--tab-home` 60 / `--tab-home-glyph` 32, rising `--tab-home-rise` 16 above the bar, in a
  `--tab-home-slot` 76px slot · `--tab-max-w` 120 (tablet: each slot at most this, the five centred).
- **Focus:** `--focus-ring` `0 0 0 2px var(--color-surface), 0 0 0 5px var(--color-focus)`. The paper gap
  keeps it visible on grass, soil and ink alike.

## 4. Components
Every control: **min 44×44px hit area** (pots draw at 38px with an invisible 44px hit area),
`:focus-visible` = `--focus-ring`. Hover only adds; nothing is hover-only (touch first, app port later).
**Pressed = the sticker presses down:** `translateY(3px)` and the `--lift` drop goes to 0, 90ms.

| Component | Default | Hover (pointer) | Pressed | Focus | Disabled |
|---|---|---|---|---|---|
| **Primary button** | primary bg, white text, `--outline`, `--lift`, radius-sticker, min 46h × 92w; label + subline ("Raise / 90 🪙 · 40m") | bg primary-pressed | sticker press | ring | disabled-bg, disabled-text, 2px dashed border-strong, no lift; label says why ("📖 Busy", "Need 320 🪙"). `aria-disabled="true"`, never native `disabled`: it stays focusable and a tap answers (§4 "Blocked taps") |
| **Secondary button** | surface bg, text, `--outline`, `--lift` | bg surface-sunken | press | ring | as primary |
| **Build button** (👷; one `BuildButton` for Clear plot, Make bigger, Build, Make pot; #128, 2026-12-10) | a primary button whose 👷 sits **left of both lines** in a `--icon-build` slot (34px, 30px glyph, every size, about 70% of the 48px inner height), `--space-4` gap; label over subline, left-aligned beside it, the pair centred in the button (grid `auto auto`, 👷 spans both rows). Measured fit: Make bigger 176×49, Clear plot 328×52, no overflow | as primary | press | ring | as primary; the 👷 stays full colour (it says who would do it), the subline says why |
| **Danger button** (Dig up) | surface bg, error text, 2px error edge, error drop | bg error-soft | press | ring | as primary |
| **Text link** | primary-pressed, 800, underline **under the words only**, never under an icon or the space after it (D144: `.ic` is `display: inline-block` or the words sit in their own span; the gap after the icon is a margin); hit area 44px tall via `padding-block` + equal negative `margin-block` (`.go-link`), so lines don't spread. Never takes a control's `min-height` (a link in a `.row` is text, not a button) | primary-soft fill clipped to the words (`background-clip: content-box`, #104), not the hit area | — | ring | — |
| **Plot choices** (a ready plot with 2+ choices; D24 note) | its details (popover beside the tile at ≥1200px; under the tile on phone): title "🌻 Sunflower is ready" + ✕; the take buttons (58h, word + gain: `Sell` / `+6 🪙`, `Hive` / `Honey later` (item 5 of D175, [j words](2026-12-10-j-words.md): the flower goes to the Hive, so no 🍯, no plus, no number; spoken "Hive, honey later"; the seed card and the Hive slot carry the amount), `Notes` / `+1 📖`; no leading icon, the gain already carries it, D59, KC #9 2026-12-09. 👷 on builder buttons and 💛 on Keep stay: there the icon adds meaning); full-width **go to seed** button, result first (D76, [seed head](2026-12-10-seed-head.md)): `🪻 Lavender · 4m` (result emoji 22px) / `Goes to seed · Birds bring it · No harvest` (262 of 292px at 360; peas: `🍀 Clover · 2m`); 56h, accent-soft, 2px dashed accent-text, `--lift`, subline accent-text; read "Let it go to seed. Birds bring lavender in 4 minutes. Gives up this harvest."; the first time, `New` + "Your garden's grown, and the birds have noticed. Let this one go to seed, and they'll bring 🪻 lavender." (opens with 🌱 Soil 2, D160; no lock line on a ready flower before it: the Flowers sign says it); "Plot details" link | | buttons press | ring; focus moves to title on open, back to the plot on close | a take the plant can't do is disabled with reason ("Hive full") |
| **Plot tile** | soil, 2px soil-dark, raised-soil inset; 4 columns; 84px tall on phone | edge lightens | scale(.97) 90ms | ring | locked: fence meadow, not tiles |
| **Plot, seeding** (`.plot.seeding`, D76; [seed head](2026-12-10-seed-head.md) option A) | a growing-type tile. Sprite slot: the parent at `--icon-plot-glyph` × .64, bottom-left, bowed 16° from its foot, full colour; the drawn seed puff (SVG: `--color-primary` stalk, `--color-surface` disc with 1.4px ink edge, 16 `--color-accent-text` rays with tufts, accent-text centre) top-right at `--icon-plot` × .74, `scale(.45 + .55 × progress)` from its stalk's foot. `→ 🪻` result pill top-left (accent-soft, 1.5px dashed accent-text, 22px / 28px ≥760px). Name: the parent's. Status: striped accent bar + time. Read: "Sunflower, going to seed. Birds bring lavender in 2 minutes". Tap: details subline `Going to seed`, box titled `Seed head` with `Birds bring 🪻 lavender in 2m` + striped bar, Dig up (`frees the plot · nothing comes back`). Done live: six 8px cream seeds drift up-right off the puff (`--dur-seed-drift` 900ms, 60ms apart; each holds full opacity to 55% of its trip, then fades) while the parent and the `→` pill fade (`--dur-slow`) and the **puff stays, emptying, over the whole drift** (`--dur-seed-drift`, ease-in; [spot-check](2026-12-10-slice1-spotcheck.md)), then the empty plot. Start toast (Undo): `🌻 Sunflower is going to seed · Birds will bring 🪻 lavender`. Done toast `🐦 The birds left 🪻 lavender · In your seeds for good` (at the plot on phones), the packet pops in with `New` (top-right) until tried. Come-back: empty plot, the toast once | as any plot | as any plot | ring | — |
| **Plot, ready** | 3px accent ring + 2px ink, ✓ Ready pill top-right, gain chip(s) for what it gives (`+18 🪙`; a flower adds `+1 🍯` once the hive is built). One choice: one tap harvests; 2+ choices open Plot choices | | | | |
| **Herb pot** | pot colour, ink outline, lift-sm, on a bed corner. An empty pot shows the picked herb as a ghost (`--ghost-opacity`, saturate .6, as an empty plot's seed). Labels: `Empty pot` / `Empty pot, plant basil` / `Basil pot, growing, helps in 39 minutes` / `Basil pot, fully grown, helping 4 plots`; `aria-expanded` while its details are open | | press | ring | — |
| **Pot details** (D48, #101; [spec batch](2026-12-10-spec-batch.md) §2) | the details popover, never a strip under the bed. **Empty, an herb picked:** the tap plants (no popover). **Empty, none picked:** the tap picks an herb (the last planted, else the first), switches the tray to Herbs and opens 🪴 `Empty pot` / `Next tap plants 🌿 basil`, a need line if short, `🪴 Pick up pot` / `waits by the bed`. **Growing:** 🌱 `Basil` / `Helps once grown`; box Growing `Helps in 39m` + bar; Pick up; Dig up. **Full:** 🌿 `Basil` / `Helping 4 plots`; note `Picking it pauses its help for 1h.`; takes `Sell` / `+6 🪙`, `Notes` / `+3 📖` (`.take-buttons`, 2 columns); Pick up; Dig up (`The seed comes back, the Water does not`, KC's words, D150 / `Frees the pot · nothing comes back`). Pick up and Dig up are full width, 52h, stacked with an 8px gap, the danger button last. A growing or full pot never switches the tray | | buttons press | ring; focus to title, back to the pot | — |
| **🪴 Placing mode, ＋ corner / pot being made / pots waiting** (D52; D147 item 6, D151 item 6) | **Outside the mode the bed shows only real pots** (and one being made): no ＋, no dim corners, ever. **Entering:** `🪴 Place a pot` (Herbs tab), the waiting chip, or the herb need line's `Place one` link. **One way in at a time in the dock** (phase-3 words §7): the button hides while a pot is waiting (the chip says Place) or while the picked herb's card shows the need line. **Mode bar:** primary-soft strip, 1.5px primary edge, `--radius-md`, `🪴 Place a pot · Tap a ＋` (`--text-md` 800, one line) and `Done` (secondary, 44h). Phone and tablet: above the bed. Desktop (≥1200px): **under the bed, in the waiting chip's place**, so the bed never moves and the page still fits a 720px window. While the bar shows, the waiting chip hides (its one action is the mode). Done, Esc or a tap outside the bed (the seed tray too) ends it. **＋:** only on corners touching an open plot; surface, 2px dashed primary; 38px drawn (28px on phones), 44px hit. First tap **previews**: the plots it would help get a primary-soft 2px inner edge, a `--preview-wash` leaf wash and the herb's icon (`--text-md`) bottom-right; the ＋ gets the selected ring. A second tap on it places the pot (`🪴 Pot set down` + Undo) or, with none waiting, opens the build details (🪴 `Herb pot` / `A home for an herb`, `👷 Make herb pot`, D147 item 8). **No hover tips on pots or ＋.** The preview is also a selected pot's look (no accent outline for "helps"). Being made: sunken, 2px dashed ink, 🛠️, not a button. **Pots waiting** chip under the bed: `1 🪴 pot waiting · Place` (never "pot" without 🪴), surface pill 44h with a 28px pot circle. **Growing pot:** the gift mark's conic ring in primary (`--mark-corner-ring` 3px, `--p` = growth, border track, ink hairline outside), becoming the full pot's ring. Spec: [phase 2 visual §6](2026-12-10-phase2-visual.md#6-herb-pots) | chip: sunken tint | press | ring | — (dim corners never show) |
| **`🪴 Place a pot` button** (Herbs tab, D147 item 6) | a one-line secondary sticker (ink outline, `--lift`), 44h, padding `0 --space-6`, 🪴 inline at `--icon-inline`, left-aligned under the herb packets with `--space-4` above. On phones it sits inside the dock; on desktop inside the Seeds panel, same place. **Hidden** while placing, while a pot is waiting, or while the picked herb's card shows `Need an empty 🪴 pot · Place one` (its job is making a pot when nothing else is asking for one) | as buttons | press | ring | — |
| **Seed packet** | accent-soft, 2px wood edge, 66×76, sprite (`--icon-packet`) + price; owned count badge top-right. **Keep mark** (#137): once keeping opens (D103: Soil 1 or Water 1), a kind that can be kept shows 💛 on a `--mark-packet` rose disc (`--color-friend`, hairline), `top: -11px; left: var(--space-1)` (overhangs up only, never into the gap); packet label adds ", can be kept"; rows use `--gap-tray-row` | lift 1px | press | ring | dashed, disabled-bg, price in disabled-text |
| **Seed packet, selected** | primary-soft, `--outline`, lift-sm + 3px primary-soft halo | | | | |
| **Kind picker** | surface, 2px border-strong, 56×62, sprite + "Veg ▾" | | | ring | |
| **Yard place** | 84×76 sticker (surface, outline, lift) + display-font name tag; timer tag (ink pill) when busy | | press | ring | not built yet: dashed outline, sprite greyed, "Build" tag |
| **Yard place, selected** | primary-soft, 3px outline, ✓ badge top-left, paper halo | | | | |
| **Knob card** | surface, `--outline`, lift-sm, name + `Lv N`, result "from → **to**", button right | | | ring on button | button disabled with reason |
| **Knob card, in progress** | 3px primary edge, active-knob bg, `Lv 4 → 5`, progress bar, secondary button "📖 26m / studying" | | | | |
| **Slot chip** (top bar) | retired: see **Helper chips (builder, researcher)** below the seed card (#44, #67) | | | | |
| **Currency item** (R2, replaces the resource pill) | no box: icon (`--icon-res`) + tabular number (`--text-num`) + a small muted word under it on desktop ("coins"); water shows `78 / 160` with the next batch as its word and a 4px fill line under the number, which **glints like every running fill** (D151 item 7, D170 item 7: `fillStyle` + `useGlintDelay`; still when the well is full; restarts from empty per batch, never eases backward); 52h tap target | surface-sunken tint | — | ring | **Not enough:** one pulse (`--dur-pulse`): warning-soft tint + nudge ring + warning number; reduced motion: no scale. **Tap:** a callout under it that explains the currency |
| **Callout** (R2) | ink (toast) card, white 16/800 + 14/700 sunken subline, radius 14, pointer toward the target, optional accent shortcut button ("Almanac ›"); one at a time; stays until the next tap anywhere, or `--dur-callout` 6s (title only) / `--dur-callout-long` 9s (with a subline or a shortcut button), paused while hovered or while its button has focus (§6 "How long messages stay"); `role="status"` reads the reason; the target keeps focus | | | | |
| **Packet, short** (R2 "saving for"; D36, 2026-12-11; #99 2026-12-10) | unlocked but can't plant from the tray (**the one "next" seed is no longer a packet**: since D170 item 9 it's on its kind's Unlock sign, [phase-4 §5](2026-12-10-phase4-visual.md#5-the-veggies-sign-takes-over-the-next-coin-seed-d170-item-9-amends-d39); a faded sprite means only #63's ghost, which has a 🔒 badge, no price and no line): **short on coins** = dashed border-strong edge, surface bg, price in warning; **no coin line** (D121, 2026-12-10: a bar means time; the warning colour goes only on what you're short of). **Well too small** = the same dashed look, price in its normal colour (replaces the grey `.dim`, which read as "can't tap"). **Short on water right now:** looks normal (water refills by itself; a tray flipping every minute is noise). **Selected + short:** primary-soft bg, **2px dashed ink** edge (`--outline` width and colour, dashed), the usual 4px primary-soft halo + `--lift-sm`, price stays as unselected | | tap **selects it** like any seed (no shake, no callout, no pulse; the seed card says what's short). The nudge stays on the plot tap | ring | no `aria-disabled` (it's a normal pick now); `aria-label` adds the shortfall: "Turnip, 12 coins, need 3 more coins" / "Pumpkin, 40 coins, well too small" |
| **Seed card** (seed-card clarity **B**, built 2026-12-10; replaces the R2 recipe strip) | see "Seed card" under this table | | | | |
| **Unlock sign** (row marker, D164; [words §8](2026-12-10-phase3-words.md#8-unlock-signs-d164-the-designers-option-b-with-the-next-flower-faded-on-the-flowers-sign), [mockup](mockups/unlock-signs-phone.png)) | A garden row marker, **a sign, not a seed**: always last in the Veggies, Flowers and Fruits tabs (no Herbs sign yet). Hit area `.sign` = the packet slot (`--packet-w` × `--packet-h`), transparent, no lift, only the tray's gap before it (no extra margin: a `--space-4` step made it wrap alone on a desktop row with a free slot; its stake and tilt already set it apart). **Board** 60px wide, surface, 1.5px `--color-border-strong`, `--radius-sm`, `rotate: -4deg`, `--text-xs` 800 muted (6.2:1), two lines max. **Stake** 6×20px, surface-sunken, the same edge, no top edge, `0 0 3px 3px`. **Faces:** the kind's **next seed faded** (`--icon-next-glyph` 22px, `--ghost-opacity` + `grayscale(.35)`) over `More`, else `More` / `veggies` (`fruits`, `flowers`). Flowers: the next flower birds bring. **Veggies and Fruits: the next coin seed** (D170 item 9, amends D39: the one "next" seed lives on its kind's sign, never as a dimmed packet; [phase-4 §5](2026-12-10-phase4-visual.md#5-the-veggies-sign-takes-over-the-next-coin-seed-d170-item-9-amends-d39)). **Tap:** its card in the seed card's slot, `aria-pressed="true"`. **One green at a time, the last tap wins** (D170 item 5): while the sign is on, the picked packet shows its **plain** look (no primary-soft, halo or lift); the pick is still remembered, but **an empty-plot tap while the sign is on doesn't plant**: it turns the sign off and brings the pick's green and card back; the next tap plants (D173 item 2). So while the sign is on, **empty plots drop the picked seed's ghost** (plain soil) and are read `Empty plot, back to your seeds` (spot-check 2026-12-10, [phase-4 spot-check](2026-12-10-phase4-spotcheck.md)); the desktop rail still names the pick (D173). Any packet, another tab or the sign again turns it off. **Card:** tab icon + `More flowers` (display, `--text-lg` 800), then the `Next:` line (text colour) when there is one, then how more come (muted), `--text-sm` 700, `--leading-icon`, prose, real links: Veggies `Next: 🍈 Melon · 60 🪙` (text colour, no link, plain price) or `Next: 🥔 Potato · 268 🪙 · Needs a bigger [🪣 Well]` when the well's too small, then `🪙 New veggies show up as you earn coins.`; once every coin veggie is yours, no Next line and `📖 New veggies come from studying in the [📖 Almanac].` · Fruits with 🍓 next: `Next: 🍓 Strawberry · 34 🪙` above its line · Flowers `Next: 🪻 Lavender · Birds bring it when [🌻 Sunflower] goes to seed · After [(🌱) Soil 2].` (the last clause until Soil 2 is learned; `(🌱)` = the chapter mark) + `🐦 Birds bring new flowers when a plant goes to seed. Some come from the [📖 Almanac].` · Fruits `📖 New fruits come from studying in the [📖 Almanac].` Read: `More veggies, next: melon, 60 Coins` (currency names capitalised when spoken, D106/D107) · `More flowers, next: lavender`; the card's leading emoji are `aria-hidden` (the words say it). **Motion:** none; the face swaps at once when birds bring the next flower or you reach the next coin seed | board surface-sunken (5.1:1), **pointer devices only** (`@media (hover: hover)`), never over the on look | board drops 1px | `--focus-ring` on the 66×76 hit area | — (never disabled). **On:** board primary-soft, `--color-outline` edge and stake, text `--color-text` (12.3:1), face .8 opacity |
| **Build details** (clear a plot, make a pot; #94 / #40, 2026-12-10, [spec batch](2026-12-10-spec-batch.md) §1) | Each fact once: the head names the thing (🪨 `Rocky plot` / `Room for one more plant`; 🪴 `Herb pot` / `A home for an herb`). **Can start:** only the button, `👷 Clear plot` / `−80 🪙 · 30m` (328×52; the popover is 161px). **Can't:** a **job box** above it (`.job-box`: 10px × `--space-5`, `--radius-md`, `--text-md` 800) with `Costs 80 🪙 · 30m`, warning-soft + 1.5px dashed warning when short (no coin line, D121), plain surface + border when the builder is busy; the disabled button says why (`Need 52 more 🪙` wins over `Builder busy · 12m`). **Would leave nothing to plant** (#191 guard, #197): the blocked look with `Keep 🪙 for a seed` on line 2 (read `keep enough Coins for a seed`), no job box change, a tap only nudges (no red toast). No builder row, no "you have" | | press | ring | the job box + the reason on the button |
| **Place lock line and about line** (D139, D140, 2026-12-10; words: [place words](2026-12-10-place-words.md)) | **Open place:** title → about line → content. **Locked:** title → 🔒 lock line → about line → (Hive: its build row). **Lock line** (`.unlock-hint`, `--text-md` 700 text, 🔒, screen readers hear "Locked:"): the condition only, one hop, one sentence with a full stop: `Opens when …` (something in play), `Opens with …` (one Almanac level), `Needs …` (inline in a row, a phrase, no stop). **A row whose next step waits on Almanac levels** (D171's 📦 Boxes on the Hive tab): the row's title alone on line 1 (`📦 Boxes`), the book goal line's lock under it on line 2 (`🔒 Needs [(🌱) Soil 3] + [(💧) Water 2]`, chapter marks, each level a link with its 44px hit area, `--text-md` 700 text colour, `--leading-icon`), no button and no muted subline; it fits one line at 360. **Meadow while keeping is locked** (j1, [j words](2026-12-10-j-words.md)): a second sentence, `You can keep plants once you learn [(🌱) Soil 1] or [(💧) Water 1].`, the one exception to "one hop" (its first hop is itself locked); it goes once Soil 1 or Water 1 is learned. **About line** (`.place-about` + `.muted`: `--text-sm` 700 text-muted, 6.2:1 on surface; `line-height: --leading-icon`; margin `0 0 --space-5`; right under a lock line `margin-top: calc(-1 * --space-2)`): one sentence, the same words locked and open, what the place is for, never a number or live state. Wraps (prose). Seeds has none | | | not focusable (text) | — |
| **Rail entry, later** (R2) | dashed icon circle, muted name, status "Opens soon"; still opens its panel, which says how to unlock it. Opening (any entry, built 2026-12-10): an instant swap to the open look plus one accent glow the first time the open entry is on screen (§4 "Tutorial", Hive rail entry opening) | | | | |
| **Tab bar** (D120; < 1200px) | `nav.tabbar` fixed at the bottom, `--tabbar-h` + safe area, surface, `--outline` top edge. Five slots, never scrolling: Well · Hive · **Garden (raised)** · Almanac · Meadow. **Side tab:** `--tab-icon` tinted disc (rail tints) with a hairline, `--text-xs` 800 muted name. **Garden:** a `--tab-home` disc (🌼) with `--outline` + `--lift`, rising `--tab-home-rise` above the bar; the whole 76×74 slot is the target; side tabs are 64–72×54 on phones. **Badge:** `--tab-badge-h` accent pip, hairline, astride the bar's top edge with its right edge 32px right of the tab's centre (clamped inside the tab), `✓ N` or `New` (text only), only for things ready for you (Garden: ready plots while away; Meadow: `New` seedling, else ripe gifts; others: `New` once when opened). **Locked:** the rail's "later" look; still opens to its lock line. **More** (only with a sixth room): `⋯` disc in the Well's slot, opens a `More places` sheet of rail rows. Spec: [phone tabs](2026-12-10-phone-tabs.md#build-spec-d120) | surface-sunken (side tabs) | side: `translateY(--press-depth)`, no lift | `--focus-ring` (on the disc for Garden) | **Current:** side tab = primary-soft sticker (`--outline`, `--radius-lg`, `--lift-sm`), name in text colour; Garden = pressed in (drops `--press-depth`, no lift, primary-soft fill). Both `aria-current="page"`. Away, Garden's disc is accent-soft and raised |
| **Meadow rail place** (R2 M1; "Meadow" per the neutral-language call) | 🌳 friend-soft icon (was 💛; D50: 💛 now means "keep", so the place reads the same in the rail and its heading `🌳 The meadow`), "Meadow", status "5 of 8 awake" (D78). **Always on the rail** (D56, KC #3 2026-12-09): until the first plant puts down roots it wears the **Rail entry, later** look (dashed icon circle, muted name, "Opens soon") and its panel shows the lock line `🔒 A home for plants you keep, once they've grown roots.` (D68, 2026-12-10; no link, its own gate only, #62). **Rail order is unlock order, the Meadow last** (D67, 2026-12-10; amends D56's second slot, which made the farthest-off place read as next): the phone rail is a 2×2 grid (Well, Hive / Almanac, Meadow) from the first minute; desktop shows Seeds, Well, Hive, Almanac, Meadow. It stays last when it opens. Next step's "🌳 Meadow" is a place link (D40) that opens it, locked or not. Ripe gifts (#39 option A, KC 2026-12-10, built): a 22px ripe-gift chip "🎁 N ready" (`.gift-chip.ripe.place-gifts`) replaces the status line inside the entry, so it never overlaps a neighbour; screen readers hear "N gifts ready". See [2026-12-10-meadow-gift-pip.md](2026-12-10-meadow-gift-pip.md). The panel holds the cups line, the note and the Meadow field (§4 "Meadow field", D81) | | | | |
| **Seeds rail entry** (desktop ≥1200px only; D47, KC 2026-12-11) | first in the rail; 🌱 on primary-soft (`tint-seeds`, same value as the Almanac's; the icon and name tell them apart), name "Seeds"; the status line is **what a plot tap plants, one line, the pick alone** (D143, D144 item 4, 2026-12-10): `🫜 Radish`, `🎃 Pumpkin`, `Pip's 🎃`, `🌱 Pip × Moss` (a seedling: the 🌱 first, so a cut-off pair still says what it is). `Need 3 🪙` and `Well too small` are gone (the plot tap's callout and the seed card say them). **One exception, a second line:** `Need a 🪴 pot` while an herb is picked and no pot is empty (no tap says it yet; artist call 2026-12-10, back to the PM if the herb's plot-tap callout ever says it). The screen-reader sentence keeps the shortfall and the count (`Picked: Pumpkin, need 3 more coins.`; [desktop-fit](2026-12-11-desktop-fit.md#seeds-status-line-what-a-plot-tap-plants)). Each line `white-space: nowrap` with an ellipsis, at **`line-height: --leading-icon`** with its emoji at `vertical-align: -0.1em` (D170 item 8: at 1.2 the clip cut 5.8px off the emoji's bottom). **The slot is 102px** (the entry's inline padding and icon gap are `--space-4`, 2026-12-10), so `🍓 Strawberry`, `🍒 Cherry tree`, `🍋 Lemon tree` and `Need a 🪴 pot` fit. **The emoji stays and long names cut off** (artist call, 2026-12-10): `🌼 Night jasm…`, `🍠 Sweet pota…`, `🎃 Giant pump…`, `🫐 Blueberry…` (late plants; the emoji is what matches the ghost on the bed, and the seed card and the screen-reader sentence hold the full name). No locked or build state | as Place rail entry | press | ring | never |
| **Seeds panel** (desktop ≥1200px; D47) | the place panel with title "🌱 Seeds" and the phone dock's parts in the same order: kind tabs (one row, full width, each tab `flex: 1`, `--text-sm` 800, padding 0 `--space-3`; with 4+ kinds, padding 0 `--space-2` so four fit; it never wraps, and a 5th scrolls sideways), packets 66×76 with `--gap-tray` 6px (5 across), then the **seed card**: name left + ↩ Return right on row 1, the ledger full width under them, 38px chips, a 1.5px dashed border-color line above it. No dock sticker frame (the panel is the paper). When the tray is taller than the window, the card **sticks to the window bottom** (`position: sticky; bottom: 0`, `--color-bg` behind it) | packets/tabs as their own rows | | | |
| **Badge** | pill, text-xs 800, 1.5px ink edge; count = primary/white; level = sunken/text; notification = accent/text | | | | |
| **Seed-track stone** | 48×44 pebble; done = primary-soft + outline + ✓; next = accent-soft + outline, label in accent-text; later = dashed sunken; dotted wood-dark path between | | | | |
| **Almanac book** (the shelf, D132, D144 item 6, D158; [spec](2026-12-10-almanac-shelf-spec.md), built dd820e8) | **Shelf:** below the about line (and the honey line `.almanac-hint`, tucked up `calc(-1 * --space-2)`), one book per offered chapter in `CHAPTER_IDS` order (today 🐝 Bees, 🌱 Soil, 💧 Water; 🌿 Herbs only while herbs are on, D167), `--space-4` apart. **Card:** surface, `--outline`, `--radius-lg`, `--lift-sm`, `overflow: hidden`. **Spine (head):** grid `--book-disc 1fr 20px`, gap `--space-5`, padding `--space-4 --space-5`, min height `--book-head-h`. Disc 44px round, hairline, tinted (Bees accent-soft, Soil primary-soft, Water water-soft, Herbs herb-soft). Name `--font-display` `--text-lg` 800 + `.lv` pill `Lv N` (`--text-xs` 800, 18px line, `0 --space-3`, pill, surface-sunken, 1.5px outline, tabular; Bees = both knobs added up). **Goal line** `--text-sm` 700 muted, `--leading-icon`, **one line, ellipsis**: `Next: ` + the next unlock up to its first colon (`Next: 🌱 Bigger garden`) · Bees `Busy wings · Rich comb` · studying `📖 Soil 2 · 1h 6m` (text colour, tabular) · `All learned` / `More coming later`. Chevron `▸` 18px, rotates 90° open. **The whole spine is one toggle** (`button.book-toggle`, `aria-expanded`, `aria-controls`, its `::after` covers the head). **One book open at a time**; tapping the open one closes it. Which opens on arrival: a link's chapter (glowing) → the one being studied → the last opened (`garden.almanacBook`) → the first you can study. A closed body is `inert`. **Studying:** a `--book-progress-h` primary line on a sunken track along the spine's bottom (4.8:1) | | (the toggle is plain; the card doesn't change on hover) | `--focus-ring` inset on the whole spine (`::after`) | **Locked** (next level waits on another chapter): `2px dashed --color-border-strong`, surface-sunken, no lift; disc dashed, no tint, `grayscale(.8)`; text full opacity; the goal line becomes `🔒 Needs [(💧) Water 2]` in text colour (the chapter mark, below), each level a link above the toggle (`z-index: 1`) with its full **44px hit area: the lock line is not clipped** (`overflow: visible` on `.book-goal.lock`; spot-check S2). A locked book still opens. **Glow** (a link pointed here): a **3px `--color-accent` ring around the card only, no fill**, for `--dur-pulse`, the lift kept; reduced motion: the ring, no fade (spot-check S3). **Done:** `All learned` / `More coming later` |
| **Chapter mark** (D170 item 6, [phase-4 §2](2026-12-10-phase4-visual.md#2-a-chapter-or-level-named-in-a-line-wears-its-books-disc-d170-item-6), [mockup](mockups/phase4-visual-390.png)) | **Every time a line names an Almanac chapter or level** (lock lines, links, callouts, toasts, seed cards, sign cards, the researcher chip), its emoji is drawn in its book's disc, small: `.chapter-mark` `--chapter-mark` 22px circle, `--border-hair`, the book's tint (🐝 accent-soft, 🌱 primary-soft, 💧 water-soft, 🌿 herb-soft; knob levels use 🐝), the emoji at `--chapter-mark-glyph` 14px centred, `vertical-align: middle`, `margin: -2px --space-2 0 0` (it replaces the space after it), then the level's words (`Water 2`). Fits a `--leading-icon` line; not used in 20px pills. **A bare 💧 / 🐝 / 🌱 / 🌿 always means the thing itself** (water spent or got, bees, a seedling, a herb), so `Needs (💧) Water 2` never reads as a cost. In a link it's the icon part (no underline under it). **On the dark `--color-toast` (toasts and callouts): no edge** (`border-color: transparent`). `aria-hidden`; the words say it. Decoration: the emoji, not the tint, tells chapters apart (colour-blind safe). Where it goes: the 16 places in the spec's table; `researchName` (emoji + title as plain text) never reaches the screen | — (inside a link: the link's hover) | — | the link's ring | — |
| **Study row** (inside an open book) | Grid `minmax(0, 1fr) auto`, gap `--space-4`, padding `--space-4 --space-5`, min height 68px, `1.5px dashed --color-border` between rows; a dashed rule under the spine. **Title** = the level the button studies (`Soil 2`, `Busy wings 1`), `--text-md` 800, one line, ellipsis. **Result line** = what the level does, no time: `--text-sm` 700 muted, `--leading-icon`, wraps, **three lines at most** (`line-clamp: 3`; two was too few for `🌱 Bigger garden: plots 7–12 · Going to seed` at 360, spot-check S1); the before → after pair never splits (`.nums` nowrap), the new number `--color-primary-pressed` 800. **Learned footer** (chapter books, once a level is learned): dashed rule, then `Learned: 🌽 Corn · …` (`--text-sm` 700 muted, wraps, padding `--space-3 --space-5 --space-4`); Bees has none. Bees knob titles carry no emoji (the disc says 🐝). **A level that opens a seed** (j2, [j words](2026-12-10-j-words.md)): under the name line (`🌽 Corn`, `--text-sm` 800 text), the seed card's rows as text lines, `Plant −95 🪙 −30 💧` / `Get 🪙 380 in 2h` (a flower `or 🍯 12`, a fruit adds `Regrow −8 💧 → 🪙 67 in 30m`; two seeds = two blocks), label word 800 text colour, numbers 700 muted, tabular, outside the 3-line clamp, from the same code as the seed card. **Each price tag never splits** (`−95 🪙`, `−30 💧`, `🪙 380`: number and icon in one nowrap span; the line wraps between tags, so at 360 it reads `Plant −95 🪙` / `−30 💧`, never a lone `💧`; j spot-check J1). **Soil 1 and Water 1 while keeping is locked:** one more line, `Also: ♥ Keep a plant · 📖 Notes` (drawn keep heart); each item (`♥ Keep a plant`, `📖 Notes`) is nowrap, so it wraps at the ` · ` and never as `Keep a` / `plant`. **Busy wings' line is two parts:** its meaning as a sentence (`Bees make honey quicker from every flower.`, `.study-meaning`, same type as the result line, **outside the 3-line clamp**: at 360 it takes 3 lines and the pair 2, nothing cut), then the example pair (`🌻 Sunflower: 1m → 48s`). **Rich comb keeps its one line** (`🌻 Sunflower makes 2 → 3 🍯`, then `🍯 From every flower: +50% → +52%`): it already says what it means (j spot-check). **Spoken:** a pair with times is read in words, the visible pair `aria-hidden`: "A sunflower: 1 minute now, 48 seconds after." (at max: "A sunflower: 24 seconds."); `1m` alone can be read as "1 metre" (J4) | | | | **Studying:** `--color-active-knob` fill, `inset 3px 0 0 --color-primary` edge (5.6:1), an 8px `Bar` `wide` under the result line, and the button's slot says `📖 9m 59s` / `Studying` (plain text, not a live region). **Knob at its max:** name + `.lv Lv 14`, what it does now, and `✓ All learned` (`--text-sm` 800 success, 5.7:1) in the button's place |
| **Study button** | Like 👷 Build: two lines, **the price with a minus over the time** (`−5 🍯 −4 📖` / `30m`), min width `--study-w`, min height `--control-h-primary`, padding `--space-2`, `nowrap` (it grows, never wraps), tabular. Line 1 `--text-md` 800; line 2 `--text-sm` 700 muted. Surface, `--outline`, `--lift-sm`. Screen readers hear one sentence: `Study Soil 2: 5 Honey, 4 Notes, 30 minutes.`, plus the reason when blocked | `--color-surface-sunken` (`hover: hover` only) | `translateY(--space-1)`, no lift | `--focus-ring` | **Blocked** (`.blocked`, `aria-disabled`, never native `disabled`; a tap nudges, D144 item 1): short of 🍯/📖 → line 2 `Need 3 more 📖` and the currency pulses; researcher busy → the time, plus the busy callout; locked → the time, plus a `Needs [🌱 Soil 2]` callout. Line 2 stays `--color-text-muted` (5.1:1 on the disabled fill); the price uses the disabled text colour |
| **Hive, building** (D174) | `Beehive` + its bar, then the slots row for the whole build; a flower in a slot has the plain waiting look (no bar). **Every filled slot has a spoken label** (`role="img"` + `aria-label`; the `title` is mouse-only and stays): during the build `Sunflower, waiting for the Hive to be built`; built, waiting `Sunflower, waiting, 2 Honey`; built, working `Sunflower, making 2 Honey, 48 seconds left` (J3). Empty slots are decoration (`aria-hidden`) | | | | |
| **Hive, built** | flower slots row; under it one muted line (`.hive-note`, `--space-4` 8px top margin, #107): `Bees turn [flowers] into 🍯: when you harvest one, choose Hive.` "flowers" links the Flowers seeds when there are some (D40) | | | | |
| **Milestone vine** | one leaf per level: filled primary leaves, dashed empty leaves, goal medallion (accent-soft, dashed accent-text) + a text line "3 more to 🫐 Fruit bushes" | | | | |
| **Toast** | ink bg, white text, pill 52h; **Undo** = accent button 44h; a kept plant putting down roots uses the **voice toast** variant (§4 "Voice");  `--dur-toast` 6s (`--dur-toast-long` 9s with a hint after ` · `, D101); error = error bg, `--dur-toast-error` 8s; both pause while hovered or focused. **Placement** (D: toast B, KC 2026-12-11): on phones (max-width 759px) an Undo toast sits 8px under the plot or pot it belongs to, flips above it if there's no room, is centred on it, clamped 8px from the screen edges, and avoids an open details popover; if it fits on neither side, bottom centre. Tablet/desktop (760px+) and toasts with no Undo (errors, the well, herb picking): bottom centre. **Planting's Undo toast** (j3, D175 item 8): `−24 🪙 −8 💧` (own seed `−1 🌻 seed −1 💧`) + `↩ Undo`, on every plant, **bottom centre at every width** (anchored, it would sit on the next plot of a replant run), `--dur-toast`; read as shown, like the sale's `+4 🪙` (j spot-check). On a short phone (360×780) it covers the lower half of the tray's second row for its 6s (watch item, not a fix) | | | | |
| **Sheet** (phone) | paper, outline on top edge, radius-xl top, grabber, display title + ✕ 44; scrim; tab bar stays | | | focus to title on open, back to opener on close; Esc closes | |
| **Panel** (Yard bottom half) | paper, outline top edge, radius-xl top; not a sheet (no scrim), part of the screen | | | | |
| **Rename field** (#58, D98, D154 b) | the name itself becomes the field in place (same spot, font and height; letters don't move): surface, 2px `--color-focus` edge + 1px focus shadow, `--radius-sm`, a ✓ (`--field-ok` primary disc, 44px hit) inside its right edge. While renaming a popover's ✕ hides. **Saves: ✓ / Enter / the keyboard's Done only. Tapping away or Esc cancels** (the old name comes back; a tap outside means "never mind" everywhere, and phones have no Esc). Empty on ✓ = nudge. Phones: the garden's name hangs as a tag from the top bar's left ledge (mirror of the builder tag, `--garden-tag-max-w`) and renames the same way. Spec: [batch 15](2026-12-10-batch15.md) §#58 | | | the field's own focus edge | |
| **Dialog** | Only for irreversible *and* costly actions (Reset game). Centered paper card, outline, title, one sentence, Cancel (secondary) + action (danger). Never native `confirm()`. | | | focus trapped | |
| **Progress bar** | 6px on plots, 8px in sheets, radius-pill; growth solid; seed head striped accent. **Running fills look alive** (D151 item 7): the width eases 1s linear between ticks and a soft light band (white 55% → transparent, 40% of the fill) passes once per `--dur-glint`, every bar in step. Never on ready, paused (⏸) or striped seed bars | | | | |
| **Pick-one box** (D151 item 5: `🐝 Pollinate Pip with:`, `Who rests instead?`) | one `.details-box` (surface, border edge, not rose) holds the question as its title and the face grid; Cancel under the box. Choices that can't be picked stay in the grid, **last**, blocked: disabled-bg, dashed edge, face `--icon-blocked-filter`, their 🌙 disc top-right, subline `Wake first`; a tap shakes and says `Wake Pip first`. Under 390px the box's side padding is `--space-4` so four faces fit; 5+ wrap, never sideways | | press | ring | as described |
| **Leading-icon button** (`button.lead`, D151 item 3) | a button with a subline **and** an icon puts the icon in a `--icon-build` slot (34px, glyph 30px) spanning both lines, gap `--space-4`, the icon + words pair centred: 👷 builds, the keep heart (on its disc), 🌳 Move to the Meadow, 🐝 Pollinate, 🪴 Pick up pot. One-line buttons keep the icon inline at `--icon-inline` | | press | ring | the icon takes `--icon-blocked-filter` |
| **Nursery sign** (D149) | where a seed opens is the **Nursery**. While the clearing is busy (a seed or a seedling), a sign pill `🌱 Nursery` sits in its top-left corner (`--space-3` in): surface, `--border-hair`, `--radius-pill`, `--text-xs` 800, line 20px, padding `0 --space-3`; the 🌱 is text-sized. The seedling card wears the same sign as an eyebrow over its title (`--space-1` below it). The empty clearing has no sign (it's scenery). Both signs are `aria-hidden`; the clearing's label starts `Nursery: ` (`Nursery: Pip and Moss's seedling, new`) and the hatch toast says `🌱 A seedling in the Nursery` | | | | — |
| **Tab bar** | surface, ink top edge, 4 tabs 72h, sprite 24 + label 12; active = primary-soft + outline + primary-pressed label + `aria-current` | | | ring | locked tab: 🔒 replaces sprite |

**Seed card** (seed-card clarity B, KC 2026-12-10; code: `src/ui/garden/recipe.ts`, `SeedRecipe.tsx`,
`RecipeSticker.tsx`). The selected seed's card under the tray. It isn't a button, so it has no ink outline.
- **Rows** (`.ledger`: a 2-column grid, label column auto, gap 6px × `--space-4`):
  - `.ledger-lab`: the row label, display font 800, `--text-md`, line height 1: **Plant**, **Get**, **Helps** (herbs only).
  - `.ledger-row`: the row's chips and words, wrapping, gap 5px.
  - `.ledger-word`: connecting words, `--text-sm` 800 muted, no wrap ("or", "in 5m, then every 5m, free").
  - `.ledger-helps`: the herb's effect (its emoji + text), `--text-sm` 700 in text colour.
  - `.ledger-note` (batch 15): one plain line spanning both columns, `--text-sm` 700 muted, 2px top margin, last in
    the card. A fruit: `Plant once, pick again and again` (#148, right after Regrow). A kind that can be kept:
    `💛 Can be kept when it's ready` (#137; once keeping opens, its 💛 on a `--mark-inline` rose disc, D103). **Before keeping opens** (j1, D175): `🔒 Can be kept once you learn [(🌱) Soil 1] or [(💧) Water 1]` in its place (chapter marks, links). Both go in the screen-reader sentence too.
    **Perk line** (D155 item 2, phase-3 words 2e), before the keep note: a seedling `Generous: sells for 15% more 🪙` /
    `Eager: grows in 15% less time`; a line seed `Generous, like Pip: sells for 15% more 🪙`. The boosted number stays plain
    (`🪙 21`, `in 4m 15s`: never a `· Generous` tag). The sentence says "Coins", never 🪙. No full stop (a label).
    **Source line** (D164), the last note before the keep note, one per card, no full stop: a seed birds brought
    `🐦 Birds brought it from your [🌻 Sunflower]`; a seed an Almanac level opened `📖 From [🌱 Soil 1] in the Almanac`.
    None for a priced seed (its price says it), a line seed or a seedling (their names say whose). The link is real; the
    words are said in the sentence ("Birds brought it from your sunflower").
- **Plant:** the seed, then the water. A seed you own: `−1 🫜 your seed` (own chip); otherwise its price:
  `−2 🪙` (cost chip). Water: `−6 💧`. An herb shows no pot price (D49: planting never charges for one);
  with no empty pot on the bed it gets a need line (below).
- **Get:** `🪙 4`; a flower adds "or" `🍯 1`; then the time words `in 5m`. A plant that picks again adds
  `, then every 5m, free` (no more water). A fruit instead adds a **Regrow** row (`−5 💧 → 🪙 47 in 15m`; §4 "Fruit drink").
- **Chips** (`.st`): 38h desktop / 34h phone, `--radius-md`, 1.5px edge, `--text-md` (phone `--text-sm`), tabular
  numbers, icon `--text-lg`. **cost:** sunken + border-strong edge · **own:** primary-soft + primary edge ·
  **get:** accent-soft + accent-text edge · **short:** warning-soft + 1.5px **dashed** warning edge, warning text.
- **Short on water:** the dashed amber chip only (`−12 💧`), with no "have N" (the water item in the top bar
  shows what you have). A well too small for the plant reads `−200 💧 · well too small`, because waiting won't fix it.
- **Name:** desktop shows it left of the rows (`.recipe-who`: emoji + display-font name); phone drops it.
- **Screen readers:** the chips are `aria-hidden`; the whole card is one sentence in `.sr-only`, e.g.
  "Radish. Plant: costs 2 coins and 6 water. Get 4 coins in 5 minutes." (Short water: "12 water; you have 8".
  Repicks: "then every 5 minutes at no extra cost".)
- **Short** (D36, 2026-12-11): a seed that can't be planted yet still shows its full card. Two changes:
  1. The short chip turns `.st.short` (dashed warning). That's now also the coin chip (`−12 🪙`) when you can't
     pay, not only water. The well-too-small chip drops its words (`−200 💧`, dashed); the need line says it.
  2. A **need line** under the rows, one per shortfall, coins first (`.ledger-need`, spans both grid columns):
     warning-soft bg, 1.5px **dashed** warning edge, `--radius-md`, padding `--space-2` × `--space-4`, min height
     34px, `--text-sm` 800 in warning, tabular numbers, gap 6px between lines. Not a button (no outline).
     The dashed edge and the word "Need" carry it without colour.
  | Short of | Need line (visible) | Screen-reader sentence adds |
  |---|---|---|
  | Coins | `Need 3 more 🪙` (no source tail, D57: every player learns where coins come from in the first minute) | "Short: need 3 more coins." |
  | Water now | `Need 2 more 💧 · next +5 in 1m` (time ticks with the 1s clock; if there's no next batch: `· the well is filling`) | "Short: need 2 more water; the well is filling." (no time: the sentence isn't live, so it doesn't tick) |
  | Well too small | `Well holds 160 · make it bigger at the Well` | "Short: your well holds 160; make it bigger at the Well." |
  | No empty pot, one waiting (herbs; D49) | `Need an empty 🪴 pot · set yours on a ＋` | "Short: need an empty pot; set the waiting one on an empty corner." |
  | No empty pot, none waiting (herbs; D49) | `Need an empty 🪴 pot · make one on a ＋` | "Short: need an empty pot; the builder can make one on an empty corner." |
  A seed you own is never short on coins, but can still be short on water. No `aria-live` on the card: the
  pick is announced by the packet's label, and a ticking time must not re-announce.

**Helper chips (builder, researcher)** (#44 builder, KC 2026-12-11, [proposal](2026-12-11-builder-visibility.md), mockups
[phone](mockups/builder-chip-phone.png) · [desktop](mockups/builder-chip-desktop.png) · [page](mockups/builder-chip.html);
#67 researcher, option A, [spec](2026-12-11-researcher-chip.md), [spot-check](2026-12-10-researcher-chip-spotcheck.md)).
Two helpers, **one frame** (`HelperChip`, `.helper-chip`): everything below is the builder's spec and holds for the
researcher too, unless the **Researcher** notes at the end say otherwise. Order: **researcher left, builder rightmost**
(the builder's place since #44). The researcher appears once the Almanac is open (the Hive built); before that the
builder is alone, exactly as below.
The one builder as a little person: **asleep when free, hammering when busy**. 👷 is a placeholder in a fixed
sprite slot; a real sprite (and who they are) comes later without moving anything. Pronoun: they.
Replaces the builder half of the old Slot chip row.
- **Where:** 760px and up: in the top bar, right after the currencies (gap `--space-7`), both chips in one
  `.helpers` row, gap `--space-5` between them. With both chips, **760–1365px puts the row on its own line** under
  the name and currencies (`flex-basis: 100%`), so the bar's height never changes when a title changes (one line
  at 1280 fitted by 5px for some titles and not others: the garden jumped 60px when research finished). From
  1366px both sit on the currencies' line (≥49px slack with the longest titles). The builder alone keeps one line
  from 1200px.
  Phone (<760px): **tags hanging from the top bar's ledge** at the right (`.helpers` at `right: var(--space-4)`,
  gap `--space-3`), part of the sticky bar. The scene gets `--builder-tag-clear` (24px since #58; was 12) more top padding, so at rest the tag hangs over
  grass and the bed's rim, never a tile.
- **Anatomy, 760px+:** a button, min height `--control-h-primary` (52), padding 0 `--space-6` `--space-2`
  `--space-3`, gap `--space-4`, `--radius-sticker`, max width 260px; **the researcher's chip 300px** (so `Studying (🐝) Busy wings 12` keeps its level number; phase-4 spot-check P1); the title ellipsizes, on a `--leading-icon` line so the 22px chapter mark isn't clipped. Sprite slot
  `--icon-builder` (40, glyph 32) with a badge glyph `--icon-builder-badge` (18) on its corner, then the title
  (`--text-md` 800) over the subline (`--text-sm` 700, text-muted, tabular numbers). Busy adds a 4px progress
  line along the bottom edge (track `--color-border`, fill `--color-primary`).
- **Anatomy, phone tag:** a button `--builder-tag-h` (34px) tall, its top flush under the bar's ink line (no
  top border; radius 0 0 `--radius-sticker` `--radius-sticker`), padding 0 `--space-4` 0 `--space-3`, gap
  `--space-2`; sprite slot 24 (glyph 20), badge 16; one word or a time, `--text-sm` 800 tabular. The time drops
  seconds from a minute up (`formatShortDuration`: "40s", "9m", "1h 12m"). Tag widths: 67–75px at "9m"/"Free",
  96px at "1h 12m", 104px at "12h 59m". Its **hit area
  is 44px tall** (an invisible extension down into the bed's rim, never over a tile). Busy adds a 3px progress
  line inside the bottom edge (inset 6px). Known cost: once you scroll, the tag can sit over the top-right
  corner of the tile row under the bar; it moves off as you keep scrolling. If that bothers in play, the
  fallback is a 44px icon-only button inside the bar.
- **States:**

  | | Look | Sprite | Desktop words | Phone words |
  |---|---|---|---|---|
  | **Free** | primary-soft, **dashed** 2px ink edge, no lift | 👷 + 💤 badge top-right (6px out), still | **Builder free** / What should I build? | **Free** |
  | **Busy** | surface, solid 2px ink edge, `--lift-sm`, progress line | 👷 + 🔨 badge bottom-right; hammer taps (below) | what they're doing / **29m left** | **29m** |
  | Hover (pointer) | free: surface-sunken tint; busy: the taps replay while hovered | | | |
  | Pressed | sticker press (§4) | | | |
  | Focus | `--focus-ring`; busy: the taps replay while focused | | | |

  Busy titles: well **"Well getting bigger"** · plot **"Clearing a plot"** · hive **"Building the hive"** · pot
  **"Making a pot"** (D52). The
  time uses the shared `formatDuration` ("29m", "3h 12m"). Free vs busy never relies on colour or motion: the
  words, the dashed vs solid edge and 💤 vs 🔨 each carry it. Contrast: text 12.3:1 and muted 5.2:1 on
  primary-soft; 14.6:1 / 6.2:1 on surface; progress fill on its track 3.8:1 (UI shape).
- **Tap:** busy: opens the place being built (well → Well, hive → Hive) exactly as its rail entry does
  (desktop: the panel; phone: set the place and scroll its panel into view), focus to the panel title.
  Clearing a plot or making a pot: scroll that plot or corner into view and focus it (no popover). **Free (D45):** opens a small details
  popover in the builder's voice (D60, KC #10 2026-12-09): head `What I can build`, subline `I do one job at a time`, the 👷 face; listing up to 4 jobs (🪣 Well, 🐝 Hive, 🪨 a plot, 🪴 a pot) as place links with what they do. **Each row is two lines** (#106, [spec batch](2026-12-10-spec-batch.md) §3): a grid `minmax(0,1fr) auto`, the link over its words on the left and the cost centred on the right (nowrap), `--space-5` padding top and bottom, a 66px row, no min-height (rows stay plain phrases, not sentences: `→ 200 💧`, `bees make 🍯`, `room for one more plant`, `a home for an herb`) and their cost
  and time (or `Need N more 🪙`); spec in [polish batch Part 4](2026-12-11-polish-batch.md#d45-the-free-builder-chip-opens-what-to-build).
  Starting a build from the free chip is 3 taps (chip, job link, the 👷 button); from the place rail or a 🪨
  tile it stays 2 (§8).
- **Screen readers:** the sprite and badge are `aria-hidden`; the button's label is the sentence: "Builder
  free. What should I build?" (D118) / "Builder busy: Well getting bigger, 29m left." No `aria-live` (the time ticks).
- **Motion, "hammer taps":** one tap = `--dur-builder-tap` (1.2s). The 🔨 badge rotates about its handle end
  (`transform-origin: 85% 85%`): 0 → `--builder-tap-windup` (30deg) at 45%, ease-in-out → `--builder-tap-strike`
  (−15deg) at 60% (the strike) → −4deg at 75% → 0 at 100%. At the strike the 👷 dips `--builder-tap-dip` (2px):
  55% → 62%, back by 80%. It plays **`--builder-taps` (4) times = 4.8s** whenever the busy badge mounts (a
  build starts; the page opens while busy), then rests on the 0deg frame; it loops only while the chip is
  hovered or focused. Free is always still (nothing moves when nothing needs you). Why not loop for the
  whole build: builds last minutes to hours, WCAG 2.2.2 (level A) needs a pause control for anything that
  moves by itself for more than 5s, and a constant loop would compete with the ready bob.
  **Reduced motion:** no animation; busy shows the rest frame (the words and the line carry it). The free ↔
  busy swap is instant (no transition) in both modes.
- **Tokens** (to add to `src/theme.css` with the build; phone values first, the 760px+ block overrides):
  `--icon-builder` 24px / **40px** ≥760 · `--icon-builder-glyph` 20px / **32px** · `--icon-builder-badge` 16px (#150; was 13) /
  **18px** · `--builder-tag-h` 34px · `--builder-tag-clear` 24px (was 12; since #58 both hanging tags end above the bed's pips) · `--dur-builder-tap` 1.2s · `--builder-taps` 4 ·
  `--builder-tap-windup` 30deg · `--builder-tap-strike` −15deg (`-15deg`) · `--builder-tap-dip` 2px. Colours,
  borders, lift and focus reuse existing tokens. The exact CSS is in the [mockup page](mockups/builder-chip.html).
- **Code shape (developer's call):** one small component in `src/ui/header/`, fed by the existing
  `builderFreeInMs` plus what's building (`wellStatus` / `plotBuildStatus` / `hiveStatus`). The animation is
  CSS only (`animation-iteration-count: var(--builder-taps)`, `infinite` under `:hover` / `:focus-visible`).
  Optional later: replay the 4 taps when the tab becomes visible again (re-key the badge on `visibilitychange`).
- **Not now (Stretch):** the walking builder, a real sprite, a name or face, a "done" moment.
- **Researcher (#67)** `[PLACEHOLDER: identity, sprite and words until #35 is decided; leaning master gardener]`:

  | | Sprite | Desktop words | Phone words | Screen reader |
  |---|---|---|---|---|
  | **Free** | 🧑‍🌾 + 💤 top-right + 📖 bottom-right, still | **Free to study** / Tap to pick a chapter | **Free** | "Free to study. Open the Almanac." |
  | **Busy** | 🧑‍🌾 + 📖 bottom-right, page turns (below) | **Studying (🌱) Soil 2** (chapter mark) / 9m 59s left | **9m** | "Studying Soil 2, 9 minutes 59 seconds left." |

  The **📖 is the researcher's mark, always on** (it is what tells the two "Free" tags apart, with the order).
  Its class is **`.helper-badge.page`, never `.book`** (D170 item 4: the shelf's `.book` card rule leaked onto it as a
  ringed lozenge; the shelf card is scoped `.shelf > .book`). It has no box, border or shadow: the bare emoji.
  On the 760px+ chip it is the builder's badge (18px, `bottom: -1px; right: -7px`). On the **phone tag it is 13px,
  `bottom: -3px; right: -9px`** (`--icon-researcher-badge`): at 16px the book hid the 24px figure's face and fork
  (spot-check #67). Its word carries the state, so it is exempt from the 20px floor, as the builder's badge.
  **Tap:** busy opens the Almanac with the studied chapter glowing (`showResearch(id)`); free opens the Almanac.
  **Motion, "page turns":** busy only, the 📖 tilts 0 → −8deg → 0 about its spine (`transform-origin: 0 100%`),
  `--dur-builder-tap` × `--builder-taps`, ease-in-out, loops while hovered/focused; the figure stays still.
  Reduced motion: none. **No arrival animation:** it would replay on every page load (a mount can't tell
  "the Almanac just opened" from "you came back"); the Almanac's own unlock moment is the arrival.
  **Phone name tag beside two tags:** `--garden-tag-max-w-two: calc(100% - 236px)` (= 8 left + 6 clear + two
  104px tags at "12h 59m" + 6 gap + 8 right), 124px at 360, 154px at 390; the rename field uses the same width.
  The name tag's inline padding is `--space-3` both sides, so the default `My Garden` fits at 360 with both tags
  (spot-check, 2026-12-10; was 12 clear and an 8px right padding, which cut it to `My Gard…`).
  A fixed reservation, so nothing moves as times tick.

**Voice: a kept plant speaks** (speaking plants **A**, KC 2026-12-11, [D50](../open-questions.md);
[proposal](2026-12-11-speaking-plants.md); board [speak-board.png](mockups/speak-board.png); script and words:
[friends words](../proposals/2026-12-11-friends-words.md)). *A plant talking to you, never a pop-up talking at
you.* The voice sits right under their face in their details, shows their **latest line**, and stays until the
next moment replaces it. No timer, no blinking, no "line waiting" mark on the tile, and it never asks for
anything. The plain label beside it always carries the mechanic, so you can skip every line and still play.
- **One look everywhere:** the rose-edged speech bubble with a tail. It's the only rose-edged rounded box with a
  tail, so "this is them talking" reads without colour (the tail and the curly quotes carry it).
- **Voice bubble** (`.voice`; one component, `VoiceLine`). Not a control: no ink outline, no lift, not
  focusable, so no hover, pressed, focus or disabled state.
  - `--color-surface` bg, 2px `--color-friend` edge, `--radius-voice` (16px), padding `--space-4` (8px) × 14px,
    `--text-md` 700, line height 1.35, `--color-text`, **not italic** (italics read worse; the quotes already
    say "speech"). The curly quotes are part of the string (`“…”`).
  - **Tail** on the top edge, pointing up at the hero face: 18px wide at the base, 11px tall, its left edge
    26px from the bubble's left. Draw it as two CSS triangles so the 2px edge follows it:
    `::before` (rose) `top: -20px; border: 9px solid transparent; border-bottom: 11px solid var(--color-friend)`,
    `::after` (fill) `top: -15.5px`, same, with `border-bottom-color: var(--color-surface)`.
  - **Two bubbles in one moment** (only the first meeting): a column (`.voice-lines`, gap 6px); the second
    bubble has **no tail**.
  - **Where:** the first thing in `.details-body` of a kept (Young/Grown) or rooted plant, above every box. It
    replaces today's `.say` line (`.say` is retired; "I think I'm ready." becomes a voice line). Phone and
    desktop are the same: it's inside the popover. It adds 50 to 70px to the popover; the popover scrolls with
    the page as today.
  - **Arrival** (a line that's new to the player, including full-grown the first time you open them after it
    happened): a 4px `--color-friend-soft` halo (`box-shadow: 0 0 0 4px`) for `--dur-pulse` (1.2s), fading
    out, then plain. A line already shown before gets no halo when the details reopen.
- **Which line shows** (the 13 essential lines plus line 11; nice-to-have lines wait, see the script):

  | # | Moment | Generous | Eager | Where | Plain label beside it |
  |---|---|---|---|---|---|
  | 1 | Named (`💛 Keep`) | “{name}. I like that. Thank you.” | “{name}! That's me!” | bubble, beat 1 | toast `💛 Meet {name}` (Undo) |
  | 2 | Who they are | “I love to share, so my gifts are a bit of everything.” | “I can't wait to grow! I mostly bring coins and honey.” | bubble, beat 2, `--dur-voice-beat` after beat 1 | head: `Generous radish` + `New` pill · `Loves to share · gifts a mix of 🪙 🍯 📖` |
  | 5 | First gift collected | “That one's for you. There's more on the way.” | “I made that! Already starting the next one!” | bubble | toast `🎁 +16 🍯 from {name}`; the Care box appears with a `New` pill (P2) |
  | 6 | Watered | “Ahh, thank you. My next gift will be sweeter.” | “Ooh, cold! Next gift's going to be sweet!” | bubble | `✓ Watered` · the gift label flips with a one-time ring (below) |
  | 7 | Full-grown | “Look how tall I've grown.” | “Look! Look how big I got!” | bubble, the next time you open them | stage row `🌿 Grown · to the meadow in 4d 20h` |
  | 8 | Ready for the Meadow | “I think I'm ready.” | (same) | bubble | Next step box · `🌳 Put down roots` |
  | 9 | Put down roots | “So much room. Thank you for all of it.” | “Look at all this space! Roots, go!” | **voice toast**, then the bubble in their Meadow details | `🌳 {name} put down roots in the meadow` |
  | 11 | Resting for the Well (shared; D148) | “A rest in the sun. Your gift is safe with me.” | (same) | bubble in their Meadow details, while the Well has no room for them | `🌙 Resting` · the Well's note |

  Later visits show only the latest line (after the first meeting: beat 2, until a new moment replaces it).
  While a rooted plant rests for the Well, line 11 shows; when they wake, the bubble goes back to their latest line.
- **Voice toast** (moment 9 only; the taste of option B). Same placement, times and Undo as the Undo toast
  (§4 "Toast": phone 8px under the plot that just emptied; 760px+ bottom centre; `--dur-toast` 6s, paused on
  hover and focus), but in their voice:
  `--color-surface` bg, 2px `--color-friend` edge, `--radius-xl`, padding `--space-4`, gap 10px, the toast's
  drop (`--shadow-toast`; the 2px rose edge separates it from paper and grass), max width `calc(100vw - 16px)`. Left to right: a 44px face
  circle (`--color-friend-soft`, 1.5px `--color-friend` edge, the plant's emoji 28px, `aria-hidden`); a text
  column with the line (`--text-md` 800, line height 1.3, `--color-text`) over the plain words
  (`--text-sm` 700, `--color-text-muted`): `🌳 Pip put down roots in the meadow`; then `↩ Undo` (the accent
  Undo button, 44px). It replaces the old `🎓 Pip joins the Meadow` toast.
- **Gift label flip** (moment 6): when watering changes the gift label (`🎁 Mixed` → `🎁 Mixed, more honey`),
  the label chip in their details gets a 3px `--color-accent` ring (`box-shadow: 0 0 0 3px`) for one
  `--dur-pulse` (1.2s), fading out, then plain. Once per watering. It's a glow, not information (see §1).
- **Screen readers:** the voice column is a `role="status"` region that stays mounted in the details of a kept
  or rooted plant; a **new** line is inserted into it, so it's read once as "Pip says: I like that. Thank you."
  (the visible “{name}.” at the start of beat 1 is dropped from the spoken sentence, which already names them).
  Render the region empty first and add the line after, or screen readers skip it. A line already showing
  isn't re-read when the details reopen (mount it with the old line in place). The tail and quotes are
  `aria-hidden` decoration. The voice toast reads "Pip says: So much room. Thank you for all of it. Pip put
  down roots in the meadow." with its Undo button as usual.
- **Colour blindness:** the rose edge greys toward blue under protan, deutan and tritan but keeps its outline;
  the tail and quote marks say "speech" without colour.
- **Taps:** unchanged. Keep = 3 (plot, ♥ `Keep this radish`, ♥ `Keep`), collect = 2, water = 2, put down roots
  = 2. No line ever needs a tap to dismiss.

**Kept plant words (W1, KC 2026-12-11; no "friend" on screen).** Copy only; layouts as built unless noted.
Widths measured at 390×844 in the build's fonts.
| Where | Text | Notes |
|---|---|---|
| Keep button (ready plot) | ♥ `Keep this radish` / `Stays here · Gets a name · Brings gifts` (the drawn heart on its disc in the leading slot; the plant's name lower case) | rose button |
| its subline | `stays here · gets a name · brings gifts` | 241px: **one line** in the button (the longer "stays in this plot…" wraps) |
| New line (harvest choice) | `New` pill + `Keep a plant instead of harvesting it. They'll get a name and bring gifts.` | pill inline at the start, as every New line |
| Name step | box title ♥ `What's their name?` (heart 18px inline) · name field · button ♥ `Keep` (**rose**, the heart on its cream disc; D151 item 1a) | the field's label for screen readers: "Their name" |
| Toast after naming | ♥ `Meet Pip` + `↩ Undo` (the heart on its cream disc on the dark toast) | the normal Undo toast |
| Details head | **`Pip`** ✏️ / `Generous radish` (the personality word in ink 800 inside the muted subline, + a `New` pill the first time you meet that personality) / `Loves to share · gifts a mix of 🪙 🍯 📖` | the last line: `--text-sm` 700 muted, **across the full head band** under face and name (one line at 390) |
| Stage row | `🌱 Young · full-grown in 12m 25s` / `🌿 Grown · to the meadow in 4d 20h` | text, not a strip; both one line at 390 (225 / 244px at `--text-sm` 800). The "can move to the meadow" form wraps: don't use it |
| Put down roots subline | `to the meadow · 5 of 8 awake` (D78) | |
| Meadow heading | `🌳 The meadow` | |
| Meadow spot (D81) | name pill `Pip` / `Awake` · `Resting` / gift chip | 10 characters max for the word (§4 "Meadow field") |
| Rooted details subline | the kind alone: `Generous radish` (#188, artist call 2026-12-10). No `🌳 Rooted` (everyone in the Meadow is rooted) and no state: the Awake / Resting switch right under the head shows it (selected, ✓), and so does the spot. Works with either rest word (#84) | one line; `Generous pumpkin` (123px) fits the 190px head at 360px |
| Growing crop subline, basil helping | `Growing · 🌿 basil helps` (159px of 190px at 360px; artist call 2026-12-10, was `… basil next to it helps`, 221px) | one line |
| Dig up subline, seed back | `The seed comes back, the Water does not` (KC's words, D150): 272px of the button's 292px at 360px (308px from 390px) | one line |
| Meadow panel note | `Awake plants drink 6 💧/hr in all.` (phase-3 words 1b) | 6 is the total for everyone awake |
| Well's Meadow row, under the cups | `−6 💧/hr for awake plants` (1a) | one line, 175px at 360 |
| Well row (More info) | `All plants awake in the Meadow drink 1 💧/hr each. Resting plants drink nothing.` · `The Well keeps most of its Water for planting, so up to 5 can be awake.` · then one of: `Moss wakes next, when the Well has room.` / `Room for 1 more: the next plant to move to the Meadow is awake.` / `Room for 2 more: the next 2 to move to the Meadow are awake.` / `No room to spare: the next plant to move to the Meadow rests.` (phase-3 words 1c–1h) | plants **drink**, the Well **has room**; no share math, no nap, no "cup free" |
| Errors | `No one there.` / `Only someone who's awake can rest.` | |
| Line seeds take (D79), secondary button under the gift | `Take 3 🎃 seeds` · partial: `Take 1 🎃 seed + 128 🪙` · full: `Pouch full` (disabled) | **no "Or"**: buttons start with their verb; the secondary look already says "instead" |
| its subline | `Pip's pouch: 4 → 5 of 5` (the after number in `--color-success`, as a knob's "→ 185 💧"); full pouch: `Pip's pouch: 5 of 5` | the arrow shows what the tap does; no arrow when nothing changes |
| Toast after a take | `+1 🎃 Pip's seed + 128 🪙 · Tap an empty plot to plant` + `↩ Undo` | gain first, then the hint after ` · ` with a capital (D154 d1), no full stop |

If the #50 polish item (capitalise the place's name) is approved, "meadow" in these strings becomes "Meadow";
every row above still fits (a capital M adds about 3px).

**Care box (watering, P2; D50; cost and size per D82, 2026-12-10: 6 💧, +1½ portions).** Replaces the "Petals" box. A
`details-box` titled `Care`, shown from the first kept plant's first gift on (with a `New` pill on the title the
first time it appears); one row:
| State | Row left | Row right | Under it |
|---|---|---|---|
| Can water | `💧 Water Pip` | secondary button `Water · 6 💧` (aria-label "Water Pip, costs 6 water") | `Their next gift: bigger and sweeter (more 🍯).` (muted; "a little" undersold +1½ portions, about a fifth more) |
| Short of water | `💧 Water Pip` | the same button **disabled** (§4 disabled look), label `Need 6 💧` (aria-label "Water Pip: need 6 water") | same |
| Watered | `💧 Water Pip` | `✓ Watered` (water text, 800; not a button) | `Until their gift ripens: bigger, more 🍯.` |

Toast after watering: `💧 Pip is watered.` (no Undo). **More info** adds the line
`Watering: +1½ portions to the gift, and better odds of 🍯.` (`--text-sm` muted, as the other More info lines;
it wraps to two lines in the 360px popover, which is fine in More info). **More info's order** (D147 item 1): the gift's numbers (`Gift odds: …`, `Gift size: 192 🪙 or 16 🍯 or 16 📖`), the watering line, the perk (`Generous: plants from their seeds sell for 15% more 🪙.`), then, on a plant that isn't rooted yet, the **later line** `Their seeds come once they're in the Meadow.`: the same `--text-sm` muted prose, set apart by `--space-3` above it (`.more-info-later`), no icon, no box: it's a note about later, not a number. The number lives only here; watering doesn't show "pay 6, get 1½"
anywhere. The tile's corner mark stays the petal shape (dashed = not watered, solid water-soft = watered),
screen-reader name `watered` / `not watered`.

**Fruit drink** (S1 "a drink for every berry", D54; spot-check [2026-12-09-fruit-drink.md](2026-12-09-fruit-drink.md)).
After each pick a fruit plant waits, content, until you water it; the drink starts its next fruit. The rule for the
look: **waiting is calm, never thirsty.** No droop, no fade, no amber, no dashed edge, no pulse, no corner mark.
| Part | Spec |
|---|---|
| **Plot, waiting** (`.plot.waiting`) | Same anatomy as an empty or ready plot (sprite, then the tag): the fruit plant's grown sprite (🌳 for now) at full colour, and a plain `.tag` reading the drink's cost, `−5 💧` (U+2212 minus; the mirror of the ready tile's `+4 🪙`), at every size. No name line, no bar, no corner mark (the petal mark belongs to kept plants). Hover / pressed / focus as any plot tile |
| **Tap, has water** | One tap waters it: the water drops, the tile becomes the regrowing state (🌳, name, empty bar, `15m`). No toast, no Undo (planting has an Undo toast since D175; the drink doesn't) |
| **Tap, short of water** | Opens its details. No nudge, no callout, no water pulse (a pulse would say "thirsty") |
| **Tile aria-label** | Can water: `Water the strawberry, 5 water` · short: `Strawberry, waiting for a drink: need 5 water` |
| **Details** | Head: the sprite, the plant's name, subline `Picked · waiting for a drink`. Body: the **drink box**, then Dig up (`frees the plot · nothing comes back`) |
| **Drink box** | The Care box (below) with one row: `💧 Water the strawberry` + secondary button `Water · 5 💧` (aria-label "Water the strawberry, costs 5 water"); short: the same button disabled, `Need 5 💧` (aria-label "Water the strawberry: need 5 water"). Under it, muted: `Next pick: 🪙 47 in 15m.` (no emoji before the colon: its side bearing leaves a gap) (no "pay 5, get 47" maths) |
| **Seed card, Regrow row** | A fruit's card adds a third row after **Get**: label **Regrow** (#113, 2026-12-10: was "Again", which didn't say what repeats; not "every 15m": the regrow starts only after each drink; fits the label column at 390, 56px, no wider than before), chips `−5 💧` (cost) `→` (a `.ledger-word`) `🪙 47` (get), then `in 15m`. The Get row then shows only the first fruit (`🪙 47 in 15m`, no ", then every …, free"). Herbs keep "free" and have no Regrow row. Screen-reader sentence adds: "Regrow, after each pick: give it 5 water to get 47 coins in 15 minutes." Never `🍓47` (reads as 47 strawberries) |
Words: a plain plant is "the strawberry"; a kept plant uses their name ("Water Pip"). Every later fruit uses the
same strings with its own name, emoji and numbers.

**Tutorial** (D61–D65; spec and mockups: [2026-12-10-tutorial.md](2026-12-10-tutorial.md)). Three lessons, then one
warm line and a seed in your hand; the bloom brings the Hive. No banners, arrows or reward screen.
| Part | Spec |
|---|---|
| **Gardener's word** (`.guide-toast`) | The voice toast's box with the master gardener: 44px face circle (`--color-guide-soft`, 1.5px `--color-guide` edge, 🧑‍🌾 at `--icon-ui`, top-aligned); 2px `--color-guide` edge, `--radius-xl`, surface, `--shadow-toast`, padding `--space-4` (40px right for ✕), gap 10px, max `min(440px, calc(100vw - 16px))`. Line in curly quotes `--text-md` 800 / 1.3; plain line `🎁 🌻 Sunflower seed · 💧 1` `--text-sm` 700 muted; ✕ = 44×44 hit area in the top-right corner. **Phone:** toast-B placement under the plot the pumpkin left. **760px+:** bottom centre of the scene column, 24px up. Shown once, **instead of the first pumpkin's harvest toast** (no Undo on that harvest), after the harvest pop. **No timer:** stays until the next tap outside it (which still acts), ✕ or Esc. `role="status"`: "The master gardener says: … Gift: a sunflower seed and 1 water." Line: `“Look at that pumpkin! The bees helped. When this blooms, they'll come looking for a hive.”` `[PLACEHOLDER: copy, PM to confirm]` |
| **Gift landing** | With the gardener's word: +1 💧 (count change), the Flowers tab appears **and is selected**, the 🌻 packet pops in **selected** with its `×1` badge (so one plot tap plants it), held tiles turn into 🪨 −30. The gift seed shows **no ↩ Return**. Desktop: the Seeds entry reads `🌻 Sunflower` / `1 left`; an open place panel stays open |
| **Held plot** (`.plot.held`, D64) | An open-area tile you don't own while the next plot is held (plots 3–4 until the first pumpkin): `--color-path` ground, **2px dotted** `--color-wood-dark` edge, no inset shadow or lift, 🪧 at the full plot glyph size (`--icon-plot-glyph`, like the fenced land's 🔒; artist call 2026-12-10, was .8), no tag (D144 item 2: the sign says it). Never a price, 🪨, 🔒 or fence. Hover: ink edge · pressed: scale(.97) · focus ring. Tap: `aria-disabled` + the nudge (ring and shake, §4 "Blocked taps", D144 item 1) + callout `Opens when your first 🎃 pumpkin comes in` (title only, no currency pulse). Label "Plot, opens when your first pumpkin comes in". Before plot 2 is yours every open tile is the usual 🪨 −10 |
| **Resting bee** (`.bee`, D65) | 🐝 in a `--icon-bee` slot inside the sprite slot of the **first ready flower in plot order**, while the Hive isn't built (it still rests there during the build: now an invitation, the bloom can go, D174); when its bloom goes to the Hive it plays its leaving flight from that tile (`bee-out` 400ms: rise 8px and fade; the bee carries it home; the emptied tile keeps it until the flight ends; reduced motion: `display: none` at once). **The flight must survive React's StrictMode** (the dev server KC plays on): the 400ms is owned by a timer in the parent's bee state, not by an effect cleanup, which StrictMode runs at once (J2); upper right (`right: -26%; top: 12%`), −14deg, rides the ready bob, `aria-hidden`; the tile label adds "A bee is resting on it." Flight and leaving: §6. It flies off only if the garden is on screen when the Hive finishes; otherwise it's simply gone (spot-check 2026-12-10) |
| **Hive rail entry opening** | "later" look → open (`Ready to build`), instant swap, plus one 3px `--color-accent` glow (`--dur-pulse`) the first time the open entry is on screen. sr-only status at the bloom: "A bee found your sunflower. The Hive can be built now." No toast |
| **Ready flower before the Hive** (D65) | Every ready flower opens its details on tap (never a one-tap sell): a `.details-note` first, `This sunflower can wait in bloom until you start your [🐝 Hive].` (place link, D174: the Hive takes flowers once its build starts; no note after that; the plant is named, no pronoun), then its takes (`Sell` / `+6 🪙`, plus Keep or go to seed if open). No disabled Hive button. Its tile tag shows the sale, `+6 🪙`, though a tap opens details (the one exception to "a gain tag means one tap": the sale is its only take, and the name tag cuts off on a phone tile) |
| **Hive, locked** | Lock line `🔒 Opens when your first [🌻 sunflower] blooms.` (seed link once there's one in the tray). After the tutorial, under it: the build row as it will be (`Beehive` / `Bees turn [flowers] into 🍯 · 10m`) with `👷 Build` / `−90 🪙` **disabled**, no `Need` subline (the lock line is the reason, as #110). Rail status stays `Opens soon` |

**Line seeds:** being built (2026-12-10); their UI is documented here once built. `[PLACEHOLDER: line seeds UI]`

**Layout pass L3 components (KC, 2026-12-09; every state on the [component board](mockups/lp-components.png)):**
| Component | Spec |
|---|---|
| **Plot tile (fixed)** | `--plot` square (150 at most, shrinks to fit) desktop / ~82×100 phone (R2): sprite slot, name line, **one** status line. Nothing inside a tile is a button; the whole tile is one tap. Corner marks: 💧 petal top-left (solid water-soft = filled, dashed = empty; `--mark-corner`), ✓ Ready / ✓ Gift pill top-right, 🌳 Ready rose pill top-left (replaces the petal mark), herb helper bottom-right |
| **Friend tile** (kept plant; #138/#146 **A**, 2026-12-10) | **Two rows, like every tile:** sprite, then the rose **name pill** (KC #30; `.ribbon`: friend-soft, 1.5px friend edge, `--radius-pill`; no 💛 at any size). **No gift chip on the tile.** The gift lives in the **top-right corner**: ripening = 🎁 on a `--mark-corner` surface disc with a `--mark-corner-ring` progress ring (rose done, border track rest) + ink hairline, inset like the petal; **the 🎁 glyph is grey while it ripens** (`--icon-waiting-filter` on an inner `aria-hidden` span; the ring stays rose, #176, [spec](2026-12-10-gift-mark-muted.md)); ripe = the disc gives way to the `✓ Gift` pip (overhangs on purpose). The ripe amount is on Collect (`+16 🍯`) and the toast. Spec: [batch 15](2026-12-10-batch15.md) |
| **Gift chip** | ripening: surface, 1.5px **dashed** ink, glance label + 3px rose progress line · ripe: accent, solid ink, what's inside (`🍯 ×4`) · paused: hatched surface/sunken, muted, `⏸ 40m left` |
| **Meadow spot** (replaces the mother tile, D81) | see "Meadow field" below |
| **Cups line** | one cup per rooted plant; filled water-fill = awake, dashed border-strong = not; `☀️ 5 of 8 awake` (D78), the ☀️ on its day disc (#141). Past 12, words only |
| **Rest switch** | two labelled halves `☀️ Awake \| 🌙 Resting` (D89), `--control-h`; **both** glyphs on a `--mark-inline` disc (☀️ on `--color-day`, 🌙 on `--color-rest`; #141), so the halves are built the same and nothing jumps when toggled (the subline and state note use the same disc). Chosen = outline + lift-sm + ✓ badge; chosen Awake = `--color-awake-soft`, ink text; chosen Resting = `--color-rest-soft`, `--color-rest` text |
| **Who rests instead?** | a step inside their details: friend-soft note box, a grid of the awake plants' faces (76px buttons: name + gift time), Cancel (secondary, subline) |
| **Details popover** (≥1200px) | 360px paper card, outline, radius 20, lift + soft shadow, pointer to the tile; friend-soft header with hero sprite, display title, subline, ✕ 44. Opens beside the tile on the side with room. Click another tile = moves in one tap; Esc / ✕ closes and focus returns to the tile. Phone: bottom sheet (after test 1); until then the same popover opens under the tile |
| **Place rail entry** | min 72h (R2): 48px tinted icon circle (seeds and almanac primary-soft, well water-soft, hive accent-soft, shop secondary-soft, friends and mothers friend-soft), name 18/800, live status 14/700 muted; current = surface + outline + lift-sm + `aria-current` |
| **Place panel** | paper; display title 32 (`--text-title`) with a 52px tinted icon circle; the place's status and knob cards |

**Meadow field (D81: B with C's lively feel; D78 words; M1 marks).** Full spec and contrast:
[2026-12-10-meadow-lift.md](2026-12-10-meadow-lift.md) "Spec for B, lively". Mockups: [phone](mockups/meadow-lively-phone.png),
[10 plants](mockups/meadow-lively-phone-ten.png), [states](mockups/meadow-lively-phone-states.png),
[desktop](mockups/meadow-lively-desktop.png), details [phone](mockups/meadow-lively-phone-details.png) / [desktop](mockups/meadow-lively-desktop-details.png).
- **Field:** grass + dot texture, `--outline`, `--radius-bed`, `--lift`, inset 4px grass-dark, `overflow: hidden`. Top to
  bottom: **sky band** (`--meadow-sky-h`, `--color-sky`, two `--color-surface` clouds, no sun) with a `--color-grass-dark`
  **hill** (`--meadow-hill-h`) and the **fence** on it (wood-dark rails; surface pickets with wood-dark sides); a strip of
  **dot flowers** at the hill's foot; the **clearing** (accent-soft oval, 62% × `--meadow-clearing-h`, middle kept empty for
  test 2's hatch); the **spots**; a 22px flower **verge**. Everything but the spots is `aria-hidden`, no outline.
- **Dot flower** (the only meadow flower): 11px, accent centre, surface or friend-soft petals, no outline. Not emoji: 🌼 🌷 are seeds.
- **Spot (button):** 3 columns, gap 10px 4px, the whole spot is the hit area (102×162 on a 390 phone, 108×180 desktop).
  Every spot starts on the same line (D100: no stagger). Inside: art box (`--meadow-mound-w` wide; mound `--color-soil`,
  hair ink edge, lit top `inset 0 3px 0 --color-soil-empty`; sprite `--meadow-art`; a two-flower tuft at the mound's
  side, mirrored on even spots), name pill (`.ribbon`), word (`--text-xs` 800 ink; `--text-sm` ≥1200), gift chip 26px.
  | State | Look |
  |---|---|
  | Awake | no mark; solid mound |
  | Resting | 🌙 `--mark` disc (`--color-rest`); `--color-rest-shade` oval behind the art |
  | Gift ripe | mound ring 3px accent + 1.5px ink; chip ripe |
  | Hover / pressed / focus / selected | surface 35% fill / art down `--press-depth` / `--focus-ring` on the `--radius-lg` box / surface 45% + 2px ink ring |
- **Marks rule:** a sleep mark keeps its dark disc wherever it sits (spot, switch, kind line, state line, Who rests);
  awake stays light, and ☀️ never stands alone. Toasts (already dark) keep the plain emoji.
- **10 plants on a phone:** 4 rows (3+3+3+1), field 334×844; the page scrolls; nothing shrinks with the count.
- **Reskin:** five pieces (sky band, dot flower, mound, sleep disc, clearing), each one background or image.

**Pollinating and the hatch (test 2, D104/D105/D111; approved).** Full spec, CSS and mockups:
[2026-12-10-hatch.md](2026-12-10-hatch.md). In short:
- **`🐝 Pollinate`** (a rooted plant's details, below the gift box): a plain secondary sticker, wide, 🐝 in the leading
  slot (D151 items 2–3; no rose), subline `Both skip a gift · 1m`. Blocked (D147 item 3): disabled-bg, dashed edge,
  🐝 `--icon-blocked-filter`, subline `Wake Pip first`; with no other plant that could ever pair, `No partner in the
  Meadow yet` (artist words, 2026-12-10; was "No one awake", wrong when the others are only resting). The partner
  picker is the pick-one box (§4 "Pick-one box"), resting partners last and blocked. It reuses Who rests instead?
  (`Pollinate Pip with:`, with the verb from one constant, faces with `Makes a hybrid` / `Makes a radish`, Cancel).
- **A spot being pollinated:** only its chip changes, to `🐝 40s` (friend-soft, solid rose edge, rose progress line); the
  word stays `Awake`; a ripe gift keeps its ripe chip. No disc, no lean (D111).
- **The bee:** one 🐝 in the clearing visits each parent in turn over the seed (`--dur-bee-trip` 8s: sit 30%, fly 20%,
  sit 30%, fly 20%), with a pollen speck; it leaves when the seed opens. Reduced motion: it rests still on the seed.
- **The clearing, busy** (a button): 86% × `--meadow-clearing-busy-h`, parent face · closed seed (or seedling) · parent
  face; `Opens in 40s` chip, then the seedling's `Pip × Moss` pill and a `New` pill until first opened.
- **Seedling card:** `🌱 Nursery` sign as its eyebrow, friend head `Pip × Moss`, kind line `Generous hybrid · Seedling`, head note = the **perk line** `Generous: sells for 15% more 🪙` (D155 item 2; §4 "Seed card"), the family row (solid 4px line to
  the parent it takes after, 2px dashed to the other; both solid for `A bit of both`) and the words, `Take the seedling`
  (disabled `Your seeds are full` · `Plant one to make room`).
- **Seedling packet:** surface, rose edge, its art on a small soil mound, the two parents' faces in the price slot, keep mark.
- **Two-tone (every hybrid, every size):** the body's lower part in the pale tone below a wavy line ("Dipped").

**Confirmations:** none for undoable actions (harvest, plant, buy, return seed): toast with
**Undo** (planting since D175 item 8: seed, coins and water back until anything else changes; amends D16 for that window). Let it stay, Graduate and dig up act at once with an **Undo toast** (D31/#28,
2026-12-09; replaces the inline two-step for dig up). Reset is the only **AlertDialog**.
**Blocked taps: every one answers the same way** (D144 item 1, 2026-12-10; [audit §1](2026-12-10-consistency-audit.md#1-disabled-states);
extends R2 "Can't yet"). A control that can't act now still answers a tap, and always the same way:
1. **The nudge** on what you tapped: `--nudge-ring` + the `--dur-nudge` (360ms, 3px) shake. Reduced motion: the ring only.
2. **The reason, where it isn't already on the control:** a callout on tiles, pots, corners, locked land and held plots.
   A button that already says why (`Need 57 more 🪙`, `Hive full`) gets no callout; its subline does one 1-cycle
   warning flash instead.
3. **The missing currency pulses** in the top bar when the reason is a currency.
- **Never native `disabled` on a player control.** Use `aria-disabled="true"` with the disabled look (§4 table), so it
  stays focusable and screen-reader and keyboard users reach the reason. (Dev tools are exempt.)
- **Not blocked:** a pick is never blocked: a short seed packet selects and its seed card says what's short (D36). The
  waiting fruit and the rocky plot open their details (they're where you act; no water pulse on the fruit, so it
  never reads as "thirsty").
- It looks different before you tap (dashed = "not yet", §3). The error toast is for real failures only. A requirement
  ("🌿 Herbs 1") is a link to the Almanac, and the chapter it names glows once (`--dur-pulse`).

**Tile pills: a number and nothing else** (D144 items 2 and 3, 2026-12-10; [audit §2–3](2026-12-10-consistency-audit.md#2-tile-pills)).
A tile's bottom pill (`.tag`) means "this tap changes your stash":
- **Gain:** accent-soft fill, a plus, `+4 🪙` (a ready plot, a flower waiting for the Hive).
- **Cost:** surface fill, a minus first, `−25 🪙`, `−5 💧`; short = warning text + dashed edge.
- **Nothing else goes in a pill.** No verbs (`Plant` is gone: the ghost sprite at `--ghost-opacity` says it), no locks
  (`🌱 Soil 2`, `After 🎃` are gone: the 🔒 / 🪧 sign sits on the land at full glyph size and a tap says why), no names
  (a ready plot with 2+ choices shows its name as plain text, like a growing plot). State is a corner pip (`✓ Ready`,
  `✓ Gift`). The one exception: a kept plant's rose name pill (identity, KC #30).
- **An empty plot beside chives shows its water cost, `−4 💧`** (artist call, 2026-12-10): the one cost on an empty plot, because it's
  the price that differs from the seed card's (`−8 💧`) and the only place chives' saving shows as a number. An ordinary empty
  plot has no pill (the ghost says it). **While the unlock sign is on** the tag hides (it prices the pick) but the 🌾 badge stays (it belongs to the plot); label `Empty plot, chives help here, back to your seeds`. Phones: the 🌾 mark sits above the pill's right end (`bottom: --space-2 + 24px`), not on it.
- **The rocky plot's tag is the cost alone, `−25 🪙`, at every width.** The rocks say "clear"; the verb lives on the
  `👷 Clear plot` button inside. No container query, no long and short forms. On a narrow tile the tag's inline padding
  drops to `--tag-pad-tight` so `−1800 🪙` fits.
- Colour is never alone: gain and cost differ in fill *and* sign; short adds the dashed edge.

## 4a. Shared writing rules (2026-12-10)
- **A minus on every cost.** Anything you pay shows a real minus, U+2212 `−` (never a hyphen), before the
  number. Costs are **number first**: `−1 🪙`, `−6 💧`. Gains are **icon first**, with no sign: `🪙 4`, `🍯 1`.
  (A ready plot's gain chip keeps its `+`: `+18 🪙`.) The sign and the order carry the meaning, not colour.
- **Shared words** (use these, not synonyms): **Plant** (what you put in) · **Get** (what comes back) ·
  **Helps** (an herb's effect) · **Regrow** (a fruit's drink and next pick, #113) · **Costs** (a price in prose or a details box) · **in** (time until: "in 5m") ·
  **then every** (a repeat: "then every 5m") · **or** (one gain or another) · **free** (costs nothing more).
- **Say each fact once, on the control that acts on it; a disabled control says why** (batch 11, #94 /
  #102 / #108, 2026-12-09). No icon that repeats the gain under it, no title that repeats the button, no
  disabled button without its reason (`Need 12 more 🍯`).
  For a build (#94, 2026-12-10): the head names the thing, the numbers ride on the button while you can press it, and
  move to a job box above it when you can't. A coins-short callout is the title alone (`Need 3 more 🪙`, D57).
- **One line, never wrap** (D144 item 4, 2026-12-10; [audit §4](2026-12-10-consistency-audit.md#4-buttons-and-tags-never-wrap)).
  Buttons, tabs, tags, pills, chips and rail statuses are one line, always: `white-space: nowrap`, with an ellipsis
  if they overflow (the screen-reader label keeps the full words). A label that doesn't fit at 360px gets **shorter
  words, not a second line**. A button may have one subline, also one line. Only prose wraps: helper text, about
  lines, callouts, lock lines, More info. Fixes W1–W8 in the audit (e.g. `One job at a time`, `📦 Boxes` with
  `Holds 5 · → 6 · 10m` as its subline, the Almanac's time on the study button). Kind tabs on a phone under 390px:
  icon + name at `--text-sm`, padding `--space-3`, `flex: 1`; with 4+ kinds the row never wraps at any width: it scrolls
  sideways, with an edge fade on phones (under 760px) only; on desktop four kinds fit (padding `--space-2`), so no fade.
- **Never join a verb and a signed number with ` · `** (D144 item 3). A cost on a tile is the number alone (`−25 🪙`);
  the verb lives on the button inside (`👷 Clear plot` / `−25 🪙 · 30s`).
- **Don't name the gesture** (D45, 2026-12-11). Say what you get ("See what to build", "More info"). Where a
  sentence needs a verb, **"tap"** is fine on every device; never "click", never "tap/click".

### Case and punctuation (#135 / #54, 2026-12-10; [proposal and audit](2026-12-10-copy-rules.md))
**Sentence case everywhere; a full stop only on a full sentence.** Never Title Case (`Clear Plot`), never a line
that starts in lower case.

| Text | Starts with | Ends with | Examples |
|---|---|---|---|
| Button label, tab, title, place name, rail entry | a capital (a verb first when it acts) | nothing | `Clear plot`, `Put down roots`, `Take 3 🎃 seeds`, `What I can build`, `The Meadow` |
| Subline (under a button, title or rail entry), chip, tag, state word, row text, need line | a capital, unless it starts with a number or a sign | nothing | `Stays here · Gets a name`, `Waits by the bed`, `Gift ripe`, `Awake`, `Need 3 🪙`, `3 left`, `−80 🪙 · 30m`, `8h 59m` |
| Toast for something that happened (gain, status) | the gain or emoji, then a capital | nothing, never `!` | `+3 🎃 Pip's seeds · Tap an empty plot to plant`, `🌙 Pip is resting`, `Fresh garden` |
| Error toast (a rule said no) | a capital | nothing: **no toast ends with a stop** (the error colour already says a rule said no; 2026-12-10, full sweep) | `The Hive is full`, `Not enough coins` |
| Line in a box, note, callout sub, lock line, More info, empty state | a capital | **a full stop** when it's a sentence or a `Label: sentence.` | `Resting: no water, no gift. Their gift waits where it was.` |
| `Label: value` row (numbers, no verb) | a capital | nothing | `Next pick: 🪙 47 in 15m`, `Size: 250 💧` |
| A plant's or the gardener's words | their own voice | their own punctuation (`!` allowed) | `“Look at all this space! Roots, go!”` |
| Screen-reader label | as the visible text | a full stop only between sentences | `Pip, awake, gift 🎁 1h 10m` |

- **A capital after every ` · `** (D154 d1, supersedes the old lower-case rule). Each part is its own short label:
  `Picked · Waiting for a drink`, `Always in a hurry · Gifts mostly Coins or Honey`, `+3 🎃 Pip's seeds · Tap an empty
  plot to plant`. A part that starts with a number or a sign keeps it (`Costs 80 🪙 · 30m`, `Holds 5 · → 6 · 10m`).
  The words after a `:` in `Label: sentence.` and after a ledger label (`Get 🪙 4 in 5m`) stay lower case.
- **Alternatives say `or`, between every item, with no commas, never `and`** (D154 d2–d3): `192 🪙 or 16 🍯 or 16 📖`,
  `Gifts mostly Coins or Honey`, screen-reader `4 Coins or 2 Honey or 3 Notes`. Things you pay or get **together** use
  the price-tag form with no word (`5 🍯 4 📖`).
- **A label whose value sits apart on the right ends with a colon** (D154 e): `Ready in:`, `Helps in:`, `🌱 Young ·
  Full-grown in:`, `🌿 Grown · To the Meadow in:`, like `Size: 250 💧`. The value never wraps; the label gives way.
- **Proper names keep their capital:** your places (**Well, Hive, Almanac, Meadow, Seeds**, also mid-sentence:
  `the Well is short`, `put down roots in the Meadow`), Almanac levels (`🌱 Soil 1`), a plant's or garden's given name.
  The thing you build is still a common noun (`Build a beehive first`). Seed and plant kinds are common nouns mid-line
  (`your first 🌻 sunflower`) and capitalised as a label (`🌻 Sunflower`).
- **The UI never exclaims**; only plants and the gardener do. No `&` (write `and`), no `…` except a cut-off name.
- Lower case at the start of a line elsewhere in this guide (from before this rule) is superseded; the audit lists them.

## 5. Icons and art slots
Emoji for the prototype; real art later. **Every picture sits in a fixed sprite slot** (`--icon-*`
sizes in §2): a square box, content centred. Emoji today, an `<img>`/SVG of the same box later,
so swapping art never moves layout. Don't add emoji-specific workarounds (filters, shadows,
hand-tuned offsets) beyond the greyed "skipped" sprite.
Every meaningful picture gets an `aria-label` (or visually hidden text); decorative scenery
(flowers, mushrooms, trees, paths, the fence) gets `aria-hidden`.

**Inline icons (#150, 2026-12-10).** An emoji inside text is **never smaller than 20px and is 1.4× its text**:
`.ic { font-size: max(var(--icon-inline-min), var(--icon-inline)); line-height: 0; vertical-align: -0.18em; }`
(12px text → 20, 14 → 20, 16 → 22.4). Line-height **0**, so the emoji never makes its line taller (with 1, a 20px emoji
grew a 12px tag by 4px); the line makes room instead: every `.tag` uses `line-height: var(--leading-tag)` (20px, so a
tag never clips a 20px emoji, and all tags stay one height), and text that wraps and may hold an emoji (callouts, toasts,
details subs and box lines, More info, Almanac row lines, lock lines) uses `line-height: var(--leading-icon)`
(`max(1.5em, 24px)`); one-line labels keep theirs. Wrap each emoji in a string with the shared `IconText` (used by `LinkedLine`).
Exempt: sprite slots and marks (their own tokens, all ≥ 20 except the builder badge at 16 and the researcher's phone 📖 at 13, whose words say it),
`aria-label`/`.sr-only` text, the dev panel. Audit list: [batch 15](2026-12-10-batch15.md) §#150. A text-size setting
is Stretch, not a substitute.

| Thing | Emoji | Screen-reader label |
|---|---|---|
| Water | 💧 | "water" |
| Coins / Sell | 🪙 | "coins" / "sell" |
| Honey / Bees (harvest) | 🍯 | "honey" / "to the bees" |
| Notes | 📖 | "notes" |
| Go to seed / seeding | none: drawn seed puff + `→` result pill (🌾 stays chives only, D76) | "going to seed. Birds bring …" |
| Birds (going to seed: the done toast, the source line, the Flowers sign's card; D162) | 🐦 (nothing else uses it) | `aria-hidden` wherever the words say "birds" (they always do) |
| Almanac (tab and place) | 📖 | "Almanac" |
| Garden (tab, D120; the raised centre button) | 🌼 (the garden-name tag's flower; 🌱 stays Seeds and seedlings) | "Garden" + its badge ("Garden, 2 ready") |
| More (tab, only with a sixth room, D120) | ⋯ (text) | "More" |
| ~~Yard / Shop (tabs)~~ | ~~🏡 / 🛒~~ | retired: Option D's tabs were never built; D120's bar replaces them |
| Well (place) | 🪣 | "well" |
| Beds (place) | 🌱 | "beds" |
| Hive (place) / bees | 🐝 | "hive" |
| Builder (build slot, buttons) | 🔨 | "builder" |
| Seeds (desktop place, D47) | 🌱 | none: the entry's sentence says "Seeds. Picked: …" |
| Builder chip: the builder (placeholder until a sprite) / free / working | 👷 / 💤 / 🔨 | none: the chip's label says it ("Builder free…" / "Builder busy: …") |
| Master gardener (tutorial; placeholder until art; the researcher may share it, #35) | 🧑‍🌾 | none: `aria-hidden`, the card reads "The master gardener says: …" |
| Researcher chip (#67): the researcher (placeholder, #35) / its mark, studying / free | 🧑‍🌾 / 📖 / 💤 | none: the chip's label says it ("Free to study…" / "Studying …"). 📖 here is the Almanac's book, the same as the tab |
| Gift (the gardener's plain line) | 🎁 | `aria-hidden`; the sentence says "Gift: …" |
| Held plot (D64) | 🪧 | none: the tile's label says "Plot, opens when your first pumpkin comes in" |
| Resting bee (first bloom, D65) | 🐝 | `aria-hidden`; the tile's label adds "A bee is resting on it" |
| Locked | 🔒 | "locked" |
| Ready | ✓ (text) | "ready" |
| Undo | ↩ (text) | "undo" |
| Close | ✕ (text) | "close" |
| Meadow scenery: clouds, fence, dot flowers, clearing (D81) | drawn, no emoji | `aria-hidden` |
| Seedling (<50%) / growing (≥50%) | 🌱 / 🌿 | "seedling" / "growing" |
| Herb helping | the herb's emoji | "<herb> helping: <effect>" |
| Seed track: Relative / Trick / Heirloom | the new plant's emoji / ✨ / 🎀 | "relative" / "trick" / "heirloom" |
| Knobs: Wide mouth / Deep shaft / Slow spring / Overflow pond | 🪣 / ⛏️ / 🌙 / 🪷 | knob name |
| Knobs: Field / Pot corners / Compost / Seed tray | 🟫 / 🪴 / 🧺 / 🌱 | knob name `[PLACEHOLDER: pick with the slice]` |
| Knobs: Boxes / Frames / Wildflower verge | 📦 / 🖼️ / 🌼 | knob name `[PLACEHOLDER]` |
| Research: Quick roots / Second picking / Keen eye | ⏩ / 🍀 / 🔍 | knob name |
| Bees knobs in the Almanac: Busy wings / Rich comb (D131) | none on the row (the 🐝 Bees book's disc carries it); result lines lead with 🌻 (hive time) / 🍯 (honey from every flower; 🌻 at Lv 0) | knob name; the researcher chip names it with the 🐝 chapter mark, `(🐝) Busy wings 3` |
| Chapters: Soil / Water / Bees / Herbs / Market / Seeds | 🌱 / 💧 / 🐝 / 🌿 / 🧺 / 🌾 | "<name> chapter" |
| **A chapter or level named in a line** (D170 item 6) | the **chapter mark**: the chapter's emoji in its book's disc, small (§4 "Chapter mark"); never the bare emoji, which means the thing itself (💧 water, 🐝 bees, 🌱 a seedling, 🌿 a herb) | `aria-hidden`; the words say the level ("Water 2") |
| Plants | as in `content.ts` | the plant name |
| Keep (the keep button, the name step's title and button, the `Meet Pip` toast, a seed packet, the seed card's line, a ready keepable tile while keeping is new; D50, #137, D151 item 1) | **the drawn rose heart with an ink edge, never 💛.** 14px on a packet's corner, 18px inline; on a rose button or the dark toast it sits on a cream `--mark-inline` disc; while keeping is new a ready keepable tile shows it top-left on a `--mark-corner` disc (heart 14px) | "keep" (`aria-hidden`; the words say it; the tile label adds ", can be kept") |
| The Meadow (rail place, panel heading `🌳 The meadow`, `🌳 Put down roots`, the `🌳 Ready` corner pill, the voice toast's plain line; D50) | 🌳 | "meadow" (`aria-hidden` where the words say it). Known overlap: on a plot's **sprite slot** 🌳 is a fruit plant regrowing or waiting for its drink (it's the plant there, named by the tile's label; real fruit-plant art removes the overlap) |
| Graduate (retired, D50) | ~~🎓~~ | replaced by 🌳 everywhere (`🎓 Pip joins the Meadow` becomes the voice toast) |
| Gift ripening / paused | 🎁 / ⏸ (on a kept-plant tile: 🎁 in the top-right corner mark with its progress ring, #138) | "gift ripening" / "gift paused" (the tile mark keeps the chip's label) |
| Awake / resting (D78, D148) | ☀️ / 🌙, beside a word both on a `--mark-inline` disc (day / dusk; #141); on a Meadow spot only 🌙 (§4 "Meadow field") | "awake" / "resting"; `aria-hidden` wherever the word is shown |
| Nursery (the clearing's sign, the seedling card, the hatch toast; D149) | 🌱 | `aria-hidden`; the word "Nursery" is always beside it |
| Pollinate (the button, the pollen chip, the bee in the clearing, the toast; D111) | 🐝 (the same bees as the Hive) | `aria-hidden`; the words say "pollinate" / "pollinating with Moss" |
| Closed seed / opened shell (the clearing, the seed card) | drawn (wood shell, dashed seam), no emoji | the clearing's label: "Pip and Moss's seed, opens in 40s" / "Pip and Moss's seedling, new" |
| A pair's seedling (toast, Plant row, the rail chip `🌱 Seedling`) | 🌱 | "seedling" (shares 🌱 with Seeds: both are seeds-family) |
| Hybrid | its two-tone art, no emoji `[PLACEHOLDER: name]` | "hybrid" |
| Water (a kept plant, Care box; D50) | 💧 | "water"; the tile's petal-shaped mark: "watered" / "not watered" |
| Voice bubble (D50) | none: the tail and quotes are the "icon" | "{name} says: …" |
| Cups | filled / dashed cup | "N of M awake" |
| Grows in (R2 recipe strip; seed card B says "in 5m" instead) | ⏱️ | "grows in" |
| Plot to clear (R2; replaces 🔒 on clear-able plots) | 🪨 | "plot to clear" |
| Herb pot (D52: make, set down, pick up, need line, "What to build") | 🪴 | "pot" (`aria-hidden` where the words say it). On the bed and the waiting chip a pot is drawn as a terracotta circle, not the emoji |
| Being built / made (a plot being cleared, a pot being made) | 🛠️ | "plot being cleared" / "pot being made" |
| Research-locked land (R2) | 🔒 | "locked" |
| New / soon (R2) | "New" / "soon" (text) | "new" / "coming soon" |

**Emoji risk:** 🫜 Radish (Unicode 16, 2024) shows as an empty box on older phones. It's the
first seed a player sees; swap it or ship one small SVG `[PLACEHOLDER: radish icon]`. Real art
will replace emoji one row of this table at a time.

## 6. Motion
| What | Duration | Easing | Reduced motion |
|---|---|---|---|
| Ready plant bob | 2.4s loop, 3px | ease-in-out | none (ring + pill stay) |
| Harvest pop (sprite rises + fades, gain chip flies to its pill) | 450ms | `--ease-out` | 150ms fade only |
| Plant (sprout scales 0.6 → 1, tiny overshoot) | 250ms | `cubic-bezier(.3,1.4,.5,1)` | instant |
| Sticker press | 90ms | ease-out | same |
| ✓ badge pops in (a segment or place is picked) | 160ms | `--ease-out` | instant |
| Dock swaps to plot choices and back | 200ms cross-fade + 8px rise | ease-out | fade only |
| Progress fill, running (D151 item 7) | `width` 1s linear between ticks; a glint sweeps once per `--dur-glint` (2.4s, ease-in-out, all bars in step, never more than once a second, low contrast) | linear / ease-in-out | no glint, no easing: the fill steps once a second |
| Growing pot ring | follows growth per tick, no glint | — | same |
| Seed head swell (D76) | a state, set with the timer (`scale(.45 + .55 × progress)`), no transition | — | same |
| Seed head done, live (D76) | `--dur-seed-drift` 900ms: six seeds drift `translate(14–30px, −30px)`, 60ms apart, opaque to 55% then fading; the parent and pill fade `--dur-slow`; the puff fades over `--dur-seed-drift` (ease-in), so the seeds visibly leave it | `--ease-out` (seeds), ease-in (puff) | no drift: the tile crossfades to empty over `--dur-base`; toast and packet `New` carry the news |
| Resource pill count change | 300ms tick + 1 soft pulse | ease-out | instant |
| Well batch arrives | water pill ring 600ms | ease-out | none; toast still shows |
| Sheet open / close | 260ms / 200ms slide | `--ease-out` / ease-in | 120ms fade |
| Yard place select | panel content cross-fade 160ms | ease-out | instant |
| Toast in / out | 200ms rise / 200ms fade | ease-out | fade only |
| Details popover in | 160ms fade + 4px move from the tile | `--ease-out` | fade only |
| Nudge shake (R2) | `--dur-nudge` 360ms, 3 × 3px | ease-out | none (ring + callout stay) |
| Currency pulse (R2) | `--dur-pulse` 1.2s, once | `--ease-out` | ring shows, no scale |
| Callout in (R2) | 160ms fade + 4px | `--ease-out` | fade only; stays `--dur-callout` 6s / `--dur-callout-long` 9s |
| Requirement target glow (R2 #16) | `--dur-pulse` 1.2s, once | ease-out | outline shows, no fade |
| Tile target glow (a plot or pot: busy builder chip D86, a link landing) | ring only, never the fill: 3px `--color-accent` outline at 2px offset, held 60% of `--dur-pulse`, then fades to transparent. The tile's own background and shadow never change (a background glow fades a tile to the bed behind it, #134) | ease-out | ring shows 1.2s, no fade |
| Builder hammer taps (#44) | `--dur-builder-tap` 1.2s × `--builder-taps` 4 (4.8s) when a build starts or the page opens; loops only while hovered/focused | ease-in-out | none: the still rest frame |
| Builder free (#44) | still; 💤 doesn't move | — | same |
| Researcher page turns (#67) | the 📖 tilts 0 → −8deg → 0 about its spine, `--dur-builder-tap` 1.2s × `--builder-taps` 4 when a study starts or the page opens; loops only while hovered/focused; the figure is still | ease-in-out | none |
| Researcher free / arriving (#67) | still; no arrival animation (it would replay on every load) | — | same |
| Voice line arrives (D50) | `--dur-base` 200ms: fade 0 → 1 + rise 6px (`translateY(6px)` → 0, up toward their face) | `--ease-out` | appears at once, no rise |
| Voice halo (new line, D50) | 4px friend-soft halo held, then fades out over the last 400ms of `--dur-pulse` (1.2s), once | `--ease-out` | the halo shows for 1.2s and goes without fading |
| First meeting: beat 2 (D50) | starts **`--dur-voice-beat` (1.2s) after beat 1** finishes appearing; same 200ms fade + rise; beat 1 stays | `--ease-out` | **both beats appear together**, still as two bubbles; no wait |
| Gift label flip ring (watered, D50) | 3px accent ring for `--dur-pulse` 1.2s, fading over its last 400ms, once | `--ease-out` | the ring shows for 1.2s and goes without fading |
| Voice toast in / out (D50) | as the toast: 200ms rise / 200ms fade | `--ease-out` | fade only |
| Gardener's word in / out (tutorial) | after the harvest pop (`--dur-pop`): `--dur-base` 8px rise + fade / 200ms fade; nothing loops | `--ease-out` | fade only |
| Gift packet arrives (tutorial) | scale .6 → 1, `--dur-slow` 260ms; new kind tab fades in `--dur-base` | `--ease-bounce` / `--ease-out` | instant |
| Bee flies to the first bloom (D65) | `--dur-bee` 1.4s, from 48px right / 40px up on a gentle S (0% `translate(48px,-40px) rotate(6deg)`, 40% `translate(20px,-30px) rotate(-6deg)`, 70% `translate(6px,-8px) rotate(4deg)`, 100% rest at −14deg), fades in over 300ms; only when the plot turns ready on screen, else already resting; then still | `--ease-out` | 200ms fade at its rest spot |
| Bee leaves (Hive built) | 400ms fade + 8px rise, next time the garden shows | `--ease-out` | gone at once |
| Hive rail entry opens (tutorial) | 3px accent glow, fading over the last 400ms of `--dur-pulse`, once, first time on screen | `--ease-out` | glow shows 1.2s, no fade |
| The hatch, live (test 2; the seed opens while the clearing is on screen) | `--dur-hatch` 1.6s, once: wobble 0–400ms, shell splits 400–700ms, seedling rises .4 → 1 500–950ms, six dot flowers bloom 800–1260ms (40ms apart), clearing glows 880–1680ms, parents hop 5px, `New` pops in; then still ([spec](2026-12-10-hatch.md) §3) | ease-in-out / `--ease-out` / `--ease-bounce` | the opened clearing fades in over `--dur-base`; nothing else moves |
| The hatch, come-back (first time the unseen seedling comes into view) | flowers bloom + the glow, ~800ms, once | `--ease-bounce` / `--ease-out` | nothing moves |
| The pollinating bee (D111, D126; bee-path spec) | `--dur-bee-trip` 10s loop over the Meadow, the parents in their own spots: sits on the first-picked 24% (their face rocks −3°/2° once), flies 16%, sits on the other 24% (rocks), flies to the seed 12%, hovers over it 8% (leaves the pollen speck), flies back 16%; each leg arcs 24px; faces where it flies next; pauses while a details popover is open; leaves (rise 24px + fade, `--dur-slow`) from wherever it is when the seed opens | ease-in-out | still, resting on the seed's shoulder; no rocking |

Voice rules: nothing in the voice loops or repeats; a line never moves after it has arrived; no input waits
on the second beat (you can tap anything in the details at once). If the details close before beat 2, beat 2
is simply there next time (no animation). Closing and reopening never replays an animation.

Tokens: `--dur-fast` 90ms · `--dur-pick` 160ms · `--dur-base` 200ms · `--dur-slow` 260ms ·
`--dur-pop` 450ms · `--dur-hatch` 1.6s (the hatch, test 2) · `--dur-bee-trip` 10s (the pollinating bee, D111, D126) · `--dur-seed-drift` 900ms (a finished seed head's seeds lift off, D76) · `--dur-voice-beat` 1.2s (the gap between the two naming beats, D50) · `--dur-bee` 1.4s (the bee's
flight to the first bloom, tutorial) ·
`--ease-out` `cubic-bezier(.2,.8,.2,1)` · `--ease-bounce` `cubic-bezier(.3,1.4,.5,1)`.

**Tokens to add to `src/theme.css` with the speaking-plants build (D50; not in theme.css yet: a developer
branch is changing that file, so the developer adds these two lines there):**
```css
  --radius-voice: 16px;    /* D50: the voice bubble */
  --dur-voice-beat: 1.2s;  /* D50: gap between the two naming beats ("named", then "who they are") */
```
Everything else in the voice reuses existing tokens (`--color-friend`, `--color-friend-soft`, `--color-surface`,
`--color-accent`, `--dur-base`, `--dur-pulse`, `--dur-toast`, `--ease-out`, `--radius-xl`, `--shadow-toast`).

**Tutorial tokens (2026-12-10; in `src/theme.css` since the tutorial build):**
```css
  --color-guide: #2F6F3E;       /* the master gardener's card edge and face ring */
  --color-guide-soft: #D9EBC8;  /* the master gardener's face circle */
  --icon-bee: calc(var(--icon-plot) * .46); /* the resting bee: 24px on a phone tile, ~37px at a 150px desktop tile */
  --dur-bee: 1.4s;              /* the bee's flight to the first bloom */
```

**How long messages stay** (#54, 2026-12-11; WCAG 2.2.1):
| Message | Stays | Token |
|---|---|---|
| Callout, title only | 6s | `--dur-callout` |
| Callout with a subline or a shortcut button | 9s | `--dur-callout-long` |
| Toast (ok, with or without Undo) | 6s | `--dur-toast` |
| Ok toast with a hint after ` · ` | 9s | `--dur-toast-long` |
| Error toast | 8s | `--dur-toast-error` |
| Gardener's word (tutorial) | until the next tap outside it, ✕ or Esc; shown once | none (no timer) |

Rules: the timer **pauses while the pointer is over it or focus is inside it** and restarts in full when it
leaves; a ticking time inside doesn't restart it; the next tap anywhere still closes a callout at once;
a new message replaces the old one. `role="status"` reads it at once, so screen readers don't depend on
the time. Why this meets 2.2.1: nothing you need lives only in a message (the seed card, the currency
item's tap callout and details keep it), and hover/focus pauses give the extension. The times are
reading time (about 2s to find it + 1s per 5 words), rounded up; 3s was too short for two lines.
All loops stop under `prefers-reduced-motion: reduce`. Nothing flashes more than once a second.
Scenery never animates on its own (no swaying grass) except the ready bob.

## 7. Layout
**Phone (< 760px), mobile first; designed at 390×844 and 360×740 (D120, 2026-12-10).**
1. **Top bar** (sticky, every room): 4 currency items (water wider, fill line), the garden-name tag hanging from its left
   ledge and **two hanging tags** from its right ledge once the Almanac is open: researcher, then builder rightmost,
   gap `--space-3` (§4 "Helper chips"). Before the Hive only the builder's hangs. With two, the name tag is capped at
   `--garden-tag-max-w-two` (`calc(100% - 236px)`: room for both tags at their widest, "12h 59m"), so the tags
   never touch it at 360px and nothing shifts as times tick. Known cost: once you scroll, both tags sit over the top-right
   tiles of the row under the bar (fallback: 44px icon-only buttons inside the bar).
2. **Tab bar** (fixed, bottom; §4 "Tab bar"): 🪣 Well · 🐝 Hive · 🌼 **Garden** (raised, centre) · 📖 Almanac · 🌳 Meadow.
   Left to right is unlock order (D67) with home in the middle. It never scrolls sideways; a sixth room takes `More` in
   the Well's slot. Pages pad their bottom by the bar + `--tab-home-rise` + the safe area.
3. **Garden room:** the wooden raised bed (always 4 columns; locked land a fenced meadow with one signpost; herb pots on
   bed corners), then the Seeds dock (tray: kind picker + packets that wrap, never scroll sideways; then the seed card).
   The room scrolls a little if the tray is tall.
4. **Well / Hive / Almanac / Meadow rooms:** the place panel alone, full width under the top bar. The phone's 2×2 place
   grid and its status lines are gone (each status is in its room's first lines). The switch is instant and opens at
   the top; tapping the current tab again scrolls to the top. The last tab is remembered.
5. **Details popovers** stay anchored at the tile or spot, above the bar, and close on a tab switch. **Toasts and
   callouts** sit above the bar; the Undo toast stays at its plot, clamped above it.

**Where the slice lives:**
- **Building knobs:** phone: the place's tab → knob cards (D120); desktop: the rail. Hive flower slots sit above the Hive knobs.
- **Research knobs:** Almanac → chapter ribbon → vine + knob cards. Results name a real plant of yours.
- **Go to seed:** a ready plot's own choices → the result-first button (`🪻 Lavender · 4m`, D76);
  also shown (disabled until ready) in the plot sheet. Not in "Harvest to".
- **Seed track per plant:** plot sheet (3 stepping stones) and Almanac → 🌾 Seeds ribbon (a list
  of plants, each with its 3 stones).

**Desktop (≥ 1200px): R2 (KC, 2026-12-09) with B "seeds become a place" (D47, KC 2026-12-11, #42).**
Top bar across (sticky) · **scene** on grass: **only the wooden bed**, centred (no dock) · **place rail**
200px on sunken paper: **🌱 Seeds first**, then Well, Hive, Almanac, Meadow (unlock order, D67; the Meadow always shown, locked until a kept plant puts down roots, D56);
tinted icon, name, live status · **place panel** 400px on paper. Plot and mother details open in a
popover beside the tile.
- **Seeds is a place on the rail** (§4 "Seeds rail entry", "Seeds panel"): its panel holds the tray and
  the seed card. The panel shows Seeds most of the time and a place only while you visit it (this
  replaces L3's "the right panel is only for places").
- **A plot tap plants the picked seed whatever place is open.** The Seeds entry's status line shows
  what that is, so the pick is always on screen.
- **Desktop opens on Seeds** on every load (the remembered place is for phone and tablet; Seeds is never
  remembered). With #29 routing (b): no hash = Seeds, `#seeds` = Seeds.
- **Nothing jumps back to Seeds** by itself (after a build, a study, the builder chip or a place link):
  a panel swapping under the pointer is worse than one click.
- **Taking a mother's line seeds picks her line** (pending the game designer's nod; see the
  [desktop-fit](2026-12-11-desktop-fit.md#for-the-developer-b) behaviour list).
- **The page never scrolls** (D151 item 4; supersedes #189's sticky fix). `#app` is the window's height (`100dvh`,
  overflow hidden). The top bar, the scene and the rail never move; **the place panel is the one scroll container**
  (`overflow-y: auto`, `overscroll-behavior: contain`, `scrollbar-gutter: stable`), focusable (`tabindex="-1"`, focused
  when a place opens) so wheel, touch and keys scroll it, and it keeps its position per place until you leave it.
  Never nest a second scroll area inside it (a thumb trap on touch). Anything shown in the scene (the 🪴 mode bar, the
  waiting chip) must fit the window at 1280×720: the mode bar takes the chip's slot under the bed.
- **The tile:** the scene never outgrows the window because the tile shrinks instead:
  `--plot: clamp(112px, min((100dvh - 160px - (var(--plot-rows) - 1) * var(--gap-plot)) / var(--plot-rows), (100vw - var(--rail-w) - var(--panel-w) - 116px) / 4), 150px)`,
  plant slot `calc(var(--plot) * .53)`. Tile 121 at 1200 wide, 141 at 1280, 150 from ~1320. A 4th bed
  row means `--plot-rows: 4`, never an overflowing scene.
- Kind chips and seed packets **wrap** (no sideways scrolling anywhere).
- Developer spec (tokens, CSS, behaviour, checklist): [desktop-fit, "For the developer (B)"](2026-12-11-desktop-fit.md#for-the-developer-b).

**Tablet (760–1199px):** the phone's rooms and tab bar (D120), content max width 600px, centred on grass; each tab slot
at most `--tab-max-w` (120px), the five centred. The helper chips sit in the top bar as on desktop: with both, on
their own line under the name and currencies (760–1365px, §4 "Helper chips"), left-aligned; the bar is 138px tall
(194px at 760–~880, where the currencies wrap too).

## 8. Tap counts (check-in)
Check-in = 3 ready plots, harvest all to coins, replant the same seed, start one upgrade.
(Updated 2026-12-10: no Harvest-to pick step since the bar was removed.)
| Step | Option D | Today |
|---|---|---|
| Harvest 3 | 3 (a plot with 2+ choices takes 2) | 3, but 19px-tall buttons |
| Replant 3 | 3 (+1 to change seed) | 3, seed bar hidden off-screen on phone |
| Start one knob | 2 (builder chip → Raise; a study: researcher chip → study) | scroll + 1 |
| **Total** | **8** (+1 to change seed, +1 per plot with 2+ choices) | 7 + scrolling + misses |

**Batch j (D175, [j words](2026-12-10-j-words.md)):** fixing a misplant = 1 (the planting toast's Undo; was dig up, 2–3, water lost); replant 3 stays 3. The way to keeping costs no tap: the Meadow lock line, the seed card's note, the Soil 1 / Water 1 rows and one toast hint per session (`+4 🪙 · To keep one, learn (🌱) Soil 1 or (💧) Water 1` (capital after ` · `, D154 d1), the first radish or pumpkin sold after the tutorial while keeping is locked). Rejected: opening a ready radish's popover before keeping opens (+1 on every harvest).

One-off pick or go to seed: 2 taps (plot → choice). Hidden one tap away: plot details, dig up,
go to seed, shop, other places' knobs, other seed kinds.
**Unlock sign (D164):** read how more come = 1 (the sign), back to planting = 0 (the picked seed stays picked; a plot tap
plants it) · the sign's links = 1 more. Hidden one tap away: the Next line and how more come (the face shows only the
next flower).
**Phone tab bar (D120):** a room is 1 tap from anywhere (was a 300–700px scroll), and back to the bed is 1 (the raised
Garden button). Well + Make bigger = 2 · a study = 2 · a Meadow gift = 3 · pollinate = 4 · meet, take and plant a seedling = 5
(one more than the old scroll layout: the Garden tab). A room inside `More` (future) = 2. Hidden: the rooms' status lines
(in each room) and the bed while a room is open (the Garden badge stands in).
**Desktop (B, D47):** the same 8. Replanting the *same* seed after a knob is 0 extra (a plot tap plants the
pick whatever place is open); changing seed while a place is open is +1 (the Seeds entry). Hidden to get
there: the tray and seed card while a place is open; the Seeds status line keeps the pick in view.
Meadow → take line seeds → plant: 2 (the take picks her line; pending the game designer).
**Meadow (D81):** collect a gift = 3 from another place (rail Meadow, the spot, Collect), 2 if the Meadow is open · wake or rest = 3 / 2 the same way. Hidden to get there: the awake badge and the second 💧 on every plant (the cups line counts them).
**Pollinating and the hatch (test 2):** pollinate = 3 (spot, `🐝 Pollinate`, face; Undo, no confirm) · the wait = 0 · meet and take = 2 with the Meadow open (clearing, `Take the seedling`), 3 from elsewhere · plant it = 1 (the packet is already picked) · so meet → planted = 3. Hidden one tap away: the partner list, the family comparison (the card).
**Pots (D52, D48):** pick a full herb = 2 (pot, Sell) · plant an empty pot = 1 with an herb picked, 2 without (the first tap picks and opens its details) · set a waiting pot down = 1 (＋) · make a pot = 2 on the Herbs tab, 3 elsewhere · move a pot = 3
(pot, `🪴 Pick up pot`, ＋ preview, ＋). **With the placing mode (D147 item 6):** set a waiting pot down = 3 (chip, ＋
preview, ＋ again); the extra tap buys the preview and a calm bed. Hidden one tap away: every ＋, a pot's price.
**Kept plants (D50):** keep = 3 (plot, ♥ `Keep this radish`, ♥ `Keep`) · collect a gift = 2 · water = 2 ·
put down roots = 2. Which kinds can be kept = 0 (the packet's heart; #137). Rename = 2 + typing (name, then ✓ / Enter / Done; tapping away cancels, D154 b;
#58, D98); the garden on phones too (its hanging tag). Hidden: the ripe gift's amount (on Collect, #138). The voice adds no taps and nothing to dismiss.
**Fruit (S1, D54):** each berry = 2 taps (pick, then the waiting tile again to water it), no dialog. Short of
water: 1 tap opens the details that say why. Hidden one tap away: dig up and the drink's result line. Hidden one tap away: their lines (in their
details), More info's numbers.

**Tutorial (D61–D65):** ready pumpkin → gift planted = 2 (pumpkin, the empty plot: the gift is already picked); the
gardener's word needs 0 taps to dismiss · sell a ready flower before the Hive = 2 (was 1; D65) · build the Hive = 2
from the rail, 3 from the flower (flower, Hive link, Build) · why a held plot is closed = 1. Hidden: the Hive's price
during the tutorial, the gardener's line once closed.

## Stretch (noted, not built)
- **The gardener in the garden** (tutorial option B): the master gardener leaning on the bed's rim with a bubble;
  goes with D51's in-garden speech. Mock: [tutorial-2b](mockups/tutorial-2b-gift-option-b-phone.png).
- **Dark mode:** swap values under `[data-theme=dark]`; names are semantic. The ink outline
  becomes a light line (`--color-outline` is its own token for that reason).
- **Colour-blind mode:** not needed (see §1); revisit if testing says otherwise.
- **Walking builder** (#44, "eventually, possibly", KC 2026-12-11): the builder walks from the chip
  to the job and back. Storyboard in [builder-visibility](2026-12-11-builder-visibility.md). Waits on
  who the builder is and real art.
- **Sound:** soft pop on harvest, wooden "tock" on sticker press, water trickle on batch; off by default, one toggle.
