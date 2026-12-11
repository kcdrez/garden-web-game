// Calling the bee back (D213, batch A2-1): a cancelled pollination never happened. Any time before the seed is ready,
// the seed is gone unseen, both partners are free at once, its bee's ladder rung and the total pairings count go back
// one (a bee that has come stays, bees.ts) with the rest it would have taken after it (beeRest.ts), and an elder's own
// seed goes back to the gardener: the first choice's seed returns to the choice (the only elder's seed a bee carries
// now; D243's gifts arrive opened). Pure rules: `now` comes in as an argument.

import type { Gardener } from './elderSeeds';
import { changeMothers, type Mother } from './mothers';
import { changeBee } from './bees';
import { withoutRest } from './beeRest';
import { closeSpot, spotAt } from './nursery';
import { withParents } from './pairing';
import { settle } from './settle';
import type { GameState, Result } from './state';

/** A parent the bee leaves early: no longer pairing (their gift clock resumes from now). */
function freed(m: Mother): Mother {
  const { pairing: _, ...rest } = m;
  return rest;
}

/** The gardener once `elder`'s own seed is called back: not given (the first choice again). */
const ungiven = (g: Gardener, elder: number): Gardener => ({ ...g, given: g.given.filter((i) => i !== elder) });

/** The game after the pairing of `parents` is called back, for the gardener: changed only for an elder's own seed. */
function gardenerAfter(s: GameState, [a, b]: [number, number]): GameState {
  const g = s.gardener;
  return g && a === b && g.given.includes(a) ? { ...s, gardener: ungiven(g, a) } : s;
}

/** Call the bee back from nursery spot `spot`: refused unless a bee is pollinating there (a ready seed is the player's). */
export function callBeeBack(state: GameState, spot: number, now: number): Result {
  const s = settle(state, now);
  const clearing = spotAt(s, spot).clearing;
  if (clearing?.stage !== 'pairing') return { ok: false, error: 'No bee there' };
  const { parents } = clearing.seedling;
  const emptied = withoutRest(changeBee(closeSpot(s, spot), clearing.bee, (n) => Math.max(0, n - 1)), clearing.bee);
  const undone = gardenerAfter({ ...emptied, pairings: Math.max(0, (s.pairings ?? 0) - 1) }, parents);
  return { ok: true, state: changeMothers(undone, now, withParents(s.mothers!, parents, freed)) };
}
