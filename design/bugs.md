# Bugs

The tester adds bugs under **New** (impact, frequency, steps). The PM triages: priority (Now / Next session / Stretch / Won't fix, with the reason) and who fixes it, then moves it to **Fixed** once verified. Started 2026-12-11.

## New

## Triaged
- **#41 (KC, 2026-12-11) Clear-plot build tile: the timer sits right under the bar.** `.plot.locked` defines 2 grid rows; the building tile has 3 children, so the time lands in an implicit row with no gap. Impact: low (looks cramped). Frequency: every plot build. **Now**, developer.
- **#54 (KC, 2026-12-11) The "well needs more 💧" callout vanishes before it can be read.** Two lines and a ticking time in 3s (`--dur-callout`; `useCallout.ts` hardcodes 3000). Impact: medium (the player misses why planting failed). Frequency: every water-short plant tap. **Now**, UI designer (duration), developer.
- **#47 (KC, 2026-12-11) Popover pointer shows tiny ink stubs.** Likely the rotated square's two borders poking past the popover's outline. Impact: low (nit). Frequency: every popover. **Next session**, developer.

## Fixed
