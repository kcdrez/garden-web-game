// The seed tray's tabs (D165): one per kind with seeds to show, then the hybrids' own tab once you have one. A tab is
// where a seed is found, not what it does: a hybrid keeps its rule kind (the Hive, harvest and pots read that).
// Pure rules: no browser code.

import { PLANTS, isHybrid, type PlantId, type PlantKind } from './content';
import { linesWithSeeds } from './lineSeeds';
import { seenKinds, seenSeeds } from './seedReveal';
import type { GameState } from './state';

/** A seed tab: a kind's, or the hybrids' (after the kind tabs). */
export type SeedTab = PlantKind | 'hybrids';

/** The tab a plant's seeds sit in. */
export const tabOf = (id: PlantId): SeedTab => (isHybrid(id) ? 'hybrids' : PLANTS[id].kind);

/** The tab's kind, or null for the hybrids' tab (it has no kind of its own). */
export const tabKind = (tab: SeedTab): PlantKind | null => (tab === 'hybrids' ? null : tab);

/** Do you have a hybrid to show: one met in your seeds, a seedling of one, or a line of one with seeds? */
export function hasHybrid(s: GameState): boolean {
  const lines = linesWithSeeds(s).map((i) => s.mothers![i].plant);
  return [...seenSeeds(s), ...s.seedlings.map((sd) => sd.plant), ...lines].some(isHybrid);
}

/** The tabs to show, in order: the kinds with seeds, then Hybrids once you have one. */
export const seenTabs = (s: GameState): SeedTab[] => [...seenKinds(s), ...(hasHybrid(s) ? (['hybrids'] as const) : [])];

/** The seeds you've met in this tab, in list order. */
export const seenSeedsIn = (s: GameState, tab: SeedTab): PlantId[] => seenSeeds(s).filter((id) => tabOf(id) === tab);
