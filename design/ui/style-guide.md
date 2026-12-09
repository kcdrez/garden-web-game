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
| `--color-primary` | `#2F6F3E` | Primary buttons, progress fills, active Almanac ribbon (leaf green) |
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
| `--color-path` / `--color-path-edge` | `#E9D3A8` / `#D7BC88` | Paths (decoration only) |
| `--color-wood` / `--color-wood-dark` | `#A8713F` / `#6E4523` | Raised-bed frame, fence posts, packet edge |
| `--color-soil` | `#7A4E2E` | Planted plot tile |
| `--color-soil-dark` | `#4A2E19` | Plot edge, skipped-plot hatch |
| `--color-soil-empty` | `#8F5F39` | Furrow stripes on an empty plot |
| `--color-text-on-soil` | `#FFF4E2` | Text on plot tiles |
| `--color-water` | `#2E6A9E` | Water text |
| `--color-water-fill` | `#3A74AA` | Water bars (well, resource pill) |
| `--color-pot` | `#C46F45` | Herb pot body (outlined in ink) |
| `--color-sky` | `#D7ECF5` | Optional sky band (decoration; never behind loose text) |

### Friends, mothers and water (layout pass L3, KC 2026-12-09)
| Token | Hex | Use it for |
|---|---|---|
| `--color-friend` | `#A63D6B` | Rose: friend ribbon edge, 🎓 / 💛 buttons, gift progress line |
| `--color-friend-soft` | `#F9DFE8` | Name ribbon, mother garden header, friend/mother details header |
| `--color-rest` | `#4D4A8C` | Dusk: the "resting" word, the chosen 🌙 half |
| `--color-rest-soft` | `#E6E4F2` | A resting mother's card |
| `--color-water-soft` | `#DCEAF6` | Well tint, the chosen 💧 half, a filled petal mark |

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
| friend-soft ribbon vs soil; friend line vs track | 5.7 / 3.8 | 3 ✓ (UI shape) |
| text on grass (only inside tags; for the record) | 7.7 | — |
| accent ring vs soil / wood-dark | 3.9 / 4.5 | 3 ✓ (UI shape; plus a 2px ink outline) |
| outline (ink) vs grass / paper | 7.7 / 13.6 | 3 ✓ |
| wood-dark (meadow dashes) vs grass | 4.1 | 3 ✓ |
| border-strong vs bg / surface | 3.9 / 4.2 | 3 ✓ |
| primary fill vs border track; water-fill vs track | 3.8 / 3.1 | 3 ✓ |
| focus ring vs paper / surface / grass | 5.9 / 6.3 / 3.3 | 3 ✓ (and a 2px surface gap inside) |
| warning / text / text-muted on warning-soft (R2) | 5.3 / 13.8 / 5.8 | 4.5 ✓ |
| warning on surface (saving-for price) / on accent-soft (R2) | 5.6 / 4.8 | 4.5 ✓ |
| white / surface-sunken (subline) on toast (callout, R2) | 15.4 / 12.1 | 4.5 ✓ |
| text-muted on bg (currency words, rail status, R2) | 5.7 | 4.5 ✓ |
| accent-text coin line vs border track (R2) | 4.0 | 3 ✓ (UI) |
| border-strong dashed edge vs surface / accent-soft (R2) | 4.2 / 3.6 | 3 ✓ (UI) |
| nudge ring (warning) vs its paper gap (R2) | 5.6 | 3 ✓ (UI); vs grass 2.9, which is why the gap is there |

### Colour blindness
Simulated protanopia, deuteranopia and tritanopia (Machado 2009, full severity) on D1 and D3:
[d-colorblind-check.png](mockups/d-colorblind-check.png). Grass, wood and soil collapse to olive
under protan/deutan, so **colour never carries a state alone**; ink outlines separate every
surface. Each state has a shape and a word:

| State | Shape / icon | Word |
|---|---|---|
| Ready | sunflower ring + ink outline + bob | "✓ Ready" pill + gain chip "+6 🪙" |
| Growing | solid progress bar | name + time left |
| Going to seed | **striped** bar + 🌾 corner | "Seeding" + time |
| Needs water | dashed blue edge + 💧 | "Needs 8 💧" |
| Empty | furrow stripes + dashed edge | "Plant 🫜" |
| Skipped in a harvest mode | diagonal hatch + dashed light edge, sprite greyed | "No 🍯" (mode's icon) |
| Locked land | picket fence + dashed meadow edge + 🔒 sign | "More beds open with 🌱 Soil 2" |
| Selected (segment, packet, place, tab) | ink outline + ✓ badge (segment, place) or raised sticker | `aria-checked` / `aria-selected` / `aria-current` |
| Builder / research free | dashed slot chip | "🔨 Builder free" |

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
| `--icon-packet` | 44px slot, 38px emoji (desktop) · 36 / 32 (phone) | | Seed packet sprite |
| `--icon-face` | 52px slot, 44px emoji | | A mother's face on her tile |
| `--icon-place` | 52px slot | | Yard places |
| `--icon-hero` | 56px slot | | Plot sheet title |
| `--icon-chapter` | 96px slot | | Almanac chapter art |

Text never goes below 12px (R2); 12px is only for short badges and the currency words.

## 3. Spacing, radius, shadow, border
- **Spacing** (`--space-N`): 1 = 2px · 2 = 4px · 3 = 6px · 4 = 8px · 5 = 12px · 6 = 16px · 7 = 24px · 8 = 32px.
  Screen edge padding 10px (scene screens) / 16px (sheets) / 32px (desktop). Plot gap 8px; bed padding 10px.
- **Radius:** `--radius-sm` 8px (badges) · `--radius-md` 12px (packets, kind picker) · `--radius-sticker` 14px
  (buttons, pills, segments, plots, tabs) · `--radius-lg` 16px (knob cards) · `--radius-bed` 20px
  (bed, meadow) · `--radius-xl` 24px (sheet/panel top corners, dock 22px) · `--radius-pill` 999px.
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
- **Sizes (R2):** `--plot` tile (below) · `--packet-w/h` 84×92 desktop, 66×76 phone · `--mother-w/h` 112×132 ·
  `--control-h` 48 (every control) · `--control-h-primary` 52 (primary buttons, currency items) · `--rail-w` 200 ·
  `--panel-w` 400 · `--pop-w` 360.
- **Nudge (R2):** `--nudge-ring` `0 0 0 2px var(--color-surface), 0 0 0 5px var(--color-warning)`: paper gap like the
  focus ring, amber-brown instead of blue, always with a callout, so the two never mix up.
- **Focus:** `--focus-ring` `0 0 0 2px var(--color-surface), 0 0 0 5px var(--color-focus)`. The paper gap
  keeps it visible on grass, soil and ink alike.

## 4. Components
Every control: **min 44×44px hit area** (pots draw at 38px with an invisible 44px hit area),
`:focus-visible` = `--focus-ring`. Hover only adds; nothing is hover-only (touch first, app port later).
**Pressed = the sticker presses down:** `translateY(3px)` and the `--lift` drop goes to 0, 90ms.

| Component | Default | Hover (pointer) | Pressed | Focus | Disabled |
|---|---|---|---|---|---|
| **Primary button** | primary bg, white text, `--outline`, `--lift`, radius-sticker, min 46h × 92w; label + subline ("Raise / 90 🪙 · 40m") | bg primary-pressed | sticker press | ring | disabled-bg, disabled-text, 2px dashed border-strong, no lift; label says why ("📖 Busy", "Need 320 🪙") |
| **Secondary button** | surface bg, text, `--outline`, `--lift` | bg surface-sunken | press | ring | as primary |
| **Danger button** (Dig up) | surface bg, error text, 2px error edge, error drop | bg error-soft | press | ring | as primary |
| **Text link** | primary-pressed, 800, underline, 44px tall line box | — | — | ring | — |
| **Harvest-to segment** (3 options) | surface, 2px border-strong, 46h, emoji + word | bg surface-sunken | press | ring | option hidden until unlocked (no 🔒 clutter) |
| **Harvest-to, selected** | primary-soft, `--outline`, `--lift-sm`, ✓ badge top-right; tap again = unpick | | | | |
| **Plot choices panel** (dock, nothing picked) | dock content swaps to: title "🌻 Sunflower is ready" + ✕; 3 take buttons (58h, emoji + word + gain); full-width **🌾 Let it go to seed** (accent-soft, 2px dashed accent-text, subline with time + next track step); "Plot details" link | | buttons press | ring; focus moves to title on open, back to the plot on close | a take the plant can't do is disabled with reason ("Hive full") |
| **Plot tile** | soil, 2px soil-dark, raised-soil inset; 4 columns; 84px tall on phone | edge lightens | scale(.97) 90ms | ring | locked: fence meadow, not tiles |
| **Plot, ready** | 3px accent ring + 2px ink, ✓ Ready pill top-right, gain chip for the picked destination (or name tag when nothing is picked) | | | | |
| **Plot, skipped** (can't go to picked destination) | hatch, dashed light edge, greyed sprite, "No 🍯" tag; tap opens its own choices; never re-routed | | | | |
| **Herb pot** | pot colour, ink outline, lift-sm, on a bed corner | | press | ring | — |
| **Seed packet** | accent-soft, 2px wood edge, 60×62, sprite + price; owned count badge | lift 1px | press | ring | dashed, disabled-bg, price in disabled-text |
| **Seed packet, selected** | primary-soft, `--outline`, lift-sm + 3px primary-soft halo | | | | |
| **Kind picker** | surface, 2px border-strong, 56×62, sprite + "Veg ▾" | | | ring | |
| **Yard place** | 84×76 sticker (surface, outline, lift) + display-font name tag; timer tag (ink pill) when busy | | press | ring | not built yet: dashed outline, sprite greyed, "Build" tag |
| **Yard place, selected** | primary-soft, 3px outline, ✓ badge top-left, paper halo | | | | |
| **Knob card** | surface, `--outline`, lift-sm, name + `Lv N`, result "from → **to**", button right | | | ring on button | button disabled with reason |
| **Knob card, in progress** | 3px primary edge, active-knob bg, `Lv 4 → 5`, progress bar, secondary button "📖 26m / studying" | | | | |
| **Slot chip** (top bar) | surface, outline, lift-sm, 46h, title + "26m left", 4px progress line; tap opens Yard / Almanac | | press | ring | **Free:** dashed outline, primary-soft, "🔨 Builder free / Tap to raise a knob" |
| **Currency item** (R2, replaces the resource pill) | no box: icon (`--icon-res`) + tabular number (`--text-num`) + a small muted word under it on desktop ("coins"); water shows `78 / 160` with the next batch as its word and a 4px fill line under the number; 52h tap target | surface-sunken tint | — | ring | **Not enough:** one pulse (`--dur-pulse`): warning-soft tint + nudge ring + warning number; reduced motion: no scale. **Tap:** a callout under it that explains the currency |
| **Callout** (R2) | ink (toast) card, white 16/800 + 14/700 sunken subline, radius 14, pointer toward the target, optional accent shortcut button ("Almanac ›"); one at a time; stays until the next tap anywhere or `--dur-callout` 3s; `role="status"` reads the reason; the target keeps focus | | | | |
| **Packet, saving for** (R2) | unlocked but can't pay: dashed border-strong edge, surface bg, price in warning, a 4px coin line (accent-text on border track) under the price filling as you save | | tap = warning-soft bg + nudge ring + 360ms shake (reduced: none) + callout "Need 2 more 🪙"; the 🪙 pulses | | |
| **Recipe strip** (R2, replaces the seed info sentence) | stickers with arrows: in → time → out. `[🫜 ×1 yours]` (owned: primary-soft, primary edge) or `[🪙 24]`, `[💧 6]` (in: sunken, border-strong edge) → `[⏱️ 5m]` → `[🪙 96]` (out: accent-soft, accent-text edge; flowers add `[🍯 1]`). Water short: dashed warning sticker `12 · have 8`. Phone drops the name | | | | |
| **Clear-plot details** (R2) | popover / sheet: 🪨 hero, "Clear this plot"; warning-soft dashed box "Costs 500 🪙 · you have 412" + coin line + "88 more · sell a few harvests"; "🔨 Builder takes 4h"; a disabled button that says why ("Clear plot / Need 88 more 🪙" or "Builder busy · 12m") | | | | |
| **Rail entry, later** (R2) | dashed icon circle, muted name, status "Opens soon"; still opens its panel, which says how to unlock it | | | | |
| **Mothers rail place** (R2 M1) | 💛 friend-soft icon, "Mothers", status "5 of 8 drink", accent "🎁 1" badge when gifts are ripe; appears with the first graduation. The panel holds the cups line and a 3-column grid of mother tiles | | | | |
| **Badge** | pill, text-xs 800, 1.5px ink edge; count = primary/white; level = sunken/text; notification = accent/text | | | | |
| **Seed-track stone** | 48×44 pebble; done = primary-soft + outline + ✓; next = accent-soft + outline, label in accent-text; later = dashed sunken; dotted wood-dark path between | | | | |
| **Almanac ribbon** (chapter) | surface, outline, bookmark notch, 46h, icon + name + level | | press | ring | not unlocked: hidden |
| **Almanac ribbon, selected** | primary bg, white text | | | | |
| **Milestone vine** | one leaf per level: filled primary leaves, dashed empty leaves, goal medallion (accent-soft, dashed accent-text) + a text line "3 more to 🫐 Fruit bushes" | | | | |
| **Toast** | ink bg, white text, pill 52h, above the dock; **Undo** = accent button 44h; 4s; error = error bg | | | | |
| **Sheet** (phone) | paper, outline on top edge, radius-xl top, grabber, display title + ✕ 44; scrim; tab bar stays | | | focus to title on open, back to opener on close; Esc closes | |
| **Panel** (Yard bottom half) | paper, outline top edge, radius-xl top; not a sheet (no scrim), part of the screen | | | | |
| **Dialog** | Only for irreversible *and* costly actions (Reset game). Centered paper card, outline, title, one sentence, Cancel (secondary) + action (danger). Never native `confirm()`. | | | focus trapped | |
| **Progress bar** | 6px on plots, 8px in sheets, radius-pill; growth solid; seed head striped accent | | | | |
| **Tab bar** | surface, ink top edge, 4 tabs 72h, sprite 24 + label 12; active = primary-soft + outline + primary-pressed label + `aria-current` | | | ring | locked tab: 🔒 replaces sprite |

**Layout pass L3 components (KC, 2026-12-09; every state on the [component board](mockups/lp-components.png)):**
| Component | Spec |
|---|---|
| **Plot tile (fixed)** | `--plot` square (150 at most, shrinks to fit) desktop / ~82×100 phone (R2): sprite slot, name line, **one** status line. Nothing inside a tile is a button; the whole tile is one tap. Corner marks: 💧 petal top-left (solid water-soft = filled, dashed = empty), ✓ Ready / ✓ Gift pill top-right, 🎓 Ready rose pill top-left (replaces the petal mark), herb helper bottom-right |
| **Friend tile** | soil tile + rose **name ribbon** (friend-soft, 1.5px friend edge, "💛 Pip") instead of the plain name; status line = the gift chip |
| **Gift chip** | ripening: surface, 1.5px **dashed** ink, glance label + 3px rose progress line · ripe: accent, solid ink, what's inside (`🍯 ×4`) · paused: hatched surface/sunken, muted, `⏸ 40m left` |
| **Mother tile** | 112×132 sticker (R2), face 52: face, name, state word, gift chip; state badge top-left. Drinking: solid, 💧, water word · Napping: dashed, sunken, 😴, face slightly faded · Resting: solid, rest-soft, 🌙, rest word · Gift ripe: ready ring · Selected: ink + paper + ink halo |
| **Cups line** | one cup per mother; filled water-fill = drinking, dashed border-strong = not; `💧 5 of 8 drinking`. Past 12 mothers, words only |
| **Rest switch** | two labelled halves "💧 Drink \| 🌙 Rest", 46px, chosen = outline + lift-sm + ✓ badge (water-soft, or rest-soft with rest text) |
| **Who rests instead?** | a step inside her details: friend-soft note box, a grid of the drinking mothers' faces (76px buttons: name + gift time), Cancel (secondary, subline) |
| **Details popover** (≥1200px) | 360px paper card, outline, radius 20, lift + soft shadow, pointer to the tile; friend-soft header with hero sprite, display title, subline, ✕ 44. Opens beside the tile on the side with room. Click another tile = moves in one tap; Esc / ✕ closes and focus returns to the tile. Phone: bottom sheet (after test 1); until then the same popover opens under the tile |
| **Place rail entry** | min 72h (R2): 48px tinted icon circle (well water-soft, hive accent-soft, almanac primary-soft, shop secondary-soft, friends and mothers friend-soft), name 18/800, live status 14/700 muted; current = surface + outline + lift-sm + `aria-current` |
| **Place panel** | paper; display title 32 (`--text-title`) with a 52px tinted icon circle; the place's status and knob cards |

**Confirmations:** none for undoable actions (harvest, plant, buy, return seed): toast with
**Undo** for 4s. Let it stay, Graduate and dig up act at once with an **Undo toast** (D31/#28,
2026-12-09; replaces the inline two-step for dig up). Reset is the only **AlertDialog**.
**"Can't yet" (R2):** it looks different before you tap, and every tap answers where you tapped
(callout + the missing currency pulses). Never the HTML `disabled` attribute on those things:
`aria-disabled="true"` + the nudge. Real disabled buttons stay only inside details, where the label
says why. The error toast is for real failures only. A requirement ("🌿 Herbs 1") is a link to the
Almanac, and the chapter it names glows once (`--dur-pulse`).

## 5. Icons and art slots
Emoji for the prototype; real art later. **Every picture sits in a fixed sprite slot** (`--icon-*`
sizes in §2): a square box, content centred. Emoji today, an `<img>`/SVG of the same box later,
so swapping art never moves layout. Don't add emoji-specific workarounds (filters, shadows,
hand-tuned offsets) beyond the greyed "skipped" sprite.
Every meaningful picture gets an `aria-label` (or visually hidden text); decorative scenery
(flowers, mushrooms, trees, paths, the fence) gets `aria-hidden`.

| Thing | Emoji | Screen-reader label |
|---|---|---|
| Water | 💧 | "water" |
| Coins / Sell | 🪙 | "coins" / "sell" |
| Honey / Bees (harvest) | 🍯 | "honey" / "to the bees" |
| Notes | 📖 | "notes" |
| Go to seed / seeding | 🌾 | "go to seed" / "going to seed" |
| Almanac (tab) | 📖 | "Almanac" |
| Yard (tab) | 🏡 | "Yard" |
| Garden (tab) | 🌱 | "Garden" |
| Shop (tab) | 🛒 | "Shop" |
| Well (place) | 🪣 | "well" |
| Beds (place) | 🌱 | "beds" |
| Hive (place) / bees | 🐝 | "hive" |
| Builder | 🔨 | "builder" |
| Locked | 🔒 | "locked" |
| Ready | ✓ (text) | "ready" |
| Undo | ↩ (text) | "undo" |
| Close | ✕ (text) | "close" |
| Seedling (<50%) / growing (≥50%) | 🌱 / 🌿 | "seedling" / "growing" |
| Herb helping | the herb's emoji | "<herb> helping: <effect>" |
| Seed track: Relative / Trick / Heirloom | the new plant's emoji / ✨ / 🎀 | "relative" / "trick" / "heirloom" |
| Knobs: Wide mouth / Deep shaft / Slow spring / Overflow pond | 🪣 / ⛏️ / 🌙 / 🪷 | knob name |
| Knobs: Field / Pot corners / Compost / Seed tray | 🟫 / 🪴 / 🧺 / 🌱 | knob name `[PLACEHOLDER: pick with the slice]` |
| Knobs: Boxes / Frames / Wildflower verge | 📦 / 🖼️ / 🌼 | knob name `[PLACEHOLDER]` |
| Research: Quick roots / Second picking / Keen eye | ⏩ / 🍀 / 🔍 | knob name |
| Chapters: Soil / Water / Bees / Herbs / Market / Seeds | 🌱 / 💧 / 🐝 / 🌿 / 🧺 / 🌾 | "<name> chapter" |
| Plants | as in `content.ts` | the plant name |
| Friend | 💛 | "friend" |
| Graduate | 🎓 | "graduate" |
| Gift ripening / paused | 🎁 / ⏸ | "gift ripening" / "gift paused" |
| Napping / resting | 😴 / 🌙 | "napping" / "resting" |
| Water petal | 💧 | "water petal filled" / "water petal empty" |
| Cups | filled / dashed cup | "N of M mothers drinking" |
| Grows in (recipe strip, R2) | ⏱️ | "grows in" |
| Plot to clear (R2; replaces 🔒 on clear-able plots) | 🪨 | "plot to clear" |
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
| Harvest-to pick (✓ badge pops in) | 160ms | `--ease-out` | instant |
| Dock swaps to plot choices and back | 200ms cross-fade + 8px rise | ease-out | fade only |
| Progress bar fill | per tick | linear | same |
| Resource pill count change | 300ms tick + 1 soft pulse | ease-out | instant |
| Well batch arrives | water pill ring 600ms | ease-out | none; toast still shows |
| Sheet open / close | 260ms / 200ms slide | `--ease-out` / ease-in | 120ms fade |
| Yard place select | panel content cross-fade 160ms | ease-out | instant |
| Toast in / out | 200ms rise / 200ms fade | ease-out | fade only |
| Details popover in | 160ms fade + 4px move from the tile | `--ease-out` | fade only |
| Nudge shake (R2) | `--dur-nudge` 360ms, 3 × 3px | ease-out | none (ring + callout stay) |
| Currency pulse (R2) | `--dur-pulse` 1.2s, once | `--ease-out` | ring shows, no scale |
| Callout in (R2) | 160ms fade + 4px | `--ease-out` | fade only; stays `--dur-callout` 3s |
| Requirement target glow (R2 #16) | `--dur-pulse` 1.2s, once | ease-out | outline shows, no fade |

Tokens: `--dur-fast` 90ms · `--dur-pick` 160ms · `--dur-base` 200ms · `--dur-slow` 260ms ·
`--dur-pop` 450ms · `--ease-out` `cubic-bezier(.2,.8,.2,1)` · `--ease-bounce` `cubic-bezier(.3,1.4,.5,1)`.
All loops stop under `prefers-reduced-motion: reduce`. Nothing flashes more than once a second.
Scenery never animates on its own (no swaying grass) except the ready bob.

## 7. Layout
**Phone (< 760px), mobile first; designed at 390×844.** Ground = grass on Garden and Yard; paper on Almanac and Shop.
1. **Top bar** (sticky, every screen): 4 resource pills (water wider, fill line). On Garden also
   2 slot chips (builder, research); tapping one opens its tab at the busy/last place.
2. **Garden screen:** the wooden raised bed, always 4 columns, sits under the top bar; locked
   land is a fenced meadow with one signpost (the whole sign is a 44px+ link to the Almanac).
   Herb pots on bed corners. When the field outgrows the screen, the scene scrolls; the dock stays.
3. **Dock** (fixed, floating sticker card above the tab bar, thumb zone): "Harvest to" +
   3 options (🪙 Sell · 🍯 Bees · 📖 Notes; options appear as they unlock; **nothing picked on
   arrival**), then the seed tray (kind picker + packets; they wrap, never scroll sideways: layout pass L3), then a one-line
   seed summary. With nothing picked, tapping a ready plot swaps the dock to that plot's choices.
4. **Tab bar** (fixed): 🌱 Garden · 🏡 Yard · 📖 Almanac · 🛒 Shop.
5. **Yard tab:** top ~40% is the illustrated scene: places (🪣 Well · 🌱 Beds · 🐝 Hive, more as
   they're built) on grass with paths. Places are a tablist; the selected place's panel fills
   the bottom ~55% (status + knob cards), so buttons sit in thumb reach. The scene is the picker:
   no extra tap compared with segments.
6. **Almanac tab:** title, chapter art (96px slot) in the top area, then ribbons, then the page
   (vine + knob cards) anchored to the bottom, in thumb reach.
7. **Plot sheet:** tap a growing plot (or "Plot details"): paper sheet over the garden.

**Where the slice lives:**
- **Building knobs:** Yard tab → tap a place → knob cards. Hive flower slots sit above the Hive knobs.
- **Research knobs:** Almanac → chapter ribbon → vine + knob cards. Results name a real plant of yours.
- **Go to seed:** a ready plot's own choices (dock, nothing picked) → **🌾 Let it go to seed**;
  also shown (disabled until ready) in the plot sheet. Not in "Harvest to".
- **Seed track per plant:** plot sheet (3 stepping stones) and Almanac → 🌾 Seeds ribbon (a list
  of plants, each with its 3 stones).

**Desktop (≥ 1200px), layout pass R2 (KC, 2026-12-09):** top bar across (sticky) · **scene** on grass
(only the wooden bed with the dock under it, centred) · **place rail** 200px on sunken paper (Well,
Mothers once someone graduates, Hive, Almanac, Shop; tinted icon, name, live status) · **place panel**
400px on paper. Plot and mother details open in a popover beside the tile. The page scrolls and the
scene column is sticky; it never outgrows the window because the tile shrinks instead:
`--plot: clamp(112px, min((100dvh - 440px) / var(--plot-rows), (100vw - 712px) / 4), 150px)`, plant slot
`calc(var(--plot) * .53)`. A 4th bed row means `--plot-rows: 4`, never an overflowing scene.
Kind chips and seed packets **wrap** (no sideways scrolling anywhere).
**Tablet (760–1199px):** phone layout, max content width 600px, centred on grass.

## 8. Tap counts (check-in)
Check-in = 3 ready plots, harvest all to coins, replant the same seed, start one upgrade.
| Step | Option D | Today |
|---|---|---|
| Pick 🪙 Sell | 1 (nothing is preselected, per D24) | — |
| Harvest 3 | 3 | 3, but 19px-tall buttons |
| Replant 3 | 3 (+1 to change seed) | 3, seed bar hidden off-screen on phone |
| Start one knob | 2 (builder chip → Raise) | scroll + 1 |
| **Total** | **9** (10 worst case) | 7 + scrolling + misses |

One-off pick or go to seed: 2 taps (plot → choice). Hidden one tap away: plot details, dig up,
go to seed, shop, other places' knobs, other seed kinds.

## Stretch (noted, not built)
- **Dark mode:** swap values under `[data-theme=dark]`; names are semantic. The ink outline
  becomes a light line (`--color-outline` is its own token for that reason).
- **Colour-blind mode:** not needed (see §1); revisit if testing says otherwise.
- **Sound:** soft pop on harvest, wooden "tock" on sticker press, water trickle on batch; off by default, one toggle.
