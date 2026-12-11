import { giftStatus } from '../../game/gifts';
import { tileStatus } from '../../game/plots';
import type { GameState } from '../../game/state';
import { SHOWS } from '../../mode';

/** Does this plot show a pip that's ready for you: `✓ Ready` (a plant to harvest) or `✓ Gift` (a kept plant's ripe gift)? */
function readyForYou(s: GameState, plot: number, now: number): boolean {
  const friend = s.plots[plot]?.friend;
  if (friend) return SHOWS.gifts && giftStatus(s, friend, now).kind === 'ripe';
  return tileStatus(s, plot, now).kind === 'ready';
}

/** How many `✓ Ready` and `✓ Gift` pips are on the bed (the Garden tab's badge while you're away, D120). */
export const bedReadyCount = (s: GameState, now: number): number => s.plots.filter((_, i) => readyForYou(s, i, now)).length;
