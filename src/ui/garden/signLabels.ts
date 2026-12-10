// Words for the row-marker sign at the end of a seed tab and its card (D164), and every seed card's "where it comes
// from" line. The artist's final words (phase-3 words §8).

import { PLANTS, relativeParent, researchTitle, SEEDING_OPENS_WITH, type PlantId, type PlantKind, type ResearchId } from '../../game/content';
import { seedingOpen } from '../../game/seeding';
import { nextSeedIn } from '../../game/seedReveal';
import { wellTooSmall } from '../../game/seeds';
import { coinSeedsLeft, signNextSeed } from '../../game/seedSigns';
import type { GameState } from '../../game/state';
import { KIND_NAMES } from '../common/kinds';
import { withPlaceLink, type LinkedText } from '../common/links';

/** A line of the sign's card: one or more pieces, each with at most one link (the Next line has two). */
export type SignLine = LinkedText[];

/** The sign's board words: `More` over the kind (`veggies`); a sign with a next seed (its picture) shows `More` alone. */
export const signWords = (kind: PlantKind, withPicture: boolean): string[] =>
  withPicture ? ['More'] : ['More', KIND_NAMES[kind].name.toLowerCase()];

/** The card's title, after the tab's icon: `More flowers`. */
export const signTitle = (kind: PlantKind): string => `More ${KIND_NAMES[kind].name.toLowerCase()}`;

/** A next coin seed's price as spoken: `, 60 Coins`, and `, well too small` when that's why it waits (spec §5). */
const coinWords = (s: GameState, id: PlantId): string =>
  `, ${PLANTS[id].seedPrice} Coins${wellTooSmall(s, id) ? ', well too small' : ''}`;

/** The sign read out: `More veggies`, `More flowers, next: lavender`, `More veggies, next: melon, 60 Coins`. */
export function signLabel(s: GameState, kind: PlantKind): string {
  const next = signNextSeed(s, kind);
  if (!next) return signTitle(kind);
  const price = next === nextSeedIn(s, kind) ? coinWords(s, next) : '';
  return `${signTitle(kind)}, next: ${PLANTS[next].name.toLowerCase()}${price}`;
}

/**
 * The card's last line, muted: how more of this kind come. Veggies come from coins until every coin veggie is met, then
 * from the Almanac, as fruits always do (spec §5). Herbs have no sign yet (D164).
 */
export function howMoreText(s: GameState, kind: PlantKind): LinkedText {
  const name = KIND_NAMES[kind].name.toLowerCase();
  if (kind === 'flower') return withPlaceLink('🐦 Birds bring new flowers when a plant goes to seed. Some come from the ', 'research', '.');
  if (kind === 'fruit' || !coinSeedsLeft(s, kind)) return withPlaceLink(`📖 New ${name} come from studying in the `, 'research', '.');
  return { before: `🪙 New ${name} show up as you earn coins.` };
}

/**
 * The card's line for the next coin seed (D173 item 1, spec §5): `Next: 🍈 Melon · 60 🪙`, with ` · Needs a bigger
 * [🪣 Well]` when the well can't hold it (coins or not). The price is a goal, not a shortfall: no "you have".
 */
export function coinNextLine(s: GameState, id: PlantId): SignLine {
  const head = `Next: ${PLANTS[id].emoji} ${PLANTS[id].name} · ${PLANTS[id].seedPrice} 🪙`;
  return [wellTooSmall(s, id) ? withPlaceLink(`${head} · Needs a bigger `, 'well') : { before: head }];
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
