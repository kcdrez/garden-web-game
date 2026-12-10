# Pot builds: the screens for D52 (pots M3 lite), and D49

**Question (developer, 2026-12-09):** the rules for D52 are built (branch
`worktree-agent-adca7b4d010ae718c`, `src/game/potBuilds.ts`, `src/game/loosePots.ts`). The screens
aren't specified: where a loose pot waits, what a ＋ corner shows with no pot waiting, the "What to
build" pot row, the builder chip while it makes a pot, a corner with a pot being made, how the
Herbs 1 gift is announced. D49 (the herb seed card drops the pot price) is built with them.

**KC's direction:** D52 ([open questions](../open-questions.md), best fit in
[pot time](../proposals/2026-12-11-pot-time.md)): the builder makes pots on the plot ladder, pot 1 is
a gift with 🌿 Herbs 1, loose pots wait by the bed, and "set down" / "pick up" replace move and
remove. D46: 👷 marks every button that books the builder. D45: the free builder chip opens "What to
build". D49: the seed card lists only what planting spends; a missing pot is a need line.

**Feel:** a pot is a small, solid thing you own. It's never lost, it waits beside the bed when it isn't
on a corner, and making one is the same 👷 job as clearing a plot, so nothing here is new to learn.
Every screen copies one that's already built.

**Mockups** (the real build with the new parts drawn over it; script
[pot-builds-render.cjs](mockups/pot-builds-render.cjs)). Phone first:
| | Phone 390×844 | Desktop 1440×900 |
|---|---|---|
| 1. The gift: 1 pot waiting, need line "set yours on a ＋" | [phone](mockups/pot-builds-1-waiting-phone.png) | [desktop](mockups/pot-builds-1-waiting-desktop.png) |
| 2. No pot waiting: a ＋ opens "Make a pot here" | [phone](mockups/pot-builds-2-details-phone.png) | [desktop](mockups/pot-builds-2-details-desktop.png) |
| 3. "What to build" with the pot row | [phone](mockups/pot-builds-3-what-to-build-phone.png) | [desktop](mockups/pot-builds-3-what-to-build-desktop.png) |
| 4. Making a pot: busy chip, the 🛠️ corner | [phone](mockups/pot-builds-4-making-phone.png) | [desktop](mockups/pot-builds-4-making-desktop.png) |

No new tokens: everything reuses `src/theme.css`. Widths are measured at 390px in the build's fonts.

---

## 1. Where a loose pot waits: the "pots waiting" chip, under the bed

**Changed from the suggestion:** under the bed's bottom edge, not above its top edge. On phones the top
edge is taken: the builder tag hangs there (right), the top row of ＋ corners straddles the rim, and the
bed starts 22px under the bar. The bottom is closer to the thumb and sits right above the Herbs tab
that the pot is for.

- **Shown only while you have a loose pot** (`loosePots > 0`). Both sizes: an in-flow row directly
  after `.bed` inside `section.garden` (the section's `--space-6` gap above and below), left-aligned with
  the bed's outer edge. On phones it pushes the dock down 60px (44 + 16) while it's there. On desktop
  the grass under the bed has room; on a window too short for it, the page scrolls only while a pot
  waits. Accepted: it's a short, rare state that one tap clears.
- **Look** (`.pot-wait`, a button): `--color-surface` bg, `--outline`, `--lift-sm`, `--radius-pill`,
  min height 44px (it is the tap target), padding 0 `--space-6` 0 `--space-3`, gap `--space-4`. Left: an
  **empty pot** drawn exactly like a bed pot, a `--icon-ui` (28px) circle in `--color-pot` with
  `--outline` (no glyph, `aria-hidden`). Then the words, `--text-md` 800, `--color-text`, no wrap:
  **`1 pot waiting`** (101px) / **`2 pots waiting`** (109px). Chip width about 160px.
- **States:** hover (pointer): `--color-surface-sunken` bg · pressed: the sticker press (§4) · focus:
  `--focus-ring` · never disabled (it only exists while there's a pot).
- **Arrival** (it mounts: the gift, or a pot you just picked up): a 4px `--color-primary-soft` halo
  (`box-shadow: var(--lift-sm), 0 0 0 4px var(--color-primary-soft)`) fading out over `--dur-pulse`
  (1.2s). Reduced motion: no halo. It appears in place; nothing slides.
- **While a pot waits, the ＋ corners show on every seed kind** (today they show only on the Herbs
  tab). Setting the pot down is the one thing to do with it, so its targets stay in view. With no pot
  waiting, ＋ corners go back to Herbs only.
- **Tap:** a callout under the chip (§4 Callout, 9s with the subline): title **`Set it on a ＋ corner`**,
  subline **`An herb in it helps the plots around it`**. Every ＋ that can take it glows once (the
  requirement glow: 4px `--color-primary-soft` halo, `--dur-pulse`). Nothing else changes.
- **Screen readers:** label "1 pot waiting by the bed. Set it on an empty corner." (plural: "2 pots
  waiting…"). No `aria-live`: the set-down toast and the chip's mount are enough.
- **Contrast:** words 14.6:1 on surface; the pot circle 3.5:1 on surface and its ink edge 14.6:1 (UI shape ≥3).

## 2. A ＋ corner

Three looks, set by the corner's state. The ＋ spot keeps today's size (38px desktop / 28px phone, 44px
hit area) and position.

| Corner | Look | Tap | `aria-label` / desktop `data-tip` |
|---|---|---|---|
| **A pot waits** | today's ＋: surface, 2px dashed `--color-primary`, primary ＋ | **sets it down at once** (no details, no confirmation), toast **`🪴 Pot set down`** + `↩ Undo` (the phone toast sits under the pot) | "Set down a pot here" / `Set down a pot` |
| **No pot waiting, an open plot beside it** | the **same** ＋ look (it now opens something, so it isn't dimmed any more) | opens **"Make a pot here"** (below). Short of coins or a busy builder still opens it: the button says why | "Make a pot here, 150 coins, uses the builder" / `Make a pot here · −150 🪙` |
| **Every plot beside it locked** | unchanged: `aria-disabled`, disabled-bg, border-strong, disabled-text | unchanged: `potNeedsPlotCallout` | unchanged: "No open plot beside it" |

`noLoosePotCallout` goes away (a ＋ with no pot waiting now opens details). With a pot waiting, the ＋
never offers a build; to make a second pot while one waits, use "What to build" (§3).

**"Make a pot here" details** (a copy of the clear-plot details, `ClearPlotDetails.tsx`; the same
popover, pointer and focus rules, anchored to the ＋):
- `DetailsHead`: face **🪴**, title **`Make a pot here`**, subline **`Then plant an herb in it`**.
- The cost box, reused as is (`ClearCostBox`): `Costs 150 🪙` · `you have 212`. Short of coins it's the
  warn box with the coin line and `38 more · sell a few harvests`.
- The builder row, as clear's: `👷 Builder` · **`5m`** (the next pot's `buildMs`).
- `BuildButton`, wide, verb **`Make pot`**, `data-action="build-pot"`, subline from `buildButtonWords`:
  `−150 🪙` / `Need 38 more 🪙` / `Builder busy · 12m`. Screen readers: "Make pot, uses the builder,
  −150 coins".
- **While it's open,** the plots this corner would help light up with today's `.touched` ring (the same
  as a selected pot), and the ＋ gets the selected outline (`.pot.selected`: 3px `--color-accent`, offset
  1px). It shows which plots a pot there helps, with no words.
- **Booking it** closes the details (as Clear plot does); the corner turns into the pot being made (§5)
  and the chip goes busy. No toast (a build can't be undone, D16; clear plot has none either).

## 3. "What to build": the pot row

- Added **last**, so rows never change places: Well, Hive, plot, **pot**. Shown when 🌿 Herbs 1 is
  studied, no pot is being made, and at least one corner is free with an open plot beside it. Shown even
  while a pot waits (making another is still a fair job).
- Link **`🪴 A pot`**, what **`one more for herbs`** (144px, fits beside the link at 390), right
  **`−150 🪙 · 5m`** or **`Need 38 more 🪙`** (the `short` look). Screen readers: "Go to a free corner,
  make a pot, 150 coins, 5 minutes" / "…, need 38 more coins".
- **It opens a corner** (the developer's first suggestion), the way 🪨 A plot opens the next plot:
  set the seed kind to Herbs (phone: the dock's Herbs tab; desktop: the kind only, the open place stays,
  as D47 asks), then open "Make a pot here" on **the free corner that touches the most open plots; ties
  go to the first in reading order** (top row first, left to right). The ＋ corners are showing by then,
  so a player who wants another corner taps it and the details move there in one tap.
- Taps: chip → `🪴 A pot` → `👷 Make pot` = **3**, like every job on the list.

## 4. The builder chip while it makes a pot

- Busy title **`Making a pot`** (99px; matches "Clearing a plot"). Subline `4m left`; phone tag `4m`.
  Screen readers: "Builder busy: Making a pot, 4m left."
- **Tap:** as clearing a plot does: scroll the corner into view and focus the pot being made (no popover).
- `builderJob` / `builderTarget` / `builderFreeInMs` gain the pot job (`{ kind: 'pot', corner, … }`),
  so every 👷 button's "Builder busy · 4m" counts it.

## 5. A corner with a pot being made

- Shown on **every seed kind** (like a placed pot), in place of the ＋. `.pot.making`: the pot's size
  and position, `--color-surface-sunken` bg, **2px dashed `--color-outline`** edge, no lift, glyph
  **🛠️** (the same mark as a plot being cleared) at the pot's glyph size. Dashed = "not there yet", as
  the free builder and later things are; 🛠️ says "being made" without colour. Contrast: ink edge on
  sunken 12.1:1.
- Not a button (like the plot being cleared): a `div` with `tabIndex={-1}` (so the chip can focus it),
  `role="img"`, `aria-label="Pot being made"`. The time isn't on the pot (no room at 28px); it's on the
  builder chip. Desktop hover adds `data-tip` `Making a pot · 4m left` (only adds, nothing is hover-only).
- Still: no hammer motion on the pot (the chip already taps 4 times when the build starts).
- **When it's done** it becomes an empty pot, as any pot set down. No toast.

## 6. The Herbs 1 gift: the chip only, no toast

Studies finish on a timer, usually while you're away, and nothing else announces a finished study; a
toast is the answer to a tap, and it would be gone before you looked. The chip's arrival halo (§1) and
the ＋ corners appearing on every tab do the announcing, and they stay until you act.
- Copy for the Almanac line (`content.ts`, `herbs1`'s unlock text): **`🪴 Your first herb pot and 🌿 basil`**
  (was "Herb pots and basil"). It says the pot comes with the study.

## 7. Pick up (the pot's details) and set down

- **Pick up** is a secondary button in the pot's details (D48; until D48 is built, in today's strip),
  words **`🪴 Pick up pot`**, subline **`waits by the bed`**; on a pot with an herb in it, the subline is
  **`digs up the basil first`** (the herb's name, lower case). No confirmation: it acts at once with an
  Undo toast.
- Toasts (both with `↩ Undo`): empty pot **`🪴 The pot waits by the bed`**; with an herb
  **`🪴 Basil dug up · the pot waits by the bed`**. The chip (§1) then appears with its halo.

## 8. D49: the herb seed card

- **Plant** shows the seed and the water only: drop the word "pot" and the `🪴 −150 🪙` chip
  (`recipe.ts`: `potCost` and the "plus a pot that costs" words go).
- **A need line** (D36's `.ledger-need`, coins and water lines first) only when no **empty** pot is on
  the bed. Not a link (a ＋ isn't a place):

  | Case | Need line (visible, 303px of room at 390) | Screen-reader sentence adds |
  |---|---|---|
  | A pot waits by the bed | **`Need an empty 🪴 pot · set yours on a ＋`** (about 265px) | "Short: need an empty pot; set the waiting one on an empty corner." |
  | No pot waits | **`Need an empty 🪴 pot · make one on a ＋`** (274px) | "Short: need an empty pot; the builder can make one on an empty corner." |
  | An empty pot is on the bed | none | — |

  "…on a ＋ corner" wraps to two lines at 390 (317 / 320px), so the line ends on the ＋, which is
  the mark you look for.
- The herb packet isn't "short" for a missing pot (no dashed look): it still selects, the card says
  what's missing. The desktop Seeds status stays `🌿 Basil · need a 🪴 pot`.

## Tap counts
- **The gift to a planted basil:** ＋ (set down, 1) → the empty pot (picks basil, D48, 2) → the pot
  again (plants, 3). Hidden to get there: nothing; the chip and the ＋ corners are in view.
- **Make a pot:** 2 taps on the Herbs tab (＋, `👷 Make pot`), 3 from anywhere else (Herbs tab or the
  builder chip, then ＋ / `🪴 A pot`, then `👷 Make pot`). Same as clearing a plot.
- **Move a pot:** pot → `🪴 Pick up pot` → ＋ = 3. No confirmations (all undoable).
- Hidden one tap away: the ＋ corners when no pot waits (Herbs tab only), a pot's price (the ＋
  details, the tip, "What to build").

## Also found (not part of this spec)
- **Phone: the builder tag covers the top-right ＋ corner** (corner 4: the tag is at y 56–90, the ＋ at
  y 74–102; its 44px hit area reaches y 100). Pre-existing, but it matters more now that every ＋ is a
  target. Fix if it bites in play: `--builder-tag-clear` 12 → 32px on phones (the bed moves down 20px).
  For the PM to call; I haven't changed it.
- Today's build shows `pot 🪴 −300 🪙` on the basil card with an empty pot on the bed (the ladder's
  price); §8 removes it.

## Spot-check (artist, 2026-12-09)
Build: commit `0ce3d1d` on `worktree-agent-adca7b4d010ae718c` (own dev server, port 5193), at 390×844
and 1440×900, plus 390 with reduced motion. Checked: the gift chip (1 and 2 pots), the chip's callout and
the ＋ glow, set down, "Make a pot here" (enough coins and short), "What to build" → `🪴 A pot`, booking
it, the busy chip and the 🛠️ corner, Pick up (empty and with basil), the D49 card, and the screens next
to a waiting strawberry (`−5 💧` tag) and Pip's voice bubble. It matches the spec and the mockups
closely: sizes, colours, words, tap counts (gift → set down 1 tap; make a pot 2 on Herbs, 3 from the
chip), the corner the pot row picks (the free corner touching the most open plots), and focus (keyboard
focus on the pot being made shows the focus ring).

**The developer's calls**
- Screen-reader label "2 pots waiting by the bed. Set one on an empty corner.": **accepted**, better
  than my "…". The spec's §1 now reads that way by this note.
- The ＋ glow still plays under reduced motion, only the chip's arrival halo is off: **accepted**. The
  glow is information (which corners take the pot), and a fading ring doesn't move anything. Follow-up
  for consistency: under reduced motion, use the global glow's reduced form (ring held, then off, no fade).
- `button.with-sub` for Pick up: **accepted**. Subline `--color-text-muted` 6.2:1 on surface, 5.1:1 on
  the hover sunken bg. I'll add it to the style guide's buttons as "secondary with a subline".
- Desktop: the ＋ tip can show while "Make a pot here" is open: **accepted** (a hover extra on another
  corner; nothing is hidden behind it). But see must-fix 1.
- Pick up stays in the strip until D48: **accepted**.

**Must-fix before merge**
1. **Desktop: the left column's ＋ tips are cut off.** `[data-tip]` tips hang right-aligned under their
   element, so a corner in column 0 (x 77–115 at 1440) pushes `Make a pot here · −150 🪙` off the left
   edge of the screen ("t here · −150 🪙" is all you see). The old tip had the same flaw, but every
   Herbs-tab visit now shows a price there. Fix: for `.pot-spot` in corner column 0, anchor the tip
   `left: 0; right: auto` (or `data-tip-side="start"`). One CSS rule.

That's the only one. Everything else is a follow-up.

**Follow-up**
- **Phone: a pot on a top corner covers a friend's corner pill.** Pip's `🌸 Ready` pill (accent, right
  side) and the graduate pill (left side) sit at the tile's top edge; at 89px tiles a pot on either top
  corner sits on the pill (the basil at corner 6 covers the end of "Ready"). Pre-existing (pots could
  already go there), but the gift makes pots common. Desktop is fine (wider tiles). For the PM: move
  the pills inward (`--space-6` from the edge) on phones, or drop them below the rim.
- **＋ corners now show on every tab while a pot waits,** so they touch the `✓ Ready` pills on veggie
  tiles too (1–4px at 390 and 1440). Not covering words; same fix as above.
- **Pot strip:** `Dig up` and `✕` are 34px tall beside the 49px Pick up (under the 44px target, and the
  row looks uneven). Pre-existing; D48's pot popover replaces the strip, so fix it there.
- **Builder chip tap → pot being made:** on touch it scrolls there but nothing marks it (focus ring is
  keyboard-only, correctly). `revealLater(..., glow = true)` would make it glow once, as links do (#51).
  Applies to the plot being cleared too.
- **Phone builder tag** reads `4m 59s` under 5 minutes and grows to ~90px, covering more of the
  top-right ＋ (see "Also found"). Pre-existing in `builderWords`' short form; spec says `4m`.
- Style guide: add the `.pot-wait` chip, `.pot.making` and the with-sub button to the components list
  (I'll do it with the next guide pass).

Fit with main: the `−5 💧` fruit tag and the waiting-pot chip don't collide; Pip's voice bubble popover
fits with the ＋ corners round it on both sizes; the pick-up toast wraps to 2 lines at 390 and sits at the
bottom (the pot it would anchor to is gone), which is fine.

## Discussion
- Rejected for the waiting spot: **above the bed's top edge** (the developer's suggestion; collides
  with the builder tag and the top ＋ row on phones); **inside the Herbs tray** (not "by the bed", and
  hidden on the other kinds, so a picked-up pot would vanish from view).
- Rejected: a short-of-coins look on the ＋ (at 28px it's hard to tell from the dimmed "no open plot"
  look, and the details already say "Need 38 more 🪙"); a progress ring on the pot being made (the chip
  carries the time; one less moving part).
- Kept from the developer: one tap plus Undo to set a pot down; the corner choice for the pot row;
  "Making a pot".

## Decision
Spec under D52 (KC, approved) and D49 (PM). The choices above are the artist's calls; KC or the PM can
override. 2026-12-09.
