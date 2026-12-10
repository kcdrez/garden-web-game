// Words for the row-marker sign at the end of a seed tab and its card (D164), and every seed card's "where it comes
// from" line. The artist's final words (phase-3 words §8).

import { PLANTS, relativeParent, researchTitle, SEEDING_OPENS_WITH, type PlantId, type PlantKind, type ResearchId } from '../../game/content';
import { seedingOpen } from '../../game/seeding';
import type { GameState } from '../../game/state';
import { KIND_NAMES } from '../common/kinds';
import { withPlaceLink, type LinkedText } from '../common/links';

/** A line of the sign's card: one or more pieces, each with at most one link (the Next line has two). */
export type SignLine = LinkedText[];

/** The sign's board words: `More` over the kind (`veggies`); a Flowers sign with its next flower shows `More` alone. */
export const signWords = (kind: PlantKind, withPicture: boolean): string[] =>
  withPicture ? ['More'] : ['More', KIND_NAMES[kind].name.toLowerCase()];

/** The card's title, after the tab's icon: `More flowers`. */
export const signTitle = (kind: PlantKind): string => `More ${KIND_NAMES[kind].name.toLowerCase()}`;

/** The sign read out: `More veggies`, `More flowers, next: lavender`. */
export const signLabel = (kind: PlantKind, next: PlantId | null): string =>
  `${signTitle(kind)}${next ? `, next: ${PLANTS[next].name.toLowerCase()}` : ''}`;

/** The card's last line, muted: how more of this kind come. Herbs have no sign yet (D164). */
export function howMoreText(kind: PlantKind): LinkedText {
  if (kind === 'flower') return withPlaceLink('🐦 Birds bring new flowers when a plant goes to seed. Some come from the ', 'research', '.');
  if (kind === 'fruit') return withPlaceLink('📖 New fruits come from studying in the ', 'research', '.');
  return { before: `🪙 New ${KIND_NAMES[kind].name.toLowerCase()} show up as you earn coins.` };
}

/**
 * The card's first line, for the kind birds bring next: `Next: 🪻 Lavender · Birds bring it when [🌻 Sunflower] goes to
 * seed`, then ` · After [🌱 Soil 2].` until Soil 2 is learned (else a full stop). The parent is in your seeds (D163).
 */
export function nextLine(s: GameState, child: PlantId): SignLine {
  const head = `Next: ${PLANTS[child].emoji} ${PLANTS[child].name} · Birds bring it when `;
  const birds: LinkedText = { before: head, link: { to: 'seed', plant: relativeParent(child)! }, after: ' goes to seed' };
  if (seedingOpen(s)) return [{ ...birds, after: ' goes to seed.' }];
  return [birds, { before: ' · After ', link: { to: 'research', id: SEEDING_OPENS_WITH }, after: '.' }];
}

/** The Almanac level that opened this seed, or null (a starting, coin, seed-track, hybrid or not-yet-built seed). */
const openedBy = (id: PlantId): ResearchId | null => {
  const unlock = PLANTS[id].unlock;
  return unlock === 'start' || unlock === 'almanac' || unlock === 'pairing' || unlock === 'seeding' ? null : unlock;
};

/** A kind birds brought: you learned it from its parent's seed head. */
const broughtBy = (s: GameState, id: PlantId): PlantId | null => (s.relatives.includes(id) ? relativeParent(id) : null);

/**
 * Where a seed came from, the seed card's last note (D164), no full stop: `🐦 Birds brought it from your [🌻 Sunflower]`,
 * `📖 From [🌱 Soil 1] in the Almanac`; null for a seed with a price (the price says it).
 */
export function seedSourceText(s: GameState, id: PlantId): LinkedText | null {
  const parent = broughtBy(s, id);
  if (parent) return { before: '🐦 Birds brought it from your ', link: { to: 'seed', plant: parent } };
  const level = openedBy(id);
  return level ? { before: '📖 From ', link: { to: 'research', id: level }, after: ' in the Almanac' } : null;
}

/** The same, as the seed card's screen-reader sentence says it (no emoji): `Birds brought it from your sunflower`. */
export function seedSourceWords(s: GameState, id: PlantId): string | null {
  const parent = broughtBy(s, id);
  if (parent) return `Birds brought it from your ${PLANTS[parent].name.toLowerCase()}`;
  const level = openedBy(id);
  return level ? `From ${researchTitle(level)} in the Almanac` : null;
}
