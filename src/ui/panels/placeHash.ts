// A hash URL per place (#29, option b): `#/well`, `#/hive`, `#/almanac`, `#/meadow`, `#/garden`.
// The URL says which place is open beside the garden; the garden never leaves. Pure: the browser side is usePlaceHash.

import type { Place } from '../uiState';

/** Each place's word in the URL: the player's name for it (PLACE_NAMES), not the code's id. */
const SLUGS: Record<Place, string> = { seeds: 'garden', well: 'well', bees: 'hive', research: 'almanac', mothers: 'meadow' };

/** Words a link may use: each slug, plus `seeds` (desktop calls the Garden tab's place Seeds, D47). */
const BY_SLUG = new Map<string, Place>([
  ...Object.entries(SLUGS).map(([place, slug]) => [slug, place as Place] as const),
  ['seeds', 'seeds'],
]);

/** The hash for a place: `#/well`. */
export const placeHash = (place: Place): string => `#/${SLUGS[place]}`;

/**
 * The place a hash names, or null (no hash, or a word that isn't a place). Only the first segment counts, so a
 * later `#/friend/pip` or `#/well?x=1` doesn't break it; case doesn't matter.
 */
export function hashPlace(hash: string): Place | null {
  const slug = hash.replace(/^#\/?/, '').split(/[/?&]/)[0].toLowerCase();
  return BY_SLUG.get(slug) ?? null;
}
