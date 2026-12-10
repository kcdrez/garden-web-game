// Words for the mother views.

import { LINE_SEEDS } from '../../game/content';
import type { MotherState } from '../../game/drinking';
import type { GiftStatus } from '../../game/gifts';
import type { WellMothers } from '../../game/wellMothers';
import { withPlaceLink, type LinkedText } from '../common/links';
import type { SeedTake } from '../../game/lineSeeds';
import { CURRENCY_EMOJI, formatDuration } from '../format';
import { spotWord, STATE_WORD } from './stateWords';
import type { GiftPause } from '../gifts/labels';
import { pairingNote } from '../pairing/labels';

/** What napping or resting means; napping links the Well, since a bigger one wakes them (#51). */
const STATE_NOTE: Record<Exclude<MotherState, 'drinking'>, LinkedText> = {
  napping: withPlaceLink('Napping: the ', 'well', ' is short, so the newest arrivals nap. They wake on their own when a cup frees. Nothing is lost.'),
  resting: { before: 'Resting: no water, no gift. Their gift waits where it was. Nothing is lost.' },
};

/** What her state means, always in her details (D73); awake says what she costs (`upkeep` 💧/hr). */
export const stateNote = (state: MotherState, upkeep: number): LinkedText =>
  state === 'drinking' ? { before: `${STATE_WORD.drinking}: ${upkeep} 💧/hr from your Well. Their gift keeps growing.` } : STATE_NOTE[state];

/** Who they're pairing with and the time left (test 2), as their details show it. */
export type PairingView = { partner: string; remainingMs: number };

/** Their state line: while they pair, `Awake · pairing with Moss · 40s` in the same place (D73); else `stateNote`. */
export const rootedStateNote = (state: MotherState, upkeep: number, pairing: PairingView | null): LinkedText =>
  pairing ? { before: pairingNote(STATE_WORD.drinking, pairing.partner, pairing.remainingMs) } : stateNote(state, upkeep);

/** Why their gift waits, if it does: pairing (they're awake, test 2), napping or resting. */
export function giftPause(state: MotherState, pairing: boolean): GiftPause | undefined {
  if (pairing) return 'pairing';
  return state === 'drinking' ? undefined : state;
}

/** Her tile's gift label while it ripens: the time left (`1h 10m`). */
export const motherChipLabel = (gift: GiftStatus): string => (gift.kind === 'ripening' ? formatDuration(gift.remainingMs) : '');

/** Under a face in "Who rests instead?": her gift's time, or `Gift ripe`. */
export const whoRestsGiftText = (gift: GiftStatus): string => (gift.kind === 'ripe' ? 'Gift ripe' : formatDuration(gift.remainingMs));

/** "Who rests instead?": why, for `name`. */
export const whoRestsText = (awake: number, name: string): string =>
  `All ${awake} cups are taken. Pick one to rest so ${name} can wake. Your pick sticks.`;

/** Cancel's subline: she stays as she is. */
export const cancelWakeText = (name: string, state: MotherState): string =>
  `${name} keeps ${state === 'napping' ? 'napping' : 'resting'}`;

/** Under the cups in the Meadow place (W1; artist's wording call). [PLACEHOLDER: words, game designer] */
export const mothersNoteText = (w: WellMothers): string =>
  `Awake plants use ${w.upkeepAll} 💧/hr in all. Tap one for their gift or to rest them.`;

/** The well's More info (W1): `Everyone awake in the Meadow: 4 💧/hr each. Napping and resting cost nothing.` */
export const upkeepEachText = (w: WellMothers): string =>
  `Everyone awake in the Meadow: ${w.upkeepEach} 💧/hr each. Napping and resting cost nothing.`;

/** Planting's share of the well's flow, and so how many mothers can be awake. */
export function plantingShareText(w: WellMothers): string {
  const share = `${w.plantingShare * 100}% of the flow (${w.flow * w.plantingShare} of ${w.flow} 💧/hr)`;
  return `Planting always keeps ${share}, so ${w.seats} can be awake.`;
}

/** Who wakes next: the first napping mother, the free cups, or nobody (a new mother naps). */
export function nextToWakeText(w: WellMothers): string {
  if (w.nextToDrink) return `Next to wake when a cup frees: ${w.nextToDrink}.`;
  if (w.freeSeats === 0) return 'All cups taken: the next to put down roots naps.';
  if (w.freeSeats === 1) return '1 cup free: the next to put down roots is awake.';
  return `${w.freeSeats} cups free: the next ${w.freeSeats} to put down roots are awake.`;
}

/** `1 🎃 seed`, `3 🎃 seeds`. */
const seedCountText = (emoji: string, seeds: number): string => `${seeds} ${emoji} seed${seeds === 1 ? '' : 's'}`;

/** The rest of the gift that comes with a partial take, `+ 128 🪙` (D79), or nothing. */
export const keptText = (take: SeedTake): string => (take.kept ? ` + ${take.kept.amount} ${CURRENCY_EMOJI[take.kept.currency]}` : '');

/** The line seeds button: `Take 3 🎃 seeds`, `Take 1 🎃 seed + 128 🪙` (only what fits, D79), or `Pouch full`. */
export const lineSeedsButtonText = (emoji: string, take: SeedTake): string =>
  take.seeds === 0 ? 'Pouch full' : `Take ${seedCountText(emoji, take.seeds)}${keptText(take)}`;

/** Its subline's parts: `Pip's pouch: 4 → ` + `5` (the after number) + ` of 5`; no arrow when nothing changes. */
export function pouchLine(name: string, inPouch: number, adding: number): { before: string; after: number | null; total: string } {
  const total = ` of ${LINE_SEEDS.pouch}`;
  if (adding === 0) return { before: `${name}'s pouch: ${inPouch}`, after: null, total };
  return { before: `${name}'s pouch: ${inPouch} → `, after: inPouch + adding, total };
}

/** A Meadow spot read aloud (D81): `Pip, awake, gift 🎁 1h 10m` (`chip`: the gift chip's words). */
export const spotLabel = (name: string, state: MotherState, chip: string): string => `${name}, ${spotWord(state)}, gift ${chip}`;
