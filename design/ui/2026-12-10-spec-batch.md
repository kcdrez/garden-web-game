# Spec batch: build details, pot details, builder rows, coin-short seeds (2026-12-10)

Artist spec for four KC feedback items waiting on design: **#94** ([#40](../open-questions.md)),
**#101** ([D48](../open-questions.md), #90/#91), **#106** (+ KC batch 12 item 5) and **#99**
([#41](../open-questions.md), + KC batch 12 item 4). Source: the
[KC feedback log](2026-12-09-kc-feedback-l3.md) batches 11–12 and [backlog](../backlog.md) Now.

Measured on main `3699317` (own dev server, port 5194, seeded saves) at 390×844 and 1440×900. The details
popover is `--pop-w` 360px at both sizes, so every popover number below holds on phone and desktop. Only
where it opens differs: under the tile on phone, beside it on desktop.

**Mockups** (the game's real `theme.css` + `style.css`, with this spec's CSS added; page
[spec-batch.html](mockups/spec-batch.html), render script `mockups/spec-batch-render.cjs`):
phone [A build details](mockups/spec-batch-a-build-details-phone.png) ·
[B pot details](mockups/spec-batch-b-pot-details-phone.png) ·
[C What I can build](mockups/spec-batch-c-what-i-can-build-phone.png) ·
[D coin-short seeds](mockups/spec-batch-d-short-seeds-phone.png) ·
[desktop board, all four](mockups/spec-batch-desktop.png).

**No new tokens.** Everything reuses existing ones, so `src/theme.css` doesn't change. All colours and
contrasts are already checked in the guide (§1): warning on warning-soft 5.6:1, text-muted on surface 6.2:1,
error on surface for Dig up, and the disabled button text.

Each item had one clear answer once §4a's rule was applied, so this file has no option sets. The one
behaviour change (item 4: the "next" seed becomes selectable) follows the PM's #41 lean, so there's
**no fork for KC**. Two small calls are flagged for the PM: D46's wording (item 1) and the pushback on the
greyed sprite (item 4).

---

## 1. #94 / #40: build details say each fact once

**What the player sees today (390, enough coins):** the title "Clear this plot", the box "Costs 80 🪙 · you
have 500", the box "👷 Builder 30m", and the button "👷 Clear plot / −80 🪙". That's three boxes, with the verb,
the price and 👷 each said twice. The popover is 274px tall (321px when short).

**Rule (§4a):** the head names the thing and says what it's for. **The numbers sit on the button while you
can press it.** When you can't, a job box above the button holds them, and the button says why.

| State | Head (title / sub) | Body | Button (`👷 verb` / subline) | Height |
|---|---|---|---|---|
| Can start | `Rocky plot` / `Room for one more plant` | nothing | `👷 Clear plot` / `−80 🪙 · 30m` | 161px |
| Short of coins | same | **job box, short:** `Costs 80 🪙 · 30m` + coin line | disabled: `Need 52 more 🪙` | 231px |
| Builder busy (coins OK) | same | **job box, plain:** `Costs 80 🪙 · 30m` | disabled: `Builder busy · 12m` | 217px |
| Short *and* busy | same | job box, short | `Need 52 more 🪙` (short wins, as today) | 231px |
| **Make a pot**, can start | `Herb pot` / `A home for an herb` (hero 🪴) | nothing | `👷 Make pot` / `−150 🪙 · 5m` | 161px |
| Make a pot, short / busy | same | as above | as above | |

- **Why "Rocky plot" and "Herb pot":** the title is the thing, and the verb is only on the button. The subs
  are the same words as the builder's rows (D60), so the plot and the pot read the same in both places.
- **The job box** (`.job-box`, replaces `ClearCostBox` and `BuilderTimeBox` in these two details): padding
  10px × `--space-5`, `--radius-md`, gap `--space-3`, `--text-md` 800, tabular numbers. Plain: surface bg with a
  1.5px border-color edge (328×44). Short: warning-soft bg with a 1.5px **dashed** warning edge, plus the 8px
  coin line (`.bar.wide.save`, margin 0) under the words (328×58). Its words are `Costs 80 🪙 · 30m`
  (§4a: "Costs" for a price in a details box). "you have 28" goes: the coin line and the top bar show it, and the
  button's `Need 52 more 🪙` says the gap.
- **The button subline when it can start** is `−{cost} 🪙 · {formatDuration(buildMs)}`, the same string the builder's
  row already shows (`−60 🪙 · 2m`). It is 328×52 at both sizes.
- **The second 👷 goes** (the builder box). 👷 stays on the button only (D46: "this books the builder").
- **Screen readers:** button "Clear plot, uses the builder, 80 coins, 30 minutes" / "…, need 52 more coins" /
  "…, builder busy, 12 minutes". Short job box: `.sr-only` "Costs 80 coins, 30 minutes. You have 28." (the bar is
  `aria-hidden`).
- **Scope:** only these two details popovers. The Well and Hive panels keep their rows (time in the row text,
  price on the button). That already says each fact once.
- **D46 amendment, for the PM to record:** D46's "the time beside the button" becomes "the time on the
  button's subline (or in the job box when it can't start)".
- **Code note:** `buildButtonWords` gains an optional `buildMs`. When it's given, the can-start sub appends
  ` · 30m` and the spoken words add the duration. The panels don't pass it, so they don't change.
- **Tap counts:** unchanged (clear a plot = 2: 🪨 tile, `👷 Clear plot`). The popover is 113px shorter when you
  can start.

## 2. #101 / D48: pots answer with details, not the strip

**Today:** every pot tap fills a strip under the bed (`PotInfo`) that pushes the tray down. Its `Pick +6 🪙`,
`+3 📖`, `Dig up` and `✕` buttons are **34px tall** (under the 44px minimum), beside a 49px Pick up.

**Now:** a pot opens the same details popover as a plot (D41). The strip, `PotInfo.tsx`, `.pot-info` and
`closePot` all go. Every control in it is at least 44px: ✕ is `.details-close` 44×44, and the buttons are
52–53px tall.

| Pot | Tap does | Hero | Title / sub | Body, top to bottom |
|---|---|---|---|---|
| Empty, an herb picked | **plants it** (unchanged, no popover). Short of 🪙/💧 → callout (a failed tap) | | | |
| Empty, no herb picked | picks an herb (the last planted, else the first shown), switches the tray to Herbs (never the desktop panel; the Seeds rail line shows it, D47), **and opens details** | 🪴 | `Empty pot` / `Next tap plants 🌿 basil` | the need line if the picked herb is short (`.ledger-need`: `Need 12 more 🪙`, or the water line, D36 table); `🪴 Pick up pot` / `waits by the bed` |
| Growing | opens details; the tray doesn't change | 🌱 | `Basil` / `Helps once grown` | box **Growing**: `Helps in` · `39m` + 8px bar; `🪴 Pick up pot` / `digs up the basil first`; **Dig up** / `the seed comes back, not the water` (or `frees the pot · nothing comes back`) |
| Full | opens details; the tray doesn't change | the herb (🌿) | `Basil` / `Helping 4 plots` (`1 plot`) | `.details-note` `Picking it pauses its help for 1h.` (the herb's regrow time); take buttons `Sell` / `+6 🪙` and `Notes` / `+3 📖` (2 columns; Notes only once open, then 1 column); Pick up; Dig up |

- **Why the empty pot opens details too:** it answers the tap where you tapped (R2). It says what the next tap does.
  And it's the only way to reach **Pick up** on an empty pot, now that the strip is gone. Tapping the same pot
  again while it's open plants and closes it. Tapping another tile moves the popover, as on plots.
- **The empty pot shows the picked herb as a ghost** (glyph at `.plot-icon.ghost`'s .45 opacity, saturate .6), the
  same way an empty plot shows its seed (#43). Every empty pot shows it while an herb is picked, so "the next tap
  plants basil" can be seen on the bed.
- **Why the note on a full pot:** picking resets the herb (`pickHerb` sets `plantedAt: now`), so its help stops
  for the regrow time. That's a real choice, and today nothing says so. It costs one line, with no link, mid-action (D44).
- **Takes** reuse `.take-buttons` (`.two` = 2 columns), the same as a ready plot (D59: no leading icon). Since `Pick`
  became `Sell`, the pot reads like the bed.
- **Pick up and Dig up** are full-width (328), `min-height: var(--control-h-primary)`, `--lift`, stacked with a gap of
  `--space-4`, Pick up first and the danger button last. Side by side, `digs up the basil first` doesn't fit in
  half of 328.
- **Pot button labels** (today the empty pot has **no accessible name**, a bug): empty `Empty pot`; empty with an
  herb picked `Empty pot, plant basil`; growing `Basil pot, growing, helps in 39 minutes`; full `Basil pot, fully
  grown, helping 4 plots`. Add `aria-expanded` while its details are open, as tiles do. The desktop hover tip stays
  `Empty pot` (it only adds).
- **Selected pot:** the existing `.pot.selected` accent outline while its details are open.
- **Words live in `potLabels.ts`** (not `garden/labels.ts`, which the tutorial branch edits): `EMPTY_POT_TITLE`,
  `nextTapPlants(herb)`, `potHelpSub(helping)`, `pickPausesHelp(ms)`, `DIG_UP_POT_NOTHING_BACK`.
- **Tap counts:** pick a full herb 2 (pot, Sell), the same as the strip. Plant into an empty pot with another kind
  picked is 2 (pot: picks and opens, pot: plants); with an herb already picked it's 1. Move a pot is 3 (pot, Pick up,
  ＋). Dig up is 2. **Hidden to get there:** nothing new; the details were a strip before. **Known cost:** moving an
  *empty* pot while an herb is picked takes one more tap (switch the tray to another kind first), because the
  tap plants. Rare (pots rarely move once set), and planting stays 1 tap.

## 3. #106 + KC batch 12 #5: What I can build rows keep even padding

**Today (390 and 1440 alike, popover 360, box content 302px):** each row is a wrapping flex line with a
`min-height` of 48px. `🪨 A plot` + `room for one more plant` = 237px, which leaves no room for `Need 28 more 🪙`
(107px), so the cost wraps to a second line. Content 42px tall then sits in a 48px row, centred: the words sit 4px
under the top hairline and the cost 1px above the bottom edge. Rows that don't wrap look airy, rows that do look
cramped. That's KC's "wonky".

**Spec: every row is two lines, always.** It's a 2-column grid:
```css
.job-row { display: grid; grid-template-columns: minmax(0, 1fr) auto; column-gap: var(--space-5);
  align-items: center; padding-block: var(--space-5); min-height: 0; }
.job-row > .go-link   { grid-column: 1; grid-row: 1; justify-self: start; }
.job-row > .job-what  { grid-column: 1; grid-row: 2; }
.job-row > .job-cost  { grid-column: 2; grid-row: 1 / span 2; margin-left: 0; }  /* stays nowrap */
```
- Line 1 is the link (`🪨 A plot`), line 2 the muted words (`room for one more plant`), and the cost (or
  `Need 28 more 🪙` in warning) is centred vertically on the right. Each row is **66px** (12 + 22 + 19 + 12 +
  the 1.5px hairline). The link's 44px hit area (go-link's 10px padding) stays inside the row's 12px padding, so
  it never covers the hairline.
- At 390, `Need 28 more 🪙` never wraps (the cost is `nowrap`, and the left column gives way). Four rows make the
  popover **378px** tall (today 303), which fits under the phone bar with room to spare (top 107 → bottom 485 of 844).
- Worst case, four-digit prices (`Need 1,152 more 🪙`, 140px): the left column narrows to 150px and
  `room for one more plant` wraps under itself, giving an 87px row with even padding. It never overlaps.
- The words stay D60's. The screen-reader label is unchanged (`jobWords().label`).

## 4. #99 / #41 + KC batch 12 #4: one look for a coin-short seed

**Today, at 77 🪙:** 🌽 corn (opened by Soil 1, D43) is a *short* packet: dashed, full colour, warning price,
coin line, and it selects. 🥔 potato (the one *next* seed, rails 1B / D39) is a *teaser*: see-through, **greyed
sprite**, muted price, no line, `aria-disabled`, and its tap gives a callout. Both mean "save for this". KC: "it's
faded. No progress bar. Feels inconsistent."

**Spec: the next seed *is* a short packet.** It looks and acts the same way:
- `NextSeedPacket` renders as `packet short` (+ `selected` when picked): surface, 2px dashed border-strong,
  **full-colour sprite**, warning price, 4px coin line (`savedShare`). It **selects** like any seed and shows
  its seed card with the `.st.short` coin chip and the need line `Need 191 more 🪙` (D36, no tail, D57). Its
  `aria-label` matches `packetLabel`: "Potato, 268 coins, need 191 more coins". `aria-pressed`, not `aria-disabled`.
- A plot tap with it picked = the usual short nudge and a **title-only** callout `Need 191 more 🪙`.
- **The D57 leftover (batch 12 #4b):** `coinsShortCallout` drops its default sub `Sell a harvest to earn them`;
  the callout is the title alone (`--dur-callout` 6s).
- **Rules stay as they are:** D39 (only in its own kind's tab), rails 1B (it's still revealed into `seedsSeen`
  when you can afford it). Picking it doesn't reveal it. The developer checks that `selectSeed` accepts the
  next seed.
- **`.packet.teaser` goes.**
- **Pushback on the PM's lean ("the teaser keeps its greyed sprite"):** a greyed sprite on a packet you *can*
  pick is exactly what KC read as inconsistent. Fading should mean one thing only: **not open to you yet**. That
  belongs to #63's ghosts, not to a seed you're saving for.

**#63's ghost (look only; the game designer still owns which seeds, how many, and the source words, #34):** a
ghost is the **only** faded packet. It has a transparent bg, a 2px dashed border-strong edge, a greyed sprite
(today's teaser filter, `grayscale(1) brightness(.55)`, opacity .55), **no price and no coin line** (coins aren't
what's missing), and a 24px 🔒 badge in the owned-count badge's corner spot (surface, `--border-hair`; label "locked").
It selects and its card says where it comes from (#34). So the tray reads: solid = plant it; dashed + line = save
for it; faded + 🔒 = opens elsewhere. **Flag:** this waits for the game designer's #34 answer; don't build it with #99.

**Tap counts:** see what a next seed costs and needs = 1 (it was 1 tap to a callout that vanished; now it's the card,
which stays).

---

## Overlap with the tutorial branch (developer, `worktree-agent-a4f6c7e6…`, uncommitted)
| File | Tutorial branch | This spec | Risk |
|---|---|---|---|
| `common/BuildButton.tsx`, `buildButtonWords.ts` | adds `locked` / `lockedBuildWords` | #94 adds an optional `buildMs` to the can-start words | small, same functions: merge by hand |
| `common/buildJobs.ts` | `nextPlotHeld` | not touched (#106 is CSS + markup order only) | none |
| `garden/labels.ts` | held-plot, gift and bee words | not touched; pot words go in `potLabels.ts` | none if kept there |
| `uiState.ts` | `giftPicked()` (kind + seed picked) | #101's empty-pot pick is the same shape: reuse the pattern | design the helper once |
| `garden/SeedChip.tsx` | gift class | #99 changes `NextSeedPacket` only | none |
| `src/style.css` | +58 lines | `.job-box`, `.job-row` grid, `.pot-actions`, `.take-buttons.two`, drop `.pot-info` / `.packet.teaser` | mechanical |
| `src/theme.css` | the tutorial's tokens | none | none |

**Suggested order:** build after the tutorial merges. #99 and #106 are small and independent; #94 then #101 (#101's
details reuse the popover plumbing from D37's clear details).

## Spot check (2026-12-10, artist)
Build `eef9a01` (branch `worktree-agent-a53291edbe7d0db62`, rebased on main), own server on port 5217, seeded saves,
clock frozen, reduced motion. Checked at 390×844 and at 1440×900 (plus 1280 and 800 for the header row). Also
checked #56 ([polish batch](2026-12-11-polish-batch.md)) and two items already on main: #124 (rename Cancel) and
#119 (📖 in the seed card's Get row). Scratch screenshots only; nothing kept in `mockups/`.

**Matches the spec:**
- **#94:** heights are exact at both sizes: can start 161px, short 231px (job box 328×58, dashed warning, coin
  line), busy 217px (plain box 328×44, button `Builder busy · 12m`). The button is 328×52. The subline is
  `−150 🪙 · 1h`, and 👷 appears on the button only. Make a pot reads `Herb pot` / `A home for an herb`,
  161px tall. Spoken labels match.
- **#101:** an empty pot opens details at 161px, with the ghost basil in the selected pot and the sub
  `Next tap plants 🌿 basil`. A second tap plants it and closes the details. Growing is 326px; full is 340px with
  the pause note. ✕ is 44×44 and every button is 52–53px. Labels and `aria-expanded` match. On desktop with the
  Well panel open, a pot tap leaves the Well panel up, and the Seeds rail line says `🌿 Basil −40`, as D47 asks.
- **#106:** every row is two lines, 66–67px tall, with the cost centred on the right and never wrapping
  (`Need 129 more 🪙` included). The same holds at both sizes.
- **#99:** 🥔 potato is a `packet short` exactly like 🌽 corn: full-colour sprite, dashed edge, coin line,
  `aria-pressed`, label "Potato, 268 coins, need 191 more coins". It selects, its card shows `Need 191 more 🪙`, and
  a plot tap gives the title-only callout. The `.teaser` look is gone.
- **#56:** a fresh game shows the label row at 52px, and the tabs row is 52px too, so nothing below moves. At 390,
  three kinds fit in one 52px row. Four wrap into a 98px card with a 16px radius, as specced.
- **#124:** the desktop header row is the 236px input, then Save (100), then Cancel (70), 422px in all, with no
  wrap at 1280 or 1440. At 800 the bar wraps the currencies under it, which is fine. The plant rename row at 390
  puts the field on its own row with Save and Cancel under it on the right, all 48px. Good.

**Must fix before merge:**
1. **#56: the label has no space between 🥕 and "Veggies"** (it reads `🥕Veggies`). `.kind-label` is a flex
   box, so the trailing space inside the emoji's `aria-hidden` span gets trimmed. The tabs show the space. Fix:
   `.kind-label { gap: var(--space-2); }` and drop the space from the span. It's one line, and it's on the very
   first screen every new player sees.

**Follow-up (not blocking):**
2. **Hover tips show after a tap on touch.** `[data-tip]:hover::after` has no hover-capable gate. After a tap,
   the phone run showed the pot's `Empty pot` tip and the ＋ corner's `Make a pot here · −150 🪙` tip peeking out
   beside the popover. On desktop, the `Empty pot` tip sits next to the popover titled `Empty pot`, so it says the
   same thing twice. Fix: gate the tips with `@media (hover: hover) and (pointer: fine)`, and hide the tip on a tile
   whose details are open (`[aria-expanded="true"]`). This was there before this batch, but #101 makes pot taps
   common.
3. **The `go-link` hit area is 42px, not 44.** This spec (§3) assumed a 22px line plus 2×10px padding, but the
   line box is 20px. Use `button.go-link { padding-block: 11px; margin-block: -11px; }` everywhere: layout doesn't
   move, and the What I can build rows stay 66px.
4. **#56's "New" mark and fade-in. Decision: drop the fade-in, and keep "New" only for a tab that arrives unseen.**
   When the tutorial ends, the gift switches straight to 🌸 Flowers, selected, with the 🌻 gift packet picked and its
   card open. That's a strong enough arrival, so no "New" mark is needed there and no fade is needed (reduced motion
   has nothing to undo). But in the same moment, 🍓 Fruits usually arrives too (the pumpkin sale lifts coins past the
   strawberry's 34), and it gets no announcement. Put the existing `.new-mark` pill on a tab that arrives **while
   not shown**, and clear it when the tab is first opened. Small. The PM should scope it with the reveal work, and it
   isn't needed for this merge.
5. **#56 label inset (optional).** The label's word sits at the box edge, 14px left of where the selected tab
   puts it (18px on desktop), so "Veggies" shifts right when the tabs arrive. If KC notices, give the label the
   tab's inset (`padding-inline: 14px`, 18px on desktop). Otherwise leave it.
6. **#119 seed card Get row (on main).** At 390, a two-digit Generous line fits on one chip row
   (`🪙 35 · Generous` `🍯 4` `📖 4`), and only `in 20s` wraps. A three-digit line (a rose's `🪙 173 · Generous`)
   wraps 📖 to a second line that starts with `or`, which reads cleanly. On desktop the chips are 38px in a 359px
   column, so even a sunflower line wraps 📖. That's fine too. The one flaw is that the row label `Get` (and
   `Plant`, when the water chip wraps on a long mother's name) centres between the two lines. Align row labels to
   the first line (`align-self: start`, plus the chip's top offset). Small; it's seed-card clarity B's polish.

**The developer's calls:**
- **Setting a waiting pot down doesn't select it (toast with Undo only):** agree. Setting it down finishes the
  action. Opening a popover over the bed after it would be clutter, and Undo covers a mistake. The next tap on the
  pot plants it (with an herb picked) or opens its details, so the tap counts don't change.
- **Sell, Notes and Dig up close the pot's details:** agree. A ready plot's take does the same, the pot itself
  shows the new state, and Dig up's toast has Undo.
- **"The last herb planted" lasts for this visit only:** agree for now, since basil is the only herb. Revisit
  when a second herb arrives.
- **#56 "New" mark and fade-in:** see follow-up 4.

**Tap counts (as built):** clear a plot 2. Pick a full herb 2 (pot, then Sell). Plant into an empty pot with
another kind picked 2; with the herb picked 1. Move a pot 3. Next seed's cost and needs 1.

## Discussion
- 2026-12-10, artist: written from the PM's leans on #40 and #41 and D48. No real fork for KC. For the PM: record
  the D46 wording change (item 1) and confirm the greyed-sprite pushback (item 4).

## Decision
Pending (PM; KC can override).
