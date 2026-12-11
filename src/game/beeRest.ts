// A bee's rest (D247, the bloom core): after each flight a bee rests at the hive for its rest ladder's step, by the
// flights it carried before (none for its first three there), so the wait sits on the hive, not on friends. A resting
// bee isn't home (bees.ts). Stored as start + duration, from the flight's end, and read against `now`. Calling the bee
// back undoes the flight, and its rest with it (callBeeBack.ts). Pure rules.

import { ladderStep, type PairingLadder } from './pairingLadder';
import type { GameState } from './state';

/** A bee's rest: from when its flight ends, for how long. */
export interface BeeRest {
  from: number;
  ms: number;
}

/** How long a bee rests after a flight, having carried `flown` before it: the build's rest ladder's step, or none. */
export const restAfter = (ladder: PairingLadder | undefined, flown: number): number => (ladder ? ladderStep(ladder, flown) : 0);

/** The same game with bee `bee`'s rest gone. */
export function withoutRest(s: GameState, bee: number): GameState {
  const { [bee]: _, ...rests } = s.beeRests ?? {};
  return { ...s, beeRests: rests };
}

/** The same game with bee `bee` resting `ms` from `from` (a rest of 0 is none). */
export function withRest(s: GameState, bee: number, from: number, ms: number): GameState {
  const rested = withoutRest(s, bee);
  return ms > 0 ? { ...rested, beeRests: { ...rested.beeRests, [bee]: { from, ms } } } : rested;
}

/** When bee `bee`'s rest ends, or null when it isn't resting at `now`. */
export function restEndsAt(s: GameState, bee: number, now: number): number | null {
  const rest = s.beeRests?.[bee];
  return rest && rest.from <= now && now < rest.from + rest.ms ? rest.from + rest.ms : null;
}

/** The bees resting at `now`. */
export const restingBees = (s: GameState, now: number): number[] =>
  Object.keys(s.beeRests ?? {}).map(Number).filter((bee) => restEndsAt(s, bee, now) !== null);

/** When the first resting bee comes home, or null when none is resting. */
export function nextBeeHomeAt(s: GameState, now: number): number | null {
  const ends = restingBees(s, now).map((bee) => restEndsAt(s, bee, now)!);
  return ends.length ? Math.min(...ends) : null;
}
