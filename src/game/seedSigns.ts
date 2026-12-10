// The "More …" sign at the end of a seed tab (D164, amends D163): which tabs have one, and the one next seed-track kind
// its card names. Pure rules: no browser code.

import { PLANTS, RELATIVES, SIGN_KINDS, type PlantId, type PlantKind } from './content';
import type { GameState } from './state';

/** Does this kind's tab end with a sign? */
export const hasSign = (kind: PlantKind): boolean => SIGN_KINDS.includes(kind);

/** A going-to-seed child not learned yet whose parent is already in your seeds (D163 item 1). */
const nextCandidate = (s: GameState, parent: PlantId, child: PlantId): boolean =>
  s.seedsSeen.includes(parent) && !s.seedsSeen.includes(child) && !s.relatives.includes(child);

/**
 * The next kind going to seed brings, as this tab's sign names it (D163, D164), or null: the first candidate of this
 * kind in RELATIVES' authored order (🪻 lavender, then 🍀 clover), so never more than one. It shows before Soil 2 opens
 * going to seed. Research-locked kinds, hybrids and two-steps-away kinds never show.
 */
export function nextRelative(s: GameState, kind: PlantKind): PlantId | null {
  for (const [parent, rel] of Object.entries(RELATIVES) as [PlantId, { child: PlantId }][]) {
    if (PLANTS[rel.child].kind === kind && nextCandidate(s, parent, rel.child)) return rel.child;
  }
  return null;
}
