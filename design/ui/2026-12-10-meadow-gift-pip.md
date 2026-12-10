# Meadow gift pip on the place rail (KC #39)

**Date:** 2026-12-10 · **Owner:** UI designer · **Size:** small (one entry's markup + ~10 lines of CSS)

## The question
KC (#39, [L3 feedback](2026-12-09-kc-feedback-l3.md), batch 4):

> when gifts are available on the meadow, and the well is selected, the small gifts pip is
> overlapping with the well. it also feels like the gifts are part of the well. so some ui design
> needs to happen here.

**Goal:** the gift count clearly belongs to the Meadow, never overlaps a neighbour (selected or
not), and stays readable on a phone. Keep it small.

## What's built (reproduced 2026-12-10, dev server, 3 ripe gifts)
The Meadow entry gets `🎁 N` as an absolutely positioned accent pill at `top: -9px; right: -7px`
(`.place-badge`, `src/style.css`), i.e. hung *outside* the entry's corner.

- **Desktop (≥1200px, column rail):** unselected entries have no edge, so the pill floats in the
  gap and lands on the **bottom outline of the Well** directly above. With the Well selected
  (outlined, lifted) it sits on that outline and reads as the Well's.
  [meadow-pip-before-desktop.png](mockups/meadow-pip-before-desktop.png)
- **Phone (<1200px, 2×2 grid):** the Meadow is top-right, so the pill hangs off the card *and* the
  screen's right edge (on a 390 phone it's 2px from the edge). It doesn't hit the Well here, but it
  still floats outside the entry. [meadow-pip-before-phone.png](mockups/meadow-pip-before-phone.png)
- Also: the button's accessible name reads "Meadow 3 of 3 drink 🎁 3"; the emoji has no label, so a
  screen reader doesn't hear "gifts".

The root cause is the same in both: the pill lives outside the thing it describes. Every option
below moves it **inside the Meadow entry**, so it can't overlap anything at any width.

Mockup page: [meadow-pip-options.html](mockups/meadow-pip-options.html) (`?opt=now|a|b|c` for
one phone view). Each shows Well selected with 3 gifts, and Meadow selected with 12 (the widest).

## Options

### A · Gift chip in the status line (recommended)
When gifts are ripe, the Meadow's status line ("3 of 3 drink") becomes a small sunflower chip
**"🎁 3 ready"**: the same ripe-gift chip as on a mother's tile, shrunk to 22px.

- Phone: [meadow-pip-a-phone.png](mockups/meadow-pip-a-phone.png) · Desktop: [meadow-pip-desktop.png](mockups/meadow-pip-desktop.png) (top right)
- **Pros:** sits under the word "Meadow", so it can't be read as anyone else's; can't overlap at any
  width; the biggest, clearest read of the three (14px gift + 12px words); links the rail to the
  chip the player then taps on the tile. Fits "12 ready" in the 96px text column with room to spare.
- **Cons:** while gifts are ripe the rail hides "3 of 3 drink". That's fine: the same count is on the
  Well's line and at the top of the Meadow panel, and "go collect" is what matters now.
- **Taps:** unchanged. 1 tap to the Meadow, 1 per gift (or Collect all, if built). Nothing added.

### B · Badge on the Meadow icon
A small `🎁3` pill pinned to the top-right of the 💛 circle, app-icon style. Status line unchanged.

- Phone: [meadow-pip-b-phone.png](mockups/meadow-pip-b-phone.png) · Desktop: board, bottom left
- **Pros:** familiar "notification on an app icon" pattern; keeps the drink count; tiny change.
- **Cons:** the smallest read (11px gift, 12px number), and it covers part of the 💛. It sits on the
  icon's edge, so it's tight against "Meadow" on the phone (2px). Still a badge "on" something,
  which is the shape that caused the confusion.

### C · Ready ring + honey words
The Meadow icon gets the **ready ring** (3px sunflower + 2px ink, as on a ripe mother tile) and the
status line reads "🎁 3 ready" in honey text (`--color-accent-text`).

- Phone: [meadow-pip-c-phone.png](mockups/meadow-pip-c-phone.png) · Desktop: board, bottom right
- **Pros:** reuses the game's one "something is ready" signal; calm, no new pill; reads with
  colour off (ring + words).
- **Cons:** quieter than A; honey text on primary-soft is 5.0:1 (passes, but the softest of the
  three). The ring on a 48px icon looks a bit like the selected/focus state at a glance.

## Recommendation
**A.** It fixes the cause (the count lives inside the Meadow's own text, under its name), reads best
on a phone, and reuses a chip players already know from the mother tiles. C is a fine calmer
fallback; B keeps too much of the "badge on something" shape KC reacted to.

### Spec for A (for the style guide once approved)
- Markup: when `ripe > 0`, render the status slot as
  `<span class="place-status place-gifts"><span aria-hidden="true">🎁</span> 3 ready</span>`
  with visually hidden text or an `aria-label` that reads "3 gifts ready". Drop the absolute
  `.place-badge`.
- Chip: height 22px, `--radius-pill`, `--border-hair` ink edge, `--color-accent` fill,
  `--color-text` text, `--text-xs` 800, tabular numbers, padding `0 var(--space-3) 0 var(--space-2)`,
  gift glyph 14px, `margin-top: 2px`, `justify-self: start`.
- Same on phone and desktop; selected or not (ink edge carries it on primary-soft and surface).
- Contrast: text on accent 8.5:1; the chip's ink edge vs surface / primary-soft / sunken ≥12:1.
- Motion: none new. (If anything, the chip pops in with the existing 160ms `--ease-out` badge pop;
  instant under reduced motion.)
- Other places that get a count later (e.g. honey ready at the Hive) use the same slot and chip.

## Discussion
- The phone mockup is a static copy of the rail CSS on grass; the in-app phone view has the 🛠 Dev
  toggle sitting over the Almanac entry (dev-only, not part of #39).

## Decision
**A, the gift chip in the status line (KC, 2026-12-10).**
