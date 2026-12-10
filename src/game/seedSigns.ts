// The "More …" sign at the end of a seed tab (D164, amends D163): which tabs have one, and the next seeds it names
// (the next coin seed, D173, and the next seed-track kind). Pure rules: no browser code.

import { PLANT_IDS, PLANTS, RELATIVES, SEEDING_GIVES, SIGN_KINDS, isHybrid, offeredChild, type PlantId, type PlantKind } from './content';
import { nextSeedIn } from './seedReveal';
import { tabKind, type SeedTab } from './seedTabs';
import type { GameState } from './state';

/** A going-to-seed kind that's off now (🍀 clover, D167): no new player can get it. */
const seedingOff = (id: PlantId): boolean => PLANTS[id].unlock === 'seeding' && !SEEDING_GIVES.includes(id);

/** A seed a player can get in this build: not a parked later-Almanac plant, not a hybrid (pairing only), not off. */
const gettable = (id: PlantId): boolean => PLANTS[id].unlock !== 'almanac' && !isHybrid(id) && !seedingOff(id);

/**
 * Does this kind's tab end with a sign? Only while some seed of the kind you can get is still not in your seeds: once
 * you have them all the sign goes, a quiet "you've found every one" (KC, 2026-12-10). Parked plants bring it back
 * when they're built.
 */
export const hasSign = (s: GameState, kind: PlantKind): boolean =>
  SIGN_KINDS.includes(kind) && PLANT_IDS.some((id) => PLANTS[id].kind === kind && gettable(id) && !s.seedsSeen.includes(id));

/** The kind whose sign ends this tab, or null: the Hybrids tab never has one (D165 item 3), a kind's only per `hasSign`. */
export function signKind(s: GameState, tab: SeedTab): PlantKind | null {
  const kind = tabKind(tab);
  return kind && hasSign(s, kind) ? kind : null;
}

/** A going-to-seed child not learned yet whose parent is already in your seeds (D163 item 1). */
const nextCandidate = (s: GameState, parent: PlantId, child: PlantId): boolean =>
  s.seedsSeen.includes(parent) && !s.seedsSeen.includes(child) && !s.relatives.includes(child);

/**
 * The next kind going to seed brings, as this tab's sign names it (D163, D164), or null: the first candidate of this
 * kind in RELATIVES' authored order (🪻 lavender, then 🍀 clover), so never more than one. It shows before Soil 2 opens
 * going to seed. Research-locked kinds, hybrids, two-steps-away kinds and kinds that are off (🍀 clover, D167) never show.
 */
export function nextRelative(s: GameState, kind: PlantKind): PlantId | null {
  for (const parent of Object.keys(RELATIVES) as PlantId[]) {
    const child = offeredChild(parent);
    if (child && PLANTS[child].kind === kind && nextCandidate(s, parent, child)) return child;
  }
  return null;
}

/** A coin seed of this kind you haven't met yet: while there is one, more of the kind still come from coins. */
export const coinSeedsLeft = (s: GameState, kind: PlantKind): boolean =>
  PLANT_IDS.some((id) => PLANTS[id].kind === kind && PLANTS[id].unlock === 'start' && !s.seedsSeen.includes(id));

/**
 * The seed a sign's face shows, or null: the next coin seed when it's this kind (it took over the dimmed packet, D173
 * item 1, phase-4 spec §5), else the kind birds bring next (D163). The nearer goal wins.
 */
export const signNextSeed = (s: GameState, kind: PlantKind): PlantId | null => nextSeedIn(s, kind) ?? nextRelative(s, kind);
