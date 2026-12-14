# Spot-check: bubble + dock (D285), zones part 1, bee batch 2, new copy

**Date:** 2026-12-12 · **Author:** Arthur · **Builds:** d7619bf (bubble/dock), eb1ac00 (zones), e37010d (bees), 02fca93 (copy), working tree at 864ce1c · **Checked:** meadow-bloom-dev on :5195, 1280x900 and 390x844, fresh save: elder seed -> name -> bloom -> Move -> select. Screenshots stayed in scratch.

## Works as specified
- **Bubble lingers ~5 s:** after the card closes `.spot-bubble.linger` stays at opacity 1 until ~4.5 s, gone by 5.2 s (BUBBLE_LINGER_MS). Esc removes the card and bubble together. Reduced-motion rule exists.
- **Zones:** titled Nursery over Garden, "🌸 Ready: move" pill on the waiting card, "🌸 Move to Garden" button, 12 dashed spots (8 empty + 4 filled after one move), 3 columns, also on phone. Summary chip reads "1 to move".
- **Bee pop-over:** Pip's name tag shows in the hive chip (`.hive-bee-name`); pop-over has name, status, knack, voice line, close; opens beside the chip on desktop, under it on phone, no clipping.

## Off against the style guide (fix list for Devin)
1. **Two tails on the bubble (must-fix).** `.voice-lines > .voice:first-child::before/::after` (details.css:102-106) draws the card's up-pointing tail, and `.spot-bubble::after` (meadow.css:421) adds the down tail. Add `.spot-bubble .voice::before, .spot-bubble .voice::after { display: none; }` for the up tail; keep the down tail (the plant is below). Also the down tail only has the rose fill, no surface-colour inner triangle, so it looks heavier than the card's.
2. **Bubble tail misses the plant in columns 1 and 3 (must-fix).** meadow.css:425-428 pins the bubble to the cell's edge with the tail at 32 px, but the plant sits at the cell centre (cells are ~400 px wide on desktop), so the tail points at empty grass. Keep the bubble centred on all columns at desktop (drop the `nth-child` overrides above 600 px; keep edge-pinning only on phone, where cells are ~100 px).
3. **Bubble covers the row above (must-fix).** `bottom: calc(100% - var(--space-5))` overlaps the elders' "Old Rowan" tag and mark text when the friend is in row 2 (desktop and phone). Raise it to `bottom: 100%` plus a `--space-1` gap, or flip below (the guide says flip when there is no room) for row 2+. Add `margin-top`/row gap on `.meadow-spots` if the bubble then needs room (row gap is 10 px now).
4. **Elder mark is a fragment.** `ELDER_MARK = 'The gardener’s'` (firstFriend/labels.ts:82) reads as an unfinished sentence under every elder. Needs a noun ("The gardener’s pick"? Desireé/KC to word it) or drop it now the bubble/card names them. Not a blocker; copy decision.
5. **Zone titles disagree.** Nursery title is muted brown on cream (`.zone-title`, meadow.css:469) while Garden is dark ink on green (meadow.css:470): same level, two looks. Use `--color-text` for both. Both also render at 32 px display size, not the `--text-sm` that meadow.css:469 sets (the `h2` rule wins somewhere); at 32 px "Garden" over the fence is heavy. Suggest `--text-lg`, same weight.
6. **Nursery is not visibly a "place".** It sits on bare page cream with no panel, while the Garden has the fence and grass. A soft `--color-surface` panel with `--border-hair` and `--radius-lg` around the Nursery band would make the two zones read as a pair. Small CSS only, optional until KC plays it.
7. **Desktop card overlays the third Garden column** (at 1280 the card covers column 3 and hides Old Yew). usePanClear only pans for the picked friend; fine, but check a friend in column 3 pans clear (not verified: picked friend was column 1).
8. **Phone: undo toast and the Dev chip sit over the Garden rows** (toast overlays the bottom spots; Dev chip over the right column). Dev chip is dev-only; toast placement is the existing rule, so no action.

## Not checked
Pest/dew copy in-flow (no pest appeared in fresh runs; use the dev lean/Next stage in a longer run), pan-clear for column 3, Esc/empty-tap deselect on phone.
