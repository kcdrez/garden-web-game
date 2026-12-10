# Polish batch: spot check of the 2026-12-11 fixes, and specs for #40, #47, #48, #50/#51, #56, #58

UI designer, 2026-12-11. Source: KC batches 5–6 in [the feedback log](2026-12-09-kc-feedback-l3.md), PM
buckets in [backlog.md](../backlog.md). The values below are exact so the developer can build from this
doc. The style guide and `src/theme.css` are updated from it **after** approval (another task is editing
the guide right now, so this doc stands alone until then).

Board with every before/after, rendered on the real build with the proposed CSS injected:
[polish-batch-board.png](mockups/polish-batch-board.png).

---

## Part 1. Spot check (main at 34f8d6b, dev server, fresh browser context, 390×844 and 1440×900)

KC's save wasn't touched: every run used a new Playwright context with a state written into its own
localStorage.

### Fails first

**F1. Phone: a growing tile's time is hidden under the "✓ Ready" pill of the tile below** (not one of
today's fixes; found while checking #57/#59). Measured: on a 100px phone tile the growing tile's
status line ends **2px below the tile** (rows `1fr 18px 24px` + 6/5px padding + a 52px sprite slot don't
fit in 96px). The Ready pill of the tile below sits at `top: -11px` across a **6px** row gap, so it covers
the lower 5px of the tile above, which is where the time is. Result: "6s" reads as "6" with its lower half
under the pill ([phone tiles](mockups/spot-1211-phone-tiles.png),
[phone toast shot](mockups/spot-1211-phone-toast-b.png), row 1 column 1). Desktop is fine.
Also a drift: `theme.css` sets `--gap-plot` twice in `:root` (8px, then 6px; 6 wins). The guide says 8.

Fix (phone, below 760px; growing tiles only; checked on the build, the board's last row):

| Rule | Now | Fix |
|---|---|---|
| `--gap-plot` (phone) | 6px (second declaration) | **8px** (drop the duplicate 6px line; matches the guide) |
| `.corner-pill` top (phone) | −11px | **−9px** (pokes 1px into the tile above's border, never its content) |
| `.plot.growing` rows (phone) | `1fr 18px 24px` | **`minmax(0, 1fr) 18px 20px`** |
| `.plot.growing` padding (phone) | 6px 2px 5px | **4px 2px 5px** (`--space-2` `--space-1` 5px) |
| `.plot.growing .plot-line` (phone) | 24px tall, gap 4px | **20px** tall, gap **3px** (`--space-3` is 6, so 3px stays a raw value, as 5px is today) |

After: the time ends 7px above the tile's outer edge; the sprite slot overlaps its own padding by 1.5px
(the 46px glyph doesn't). Friend tiles also use three rows (name pill + gift chip 22px), so they keep
their current rows; they weren't measured here.

**F2 (minor). Phone: the clear-plot tag is wider than its tile.** "Clear · 40 🪙" at 12px is ~86px on an
82px tile, so the dashed tag pokes past both edges (board, last row, bottom-left tiles). Fix: on phone the
tag reads **`−40 🪙`** (a cost: minus, number first, §4a), and the button's `aria-label` keeps
"Clear this plot, 40 coins". Desktop keeps "Clear · 40 🪙".

### Pass

| # | What | Phone | Desktop | Evidence |
|---|---|---|---|---|
| #41 | Clear-plot build tile: gap between bar and time | ✓ bar + time in one line block, `--space-2` gap | ✓ | [phone](mockups/spot-1211-phone-tiles.png) · [desktop](mockups/spot-1211-desktop-tiles.png) (🛠️ tile) |
| #43 | Empty plot tag reads "Plant"; ghost names the plant | ✓ (aria-label "Plant Radish") | ✓ | same |
| #57/#59 | Empty and ready share one anatomy | ✓ tag top 73 vs 72px, sprite centre 40 vs 38px (ready has a 3px edge vs 2px: 1px) | ✓ 113 vs 112px, 63 vs 61px | same |
| D35 | New game: 1 🪙, no radish seed | ✓ `coins 1, seeds.radish 0` | ✓ | [phone](mockups/spot-1211-phone-d35.png) · [desktop](mockups/spot-1211-desktop-d35.png) |
| D36 | Short seed selects; card shows need lines; no callout | ✓ pumpkin at 3 🪙 / 2 💧: `packet selected short`, dashed ink, "Need 21 more 🪙 · sell a harvest", "Need 6 more 💧 · next +5 in 14m 52s", chips dashed | ✓ | [phone](mockups/spot-1211-phone-d36.png) · [desktop](mockups/spot-1211-desktop-d36.png) |
| #54 | Callout with a subline stays 9s; pauses on hover; restarts in full | ✓ 9.1s; still there after 11s hovered; gone 9.1s after leaving | ✓ same | [phone](mockups/spot-1211-phone-callout.png) · [desktop](mockups/spot-1211-desktop-callout.png) |
| #54 | Error toast 8s | code only: `Toast.tsx` reads `--dur-toast-error` (8s) via `tokenMs`; no real failure was triggerable from the UI | | |
| #61 | Next seed only in its own tab | ✓ at 100 🪙: Fruits tab no teaser, Veggies tab 🥔 268; at 300 🪙 none anywhere | ✓ | [phone](mockups/spot-1211-phone-61-fruits.png) · [desktop](mockups/spot-1211-desktop-61-fruits.png) |
| Toast B | Phone: Undo toast 8px under its plot, centred on it | ✓ gap 8px, centre offset 0 | ✓ bottom centre (desktop rule) | [phone](mockups/spot-1211-phone-toast-b.png) · [desktop](mockups/spot-1211-desktop-toast.png) |

Note for #56 (below): with three kinds on a phone the kind tabs wrap, and the pill container becomes a
98px-tall rounded blob ([phone d36](mockups/spot-1211-phone-toast-b.png), dock). Fix in #56.

---

## Part 2. Polish specs

### #40 Selected seed packet: the halo reads as a stray edge
**Problem.** Selected = primary-soft fill + ink outline + `--lift-sm` + a 4px primary-soft halo (guide
says 3px: drift). The halo (#D9EBC8) on the dock (#FFF8EC) is 1.1:1, so it isn't a ring you can see as
a ring, just a pale fringe that makes the packet look misprinted. The ink outline and fill already carry
"selected".

**Options.**
- **A. Drop the halo; the packet stands up** (recommended, small): selected = primary-soft fill,
  `--outline`, **`--lift`** (3px drop, up from 2), and `translate: 0 calc(-1 * var(--press-depth))`
  (−3px). The selected packet stands up out of the row by the same 3px a press pushes down. That's the
  sticker language we already use; no new colour.
- B. Make the halo a real ring: 2px surface gap + 3px primary. Visible (primary on surface 5.7:1), but
  it's a third ring next to focus (blue) and nudge (amber), and three rings that mean three things is
  more than a player should learn.

**Spec (A).** For `.packet.selected`, `.packet.short.selected`, `.packet.line.selected` (and their
`:hover`): `box-shadow: var(--lift)`; `translate: 0 calc(-1 * var(--press-depth))`. Remove the
`0 0 0 4px …-soft` halos (primary-soft and friend-soft). Fill, borders and the short packet's dashed ink
edge stay. Pressing a selected packet: the usual sticker press (drop to 0, `translate` back to 0), 90ms.
Motion: the raise is an instant state change, no transition; under reduced motion it's the same.
`.seeds` already has `--space-3` (6px) top padding, so the raised packet isn't clipped.
Colour-blind / no colour: selected = thicker ink edge + raised + `aria-pressed`. Contrast: ink on
primary-soft 12.3:1.

### #47 Popover pointer (developer's branch, `DetailsPointer.tsx`)
**Confirm both choices:**
1. **Face colour = the surface it leaves from.** Top edge (phone, popover under the tile): the header's
   colour (surface, or friend-soft for a friend/mother). Elsewhere: the popover's paper. This is the rule
   for the guide: *the pointer is a piece of the edge it grows out of*. The R2 mockup's surface-everywhere
   was simply drawn before the tinted header existed.
2. **Lift on a pointer that points down** (popover above the tile): yes. The card's 3px ink drop runs
   along its bottom edge; a pointer leaving that edge without it looks pasted on.

**The side-pointer / header collision: recommend (a)**, `alignOffset` −30 → **−48** on desktop, with the
rule written as an intent: *a side pointer lands at least 8px below the header's bottom edge*. Why:
(b) measuring the DOM to pick a colour is fragile (fonts load late, titles wrap, the popover moves on
scroll) and can flash the wrong colour; (c) leaves a 1px paper tip touching a tinted band, which is the
exact "little tag" KC flagged. The cost of (a): the popover sits 18px higher next to its tile, still well
inside the tile's height (112–150px), and Radix's collision padding keeps it on screen. Known limit: a
title that wraps to two lines makes the header ~25px taller; if that happens in play, clamp the details
title to one line on desktop (ellipsis, full name in the screen-reader label) rather than measuring.
Name the value `--pop-align-offset: -48px` (desktop only) so it lives with `--pop-w`.

### #48 Plot hover: the edge lightens, which reads as fading
**Problem.** Hover changes the edge from soil-dark (#4A2E19) to wood (#A8713F). Against the soil, wood
is the *weaker* edge, so the tile looks like it fades out under the pointer. KC's "inverted" read is
right. Second cause, on touch: browsers keep `:hover` on the last tapped element, so on a phone the
plot you just planted keeps the faded edge (that's "rest looks like hover" too).

**Fix (small).** Hover **adds**; it never weakens:
- Only on pointer devices: wrap every plot/meadow hover rule in `@media (hover: hover)`. Phones never
  see a hover state.
- `button.plot:hover` (empty, growing, friend): edge **stays** `--color-soil-dark`; add an ink ring and a
  2px lift: `box-shadow: 0 0 0 2px var(--color-outline), var(--shadow-plot)`; `translate: 0 -2px`
  (`calc(-1 * var(--space-1))`).
- `button.plot.ready:hover`: it already has the ink ring; add only the 2px lift.
- Locked/clear tiles and the meadow: their hover already darkens the dashed edge to ink. Keep it, inside
  the `(hover: hover)` query.
- Selected (details open) wins over hover (its ink + paper + ink halo stays; no lift).
- Pressed stays `scale(.97)` and resets the lift.
- Reduced motion: no `translate`; the ink ring alone.

Contrast: ink ring vs soil-dark edge and grass/wood around it: 7.7:1 vs grass, 13:1+ vs paper, ≥3:1 vs
the bed's wood (#A8713F, 4.3:1). The ring is distinct from focus (paper gap + blue) and nudge (paper gap +
amber).

### #50 + #51 Almanac lock line, place links, and the copy audit
**#50.** The locked Almanac panel reads: **`🔒 Opens when your 🐝 Hive is built.`** ("beehive" becomes
"Hive", the place's own name on the rail, so the link names where it goes.) The "why" once the Almanac
opens is already there: every chapter row's button shows its price, `20 🍯` / `20 🍯 5 📖`
(`researchCost`). No extra line needed; the condition the PM set is met. Before the Hive is built you
have no honey, so the reason isn't hidden; it just arrives with the place.

**#51. New component: place link.** Same look as the requirement link (`button.req-link`:
`--color-primary-pressed`, 800, underline, offset 3px, hover primary-soft). Text = the place's rail emoji
+ name: `🪣 Well`, `🐝 Hive`, `📖 Almanac`, `💛 Meadow`. Tap: opens that place exactly as its rail entry
does (desktop: the panel; phone: set the place and scroll its panel into view), focus to the panel title,
and the panel title glows once (`--dur-pulse`, the `.row.glow` keyframes; reduced motion: outline only).
One tap. A place that isn't open yet still opens (its panel says how to unlock it). Hit area: the link
line box is 44px tall (as the guide's text link); inline in a sentence, pad it with
`padding-block: 10px; margin-block: -10px` so it doesn't push lines apart. Screen reader: "Go to Hive".

**Rule for when a name is a link:** a place or level name is a link when (1) it's in plain text that
stays on screen (panel, details, seed card), not inside a button, toast or tile, and (2) going there is
how you use or fix what the sentence says. In a **callout**, use its shortcut button (`Well ›`), as the
research callout already does with `Almanac ›`, not an inline link.

**Audit** (`src/ui/**/labels.ts`, `actions/messages.ts`, `actions/nudges.ts`, panels, details):

| Where | Copy today | Change |
|---|---|---|
| `panels/places.ts:74` locked Almanac | "🔒 Opens when your 🐝 beehive is built: every chapter costs honey." | `🔒 Opens when your [🐝 Hive] is built.` (#50/#51) |
| `garden/needLines.ts:22` seed card, well too small | "Well holds 160 · make it bigger at the Well" | link: `Well holds 160 · make it bigger at the [🪣 Well]` (need line min height 44px when it holds a link) |
| `actions/nudges.ts:24` callout, well too small | sub "Your well holds N: make it bigger at the Well" | add shortcut `Well ›` |
| `header/labels.ts:33` water callout | "Each crop needs some. +5 in 14m." | add shortcut `Well ›` (where you make it bigger) |
| `header/labels.ts:19` honey callout | "…Spend it in the Almanac." | add shortcut `Almanac ›` once the Almanac is open; none before |
| `header/labels.ts:20` notes callout | "Put a harvest in the Almanac…" | same as honey |
| `mothers/labels.ts:17` napping note (details) | "the well is short, so the newest arrivals nap" | link: `the [🪣 Well] is short…` (a bigger well wakes them) |
| `actions/nudges.ts:30` research callout | "Study it in the Almanac" + `Almanac ›` | already right |
| `panels/MissingLevels.tsx` | "🔒 needs 🌱 Soil 2 + …" | already links |
| `garden/Meadow.tsx` locked land | sign "🌱 Soil 2" (a button with a callout) | already right |
| `friends/labels.ts:13,34` | "can move to the meadow", "to the meadow · 5 of 8 drinking" | **no link** (a button subline / before the place exists), but capitalise **Meadow**: it's the place's name, and `messages.ts:21` already says "joins the Meadow" |
| `garden/TakeButtons.tsx:20` | disabled subline "Hive full" | no link (inside a button) |
| `garden/labels.ts:50` New-choice line | "…go into the Almanac as 📖 notes." | no link (it's in the harvest choice; leaving mid-harvest is wrong) |
| `nudges.ts:21`, `useWellSplash.ts:17`, `panelActions.ts:23-24`, `places.ts` statuses | well/hive in toasts, waiting messages and rail statuses | no link (toasts and rail lines aren't link places; waiting is the action) |
| `panels/places.ts:76` locked Hive | "Unlocks after your first 🫜 Radish harvest." | no link (a plant, not a place) |

### #56 Kind filter from the start
**Options (both small):**
- **A. A plain label that becomes tabs** (PM; recommended). From the start the row above the packets
  says **`🥕 Veggies`**: `--font-display` 800, `--text-lg`, `--color-text`, no outline, no background,
  not a button, `min-height: 52px` (exactly the tabs row: 44 + 2×2 padding + 2×2 border), so nothing below
  moves when the tabs arrive. When a second kind arrives, the row becomes the tabs, Veggies selected, the
  new tab with the "New" mark. Screen readers read "Veggies" as text (a `p`, not a heading).
- B. Tabs from the start (KC's first ask): a one-tab control, `🥕 Veggies`, selected. Pushback: it has
  an ink outline, which by our storybook rule says "tap me", and tapping does nothing. A dead control at
  the first minute is the thing we most want to avoid.

**Recommend A.** It answers KC's "abrupt" point (the word "Veggies" is there from the first screen, so
the tabs grow out of something you already saw) without a control that does nothing.

**Phone wrap fix (applies to both):** at 390px, three kinds wrap and the pill container grows to a 98px
lozenge. On phone: `.kind` horizontal padding 14px → **10px** (a raw value, like the 14px it replaces), and `.kinds` radius `--radius-lg` (16px) so a fourth kind that wraps reads as a card,
not a blob. Checked: three kinds fit one 52px row at 390px. With four (🌿 Herbs), it will wrap; that's
fine with the 16px radius.

### #58 Random plant colours keep clear of the soil
**The measure: CIEDE2000 ΔE ≥ 15 against `--color-soil` (#7A4E2E)**, the background every tinted plant
body sits on (growing and ready tiles, friend tiles). Not a luminance contrast ratio: a deep red radish
and the brown soil have almost the same luminance (1.06:1) yet look nothing alike; ΔE measures what the
eye sees as "a different colour". 15 because swatches around 10–12 still read as "lighter soil" (#9E632F,
ΔE 10.5) while 15 reads as a different colour at a glance (#BD501E). Legibility for colour-blind players
doesn't depend on this: the 1.5px ink outline on every body stays.

**Scope (KC):** only the **random roll** (`rollColour`, new plantings from bought or plain seeds).
`shiftColour` (line seeds, the colours a player breeds toward) is untouched, so a soil-brown line stays
reachable on purpose.

**What fails today** (whole range sampled, every whole hue/sat/brightness):

| Range (`content.ts`) | Below ΔE 15 | Where |
|---|---|---|
| pumpkin: hue 28 ± 20, sat 60–85, bri 45–75 | **64%** | almost every brightness under ~72 for hues 8–40 |
| radish: hue 350 ± 20, sat 60–85, bri 45–75 | 12% | hues 1–10 (the red-brown end), bri 33–69 |

**Numbers that pass** (game designer's call; these are the smallest moves I found):
- pumpkin: brightness **74–90** (hue and sat unchanged). Worst case #BD501E, ΔE 15.3.
- radish: hue **345 ± 15** (330–360; brightness and sat unchanged). Worst case #853535, ΔE 15.3.

If the game designer prefers to keep the wider ranges: re-roll (up to 10 times, then take the farthest
roll) any colour under ΔE 15. Same result for the player, but it's a rule rather than a number, so I'd
start with the range change (KISS). Either way, add a rule test that samples each range and asserts
ΔE ≥ 15 against soil, so a new kind's range can't regress.

Swatches: bottom of the [board](mockups/polish-batch-board.png). Real example: a pumpkin rolled at hue
24 / sat 62 / bri 50 (#805030, ΔE 1.5) shows only its outline on the tile (board, last row).

Not in scope, noted: mother tiles sit on surface paper; a line drifting to sat ≈ 0 and bri 90 would blend
with paper. Not reachable from today's ranges by random roll; watch it when hybrids widen colours.

---

## Tokens to add when approved
`--pop-align-offset: -48px` (desktop). Everything else reuses existing tokens (`--lift`, `--press-depth`,
`--outline`, `--shadow-plot`, `--space-*`, `--radius-lg`, `--dur-pulse`). The phone `--gap-plot`
duplicate is removed (8px). The ΔE 15 floor goes in the guide's §1 as "Plant colours vs soil".

## Discussion
- **Coordinator, 2026-12-11:** asked to confirm the #47 pointer colour and lift choices and pick between
  the alignOffset options. Answered above: confirm both; (a) −48.

## Decision
Pending.
