# Bugs

The tester adds bugs under **New** (impact, frequency, steps). The PM triages: priority (Now / Next session / Stretch / Won't fix, with the reason) and who fixes it, then moves it to **Fixed** once verified. Started 2026-12-11.

## New

## Triaged
- **#41 (KC, 2026-12-11) Clear-plot build tile: the timer sits right under the bar.** `.plot.locked` defines 2 grid rows; the building tile has 3 children, so the time lands in an implicit row with no gap. Impact: low (looks cramped). Frequency: every plot build. **Now**, developer.
- **#54 (KC, 2026-12-11) The "well needs more 💧" callout vanishes before it can be read.** Two lines and a ticking time in 3s (`--dur-callout`; `useCallout.ts` hardcodes 3000). Impact: medium (the player misses why planting failed). Frequency: every water-short plant tap. **Now**, UI designer (duration), developer.
- **#47 (KC, 2026-12-11) Popover pointer shows tiny ink stubs.** Likely the rotated square's two borders poking past the popover's outline. Impact: low (nit). Frequency: every popover. **Next session**, developer.

- **#57 + #59 (KC, 2026-12-11) Ready plot: plant rides high, coin pill sits lower than the plant pill on an empty plot.** The ready tile keeps the three-row grid (`1fr 22px 32px`, `src/style.css:183`) with an empty name row (`src/ui/garden/ReadyPlot.tsx:31`); the empty plot uses `1fr auto` (`src/style.css:204`). The pill moves 22px (18px phone) between empty and ready. Impact: low-medium (the core tap looks off, every harvest). Frequency: every ready plot. **Now**, UI designer (one anatomy), developer.
- **#60 (KC, 2026-12-11) A ready strawberry can't be dug up.** A ready fruit with one use is picked by the tap (`src/ui/garden/ReadyPlot.tsx:19-23`, `oneTapUse` in `src/game/harvestChoices.ts:36`), so its details with Dig up (`ReadyDetails.tsx:47`) never open. Dig up does show while it regrows (`GrowingDetails.tsx:30`), but nothing points there. Impact: medium (a fruit seems to hold its plot forever). Frequency: every fruit, always. **Next session**, UI designer (how it's found, D38), developer.
- **#61 (KC, 2026-12-11) "The second fruit" vanishes past 268 🪙.** It's the potato "next" packet (seed 268). `nextSeed` picks across all kinds (`src/game/seedReveal.ts:30-33`) and `SeedBar` draws it in any tab (`src/ui/garden/SeedBar.tsx:20,30`), so it sits on the Fruits tab; at 268 it's revealed into Veggies and no next seed is left. Impact: medium (looks like losing a seed). Frequency: every game that opens the Fruits tab between 68 🪙 (strawberry appears) and 267 🪙. **Now**, developer (D39).

## Fixed
