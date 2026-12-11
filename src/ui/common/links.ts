// Links in plain text (#51, D40): a name with a place behind it (a place, a plant's seed in the
// tray, or a kind's seeds). Pure: targets in, words out.

import { PLANTS, RESEARCH, researchTitle, type ChapterId, type PlantId, type PlantKind, type ResearchId } from '../../game/content';
import { seenKinds, seenSeeds } from '../../game/seedReveal';
import type { GameState } from '../../game/state';
import { PLACE_NAMES } from '../panels/placeNames';
import type { Place } from '../uiState';
import { KIND_NAMES } from './kinds';
import { PLACE_ONE } from '../garden/potLabels';
import { HIDDEN_PLACES } from '../../mode';

/**
 * Where a link goes: a place on the rail, a plant's seed in the tray (`lower`: its name mid-sentence, `🌻 sunflower`), a
 * kind's tab of seeds, the 🪴 placing mode on the bed (D147 item 6), or an Almanac level (its chapter glows, R2 #16).
 */
export type LinkTarget =
  | { to: 'place'; place: Place } | { to: 'seed'; plant: PlantId; lower?: boolean } | { to: 'kind'; kind: PlantKind } | { to: 'placePot' }
  | { to: 'research'; id: ResearchId };

/** A sentence with at most one link in it (D40: first mention only): the words around it and where it goes. */
export type LinkedText = { before: string; link?: LinkTarget; after?: string };

/**
 * A link's visible words (`🪣 Well`, `🎃 Pumpkin`, `flowers`) and what a screen reader hears (`Go to Well`). A level's
 * words are its title, led by its chapter's mark (`mark`, phase-4 spec §2), never the bare emoji.
 */
export function linkWords(target: LinkTarget): { text: string; label: string; mark?: ChapterId } {
  switch (target.to) {
    case 'place': {
      const { name, emoji } = PLACE_NAMES[target.place];
      return { text: `${emoji} ${name}`, label: `Go to ${name}` };
    }
    case 'seed': {
      const { name, emoji } = PLANTS[target.plant];
      return { text: `${emoji} ${target.lower ? name.toLowerCase() : name}`, label: `Go to ${name.toLowerCase()} seeds` };
    }
    case 'kind': {
      const { name, one } = KIND_NAMES[target.kind];
      return { text: name.toLowerCase(), label: `Go to ${one} seeds` };
    }
    case 'placePot':
      return { text: PLACE_ONE, label: 'Place a pot' };
    case 'research':
      return { text: researchTitle(target.id), label: `Go to ${researchTitle(target.id)} in the Almanac`, mark: RESEARCH[target.id].chapter };
  }
}

/**
 * A seed or kind link has somewhere to land only once it's in the tray (a shown packet; a kind's tab). The "next" seed
 * is on its sign now, not a packet (D173 item 1), so a link to it is plain words (D40).
 */
export function canLink(s: GameState, target: LinkTarget): boolean {
  switch (target.to) {
    case 'place':
    case 'placePot':
    case 'research':
      return true;
    case 'seed':
      return seenSeeds(s).includes(target.plant);
    case 'kind':
      return seenKinds(s).includes(target.kind);
  }
}

/** Does the link's place show in this build? A link to a hidden one (the Meadow start's Hive or Almanac) is plain words. */
export function linkShown(target: LinkTarget): boolean {
  if (target.to === 'research') return !HIDDEN_PLACES.includes('research');
  return target.to !== 'place' || !HIDDEN_PLACES.includes(target.place);
}

/** A sentence with a place link: `withPlaceLink('the ', 'well', ' is short')`. */
export const withPlaceLink = (before: string, place: Place, after = ''): LinkedText => ({ before, link: { to: 'place', place }, after });

/** A sentence with a link if it can land (`canLink`), else the same words as plain text (D40). */
export function linkIfThere(s: GameState, before: string, target: LinkTarget, after = ''): LinkedText {
  return canLink(s, target) ? { before, link: target, after } : { before: `${before}${linkWords(target).text}${after}` };
}

/** The sentence as plain words, link included (`… at the 🪣 Well`): for keys and tests. */
export const plainText = ({ before, link, after = '' }: LinkedText): string => `${before}${link ? linkWords(link).text : ''}${after}`;
