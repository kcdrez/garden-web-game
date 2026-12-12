// A bee's treat errand, as stored (bee task 2, D296): when it went, how long it takes and the find it will bring back (fixed
// at the start, so Undo can't reroll it). Stored as start + duration, read against `now`. A bee on an errand isn't home
// (bees.ts); once it's back its find waits on its card until taken, and doesn't hold the bee. Pure rules.

import type { PlantId } from './content';
import type { GameState } from './state';

/** What a bee brings back: some dew or nectar for its jar, or a wild seed. */
export type Find = { kind: 'dew' | 'nectar'; n: number } | { kind: 'seed'; plant: PlantId };

export interface Errand {
  startedAt: number;
  ms: number;
  find: Find;
}

/** When bee `bee`'s errand is up, or null when it has none. */
export const errandDoneAt = (s: GameState, bee: number): number | null => {
  const errand = s.errands?.[bee];
  return errand ? errand.startedAt + errand.ms : null;
};

/** When bee `bee`'s errand ends, or null when it isn't out on one at `now`. */
export const errandEndsAt = (s: GameState, bee: number, now: number): number | null => {
  const done = errandDoneAt(s, bee);
  return done !== null && now < done ? done : null;
};

/** The bees out on an errand at `now`. */
export const foragingBees = (s: GameState, now: number): number[] =>
  Object.keys(s.errands ?? {}).map(Number).filter((bee) => errandEndsAt(s, bee, now) !== null);

/** The find waiting for bee `bee` (its errand is up, not yet taken), or null. */
export const pendingFind = (s: GameState, bee: number, now: number): Find | null => {
  const errand = s.errands?.[bee];
  return errand && errandEndsAt(s, bee, now) === null ? errand.find : null;
};

/** The same game with bee `bee`'s errand gone. */
export function withoutErrand(s: GameState, bee: number): GameState {
  const { [bee]: _, ...errands } = s.errands ?? {};
  return { ...s, errands };
}
