// Words for the mother views.

import { LINE_SEEDS } from '../../game/content';
import type { MotherState } from '../../game/drinking';
import type { GiftStatus } from '../../game/gifts';
import type { WellMothers } from '../../game/wellMothers';
import { withPlaceLink, type LinkedText } from '../common/links';
import { formatDuration } from '../format';

/** Each state's emoji and word (a shape, an emoji and a word each; colour never alone). */
export const STATE_EMOJI: Record<MotherState, string> = { drinking: '💧', napping: '😴', resting: '🌙' };
export const STATE_TEXT: Record<MotherState, string> = { drinking: '💧 drinking', napping: '😴 napping', resting: '🌙 resting' };
const STATE_WORD: Record<MotherState, string> = { drinking: 'Drinking', napping: 'Napping', resting: 'Resting' };

/** What napping or resting means; napping links the Well, since a bigger one wakes them (#51). */
const STATE_NOTE: Record<Exclude<MotherState, 'drinking'>, LinkedText> = {
  napping: withPlaceLink('Napping: the ', 'well', ' is short, so the newest arrivals nap. They wake on their own when a cup frees. Nothing is lost.'),
  resting: { before: 'Resting: no water, no gift. Their gift waits where it was. Nothing is lost.' },
};

/** What her state means, always in her details (D73); drinking says what she costs (`upkeep` 💧/hr). */
export const stateNote = (state: MotherState, upkeep: number): LinkedText =>
  state === 'drinking' ? { before: `Drinking: ${upkeep} 💧/hr from your well. Their gift keeps growing.` } : STATE_NOTE[state];

/** After their kind in their details (`Eager radish` + ` · Rooted · 😴 Napping`). */
export const rootedRest = (state: MotherState): string => ` · Rooted · ${STATE_EMOJI[state]} ${STATE_WORD[state]}`;

/** Her tile's gift label while it ripens: the time left (`1h 10m`). */
export const motherChipLabel = (gift: GiftStatus): string => (gift.kind === 'ripening' ? formatDuration(gift.remainingMs) : '');

/** Under a face in "Who rests instead?": her gift's time, or `gift ripe`. */
export const whoRestsGiftText = (gift: GiftStatus): string => (gift.kind === 'ripe' ? 'gift ripe' : formatDuration(gift.remainingMs));

/** "Who rests instead?": why, for `name`. */
export const whoRestsText = (drinking: number, name: string): string =>
  `All ${drinking} cups are taken. Pick one to rest so ${name} can drink. Your pick sticks.`;

/** Cancel's subline: she stays as she is. */
export const cancelWakeText = (name: string, state: MotherState): string =>
  `${name} keeps ${state === 'napping' ? 'napping' : 'resting'}`;

/** Under the cups in the Meadow place (W1). [PLACEHOLDER: R2 mockup copy] */
export const mothersNoteText = (w: WellMothers): string =>
  `They drink ${w.upkeepAll} 💧/hr. Tap one for their gift or to rest them.`;

/** The well's More info (W1): `Everyone in the meadow: 4 💧/hr each. Napping and resting cost nothing.` */
export const upkeepEachText = (w: WellMothers): string =>
  `Everyone in the meadow: ${w.upkeepEach} 💧/hr each. Napping and resting cost nothing.`;

/** `💧 5 of 8 drinking`. */
export const cupsText = (w: WellMothers): string => `💧 ${w.drinking} of ${w.total} drinking`;

/** Planting's share of the well's flow, and so how many mothers can drink. */
export function plantingShareText(w: WellMothers): string {
  const share = `${w.plantingShare * 100}% of the flow (${w.flow * w.plantingShare} of ${w.flow} 💧/hr)`;
  return `Planting always keeps ${share}, so ${w.seats} can drink.`;
}

/** Who drinks next: the first napping mother, the free seats, or nobody (a new mother naps). */
export function nextToDrinkText(w: WellMothers): string {
  if (w.nextToDrink) return `Next to drink when a seat frees: ${w.nextToDrink}.`;
  if (w.freeSeats === 0) return 'All seats taken: the next to put down roots naps.';
  return `${w.freeSeats} free: the next ${w.freeSeats === 1 ? 'one drinks' : `${w.freeSeats} drink`}.`;
}

/** The line seeds button: `Or take 3 🎃 seeds`, `Or take 1 🎃 seed` (only what fits), or `Pouch full`. */
export function lineSeedsButtonText(emoji: string, seeds: number): string {
  if (seeds === 0) return 'Pouch full';
  return `Or take ${seeds} ${emoji} seed${seeds === 1 ? '' : 's'}`;
}

/** Its subline: her line's pouch, `Pip's pouch: 2 of 5`. */
export const lineSeedsSubline = (name: string, inPouch: number): string => `${name}'s pouch: ${inPouch} of ${LINE_SEEDS.pouch}`;
