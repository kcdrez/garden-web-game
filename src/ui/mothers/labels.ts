// Words for the mother views.

import { LINE_SEEDS } from '../../game/content';
import type { MotherState } from '../../game/drinking';
import type { GiftStatus } from '../../game/gifts';
import type { WellMothers } from '../../game/wellMothers';
import { withPlaceLink, type LinkedText } from '../common/links';
import type { SeedTake } from '../../game/lineSeeds';
import { CURRENCY_EMOJI, formatDuration } from '../format';
import { awakeCountText, STATE_EMOJI, STATE_WORD } from './stateWords';

/** What napping or resting means; napping links the Well, since a bigger one wakes them (#51). */
const STATE_NOTE: Record<Exclude<MotherState, 'drinking'>, LinkedText> = {
  napping: withPlaceLink('Napping: the ', 'well', ' is short, so the newest arrivals nap. They wake on their own when a cup frees. Nothing is lost.'),
  resting: { before: 'Resting: no water, no gift. Their gift waits where it was. Nothing is lost.' },
};

/** What her state means, always in her details (D73); awake says what she costs (`upkeep` 💧/hr). */
export const stateNote = (state: MotherState, upkeep: number): LinkedText =>
  state === 'drinking' ? { before: `${STATE_WORD.drinking}: ${upkeep} 💧/hr from your well. Their gift keeps growing.` } : STATE_NOTE[state];

/** Her tile's gift label while it ripens: the time left (`1h 10m`). */
export const motherChipLabel = (gift: GiftStatus): string => (gift.kind === 'ripening' ? formatDuration(gift.remainingMs) : '');

/** Under a face in "Who rests instead?": her gift's time, or `gift ripe`. */
export const whoRestsGiftText = (gift: GiftStatus): string => (gift.kind === 'ripe' ? 'gift ripe' : formatDuration(gift.remainingMs));

/** "Who rests instead?": why, for `name`. */
export const whoRestsText = (awake: number, name: string): string =>
  `All ${awake} cups are taken. Pick one to rest so ${name} can wake. Your pick sticks.`;

/** Cancel's subline: she stays as she is. */
export const cancelWakeText = (name: string, state: MotherState): string =>
  `${name} keeps ${state === 'napping' ? 'napping' : 'resting'}`;

/** Under the cups in the Meadow place (W1). [PLACEHOLDER: R2 mockup copy; "drink" → "use" for D78] */
export const mothersNoteText = (w: WellMothers): string =>
  `Awake, they use ${w.upkeepAll} 💧/hr. Tap one for their gift or to rest them.`;

/** The well's More info (W1): `Everyone awake in the meadow: 4 💧/hr each. Napping and resting cost nothing.` */
export const upkeepEachText = (w: WellMothers): string =>
  `Everyone awake in the meadow: ${w.upkeepEach} 💧/hr each. Napping and resting cost nothing.`;

/** `☀️ 5 of 8 awake`. */
export const cupsText = (w: WellMothers): string => `${STATE_EMOJI.drinking} ${awakeCountText(w.drinking, w.total)}`;

/** Planting's share of the well's flow, and so how many mothers can be awake. */
export function plantingShareText(w: WellMothers): string {
  const share = `${w.plantingShare * 100}% of the flow (${w.flow * w.plantingShare} of ${w.flow} 💧/hr)`;
  return `Planting always keeps ${share}, so ${w.seats} can be awake.`;
}

/** Who wakes next: the first napping mother, the free cups, or nobody (a new mother naps). */
export function nextToWakeText(w: WellMothers): string {
  if (w.nextToDrink) return `Next to wake when a cup frees: ${w.nextToDrink}.`;
  if (w.freeSeats === 0) return 'All cups taken: the next to put down roots naps.';
  return `${w.freeSeats} free: the next ${w.freeSeats === 1 ? 'one is awake' : `${w.freeSeats} are awake`}.`;
}

/** `1 🎃 seed`, `3 🎃 seeds`. */
const seedCountText = (emoji: string, seeds: number): string => `${seeds} ${emoji} seed${seeds === 1 ? '' : 's'}`;

/** The rest of the gift that comes with a partial take, `+ 128 🪙` (D79), or nothing. */
export const keptText = (take: SeedTake): string => (take.kept ? ` + ${take.kept.amount} ${CURRENCY_EMOJI[take.kept.currency]}` : '');

/** The line seeds button: `Or take 3 🎃 seeds`, `Take 1 🎃 seed + 128 🪙` (only what fits, D79), or `Pouch full`. */
export function lineSeedsButtonText(emoji: string, take: SeedTake): string {
  if (take.seeds === 0) return 'Pouch full';
  const seeds = seedCountText(emoji, take.seeds);
  return take.kept ? `Take ${seeds}${keptText(take)}` : `Or take ${seeds}`;
}

/** Its subline: her line's pouch, `Pip's pouch: 2 of 5`. */
export const lineSeedsSubline = (name: string, inPouch: number): string => `${name}'s pouch: ${inPouch} of ${LINE_SEEDS.pouch}`;
