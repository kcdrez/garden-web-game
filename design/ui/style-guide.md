# Garden style guide

> **DRAFT, pending KC (2026-12-09).** Written for the recommended direction, Option A "Potting
> Shed" (see [2026-12-09-ui-audit.md](2026-12-09-ui-audit.md)). Nothing here is a decision until
> KC picks an option. After that, `src/theme.css` is created to match this file one to one.
> Mockups: [phone screens](mockups/option-a-potting-shed.html) · [desktop](mockups/option-a-desktop.html).

**Feel:** a warm potting shed on a sunny morning. Linen paper, sage leaves, terracotta pots,
honey. Soft, rounded and quiet, so the plants are the brightest thing on screen. Calm by default;
small, happy motion when something is ready.

**Rules for the developer:** use only `var(--…)` tokens from this guide. Never type a hex code,
pixel size for type, or duration. If something isn't covered here, ask the UI designer, who adds
it here first.

---

## 1. Color

Names are semantic (what it's for, not what it looks like), so a dark palette can swap values
later without renaming. Contrast ratios are WCAG 2.x, checked with the standard formula.

### Base
| Token | Hex | Use it for |
|---|---|---|
| `--color-bg` | `#F7F1E6` | Page background (linen) |
| `--color-surface` | `#FFFCF5` | Cards, sheets, dock, tab bar, pills |
| `--color-surface-sunken` | `#EFE6D6` | Segmented-control tracks, status boxes, chip "level" badges |
| `--color-text` | `#3B3226` | All body text and headings (bark) |
| `--color-text-muted` | `#6E6253` | Secondary text: timers, hints, captions |
| `--color-border` | `#DDD0BA` | Decorative dividers and card edges (never the only edge of a control) |
| `--color-border-strong` | `#8F7D65` | Edges that mark a control or a locked area (≥3:1) |

### Brand
| Token | Hex | Use it for |
|---|---|---|
| `--color-primary` | `#4F7A3A` | Primary buttons, selected outlines, progress fills (sage leaf) |
| `--color-primary-pressed` | `#3F6B2E` | Primary pressed; active tab label; button bottom edge |
| `--color-primary-soft` | `#DCE8CF` | Selected backgrounds (active tab, selected seed), growth bar fill on soil |
| `--color-secondary` | `#A44A31` | Terracotta: herb pots, rare emphasis (one per screen at most) |
| `--color-secondary-soft` | `#F6DED3` | Terracotta tint backgrounds |
| `--color-accent` | `#E8B04B` | Honey: the "Ready" pill, tab notification dot |
| `--color-accent-ring` | `#F6CF72` | The ring around a ready plot; seed-head stripes |
| `--color-accent-text` | `#8A5A00` | Honey-coloured text on light backgrounds |
| `--color-accent-soft` | `#FBEBC4` | Seed packets, honey slots in the hive |

### Garden
| Token | Hex | Use it for |
|---|---|---|
| `--color-soil` | `#8B5E3C` | Planted plot tile |
| `--color-soil-dark` | `#6B4529` | Plot edge, inner shadow |
| `--color-soil-empty` | `#A9784F` | Furrow stripes on an empty plot |
| `--color-text-on-soil` | `#FFF6E6` | Text on plot tiles |
| `--color-water` | `#2E6A9E` | Water text and icons-as-text |
| `--color-water-fill` | `#3A74AA` | Water bars (well, resource pill) |
| `--color-water-soft` | `#D6E7F5` | "Needs water" plot tint |
| `--color-pot` / `--color-pot-edge` | `#C46F45` / `#8A4A2A` | Herb pot body / rim |

### States
| Token | Hex | Use it for |
|---|---|---|
| `--color-success` | `#3F7A3A` | The "after" number in a knob ("→ **335 💧**"), success toasts' icon |
| `--color-warning` | `#955C00` | "Not enough" text (e.g. "needs 8 💧") |
| `--color-error` | `#B3412E` | Error toast background, Dig up button text/edge |
| `--color-error-soft` | `#FBEFEA` | Danger button hover background |
| `--color-info` | `#2E6A9E` | Info text and links that aren't primary |
| `--color-focus` | `#1F5F99` | Focus ring on every control |
| `--color-disabled-bg` | `#EDE6DA` | Disabled button background |
| `--color-disabled-text` | `#857A6B` | Disabled button text (exempt from AA; still 3.4:1) |
| `--color-scrim` | `rgba(59,50,38,.38)` | Behind open sheets on phone |
| `--color-toast` | `#3B3226` | Toast background (= text colour) |

### Contrast (checked)
| Pair | Ratio | Needs |
|---|---|---|
| text on bg / surface | 11.2 / 12.3 | 4.5 ✓ |
| text-muted on surface / bg / sunken | 5.8 / 5.3 / 4.8 | 4.5 ✓ |
| white on primary / primary-pressed | 5.0 / 6.3 | 4.5 ✓ |
| primary-pressed on primary-soft (active tab) | 4.9 | 4.5 ✓ |
| text on accent (Ready pill) / accent-soft (packet) | 6.4 / 10.7 | 4.5 ✓ |
| accent-text on surface / accent-soft | 5.8 / 5.0 | 4.5 ✓ |
| text-on-soil on soil / soil-dark | 5.2 / 6.4 | 4.5 ✓ |
| success on surface / on active knob `#F6FAF1` | 5.1 / 4.9 | 4.5 ✓ |
| error on surface / bg / error-soft; white on error | 5.5 / 5.0 / 5.0 / 5.7 | 4.5 ✓ |
| warning on surface / bg | 5.4 / 4.9 | 4.5 ✓ |
| water / info on surface | 5.6 | 4.5 ✓ |
| white on toast | 12.6 | 4.5 ✓ |
| accent-ring vs soil (ready ring) | 3.7 | 3 ✓ (UI shape) |
| border-strong on bg / surface | 3.5 / 3.9 | 3 ✓ |
| primary fill vs border track; water-fill vs track | 3.3 / 3.2 | 3 ✓ |
| focus ring on bg / surface | 5.9 / 6.5 | 3 ✓ (ring sits on page, 2px offset, never on soil) |

**Today's palette fails** (for the record): white on plots 2.98, white on green 3.27, muted
3.34–3.71, gold ready ring 1.81 on the page. All fixed above.

### Colour blindness
Simulated protanopia, deuteranopia and tritanopia on the A1 mockup (Machado 2009, full
severity). Soil and sage both read olive under protan/deutan, so **colour never carries a state
alone**. Each state has a shape and a word:

| State | Shape / icon | Word |
|---|---|---|
| Ready | light ring (luminance, 3.7:1) + bob | "✓ Ready" pill + "+6 🪙" gain chip |
| Growing | solid progress bar | name + time left |
| Going to seed | **striped** bar + 🌾 corner icon | "Seeding" + time |
| Needs water | dashed blue edge + 💧 icon | "Needs 8 💧" |
| Empty | furrow stripes + dashed edge | "Plant 🫜" |
| Locked | dashed grey area, 🔒 | "Opens with 🌱 Soil 2" |
| Selected (seed, tab, segment) | 2–3px outline + raised surface | `aria-checked` / `aria-selected` |
| Builder busy | dashed button edge, 🔨 | "Busy" |

No separate colour-blind mode is needed for this palette (stretch goal stays parked).

---

## 2. Typography
| Token | Value |
|---|---|
| `--font-ui` | `'Nunito', ui-rounded, 'SF Pro Rounded', system-ui, sans-serif` |
| `--font-display` | `'Fraunces', Georgia, serif` (sheet titles and the app title only) |
| `--font-num` | `font-variant-numeric: tabular-nums` on every number that ticks |

Load Nunito 500/700/800 and Fraunces 600 (opsz) from Google Fonts with `display=swap`.

| Token | Size / line height | Weight | Used for |
|---|---|---|---|
| `--text-xs` | 11px / 1.3 | 800 | Badges, Ready pill, counts on packets |
| `--text-sm` | 12px / 1.35 | 700 | Plot labels and timers, tab labels, captions |
| `--text-md` | 14px / 1.4 | 700 | Body, buttons, knob results, toasts |
| `--text-lg` | 15px / 1.35 | 800 | Resource pills, knob names |
| `--text-xl` | 22px / 1.2 | 600 display | Sheet titles |
| `--text-2xl` | 24px / 1.2 | 600 display | App title (desktop only) |
| `--icon-plot` | 30px (phone) / 40px (desktop) | | Plant emoji on a plot |
| `--icon-ui` | 22px | | Tab bar, seed packets |

Text never goes below 11px; 11px is only for short badges.

## 3. Spacing, radius, shadow, border
- **Spacing** (`--space-N`): 1 = 2px · 2 = 4px · 3 = 6px · 4 = 8px · 5 = 12px · 6 = 16px · 7 = 24px · 8 = 32px.
  Screen edge padding 16px (phone) / 32px (desktop). Plot gap 8px / 12px.
- **Radius:** `--radius-sm` 8px (badges) · `--radius-md` 12px (buttons, packets, slots) ·
  `--radius-lg` 16px (plots, cards) · `--radius-xl` 24px (sheet and dock top corners) · `--radius-pill` 999px.
- **Shadow:** `--shadow-1` `0 1px 2px rgba(59,50,38,.10)` (selected segment) · `--shadow-2`
  `0 4px 12px rgba(59,50,38,.12)` (toast) · `--shadow-3` `0 -6px 24px rgba(59,50,38,.18)` (sheet, dock).
  Plots use an inner bottom shade `inset 0 -4px 0 rgba(0,0,0,.12)` so they read as raised beds.
- **Border:** `--border-hair` 1px (cards) · `--border-control` 1.5px (secondary buttons) ·
  `--border-plot` 2px · `--border-selected` 2px outline (segments) / 3px (seed packet, ready ring).
  Dashed = "not yet" (empty, locked, busy). Solid = "here and usable".

## 4. Components
Every control: **min 44×44px hit area** (pots draw at 36px but get an invisible 44px hit area),
`:focus-visible` = `3px solid var(--color-focus)`, offset 2px. Hover only adds; nothing is
hover-only (touch first, app port later).

| Component | Default | Hover | Pressed | Focus | Disabled |
|---|---|---|---|---|---|
| **Primary button** | primary bg, white text, 2px pressed-colour bottom edge, radius-md, min 44h × 88w | bg primary-pressed | translateY(1px), edge gone | focus ring | disabled-bg, disabled-text, 1px dashed border-strong, no edge; label says why ("🔨 Busy", "Need 30 🪙") |
| **Secondary button** | surface bg, text, 1.5px border-strong | bg surface-sunken | translateY(1px) | ring | as primary |
| **Danger button** (Dig up) | surface bg, error text and edge | bg error-soft | translateY(1px) | ring | as primary |
| **Segmented control** (Harvest to, Yard) | sunken track; options transparent, 44h | option bg rgba(255,255,255,.5) | — | ring on option | option text disabled-text, 🔒 shown |
| **Selected segment** | surface, shadow-1, 2px primary outline, weight 800 | — | — | ring outside outline | — |
| **Plot tile** | see §1 states; 4 columns always; square on desktop, 84px tall on phone | edge lightens (pointer only) | scale(.97) 90ms | ring on page around tile | locked: dashed area |
| **Seed packet** | accent-soft, 60×60, emoji + price; owned count badge top-right | lift 1px | scale(.96) | ring | can't afford/too thirsty: disabled-bg, price in disabled-text |
| **Selected packet** | primary-soft, 3px primary outline + ✓ badge | | | | |
| **Knob card** | surface, border, name + `Lv N` badge, result line "from → **to**", button right | — | — | ring on button | button disabled with reason |
| **Knob card, in progress** | 2px primary border, `#F6FAF1` bg, `Lv 4 → 5`, progress bar, button shows "🔨 12m" (secondary) | | | | |
| **Slot chip** (builder / research, top bar) | surface, 44h, title + "12m left", 3px progress line at bottom; tap = open its sheet | | | ring | **Free:** dashed border, "🔨 Builder free" in primary text |
| **Resource pill** | surface pill 40h, emoji + tabular number; water shows a fill line | — | tap shows a tooltip-toast (no hover tooltips) | ring | — |
| **Badge** | pill, text-xs 800; count = primary bg white; level = sunken bg text; notification = accent bg text | | | | |
| **Ready pill** | accent bg, text, "✓ Ready", sits on the plot's top edge | | | | |
| **Toast** | toast bg, white, pill 44h, bottom-centre above the dock; optional **Undo** button (36h inside a 44h toast); 4s; error = error bg | | | | |
| **Sheet** (phone) | surface, radius-xl top, grabber, title in display font + ✕ (44px), scrim behind; tab bar stays visible | | | focus moves to title on open, back to opener on close; Esc closes | |
| **Dialog** | Reserved for irreversible *and* costly actions (Reset game). Centered card, radius-lg, title, one sentence, Cancel (secondary) + action (danger). Never native `confirm()`. | | | focus trapped | |
| **Progress bar** | 6px on plots, 8px in sheets, radius-pill; growth = solid; seed head = striped accent | | | | |
| **Tab bar** (phone) | 4 tabs, 72h, icon 22 + label 12; active = primary-soft bg + primary-pressed label + `aria-current` | | | ring | locked tab: label stays, 🔒 replaces icon |

**Confirmations:** none for undoable actions (harvest, plant, buy, return seed). These show a
toast with **Undo** for 4s. Dig up: inline two-step ("Dig up" → "Tap again to dig up", 3s) instead
of a dialog, because it's rarely used and only loses water.

## 5. Icons
Emoji for the prototype. One emoji per thing, chosen here, reused everywhere. Every emoji that
carries meaning gets an `aria-label` (or visually hidden text); decorative repeats get `aria-hidden`.

| Thing | Emoji | Screen-reader label |
|---|---|---|
| Water | 💧 | "water" |
| Coins | 🪙 | "coins" |
| Honey | 🍯 | "honey" |
| Notes | 📖 | "notes" |
| Seeds / go to seed | 🌾 | "seed" / "going to seed" |
| Almanac (tab) | 📖 | "Almanac" |
| Yard (tab) | 🏡 | "Yard" |
| Garden (tab) | 🌱 | "Garden" |
| Shop (tab) | 🛒 | "Shop" |
| Well | 🪣 | "well" |
| Hive / bees | 🐝 | "hive" |
| Beds (garden building) | 🌱 | "beds" |
| Builder busy / building | 🔨 | "builder" |
| Locked | 🔒 | "locked" |
| Ready | ✓ (text) | "ready" |
| Undo | ↩ (text) | "undo" |
| Close | ✕ (text) | "close" |
| Seedling (growing <50%) | 🌱 | "seedling" |
| Growing (≥50%) | 🌿 | "growing" |
| Herb helping | the herb's emoji | "<herb> helping: <effect>" |
| Seed track: Relative / Trick / Heirloom | the new plant's emoji / ✨ / 🎀 | "relative" / "trick" / "heirloom" |
| Knobs: Wide mouth / Deep shaft / Slow spring / Overflow pond | 🪣 / ⛏️ / 🌙 / 🪷 | knob name |
| Knobs: Field / Pot corners / Compost / Seed tray | 🟫 / 🪴 / 🧺 / 🌱 | knob name `[PLACEHOLDER: pick with the slice]` |
| Knobs: Boxes / Frames / Wildflower verge | 📦 / 🖼️ / 🌼 | knob name `[PLACEHOLDER]` |
| Research: Quick roots / Second picking / Keen eye | ⏩ / 🍀 / 🔍 | knob name |
| Plants | as in `content.ts` | the plant name |

**Emoji risk:** 🫜 Radish (Unicode 16, 2024) shows as an empty box on older phones (iOS before
18.4, many Android builds). It's the very first seed a player sees. Replace it, or ship a small
SVG for it `[PLACEHOLDER: radish icon]`. 🫛 peas and 🪻 lavender (Unicode 15) are fine on 2023+
phones. Later, a custom icon set can replace emoji one row of this table at a time.

## 6. Motion
| What | Duration | Easing | Reduced motion |
|---|---|---|---|
| Ready plant bob | 2.4s loop, 3px | ease-in-out | none (Ready pill stays) |
| Harvest pop (emoji rises + fades, gain chip flies to its pill) | 450ms | `cubic-bezier(.2,.8,.2,1)` | 150ms fade only |
| Plant (sprout scales 0.6 → 1) | 250ms | ease-out | instant |
| Progress bar fill | linear, per tick | linear | same (it's information) |
| Resource pill count change | 300ms number tick + 1 soft pulse | ease-out | number changes instantly |
| Well batch arrives | water pill ring 600ms | ease-out | none; toast still shows |
| Sheet open / close | 260ms / 200ms slide | `cubic-bezier(.2,.8,.2,1)` / ease-in | 120ms fade |
| Toast in / out | 200ms rise / 200ms fade | ease-out | fade only |
| Button press | 90ms | ease-out | same |

Tokens: `--dur-fast` 90ms · `--dur-base` 200ms · `--dur-slow` 260ms · `--dur-pop` 450ms ·
`--ease-out` `cubic-bezier(.2,.8,.2,1)`. All loops stop under `prefers-reduced-motion: reduce`.
Nothing flashes more than once a second. Nothing moves that you didn't cause, except the gentle bob.

## 7. Layout
**Phone (< 760px), mobile first; designed at 390×844:**
1. **Top bar** (sticky): 4 resource pills (water wider, with fill line) + 2 slot chips (builder,
   research). Shows the two queues at a glance; tapping a chip opens its sheet.
2. **Garden** (scrolls if the field outgrows the screen): always 4 columns, 8px gap. Locked land
   is one dashed area with one sentence, not a tile per plot. Herb pots on corners.
3. **Dock** (fixed above the tab bar): "Harvest to" segmented control (🪙 Sell · 🍯 Bees · 📖 Notes
   · 🌾 Seed; options appear as they unlock), then the seed tray (kind picker + packets, scrolls
   sideways), then a one-line seed summary.
4. **Tab bar** (fixed, thumb zone): 🌱 Garden · 🏡 Yard · 📖 Almanac · 🛒 Shop. Yard, Almanac and
   Shop open as sheets over the garden (85% height); the Garden tab or ✕ closes them.

**Where the new slice lives:**
- **Building knobs:** Yard sheet → segments 🪣 Well · 🌱 Beds · 🐝 Hive → one knob card per knob.
  The hive's flower slots sit above the Hive knobs.
- **Research knobs:** Almanac sheet → chapter chips (🌱 Soil · 💧 Water · 🐝 Bees · 🌿 Herbs · 🧺 Market
  · 🌾 Seeds) → milestone bar + knob cards. Results always name a real plant of yours.
- **Go to seed:** 🌾 Seed in "Harvest to"; the plot shows the striped seed-head bar.
- **Seed track per plant:** in the plot sheet (tap a growing plot) and in Almanac → 🌾 Seeds (a
  list of plants, each with its 3-step track).

**Desktop (≥ 1024px):** one page, no sheets. Top bar across; garden + dock (static, under the
garden) on the left; a fixed 440px right column with Yard · Almanac · Shop tabs. Plots are 132px
squares. **Tablet (760–1023px):** phone layout, max content width 600px, centred.

## 8. Tap counts (check-in)
Check-in = 3 ready plots, harvest all to coins, replant the same seed, start one upgrade.
| Step | Option A | Today |
|---|---|---|
| Harvest 3 | 3 (+1 to change destination) | 3, but 19px-tall buttons |
| Replant 3 | 3 (+1 to change seed) | 3, seed bar hidden off-screen on phone |
| Start one knob | 2 (slot chip → button) | scroll + 1 |
| **Total** | **8** (10 worst case) | 7 + scrolling + misses |

Hidden one tap away: per-plot details and dig up (plot sheet), shop list, the full knob lists,
other seed kinds.

## Stretch (noted, not built)
- **Dark mode:** swap values under `[data-theme=dark]`; names already semantic.
- **Colour-blind mode:** not needed (see §1); revisit if testing says otherwise.
- **Sound:** soft pop on harvest, water trickle on batch; off by default, one toggle.
