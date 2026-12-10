// The derived words the Hive panel shows. (The Almanac's live in `src/ui/almanac/`.)

import { HIVE, PLANTS, type PlantId } from '../../game/content';
import { spokenDuration } from '../garden/recipe';

/** What screen readers hear when the first bloom opens the Hive (D65): `A bee found your sunflower. The Hive can be built now.` */
export const HIVE_OPEN_NEWS = `A bee found your ${PLANTS[HIVE.opensWithBloom].name.toLowerCase()}. The Hive can be built now.`;

/** Where a flower in a Hive slot stands: waiting for the Hive's build, waiting its turn, or being made into honey. */
export type HiveSlotState = { kind: 'building' } | { kind: 'waiting' } | { kind: 'working'; remainingMs: number };

/**
 * A filled Hive slot as heard (J3): `Sunflower, waiting for the Hive to be built`, `Sunflower, waiting, 2 Honey`,
 * `Sunflower, making 2 Honey, 48 seconds left`.
 */
export function hiveSlotLabel(flower: PlantId, honey: number, state: HiveSlotState): string {
  const name = PLANTS[flower].name;
  if (state.kind === 'building') return `${name}, waiting for the Hive to be built`;
  if (state.kind === 'waiting') return `${name}, waiting, ${honey} Honey`;
  return `${name}, making ${honey} Honey, ${spokenDuration(state.remainingMs)} left`;
}
