# Spot-check: D29 slice 1 as built (going to seed, the Almanac's two Bees rows)

**Date:** 2026-12-10 · **By:** artist · **For:** developer, PM · **Build:** commits 0215292 (step 2) and 354c25c (step 4)
**Against:** [seed head spec, option A](2026-12-10-seed-head.md), [build plan](../plans/2026-12-10-d29-slice-1-build.md)
(O1, O3), style guide §4 "Plot, seeding", "Almanac chapter row", §6 motion.
**Looked at:** the developer's phone (390) and desktop (1440) screenshots, plus my own frame-by-frame drift captures
(animations paused with `getAnimations()` at 0 / 150 / 300 / 500 / 700 ms, the built CSS and the fix below injected)
and an Almanac mock with the fixes below injected. Step 5 (Boxes) not checked yet.

## Must-fix

### M1. The seed drift: the puff vanishes before its seeds leave it (`src/style.css`, "Going to seed" block)
What happens: the parent, the pill **and the puff** fade in `--dur-slow` (260ms), and the seed keyframes fade opacity
across the whole trip under `--ease-out`, so by ~300ms the dots are ~20% opaque. For most of the 900ms the tile is
an empty brown square labelled `Sunflower` with a few faint specks above its corner. That's the "subtle" the
developer flagged, and it never reads as "the seeds blew off the puff".
Fix (checked in frames; the seeds visibly leave a puff that then empties, at 390 and 1440):
```css
/* replace the one rule that fades all three */
.plot.seeding.leaving :is(.seed-parent, .seed-result) { animation: fade-out var(--dur-slow) var(--ease-out) both; }
.plot.seeding.leaving .seed-puff { animation: fade-out var(--dur-seed-drift) ease-in both; }
/* replace the keyframes: opaque for the first 55% of the trip, then fade */
@keyframes seed-drift {
  0% { opacity: 1; transform: none; }
  55% { opacity: 1; }
  100% { opacity: 0; transform: translate(var(--dx), -30px); }
}
```
The reduced-motion block already sets `.seed-puff` to `animation: none` inside its `:is(...)`; keep that selector
covering `.seed-puff` (it does, as `:is(.seed-parent, .seed-result, .seed-puff)`).

### M2. Rich comb's result line is player maths (`src/ui/panels/labels.ts`, `knobResultText`)
`🌻 Sunflower makes 3 → 3.04 🍯 on average · 22m` shows a decimal no counter ever shows and asks the player to
think in averages. B2 keeps the fraction in the bank (D130: levels 2–13 change no flower's label), so the line should
name what the level changes, not a per-flower number:
- **Level 0 → 1** (whole numbers change): unchanged, `🌻 Sunflower makes 2 → 3 🍯 · 15m`.
- **Level 1 → 14**: `🍯 Honey from every flower: +50% → +52% · 22m` (the knob's own `richComb` percents from
  `BEE_KNOB_LEVELS`, whole numbers; last step `+74% → +75%`).
- Drop `honeyText` and the `on average` branch. Never a decimal in this line.
Leading with 🍯 also fixes the 1440 wrap (`3.04` / `🍯 on average` split around the icon). Update the
`labels.test.ts` expectations to these strings.

### M3. The two 🐝 rows have no Bees heading (`src/ui/panels/ResearchTab.tsx`, `AlmanacRow.tsx`, `src/style.css`)
Two identical 🐝 rows read as a duplicate. Group them (checked at 390 and 1440 in a mock):
- In `ResearchTab`, before the first knob line: `<h3 className="almanac-group"><span className="ic" aria-hidden="true">🐝</span> Bees</h3>`.
- CSS: `.almanac-group { margin: var(--space-4) 0 0; font-size: var(--text-lg); font-weight: 800; line-height: var(--leading-icon); }`
  and `.row.knob { padding-left: var(--space-6); }` (add `knob` to the row's `cls` for knob lines).
- Knob row titles drop their emoji: `Busy wings` `Lv 2`, `Rich comb` `Lv 1` (in `AlmanacRow`, skip the `.ic` span
  for a knob). `KNOBS[...].emoji` stays 🐝 for the researcher chip (`🐝 Busy wings 3`) and `researchName`.
- The glow for chapter `bees` still lands on both rows; fine.

## Follow-up (not blocking)
- **F1. Drift dots on desktop** are 8px on a ~150px tile; with M1 they read, but 10px at ≥760px
  (`.seed-drift i { width: 10px; height: 10px; }` in the ≥760 media query) would match the tile's scale. Try after M1.
- **F2. Icon orphans in wrapped lines** (generic, `IconText`): a number and the icon after it can split across lines
  (`3.04` / `🍯`). M2 removes this case; a general fix (keep `<number> <emoji>` together with `.nowrap`) is a later
  cleanup, not this slice.
- **F3. The tile's name line during the drift** stays `Sunflower` with the bar gone; with M1 the puff carries the
  moment, so it's fine. Revisit only if it looks odd on the phone preview.

## Fine as built
- **The button and its New line:** `🪻 Lavender · 4m` / `goes to seed · gives up this harvest`, one line at 390, the
  dashed accent look; `The bees have been busy. Let it go to seed for 🪻 lavender.` Matches the spec.
- **New pill on the button's top edge (`top: -17px`):** the same offset as the take buttons' New
  (`.take-buttons button > .new-mark`), so the popover's New marks are one family. Keep.
- **The packet's `New` top-right:** right call, the keep 💛 owns the top-left; the 7px overhang still clears the next
  packet (10px tray gap). Recorded in §4 "Plot, seeding".
- **The seeding tile** at 0 / 50 / 99%: bowed parent, puff swelling, `→ 🪻` pill clear of the neighbour's `−25` tag
  above; striped bar and time; the details sheet (`Going to seed`, `🪻 Lavender in 2m`, Dig up). Desktop the same.
- **The start toast** `🌻 Sunflower is going to seed for 🪻 lavender` + Undo: clear and in house style (both plants
  shown, result last). Not in my spec; fine as written, stays `[PLACEHOLDER: copy, names last]` for KC.
- **The done toast** under the plot on the phone (toast B placement) and its copy, as specced.
- **Reduced motion:** no drift, a crossfade to the empty plot; toast and packet New carry it.

## Style guide (applied)
§4 "Plot, seeding" (drift timing per M1, the start toast), §4 "Almanac chapter row" (the Bees group per M2/M3),
§5 icon table (Bees knobs: no row icon, 🌻 / 🍯 result lines), §6 motion row "Seed head done, live".
