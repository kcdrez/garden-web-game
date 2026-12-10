// Seeds appear as you reach them (early-game rails 1B, KC 2026-12-09): a starting seed shows once
// you've first had the coins for it (and a well that holds its water), then stays. A seed research
// opens shows as soon as the research is done, short or not (D43). One "next" seed shows dimmed as
// a goal. Pure rules: no browser code.

import { PLANTS, PLANT_IDS, WELL_LEVELS, isHybrid, kindOffered, type PlantId, type PlantKind } from './content';
import { seedUnlocked } from './seeds';
import type { GameState } from './state';

/** Could you get this seed right now: you own one, or it's unlocked, affordable and fits the well. */
function inReach(s: GameState, id: PlantId): boolean {
  if (s.seeds[id] > 0) return true;
  const def = PLANTS[id];
  return seedUnlocked(s, id) && s.coins >= def.seedPrice && def.waterCost <= WELL_LEVELS[s.well.level].capacity;
}

/** Research you've finished opened this seed (D43: it shows at once, even when you're short). */
const openedByResearch = (s: GameState, id: PlantId): boolean => PLANTS[id].unlock !== 'start' && seedUnlocked(s, id);

/** Remember every seed now in reach or opened by research (they stay shown). The same object if none is new. */
export function revealSeeds(s: GameState): GameState {
  const fresh = PLANT_IDS.filter((id) => !s.seedsSeen.includes(id) && (inReach(s, id) || openedByResearch(s, id)));
  return fresh.length ? { ...s, seedsSeen: [...s.seedsSeen, ...fresh] } : s;
}

/** The seeds you've met whose kind is offered (herbs are off, D167), in list order (optionally one kind). */
export const seenSeeds = (s: GameState, kind?: PlantKind): PlantId[] =>
  PLANT_IDS.filter((id) => s.seedsSeen.includes(id) && kindOffered(PLANTS[id].kind) && (!kind || PLANTS[id].kind === kind));

/** The kinds that have a seed to show, in list order (hybrids have their own tab, D165, so they don't count). */
export const seenKinds = (s: GameState): PlantKind[] =>
  [...new Set(seenSeeds(s).filter((id) => !isHybrid(id)).map((id) => PLANTS[id].kind))];

/** The one "next" seed: the cheapest unlocked one you haven't met (ties in list order), or null. */
export function nextSeed(s: GameState): PlantId | null {
  const waiting = PLANT_IDS.filter((id) => !s.seedsSeen.includes(id) && seedUnlocked(s, id));
  return waiting.sort((a, b) => PLANTS[a].seedPrice - PLANTS[b].seedPrice)[0] ?? null;
}

/** The "next" seed as this kind's tab shows it: only in its own kind's tab (D39), else null. */
export function nextSeedIn(s: GameState, kind: PlantKind): PlantId | null {
  const next = nextSeed(s);
  return next && PLANTS[next].kind === kind ? next : null;
}
