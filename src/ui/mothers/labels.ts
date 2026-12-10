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
import type { PairingView } from '../pairing/pairingView';

/** What napping means, with the Well's link, since a bigger one wakes them (#51); `seats`: water for that many awake (D106 R5). */
export const nappingNote = (seats: number): LinkedText =>
  withPlaceLink('Napping: the ', 'well', ` has water for ${seats} awake, so the newest arrivals nap. They wake on their own when there's water for them. Nothing is lost.`);

/**
 * Their state box (D114): while the bee works, `Awake · a bee is pollinating Pip and Moss · 40s`; napping says
 * why; awake and resting have none (the switch's sublines say it, #160).
 */
export function rootedStateNote(state: MotherState, seats: number, pairing: PairingView | null): LinkedText | null {
  if (pairing) return { before: pairingNote(STATE_WORD.drinking, pairing.them, pairing.remainingMs) };
  return state === 'napping' ? nappingNote(seats) : null;
}

/** The switch's two halves (the rules call awake `drinking`). */
export type SwitchState = Exclude<MotherState, 'napping'>;

/** The switch halves' fixed sublines (#160 A): what each choice costs and does to the gift, and their screen-reader words. */
export const switchSublines = (upkeep: number): Record<SwitchState, { shown: string; spoken: string }> => ({
  drinking: { shown: `${upkeep} 💧/hr · gift grows`, spoken: `${STATE_WORD.drinking}, ${upkeep} Water an hour, gift grows` },
  resting: { shown: 'No Water · gift waits', spoken: `${STATE_WORD.resting}, no Water, gift waits` },
});

/** A switch half's classes: the chosen one, and the chosen Resting half's dusk. */
export const switchHalfClass = (state: SwitchState, chosen: boolean): string =>
  !chosen ? '' : state === 'resting' ? 'chosen rest' : 'chosen';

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
  `The Well has water for ${awake} awake. Pick one to rest so ${name} can wake. Your pick sticks.`;

/** Cancel's subline: they stay as they are. */
export const cancelWakeText = (name: string, state: MotherState): string =>
  `${name} goes on ${state === 'napping' ? 'napping' : 'resting'}`;

/** Under the cups in the Meadow place (W1; artist's wording call). [PLACEHOLDER: words, game designer] */
export const mothersNoteText = (w: WellMothers): string =>
  `Awake plants use ${w.upkeepAll} 💧/hr in all. Tap one for their gift or to rest them.`;

/** The well's More info (W1): `Everyone awake in the Meadow: 4 💧/hr each. Napping and resting cost nothing.` */
export const upkeepEachText = (w: WellMothers): string =>
  `Everyone awake in the Meadow: ${w.upkeepEach} 💧/hr each. Napping and resting cost nothing.`;

/** Planting's share of the well's flow, and so how many mothers can be awake. */
export function plantingShareText(w: WellMothers): string {
  const share = `${w.plantingShare * 100}% of the flow (${w.flow * w.plantingShare} of ${w.flow} 💧/hr)`;
  return `Planting always gets ${share}, so ${w.seats} can be awake.`;
}

/** Who wakes next: the first napping plant, water for more awake, or none (the next to move naps). D107's words. */
export function nextToWakeText(w: WellMothers): string {
  if (w.nextToDrink) return `Next to wake when there's water: ${w.nextToDrink}.`;
  if (w.freeSeats === 0) return 'No water for more awake: the next to move to the Meadow naps.';
  if (w.freeSeats === 1) return 'Water for 1 more awake: the next to move to the Meadow is awake.';
  return `Water for ${w.freeSeats} more awake: the next ${w.freeSeats} to move to the Meadow are awake.`;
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
