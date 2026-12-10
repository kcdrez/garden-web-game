# Polish batch: spot check of the 2026-12-11 fixes, and specs for #40, #47, #48, #50/#51, #56, #58 (+ batch 7: #62, #64, #66, #69 in Part 3; batch 8: #70, #72–#75, #77, #78, #81, D45 in Part 4; #93 in Part 5)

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

**Built and checked 2026-12-10:** see the [spec batch spot check](2026-12-10-spec-batch.md#spot-check-2026-12-10-artist).
Must fix: the missing space in `🥕 Veggies`. The new tab's "New" mark is narrowed to a tab that arrives while not
shown, and the fade-in is dropped.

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

## Part 3. Batch 7 (#62, #64, #66, #69)

Added 2026-12-11 from KC batch 7 ([feedback log](2026-12-09-kc-feedback-l3.md), PM triage #62–#69) and
D40–D42 in [open-questions.md](../open-questions.md). A developer is already building F1, F2, #40, #47, #48
and #58 from Part 2; nothing in those sections changes. Where Part 3 touches an earlier section it says so
and adds to it. **#65 is #50** (the ": every chapter costs honey" tail is already removed there): no work.
**#67** (researcher chip) has its own doc: [2026-12-11-researcher-chip.md](2026-12-11-researcher-chip.md).

### #62 One lock line per place, from the start (with #33)
**Problem.** Before the Hive unlocks, the locked Almanac shows the *Hive's* gate ("Unlocks after your first
🎃 Pumpkin harvest", because `lockedPlaceHint` in `panels/places.ts` only looks at the hive), then switches
to its own gate once you reach it. The goalpost moves after you get there.

**Game designer's answer to #33** ([proposal](../proposals/2026-12-11-lock-lines-seed-sources-researcher.md),
option A, not yet decided by KC): **one hop**. Each place states only its own gate, from minute one, and the
chain lives in the link. Condition: the Hive, reached through that link, leads with its own lock line in the
same style. This spec follows A. If KC picks B or C instead, only the Almanac's sentence changes; the
component below stays.

**Lock line (component; the #50 line, generalised).** One `p.unlock-hint` at the top of a locked place's
panel: `🔒` + one sentence, `--text-md` 700, `--color-text`, `--leading-md`; the 🔒 is `aria-hidden` and the
sentence starts "Locked:" for screen readers (visually hidden prefix). Names in it follow the #51 place-link
rule and D40 (below). It never changes wording while the place is locked.

| Place | Lock line, from the first minute until it opens | Link goes to |
|---|---|---|
| 📖 Almanac | `🔒 Opens when your [🐝 Hive] is built.` | the Hive (as its rail entry, with the title glow, #51) |
| 🐝 Hive | `🔒 Opens after your first [🎃 Pumpkin] harvest.` | the 🎃 seed in the tray (see "Plant link" under #64) |

- One verb for both: **"Opens"** (today the Hive says "Unlocks"). Places open; the rail's status already says
  "Opens soon".
- Code shape (developer's call, noted for clarity): the hint is per place, e.g. `lockedPlaceHint(place, hive)`,
  and the Almanac's branch no longer looks at the hive's state.
- The rail status stays "Opens soon" for both (rail lines are not link places).

**UI half of #33: does the Hive reached by the link read as the next step?** Yes, with the plant link: the
Hive panel shows only its lock line, and its 🎃 link is the next step, which lands on the pumpkin's seed card
(price, need lines per D36). Chain: Almanac → Hive → Pumpkin, one tap each, every line true from the start,
never more than one gate per sentence. Not adding the Hive's build row or cost before it unlocks (it would
be a second "how" in a locked panel).

**Why not name the pumpkin in the Almanac too** (#33 option B), from the visual side: it needs a clause that
is true before the pumpkin and stale after it, so either the text changes again (KC's complaint) or it
keeps saying something already done. One hop avoids both.

**Taps:** Almanac lock → Hive: 1. → Pumpkin seed selected: 2. No change to check-in taps.

### #64 / D40 Links name anything you can go and get or use (extends the #51 rule and audit)
**The rule, as D40 widens it** (replaces the #51 "Rule for when a name is a link" paragraph once approved;
the #51 audit rows stay and the rows below are added):

A word is a link when **all** of these hold:
1. **There's a place behind it**: a place or level name (#51), or a mechanic noun with one fixed place:
   **flowers → 🌸 Flowers seeds**, **🍯 / honey → 🐝 Hive**, **📖 / notes → 📖 Almanac**, **💧 / water →
   🪣 Well**, and (new, for #62) **a plant name → its seed in the tray**. 🪙 coins have no place: never a link.
2. **It's plain text that stays on screen**: a panel, a details popover, the seed card. **Never** inside a
   button (including its subline), a toast, a callout (callouts get their shortcut button), a tile, a rail
   line, a tag or a sticker.
3. **First mention in a block only.** A block is one paragraph, one row, one need line or one details box.
   Later mentions in the same block are plain.
4. **Not where you already are.** No link to the place whose panel you're reading (🍯 in the Hive panel,
   💧 in the Well panel), and none from the seed card to the tray (it would replace the card you're reading).
5. **Going there helps with what the sentence says.** A number with a unit (`20 🍯`, `−6 💧`, `6 💧/hr`) is an
   amount, not a pointer: the emoji in an amount is never a link. Link the word, or the emoji + word.

**Look:** the place link (#51): `--color-primary-pressed`, 800, underline, offset 3px, hover primary-soft,
44px hit area via `padding-block: 10px; margin-block: -10px` inline. Link text = emoji + name
(`🌸 flowers`, `🪣 Well`); when the sentence already has the word bare ("flowers"), the link is the word
and its emoji is added only if the sentence has none nearby (keep the sentence readable, no doubled emoji).

**Tap targets (one tap each):**
- **Place / level**: as #51 (opens the place, focus to its title, the title glows once).
- **Flowers → 🌸 Flowers seeds** (new): switches the tray to the Flowers tab (`setKind('flower')`, which keeps
  or picks a flower seed as today), scrolls the dock into view on phone (it's already on screen on desktop),
  focus goes to the Flowers tab, and the tab glows once (`--dur-pulse`, `.row.glow` keyframes; reduced motion:
  the 3px accent outline only). If no flower seed has been seen yet (no Flowers tab), "flowers" is **plain
  text**, not a link (the #34 ghost packet will give it a target later).
- **Plant → its seed** (new, for #62): selects that seed in its tab (`selectSeed`, D36: short seeds select
  too), scrolls the dock into view on phone, the packet glows once, focus to the packet. If the seed is the
  dimmed "next" packet, the link glows that packet without selecting it; if it isn't in the tray at all,
  plain text.
- **🍯 → Hive, 📖 → Almanac, 💧 → Well**: as a place link.

Screen reader: "Go to Flowers seeds", "Go to Pumpkin seed", "Go to Hive" (`aria-label` on the link; the
visible text stays short).

**Audit, added rows** (D40 nouns; the #51 rows stand, with one change marked):

| Where | Copy today | Change |
|---|---|---|
| `panels/BeesTab.tsx:17` Hive, ready to build | "Bees turn flowers into 🍯 · 10m" | **`Bees turn [flowers] into 🍯 · 10m`**: "flowers" → 🌸 Flowers seeds (first case, KC #64). 🍯 plain (you're in the Hive) |
| `panels/places.ts:76` locked Hive | "🔒 Unlocks after your first 🎃 Pumpkin harvest." | **`🔒 Opens after your first [🎃 Pumpkin] harvest.`** (#62). *Changes the #51 row* that said "no link (a plant, not a place)": D40 gives a plant a place (its seed) |
| `panels/places.ts:74` locked Almanac | (see #50) | as #50/#51, shown from the start (#62) |
| `mothers/labels.ts:44` Meadow panel note | "They drink 6 💧/hr. Tap a friend…" | `6 💧/hr` is an amount: **no link**. No other noun with a place |
| `mothers/labels.ts:51` plantingShareText (Meadow "More info") | "…of the flow (3 of 6 💧/hr)…" | no link (amount); the "flow" is the Well's, but the sentence explains a split, it doesn't ask you to act |
| `mothers/WellMothersRow.tsx` (Well panel) | "−6 💧/hr from the flow", "Each drinking friend: 1 💧/hr…" | no link (you're in the Well) |
| `mothers/labels.ts:17` napping note | "the well is short…" | already a link (#51): `the [🪣 Well] is short` |
| `friends/labels.ts` petalEffectText (friend details) | "Their next gift leans to 🍯…" | no link: 🍯 here names what the gift brings, not a place to go |
| `garden/recipe.ts` / `format.ts:18` mint's seed card helps line | "nearby flowers give 2× honey" | no link (rule 4: from the seed card to the tray) |
| `garden/needLines.ts:22` well too small | (see #51) | as #51 |
| `garden/labels.ts:49-50` New harvest-choice lines | "flowers can go to the bees for 🍯 honey", "…into the Almanac as 📖 notes" | no link (in the harvest choice; leaving mid-harvest is wrong, #51) |
| `header/labels.ts:19-20` honey / notes callouts | "Bees make it from flowers. Spend it in the Almanac." | no inline links (callout); shortcut as #51 (`Almanac ›` once open) |
| `panels/ChapterRow.tsx` chapter unlock text | "🌸 Lavender and clover", "🍯 Roomy hive"… | **untouched**: Almanac v2 contents are a placeholder (D42). Revisit with the D29 slice |
| `friends/PetalBox.tsx`, `TakeButtons.tsx`, `RestSwitch.tsx`, `PotInfo.tsx` | 💧 / 🍯 / 📖 in buttons | no link (buttons) |
| `useWellSplash.ts:17`, `messages.ts` | 💧 / 📖 in toasts | no link (toasts) |

Net change from D40 today: **two new links** (Hive "flowers", Hive lock "Pumpkin") on top of #51's. That is
the point of rule 3–5: D40 widens what *can* be a link, and the copy we have rarely needs it.

### #66 / D41 Locked land opens its details, like a 🪨 plot
**Problem.** The 🪨 plot opens a details popover (D37); the fenced 🌱 Soil 2 land beside it answers with a
callout that looks like the Undo toast. Two answers to "what is this?" on one bed.

**Rule (D41):** a tap on anything on the bed opens its details popover. A **callout** is only for a tap that
tried to do something and couldn't (plant short of coins or water, place a pot with no open plot beside it).

**Locked land details** (`Meadow.tsx`; the code name stays, but players never see "Meadow" here, because
💛 Meadow is the friends' place):

- **Trigger:** the whole fenced land stays one button (44px+ everywhere). It gets `.selected` while open
  (same ink + paper + ink halo as a selected plot, on its 2px dashed edge). Hover/press: unchanged (#48's
  `(hover: hover)` wrapping applies).
- **Anchor:** the popover points at the land's **sign** (`🌱 Soil 2` tag), not the whole 2×3 area (Radix
  `Popover.Anchor` on the sign). On phone it opens under the sign, which keeps it on screen; anchoring the
  area would put it under the bed's bottom edge, over the dock.
- **Head** (`DetailsHead`): face **🔒** (the land's own icon, as the 🪨 plot uses 🪨), title **"More land"**,
  subline **"6 more plots for the bed"** (count from `GARDEN`, the tiles in area 1). Surface header (not
  friend-soft).
- **Body:**
  1. Lock line (the #62 component, inside the details body): **`🔒 Opens with [🌱 Soil 2]`**, the level as a
     requirement link (`button.req-link`): opens the Almanac with the Soil chapter glowing (`showResearch`,
     as the callout's `Almanac ›` did). The Almanac still locked? It opens the locked Almanac, whose own line
     says `Opens when your [🐝 Hive] is built.` (one hop, #33).
  2. While Soil 2 is being studied, a second line under it: **`📖 Studying · 12m 30s`** with an 8px progress
     bar (sheet size, §4), tabular time, `--text-sm` 700 muted. Nothing while not studying.
  3. A plain line, muted `--text-sm`: **"Each plot is cleared like the 🪨 ones."** (so "6 more plots" isn't read
     as 6 free plots; they still cost coins and the builder).
- **No action button** (nothing to do here; the step is in the Almanac). ✕ and Esc close; focus to the title
  on open, back to the land on close (as every details popover).
- **Screen reader:** the land's label: "More land, locked: opens with Soil 2. Show details."
- **Taps:** land → link → Almanac with the chapter glowing: **2**, the same as today's callout path
  (land → `Almanac ›`). Nothing gets slower.
- **Also** `LockedTile.tsx` `NeedsResearchTile` (a 🔒 tile in an open area when the next plot needs
  research): same rule, same details with "1 more plot" / the level it needs. It can't show with today's
  content (all open-area tiles are clearable), so build it only if it's cheap to share the component;
  otherwise delete the callout path when soil 3+ land arrives.

Contrast: everything reuses the details popover's checked pairs (text on paper 14.6:1; link
primary-pressed on paper ≥ 7:1; muted 6.2:1).

**Every other tap that still answers with a callout:**

| Tap | Where | Answer today | Failure? | What to do |
|---|---|---|---|---|
| Locked land (🌱 Soil 2) | bed | `researchCallout` | no | **details, above (D41)** |
| 🔒 tile needing research | bed | `researchCallout` | no | details, above (unreachable today) |
| Empty plot, short of 🪙 / 💧 / well too small | bed | `shortfallCallout` | **yes** | keep |
| Line seed on a plot, water short | bed | `shortfallCallout` | **yes** | keep |
| Pot spot: no open plot beside it / short of 🪙 | bed (corners) | `potNeedsPlotCallout` / `coinsShortCallout` | **yes** (you tried to place a pot) | keep |
| 💧 water, 🪙 🍯 📖 in the top bar | bar | `waterCallout` / `currencyCallout` ("what's this") | no | **not on the bed, so D41 doesn't cover it. For the PM:** either write the bar's info callouts into D41 as the one exception (my lean for now: the bar has no details popover and a 2-line answer is the right size), or later let 💧 / 🍯 / 📖 open their place (D40's map, as the builder chip does) and keep a callout only for 🪙 |
| Dimmed "next" seed packet | tray | `explainNextSeed` → shortfall callout | no (it's a goal, not a try) | **not in this batch**: it belongs to #34 (the GD recommends that not-yet packets select like any seed, D36, and the card says what's missing). Until then it stays |

### #69 Clear tag switches on the tile's width (extends F2)
**Problem.** F2 switches the clear tag to the short form below 760px. Desktop tiles shrink too (112–150px),
and at a 1280px window "Clear · 10 🪙" ellipsizes. Costs reach **1800** (`PLOT_UNLOCKS`), and the 🔨 prefix
adds ~22px.

**Measured** (real build, Nunito 800, tag padding as built; px):

| Tag | Phone (12px) | Desktop (14px) |
|---|---|---|
| `Clear · 10 🪙` | 83 | 108 |
| `Clear · 500 🪙` | 91 | 116 |
| `Clear · 1800 🪙` | 98 | **125** |
| `🔨 Clear · 1800 🪙` | 109 | 138 |
| `−1800 🪙` | 65 | 86 |
| `🔨 −1800 🪙` | 83 | 108 |
| Tile content box (tile − 2×2 border − side padding) | 82 − 8 = **74** | 1280: 120 − 20 = **100** · 1440: 150 − 20 = **130** · min 112 − 20 = **92** |

**Pick (answering the developer's two options): both, and they're one change.**
1. **Drop the 🔨 prefix from the tag**, long and short. The builder chip now says "busy" in the bar, and the
   tile's details already say it on the disabled button ("Builder busy · 12m"). The tile's `aria-label`
   keeps it: "Clear this plot, 40 coins. Builder busy." With the prefix, no short form fits a phone tile
   (`🔨 −1800 🪙` is 83px on a 74px box), so it has to go.
2. **Switch by the tile's width with a container query**, not the viewport:
   - `.plot.clear { container: plot-tile / inline-size; }` (the tile's grid column sets its width, so
     inline-size containment is safe).
   - The tag holds both texts: `<span class="tag-long">Clear · 40 🪙</span><span class="tag-short" aria-hidden="true">−40 🪙</span>`
     (the button's `aria-label` carries the words; both spans are hidden from screen readers if simpler).
   - Default: short shown, long hidden. **`@container plot-tile (min-width: 126px)`**: long shown, short
     hidden. 126 = the widest long tag (`Clear · 1800 🪙`, 125px at desktop size) + 1. One number covers every
     cost in `PLOT_UNLOCKS` at both font sizes (phone's long tags are narrower).
   - Remove the `max-width: 759px` text switch from F2 and the desktop "use the side padding" tweak, if the
     query replaces them (developer's call; if the padding tweak stays, the threshold becomes 126 − the extra
     width the tag gets, and the doc should say the new number).
   - Result: phone (74) short; 1280 desktop (100) short; 1440 desktop (130) long; a tablet-wide phone layout
     (tile ~140, content ~136) long. Nothing ever ellipsizes.
   - Guard: a unit test that the longest `Clear · N 🪙` stays within 4 digits (a 5-digit cost moves the number).
3. Short form stays F2's: `−40 🪙` (minus, number first, §4a), `.warn.dash` when short of coins, as today.

Checked on the build (main, CSS and markup injected, costs 10 / 500 / 1800 on the real clear tiles): 390px
shows `−10 / −500 / −1800 🪙` (50–64px on 82px tiles), 1280px the same (69–86px on 120px tiles), 1440px
`Clear · 10 / 500 / 1800 🪙` (108–124px on 150px tiles); none clipped, all inside their tile, corner pills
and layout unchanged by the containment.

Fallback if container queries misbehave in a target browser (all current ones support them): compute it in
`ClearTile` from a `ResizeObserver` width with the same 126px threshold.

## Part 4. Batch 8 (#70, #72–#75, #77, #78, #81, D45)

Added 2026-12-11 from KC batch 8 ([feedback log](2026-12-09-kc-feedback-l3.md), PM triage #70–#87) and
D44–D46 in [open-questions.md](../open-questions.md). Nothing in Parts 1–3 changes; where Part 4 touches an
earlier section it says so. **Not here:** #76 (D43, developer, Now), #79 and #82–#87 (friends copy, #36, game
designer), #80 (Stretch).

Board, rendered on the real build (fresh browser context, own dev server, KC's save untouched) with the CSS
below injected: [polish-batch-4-board.png](mockups/polish-batch-4-board.png). Phone first, desktop where it
differs.

### #70 / D44 + #77 + #78: the harvest choice's words and its New pills
**Problem.** The button says `🍯 Bees` where every other screen says Hive; the guide line starts with the
word "New:" while the buttons under it wear a yellow New pill (two looks for one piece of news); and that pill
sits 6px into the button's label line, touching the emoji.

**Button (D44):** `🐝 Hive`, gain subline unchanged (`+2 🍯`; "Hive full" when it can't take). `TakeButtons.tsx`
`LABEL.bees = '🐝 Hive'`. The `UNIT` stays 🍯 (the gain is honey).

**Guide lines** (`garden/labels.ts` `NEW_CHOICE_LINE`): the word "New:" goes; the line starts with the
`NewMark` pill, then a sentence with a capital. No links in any of them (D44; #64 audit row stands).

| Choice | Line (after the pill) |
|---|---|
| bees | `Flowers can go to the 🐝 Hive for 🍯 honey.` |
| notes | `Any harvest can go into the Almanac as 📖 notes, instead of selling it.` (#77; PM wording, true for flowers too) |
| stay | `Now you can keep one as a friend.` (wording untouched: #79 is with #36; only the pill changes) |

**Both pills stay: the line's and the button's.** Options I weighed:
- **A. Pill on the line only**, buttons lose theirs. One pill per news; #78 disappears. But the line shows only
  the first new choice (`fresh[0]`), so when two arrive at once (notes and bees can, as on the board) the
  second has no marker at all.
- **B. Same pill on both (recommended).** The identical shape pairs the sentence with its button without colour
  or words, and every new button is marked even when the line names only one. Cost: two small pills; they
  sit 30px apart and read as one thing.

**Pill in the line (#77):** the `NewMark` component, inline: `.details-note > .new-mark { position: static;
display: inline-block; vertical-align: 1px; margin-right: var(--space-3); }` (6px). Same size, colour and border
as on buttons (accent, `--border-hair`, 19px line, `--text-xs` 800). Screen readers: the pill reads "New",
then the sentence; add a visually hidden `:` after "New" inside the pill (`<span class="sr-only">:</span>`), so
it reads "New: Flowers can go…".

**Pill on a button (#78):** it rides on the button's top edge, its bottom on the label line's top, and the
button gets room above so the pill never touches what's over it:
```css
.take-buttons:has(.new-mark), .icon-row:has(.new-mark) { margin-top: var(--space-4); } /* 8px more */
.take-buttons button > .new-mark, .icon-row > .new-mark { top: -17px; }                 /* was -11px */
```
Measured (390 and 1440): the pill's bottom lands exactly on the label's line-box top (0px overlap; was 6px into
it, about 2px into the glyphs) and its top is 5px under the guide line above. Let it stay's pill keeps its
left position (`left: var(--space-4)`) and clears the 💛 the same way. If `:has()` is unwelcome, the
component that renders `NewMark` adds a `has-new` class to the wrapper instead; same values.

**Taps:** unchanged (harvest stays 1 tap from the open choice).

### #72: the water word makes the top bar jump (desktop)
**Problem.** Digits are tabular, but the word changes length ("+5 in 14m 59s" → "+5 in 5s"), the water item
narrows by up to 12px, and the currencies and builder chip slide left. Measured on the build at 1440: builder
chip x 693 → 681 between those two words.

**Fix: one fixed width for the water word, from the longest form any well level can show.**
Measured at `--text-xs` (12px) Nunito 700, tabular: `+5 in 14m 59s` 79.4 · `+12 in 29m 59s` 86.6 ·
`+30 in 59m 59s` 86.6 · `+80 in 1h 59m` 80.6 · `+5 in 5s` 44.0 · `full` 19.0 (px).
```css
@media (min-width: 760px) {
  button.res.water .res-word { min-width: var(--res-water-word-w); } /* 88px */
}
```
- **88px** = the widest (86.6) + 1.4 slack. Batches are at most 2 digits and times at most two units
  (`formatDuration`), so no form exceeds it; a unit test in `header/labels.test.ts` that `nextBatchText`
  never passes 14 characters for every `WELL_BATCHES` entry guards it (a 3-digit batch moves the number).
- Desktop only: the word is hidden on phone (`.res-word { font-size: 0 }` below 760px), and the min-width
  must stay inside the 760px+ query or phone would reserve 88px of nothing.
- The 4px fill line under the word now always spans 88px, so it stops changing length too.
- Checked: with the rule, the builder chip sits at x 702 for both words (board, last row).
- Not fixing: the number `24 / 160` changes width when the amount gains a digit, at most once per batch,
  while the splash is drawing the eye there anyway. Not worth a digit-padding scheme.
- Not monospace (KC's idea): the digits are already equal-width; the letters and the number of units are
  what change, and a monospace face would look foreign in the bar.

### #73 / #74 / D46: 👷 marks every button that books the builder
**One pattern** for Clear plot (details), the Well's upgrade (Well panel) and the Hive's build (Hive panel):

| Part | Spec |
|---|---|
| Kind | **primary** button (guide §4: label + subline). Clear stays `wide` in its details; Well and Hive keep natural width in their rows (min 92w) |
| Label | `👷` + verb: **`👷 Clear plot`** · **`👷 Make bigger`** (Well; the chip calls it "Well getting bigger") · **`👷 Build`** (Hive; the row already names it). The 👷 is `aria-hidden`, `margin-right: var(--space-2)` (4px), same size as the label text |
| Subline, can start | the cost, minus first (§4a): **`−40 🪙`**. The time sits beside the button, not on it (the details' 👷 row; the Well and Hive rows' muted line `→ 240 💧 · 40m`, `Bees turn flowers into 🍯 · 10m`) |
| Disabled, builder busy | label unchanged, subline **`Builder busy · 12m`** (ticks with the 1s clock). Replaces `BuildButton`'s `🔨 Busy` |
| Disabled, short of coins | label unchanged, subline **`Need 88 more 🪙`** |
| Screen reader | label + visually hidden `, uses the builder` + subline: "Clear plot, uses the builder, −40 coins" / "…, builder busy, 12 minutes" |

So `BuildButton` takes a `verb` and shows `👷 {verb}` + subline; `clearButtonSub` returns `−${cost} 🪙`
(today `40 🪙 · 10m`, which also breaks the §4a minus rule). When both are true, short of coins wins (today's
order in `clearButtonSub`): coins are what the player can act on; busy resolves itself.

**Clear details** (`ClearPlotDetails.tsx`):
- Row: **`👷 Builder`** left, **`10m`** right (`<strong>`, tabular). Replaces "🔨 Builder takes". The 👷 is
  `aria-hidden`; the row reads "Builder: 10 minutes" (visually hidden colon).
- Button as above: `👷 Clear plot` / `−40 🪙`.

**🔨 from now on** means only "hammering" (work in progress): the chip's busy badge and the `Upgrading` line
(`🔨 12m` under a build's progress bar). It no longer names the builder anywhere. Icon table updated on
approval (below).

### #75: the clear details' subline
**`Then you can plant here`** (recommended). KC's "Adds this plot to the bed" is fine too, but under the title
"Clear this plot" it says "this plot" twice; mine says what you get, in player words. Fallback if KC prefers:
`Adds this plot to the bed`. (The #66 locked-land subline "6 more plots for the bed" stays: there the count
is the news.)

### #81: the name field fits a name
**Problem.** Renaming a friend puts the field inside the title column of the details head, beside Save: the
input is **98px** (about 9 characters). The naming step (Let it stay) gives 194px; the desktop garden name
215px.

**Measured** (16px Nunito 800, the field's font): 24-character names `Sir Reginald Pumpkinface` 195 ·
`abcdefghijklmnopqrstuvwx` 208 · `000…` 230 · all `M` 336 px.

**Text field** (new §4 component; closes the "not in the guide yet" note in `style.css:38`):

| State | Look |
|---|---|
| Default | surface bg, `--border-control` (2px border-strong), `--radius-sticker`, min height `--control-h` (48), padding 0 `--space-5` (12), `--text-md` 800 text |
| Hover (pointer) | unchanged (it's not a button) |
| Focus | `--focus-ring`, the text all selected on open (today) |
| Full (24 typed) | the field stops taking keys (`maxLength`), no counter. Nothing else changes |

**Width rule:** the input wants at least **236px** (208 for a typical 24-character name + 24 padding + 4
border) and wraps under its own row when its container can't give that beside the button:
```css
.name-field { flex-wrap: wrap; row-gap: var(--space-4); }
.name-field input { flex: 1 1 var(--field-name-w); } /* 236px */
.name-field button.primary { flex: none; margin-left: auto; } /* right-aligned, under the field when it wraps */
```
- **Renaming in a details head:** the field leaves the title column and takes **its own row across the whole
  head**, under hero / title / ✕. Row 1 keeps the current name as the title (no ✏️ while editing), so you see
  what you're changing. Code: `DetailsHead` gets a `renaming` state, and when set, renders the `NameField` as its
  last child with `.details-head.renaming { flex-wrap: wrap; row-gap: var(--space-4) }` and
  `.details-head.renaming > .name-field { flex: 1 1 100%; order: 9 }`. Result at 390 and at 1440: input
  **330px**, Save under it on the right (330 − Save < 236, so it wraps). Esc cancels; focus returns to the ✏️.
- **Let it stay's naming step:** box inner 302 → the field takes the full 302, `💛 Stay` under it on the right.
- **Garden name** (desktop bar): field 236, Save beside it (the bar has room).
- The 24-character limit stays (`NAMES.maxLength`).

**Taps:** unchanged (✏️, type, Save or Enter).

### D45: the free builder chip opens "What to build"
**Problem.** "Tap to see what to build" opens the Well (or the Hive), never mentions the 🪨 plots, and names a
gesture desktop players don't make.

**Chip words (free):** title **Builder free**, subline **See what to build** (was "Tap to see what to build").
Phone tag unchanged (`free`). Screen reader: "Builder free. See what to build." Busy: unchanged (opens the job).

**Popover** (the details popover, D41's pattern; Radix `Popover`, anchored to the chip):
- **Where:** phone: under the hanging tag, `side="bottom"`, `align="end"` (right edge 8px from the screen
  edge); desktop: under the chip, `align="start"`. Pointer (#47) at the chip; paper face.
- **Head:** face 👷 (no badge), title **What to build**, subline **One job at a time**. Surface header, ✕.
- **Body:** one `details-box` holding up to **3 job rows**, in a fixed order (so a job never changes place
  between visits): 🪣 Well, 🐝 Hive, 🪨 plot. A row shows only when that job can be started *in principle*
  now (exists and isn't locked); being short of coins still shows it.

| Row | Shows when | Link (D40, `req-link` place style) | Muted "what" | Right side |
|---|---|---|---|---|
| Well | the well has a next size | `🪣 Well` | `→ 240 💧` (the next size) | `−60 🪙 · 40m` |
| Hive | `hiveStatus` is `available` | `🐝 Hive` | `bees make 🍯` | `−120 🪙 · 10m` |
| Plot | a plot can be cleared (`firstUnlockable`) | `🪨 A plot` | `one more to plant` | `−40 🪙 · 10m` |
| (none) | none of the above | — | `Nothing to build right now.` (muted, one line) | — |

- **Row look:** min height 48px; link left, "what" after it (`--text-sm` 700 muted), right side pushed right
  (`margin-left: auto`, `--text-sm` 800, tabular, no wrap). Rows divided by `1.5px solid --color-border`; box
  padding 0 `--space-5`, gap 0. The row wraps on a narrow phone (`flex-wrap: wrap`), right side last.
- **Short of coins:** the right side reads **`Need 72 more 🪙`** in `--color-warning` (the word "Need" carries
  it without colour). The row stays a link: going there shows the disabled button and why.
- **No "from"** on the plot price (D45 said `from −N 🪙`): every clearable plot costs the same next price
  (`PLOT_UNLOCKS` by count), and the link goes to one plot, so its price is exact.
- **Link targets (one tap each; the popover closes first):** Well / Hive: as a place link (#51: opens the
  place, focus to its title, the title glows once). **A plot:** scrolls `firstUnlockable` into view and
  **opens its clear details** (focus to the details title), so the next tap is `👷 Clear plot`.
- **Focus:** title on open; Esc / ✕ close and return focus to the chip.
- **Screen reader:** links "Go to Well, make it bigger, 60 coins, 40 minutes", "Go to Hive, need 72 more
  coins", "Go to the next plot to clear, 40 coins, 10 minutes" (`aria-label`; visible text stays short).
- Contrast: all pairs already checked for the popover (text on surface 14.6:1, link primary-pressed ≥ 7:1,
  muted 6.2:1, warning on surface ≥ 5.6:1 per §1).

**Considered and not taken:** a Build button on each row (2 taps instead of 3) turns the popover into the
build menu D45 rejected, and puts the same action in two places.

**Taps:** start a build from the free chip: chip → link → `👷` button = **3** (was 2, chip → button). From the
place rail or a 🪨 tile it stays **2**. The chip becomes a map of all three jobs instead of a shortcut to one;
the rail and the tile remain the short paths. §8 updated on approval.

### Gesture rule (D45) for §4a
Copy doesn't name the gesture: say what you get (`See what to build`, `More info`). Where a sentence needs a
verb, **"tap"** is fine on every device; never "click", never "tap/click". Audit (three strings name it today):

| Where | Copy | Change |
|---|---|---|
| `header/builderLabels.ts:20` | "Tap to see what to build" | **`See what to build`** (above) |
| `garden/PotInfo.tsx:16` | "Empty pot · choose an herb seed, then tap the pot to plant it." | keep (needs a verb) |
| `mothers/labels.ts:44` | "They drink 6 💧/hr. Tap a friend for their gift and to rest them." | keep (needs a verb) |

---

## Part 5. #93: the coins need line names more than harvests (2026-12-11)
**KC (#93):** "Need 12 more 🪙 · sell a harvest": a harvest isn't the only way to get coins.
**PM triage (KC can override):** one line at 390, at most two sources, named as things in the garden, no
seed refunds (a refund undoes a purchase, and advertising it nudges un-buying seeds). Not now: a line that
picks the source from your state ("collect Pip's gift"); revisit with the master gardener.

**The words** (only the coins row of the seed card's need lines changes; `garden/needLines.ts`, case `'coins'`):
| | Today | New |
|---|---|---|
| Visible (`needLine`) | `Need 12 more 🪙 · sell a harvest` | **`Need 12 more 🪙 · from harvests and gifts`** |
| Screen reader (`needWords`) | "Short: need 12 more coins; sell a harvest." | **"Short: need 12 more coins, from harvests and gifts."** (1 coin: "Short: need 1 more coin, from harvests and gifts."; same `moreCoins` helper) |

- **Why these two:** harvests (selling a crop is the default take) and gifts (most kept plants' gifts carry
  some 🪙) are the two ways to earn coins, and both are things you can see in your garden. No refund, no
  Shop, no verbs that assume a state ("sell", "collect"): "from" states where coins come from and stays true
  whether or not you've kept a plant yet. Before a player has kept anyone, "gifts" is a small hint of what's
  coming; the harvest you can do now is named first.
- **Fits one line at 390** (measured in the build, Nunito 800 at `--text-sm`, the need line's 316px box at
  390×844, 297px for text after padding and edge): `Need 1 more…` 273px · `Need 12 more…` 281px · `Need 128
  more…` 289px · `Need 1280 more…` 298px (the 4-digit case touches the edge; no seed costs that today). On a
  360px phone it wraps to two lines, which the need line already allows (min height, not a fixed height).
- **Look:** unchanged (§4 "Seed card", "Short": warning-soft, dashed warning edge, `--text-sm` 800 warning,
  tabular numbers). No link: harvests and gifts aren't places (D40).
- **Other coin hints stay as they are:** the clear-plot details' "88 more · sell a few harvests" and the
  currency callout are about a bigger sum, where selling is the real answer; revisit only if KC flags them.
- **Guide update after approval:** the coins row of the need-line table in §4 "Seed card" gets the new
  visible text and sentence.

---

## Tokens to add when approved
`--pop-align-offset: -48px` (desktop). Everything else reuses existing tokens (`--lift`, `--press-depth`,
`--outline`, `--shadow-plot`, `--space-*`, `--radius-lg`, `--dur-pulse`). The phone `--gap-plot`
duplicate is removed (8px). The ΔE 15 floor goes in the guide's §1 as "Plant colours vs soil".

Part 3 adds no colour or size tokens (the lock line, place/plant links and locked-land details reuse
existing ones). The #69 threshold (126px) stays a raw value with a comment: custom properties can't be used
in `@container` conditions. Guide updates after approval: §4 "Lock line" and "Locked land details" rows,
§4a the D40 link rule, §4 Clear tag (no 🔨; switches at 126px tile content width).

Part 4 adds two size tokens: `--res-water-word-w: 88px` (#72) and `--field-name-w: 236px` (#81). Everything
else reuses existing ones. Guide updates after approval: §4 "Text field", "Build button (👷)", "What to build"
popover, New pill (on a button: `top: -17px` + 8px room above; inline in a guide line); §5 icon table (👷 =
builder on buttons and rows, `aria-hidden` + "uses the builder"; 🔨 = hammering only; harvest to the Hive =
🐝 "to the hive"); §8 start a build from the free chip = 3. **Already in the guide** (D45 is decided): the
builder chip's free subline and tap behaviour, and the §4a gesture rule.

## Discussion
- **Coordinator, 2026-12-11:** asked to confirm the #47 pointer colour and lift choices and pick between
  the alignOffset options. Answered above: confirm both; (a) −48.

- **Coordinator, 2026-12-11 (batch 7, developer's F2 questions):** (1) #69: container query **and** drop
  the 🔨 prefix; see #69 for numbers. (2) "The clear tag keeps 🔨 while busy (phone `🔨 −40 🪙`)": **no**,
  the tag drops 🔨 in both forms; busy lives in the builder chip, the details button and the tile's
  `aria-label`. (3) #48, "after hover-then-press the ink ring stays while the pointer is on the tile; the
  press only resets the lift": **yes, confirmed.** Watch one detail: today's
  `button.plot:active { box-shadow: var(--shadow-plot) }` would wipe the ring; inside `(hover: hover)` the
  pressed shadow should be `0 0 0 2px var(--color-outline), var(--shadow-plot)` (with `translate: 0`,
  `scale(.97)`). On touch (no hover) pressed stays as today.
- **Game designer, 2026-12-11 (#33):** one hop, with the Hive leading with its own lock line in the same
  style. Followed in #62.

## Decision
Pending.
