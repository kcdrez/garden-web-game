# Layout pass, Round 2: KC's L3 feedback (2026-12-09)

**Question:** KC played the built L3 core on desktop and found it zoomed out, with a wasted
middle, a sentence where a picture should be, and taps that answer with nothing. What changes in
the look and layout fix his visual points without undoing L3 (place rail + popovers)?
**KC's direction (2026-12-09, verbatim in [kc-feedback-l3](2026-12-09-kc-feedback-l3.md)):**
"big empty space in the middle ... lots of wasted space" · "plant (emojii) is very tiny ... the
whole thing is zoomed out. font sizes small, icons small, buttons small" · "redesign ui for the
currency. ogame doesnt have a pill" · "i want to think of a way thats more of a 'show dont tell'" ·
"green bg and theming coming later?" · "maybe a disabled/error state when trying to place a plant
that you cant afford? ... hover state okay but not for mobile" · "clicking a plot ... you cant
afford, theres zero feedback ... same with unlocking via research" · "i dont think we should have
the locked items in the list for the seeds" · "maybe when theres only one choice we just do it".
**Scope:** points #1, #2, #5, #8, #9, #14, #15 (mine) and the layout side of #4, #6, #13 (rules
with the game designer, in parallel). #10 (URLs) is the PM's ([routing plan](../plans/2026-12-09-routing.md));
nothing here depends on it. Builds on [layout pass L3](2026-12-09-layout-pass.md) (decided).

**Mockups:** [R2-1 first minutes](mockups/r2-1-desktop.png) · [R2-2 mid game, mothers as a place](mockups/r2-2-desktop.png) ·
[R2-3 option M2, porch strip](mockups/r2-3-desktop.png) · [phone check](mockups/r2-phone.png) ·
[component board](mockups/r2-board.png) · [colour-blind check](mockups/r2-colorblind-check.png) ·
HTML: [desktop](mockups/r2-desktop.html), [phone](mockups/r2-phone.html), [board](mockups/r2-board.html).
Today's build for comparison: desktop 1440×900 at game start shows a 132px bed on the left, a
~290px empty column in the middle (the mother garden's reserved space), the rail and panel pushed to
the right edge, 12–14px text and a 48px plant.

## The feel we want
Today the garden is a small brown box in a big beige room: you lean in to see the radish. The
feel we want is **leaning over a raised bed on a sunny lawn**: the plants are the biggest, brightest
thing on screen; the numbers sit quietly at the top like coins in a jar; and anything you tap
answers right where your finger is ("not yet, 2 more 🪙"), never in a corner you weren't looking at.

---

## #2 Everything looks zoomed out → "Scale 2" (one option; the answer is clear)
Every size goes up one step, and the **plant goes up the most**. The tile only grows 132 → 150px;
the sprite grows 48 → 80px (+67%), so the plant fills its soil instead of floating in it.

| Token | Today | Scale 2 | Used for |
|---|---|---|---|
| `--text-xs` | 11 | **12** | badges, pills, counts (new floor) |
| `--text-sm` | 12 | **14** | timers, sublines, captions, tile labels on phone 13 |
| `--text-md` | 14 | **16** | body, buttons, plot names (desktop) |
| `--text-lg` | 15 | **18** | rail names, knob names, dock label |
| `--text-xl` | 19 | **22** | popover / dock titles |
| `--text-2xl` | 24 | **28** | logo, sheet titles |
| `--text-title` (new) | 26 (hard-coded) | **32** | place panel title |
| `--plot` | 132 | **150** desktop / fluid ~82×100 phone | plot tile |
| `--icon-plot` / glyph | 48 / 40 | **80 / 68** desktop · **52 / 46** phone | the plant |
| `--icon-ui` / glyph | 24 / 20 | **28 / 24** | buttons, segments, tabs |
| `--icon-res` (new) | 20 | **30 / 26** | currency icons |
| `--packet-w/h` | 60×62 | **84×92** desktop · 66×76 phone, sprite 44 / 36 | seed packets |
| `--mother-w/h` | 108×116 | **112×132**, face 52 | mother tiles |
| `--control-h` / primary (new) | 44–46 | **48 / 52** | every control / primary buttons |
| `--rail-w` / `--panel-w` | 160 / 380 | **200 / 400** | desktop rail / panel |

**Fit (this is also the answer to the developer's sticky question, see #1):** at 1440×900 the
scene is bed 664px wide (4×150 + gaps + frame) + dock, 22px from the top bar; bed + dock end at
~860px, so nothing scrolls. On shorter or narrower desktop windows the tile shrinks, not the page:
`--plot: clamp(112px, min((100dvh - 440px) / 3, (100vw - 712px) / 4), 150px)` and the plant slot is
`calc(var(--plot) * .53)`. At a real 1440×780 browser viewport that's a 113px tile with a 60px plant
(still bigger than today's 48). Below 1200px wide, use the phone layout centred (the tablet range
moves from 760–1023 to 760–1199).
**Size: small** (token values + the handful of px the build hard-codes: tile grid rows, chip
heights, details title 22px, mother tile rows). **Before test 1: yes.**

## #1 The mother garden wastes the middle
Two problems: at the start there are no mothers, but the column is reserved, so the middle is
empty; later it's a narrow column that pushes the rail and panel to the far edge, and with Scale 2
there's no room for a third column at all.

### M1. Mothers become a place in the rail (recommended) · size: small–medium
[R2-2](mockups/r2-2-desktop.png) · [phone 3](mockups/r2-phone.png)
- The scene is **only the bed + dock**, centred on grass. Mothers is a rail entry
  ("💛 Mothers · 5 of 8 drink", a "🎁 1" badge when a gift is ripe) that opens the Mother garden in
  the place panel: cups line, then a 3-column grid of mother tiles. Mother details still open in a
  popover beside her tile (now in the panel); who-rests is unchanged.
- **The entry only appears when the first friend graduates** (progressive disclosure for free; no
  empty column ever). On phone it's a place in the Yard tab next to Well and Hive.
- **Pros:** no wasted middle, the bed gets the width; mothers get a full panel (room for 12+);
  same rule as Well/Hive (places are on the rail); fixes the sticky problem (the scene is always
  short enough to fit); the rail status tells you when a gift is ripe, so you only go there when
  there's a reason.
- **Cons:** you no longer *see* the mothers from the check-in screen, only their status line;
  collecting a mother's gift is +1 click if the Mothers panel isn't the one open. It reverses the
  L3 line "mother garden is in the scene".

### M2. A "porch" strip under the bed · size: medium
[R2-3](mockups/r2-3-desktop.png)
- Mothers sit as small face stickers (76×70, state badge, ready ring) in one fenced strip between
  the bed and the dock; tap opens her popover. Header "💛 Mother garden · 💧 5 of 8 drinking" + cups.
- **Pros:** every mother is visible at a glance from the garden; collecting is 1 click.
- **Cons:** vertical room: at 900px the bed must drop to 140px tiles and the dock still gets cut
  off once Harvest-to is there (see the mockup), so the sticky problem comes back; 8 faces fit,
  12+ wrap into a second row and push the dock further; faces are too small for the gift chip, so
  gift times move to the popover.

**Recommendation: M1.** It's the only option that removes the wasted space *and* fits Scale 2 on
a laptop. The ripe-gift badge on the rail keeps the "something's waiting for you" pull.

**Developer's sticky question (#7):** go with **page scroll + a sticky scene column** (what's
built), **not** a panel that scrolls inside the viewport (it clips the `data-tip` tooltips and
gives the page two scrollbars). With M1 the scene is bed + dock only, and the `--plot` clamp above
keeps it shorter than the viewport, so the bottom is never hidden. If a later field gets a 4th row,
divide by the row count in the clamp (`--plot-rows`) rather than letting the scene overflow.

## #5 Currency bar: no pills (one option)
[board](mockups/r2-board.png) · top bar in [R2-1](mockups/r2-1-desktop.png)
- Each currency is **icon + number, no box**, hugging its own width (OGame's idea; "12,480" just
  grows). Desktop adds a small muted word under the number ("coins", "honey", "notes") because 📖
  and 🍯 aren't obvious to a new player; water shows `78 / 160` with the 4px fill line *under the
  number* (this also removes the #3 "bar outside the pill" bug: there's no pill to escape).
  Water's word line is its next batch ("+5 in 14m").
- Each item is still a 52px-tall tap target (no visible edge; focus ring and hover tint only).
  **Tap / hover = a small callout under it** ("🍯 Honey · 14 · Bees make it from flowers. Spend it
  in the Almanac."), not a toast.
- **Not enough:** when a tap fails for lack of a currency, that item pulses once: warning-soft
  tint + warning ring + warning-coloured number for 1.2s (reduced motion: no pulse, the ring just
  shows). Your eye goes from "can't" to "why".
- Phone: same, no words under (tap shows them), 4 items spread across one 60px row.
- **Inspired by** OGame's resource row (icon + number, no chrome). **Ours:** storybook icons, the
  water line under the number, the "why" pulse.
- **Size: small. Before test 1: yes.**

## #8 Seed info: show, don't tell
Today: "🫜 Radish · You have 1 · 1 🪙 each · 1 💧 · 10s · sells for 4 🪙", a sentence to read.

### S1. Recipe strip (recommended) · size: small
[board](mockups/r2-board.png), dock in [R2-1](mockups/r2-1-desktop.png) / [R2-2](mockups/r2-2-desktop.png)
- One row of stickers with arrows: **what goes in → how long → what comes out.**
  `🫜 Radish [🫜 ×1 yours][💧 1] → [⏱️ 10s] → [🪙 4]`. If you own none:
  `[🪙 24][💧 6] → [⏱️ 5m] → [🪙 96]`. Flowers show two outcome stickers (`[🪙 6][🍯 1]`).
- The "out" sticker is honey-tinted (accent-soft, accent-text edge); "in" stickers are sunken;
  owned seed is leaf-tinted. **Can't afford** the water: that sticker goes dashed warning with
  "12 · have 8". Can't afford coins: the packet shows it (see #14), the price sticker stays plain.
- Phone drops the name (the selected packet already shows it): 5 stickers fit one line at 390px.
- **Pros:** reads in one glance left to right, no grammar; the same pattern can explain gifts and
  knobs later; one line, same height as today.
- **Cons:** still a line of numbers (but pictures, not prose); the sell value depends on the
  "Harvest to" pick, so with Bees picked the out sticker should show 🍯 (needs a tiny rule).

### S2. Packet + ghost plot, no line · size: small–medium
[board](mockups/r2-board.png)
- The packet carries price + time; each empty plot shows a faded preview of the selected plant
  with `10s → +4 🪙`. No line at all.
- **Pros:** the most "show"; the preview sits where you'll plant.
- **Cons:** water cost has nowhere to live without a cluttered 4th line on the packet; phone
  packets get too small for three lines; the preview repeats on every empty plot.

**Recommendation: S1**, plus S2's faded preview on empty plots (it's nearly free: today's empty
plot already says "Plant 🫜"; draw the sprite at 45% behind it, as in the mockups).

## #9 Green background and theming: pull the ground forward
The tokens already exist (grass, wood, soil, paper; D30). What KC is missing is just two layers:
**grass ground behind the scene column** and the **wooden bed frame** (wood + wood-dark inset +
ink outline + lift), with the rail on sunken paper and the panel on paper. That's what every R2
mockup shows. **Size: small** (CSS only, no logic, no new tokens) and it touches the same rules as
Scale 2, so do them together. **Recommend pulling it before test 1.** Still after test 1: sky band,
scenery decorations, the phone Yard scene, real art. Contrast: no loose text on grass (everything
on the scene sits in a sticker), as the guide already requires.

## #14 / #15 Can't-afford and locked: the tap always answers, right there (one option)
[board](mockups/r2-board.png) · [R2-1](mockups/r2-1-desktop.png) (seed) · [R2-2](mockups/r2-2-desktop.png) + [phone 2](mockups/r2-phone.png) (plot)

Two rules: **it looks different before you tap** (no hover needed), and **every tap answers where
you tapped** (no missable corner toast, no silent disabled button).

| Thing | At rest | On tap |
|---|---|---|
| **Seed you can't pay for** ("saving for") | dashed border-strong edge, surface bg, price in warning colour, a 4px **coin line** under the price filling as you save (3 of 5 🪙 = 60%) | packet gets the warning nudge ring + a short 360ms shake (reduced motion: none); a **callout** points at it: "Need 2 more 🪙 · Harvest your radish to earn them"; the 🪙 in the top bar pulses once |
| **Plant on a plot with a seed you can't pay for / not enough water** | (plot looks normal) | same callout on the plot: "Need 2 more 🪙" or "The well needs 4 more 💧 · next +5 in 14m"; that currency pulses |
| **Plot you can clear but can't afford** | tag "Clear · 500 🪙" in warning colour, dashed | **opens its details** (popover / phone sheet): "Costs 500 🪙 · you have 412" with a progress line, "88 more · sell a few harvests", builder time, and a **disabled button that says why** ("Clear plot / Need 88 more 🪙") |
| **Plot you can afford, builder busy** | 🔨 on the tag | same details: button reads "Builder busy · 12m" |
| **Research-locked area** (Soil 2) | fenced meadow + "📖 Soil 2" tag (see #4: one sign, not 8 tiles) | callout "Opens with 📖 Soil 2 · Study it in the Almanac" + an **"Almanac ›" button** inside it (1 tap to go there) |
| **Research-locked rail place / seed** | dashed icon, muted name, status "Opens soon" | same callout with the reason and a shortcut |

**Callout spec:** ink (toast colour) card, white 16/800 text + 14/700 subline (sunken on toast
12.1:1), radius 14, pointer toward the target, max one at a time, stays until the next tap
anywhere or 3s, `role="status"` (`aria-live="polite"`) so screen readers hear the reason; target keeps focus.
**Never use the HTML `disabled` attribute on these:** a disabled button swallows the tap on touch
and says nothing. Use `aria-disabled="true"` + the nudge. Real disabled buttons stay only *inside*
details, where the label already says why. The error toast stays for real failures only.
**Size: small–medium** (one Callout component reusing the overlay library, `aria-disabled` swaps,
a Clear-plot details view, a 1-shot pulse class). **Before test 1: yes** (it's the touch hole KC hit
three times).

## #4 / #6 / #13 Progressive disclosure: layout that works whatever the rules
The game designer decides *which* seeds and choices appear when (and whether the Shop stays,
#11). The layout below works for any of those answers; it only needs three facts per seed:
**yours** (unlocked), **can pay now**, **next up** (one seed, chosen by the rules).

- **Seed tray:** shows only *yours*, plus **at most one "soon" packet** at the end (dashed, grey
  silhouette, "soon"; tap = callout with the reason). Yours-but-can't-pay use the "saving for"
  state from #14, so the tray reads "plant these · save for this · that's coming", not "8 options,
  6 greyed". New seeds arrive with a **"New" tag** (accent pill) until first planted. Works for
  1 to ~8 packets in one row on desktop (two rows on phone); beyond that, the kind tabs split it.
- **Kind tabs:** hidden until a second kind has a seed; then they sit on the dock's top edge
  as folder tabs (cost no row, [R2-2](mockups/r2-2-desktop.png)).
- **Harvest choices (#13):** with only one destination there's **no "Harvest to" row at all**: a
  tap on a ready plot sells it (+ gain pop + Undo toast), 1 tap. When a 2nd destination unlocks,
  the row appears with a "New" tag on the new choice, and the plot popover lists only what's yours.
  **Pushback on disabled "Notes are locked" buttons:** no, for the reason KC gives ("a million
  buttons"). At most **one dashed "soon" teaser per surface** (tray, rail, popover), never a button.
  It showcases what's next without crowding.
- **Locked land:** today's 8 fenced "Soil 2" tiles each repeat the same sign. Collapse them into
  **one fenced meadow with one signpost** (what the guide already specs) spanning the locked
  columns; the clear-able plots stay as tiles because they're your next purchase.
- **Rail:** places appear when unlocked; at most one "Opens soon" teaser entry (R2-1 shows
  Almanac).
- **Depends on the game designer:** which seed is "next up"; whether Shop survives (if not, the
  rail drops it and the tray is the only seed source, which it already is in practice); whether
  the first-harvest auto-sell needs a one-time explanation when Bees arrives (a tutorial, out of
  scope).
- **Size: small** once the rules exist (filters + 3 packet states + hide-when-one).

## Taps (clicks) per action, desktop
| Action | Today (L3 build) | R2 |
|---|---|---|
| Early check-in: harvest 3, replant 3 (Sell only) | 7 (pick Sell + 3 + 3) | **6** (no picker) |
| Mid check-in (3 crops to coins, 1 friend gift, 1 mother gift, replant 3, 1 upgrade) | 11 | **11** if Mothers is the open place, **12** if not (M1); 11 with M2 |
| Find out why you can't buy a seed / clear a plot | 1 tap, toast in the corner or nothing | **1**, answer at the spot |
| Go study the research that opens locked land | 2–3 (find Almanac) | **2** (tap the sign → Almanac ›) |

**Hidden one tap away:** the currency explanations (tap the number), the mothers (rail, with a
ripe badge), locked seeds beyond the next one, harvest destinations you don't have yet, the
Soil 2 tiles (one sign instead of 8).

## Style-guide changes (on approval; not applied yet)
Applied to `style-guide.md` and `src/theme.css` together once KC decides.
- **Typography / sizes:** the Scale 2 table above replaces §2's values; add `--text-title`,
  `--icon-res`, `--control-h`, `--control-h-primary`, `--packet-w/h`, `--icon-packet`; text floor
  11 → 12px; `--plot` clamp and `--plot-rows` in §7; rail 200, panel 400; tablet range 760–1199.
- **New colour token:**
  | Token | Hex | Use it for |
  |---|---|---|
  | `--color-warning-soft` | `#FFF1D6` | "not yet" boxes in details, a nudged packet / currency background |
- **New shadow token:** `--nudge-ring` `0 0 0 2px var(--color-surface), 0 0 0 5px var(--color-warning)`
  (paper gap like the focus ring; amber-brown vs focus blue, plus the callout, so they never mix up).
- **New contrast pairs (checked 2026-12-09, WCAG 2.x):**
  | Pair | Ratio | Needs |
  |---|---|---|
  | warning / text / text-muted on warning-soft | 5.3 / 13.8 / 5.8 | 4.5 ✓ |
  | warning on surface (saving-for price) / on accent-soft | 5.6 / 4.8 | 4.5 ✓ |
  | white / surface-sunken (subline) on toast (callout) | 15.4 / 12.1 | 4.5 ✓ |
  | text-muted on bg (currency words, rail status) | 5.7 | 4.5 ✓ |
  | accent-text coin line vs border track | 4.0 | 3 ✓ (UI) |
  | border-strong dashed edge vs surface / accent-soft | 4.2 / 3.6 | 3 ✓ (UI) |
  | nudge ring (warning) vs its paper gap | 5.6 | 3 ✓ (UI); vs grass 2.9, which is why the gap is there |
- **Colour blindness:** [r2-colorblind-check.png](mockups/r2-colorblind-check.png) (protan /
  deutan / tritan, Machado 2009, on R2-1). "Saving for" stays distinct by its dashed edge + coin
  line; the nudge by its ring + callout + shake; clear-able vs research-locked plots by rock vs
  padlock + tag text. Nothing relies on hue.
- **Components to add:** currency item (rest / tap callout / nudge), callout (nudge), packet
  "saving for" + "soon" teaser + "New" tag, recipe strip + sticker kinds (in / time / out / owned /
  short), clear-plot details, rail entry "later" state, kind folder tabs, Mothers rail place.
  Remove: resource pill, "seed info line", mother garden in the scene (M1).
- **Icons table:** ⏱️ "grows in"; 🪨 "plot to clear" (replaces 🔒 on clear-able plots; 🔒 stays
  for research-locked land); "New" (text) "new"; "soon" (text) "coming soon".
- **Motion:** nudge shake 360ms, 3 × 3px, ease-out (reduced: none) · currency pulse 1.2s, one
  time (reduced: ring shows, no scale) · callout in 160ms fade + 4px (reduced: fade) · "New" tag
  no motion. Tokens `--dur-nudge` 360ms, `--dur-pulse` 1.2s, `--dur-callout` 3s.

## Build size and order
**R2 overall: medium** (about the L3 core again, but almost all CSS and moving pieces).
- **Before test 1 (all small, no new rules):** Scale 2 tokens + the `--plot` clamp (#2) · grass
  ground + bed frame (#9) · currency items (#5, also fixes #3) · mothers to the rail, scene = bed +
  dock (#1, also resolves the sticky question) · recipe strip + faded preview (#8) · callout +
  `aria-disabled` + clear-plot details + currency pulse (#14/#15) · one meadow sign instead of 8
  fenced tiles.
- **With the game designer's rules (small, any time they land):** tray filtering, "saving for",
  "soon", "New", hide kind tabs, no Harvest-to row with one destination (#4/#6/#13).
- **After test 1:** folder-style kind tabs, phone Yard places with Mothers, sky band and
  decoration, M2-style glimpses of mothers in the scene if KC misses seeing them.

## Discussion
_(empty)_

## Decision
Pending.
