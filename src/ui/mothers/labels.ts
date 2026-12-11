// Words for the mother views.

import { LINE_SEEDS } from '../../game/content';
import type { MotherState } from '../../game/drinking';
import type { GiftStatus } from '../../game/gifts';
import { withPlaceLink, type LinkedText } from '../common/links';
import type { SeedTake } from '../../game/lineSeeds';
import { CURRENCY_EMOJI, formatDuration } from '../format';
import { STATE_WORD, type ShownState } from './stateWords';
import type { GiftPause } from '../gifts/labels';
import { pairingNote } from '../pairing/labels';
import type { PairingView } from '../pairing/pairingView';

/** Resting because the Well has no room, in one line (D148): a blocked wake's callout. */
export const WELL_REST_LINE = 'Resting until the Well has room';

/**
 * Resting because the Well has no room (D148's line), with the Well's link, since a bigger one wakes them (#51); `seats`:
 * water for that many awake (D106 R5). Artist's final words (2026-12-10): D148's line, then the Well's number, then
 * that they wake by themselves and lose nothing.
 */
export const wellRestNote = (seats: number): LinkedText =>
  withPlaceLink('Resting until the ', 'well', ` has room. It has Water for ${seats} awake. They'll wake on their own, and nothing is lost.`);

/**
 * Their state box (D114): while the bee works, `Awake · A bee is pollinating Pip and Moss · 40s`; resting because the
 * Well has no room says so (D148); awake and resting by choice have none (the switch's sublines say it, #160).
 */
export function rootedStateNote(state: MotherState, seats: number, pairing: PairingView | null): LinkedText | null {
  if (pairing) return { before: pairingNote(STATE_WORD.drinking, pairing.them, pairing.remainingMs) };
  return state === 'napping' ? wellRestNote(seats) : null;
}

/** The switch's two halves: the shown states (the rules call awake `drinking`). */
export type SwitchState = ShownState;

/** The Awake half's cost: `1 💧/hr` and `1 Water an hour`, or `No Water` when awake costs nothing (the Meadow POC pace). */
const awakeCost = (upkeep: number): { shown: string; spoken: string } =>
  upkeep === 0 ? { shown: 'No Water', spoken: 'no Water' } : { shown: `${upkeep} 💧/hr`, spoken: `${upkeep} Water an hour` };

/** The switch halves' fixed sublines (#160 A): what each choice costs and does to the gift, and their screen-reader words. */
export function switchSublines(upkeep: number): Record<SwitchState, { shown: string; spoken: string }> {
  const cost = awakeCost(upkeep);
  return {
    drinking: { shown: `${cost.shown} · Gift grows`, spoken: `${STATE_WORD.drinking}, ${cost.spoken}, gift grows` },
    resting: { shown: 'No Water · Gift waits', spoken: `${STATE_WORD.resting}, no Water, gift waits` },
  };
}

/** A switch half's classes: the chosen one, and the chosen Resting half's dusk. */
export const switchHalfClass = (state: SwitchState, chosen: boolean): string =>
  !chosen ? '' : state === 'resting' ? 'chosen rest' : 'chosen';

/** Why their gift waits, if it does: pairing (they're awake, test 2) or resting (either reason, D148). */
export function giftPause(state: MotherState, pairing: boolean): GiftPause | undefined {
  if (pairing) return 'pairing';
  return state === 'drinking' ? undefined : 'resting';
}

/** Her tile's gift label while it ripens: the time left (`1h 10m`). */
export const motherChipLabel = (gift: GiftStatus): string => (gift.kind === 'ripening' ? formatDuration(gift.remainingMs) : '');

/** Under a face in "Who rests instead?": her gift's time, or `Gift ripe`. */
export const whoRestsGiftText = (gift: GiftStatus): string => (gift.kind === 'ripe' ? 'Gift ripe' : formatDuration(gift.remainingMs));

/** "Who rests instead?": why, for `name`. */
export const whoRestsText = (awake: number, name: string): string =>
  `The Well has Water for ${awake} awake. Pick one to rest so ${name} can wake. Your pick sticks.`;

/** Cancel's subline: they stay as they are. */
export const cancelWakeText = (name: string): string => `${name} goes on resting`;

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

/** A Meadow spot read aloud (D81): `Pip, awake, gift 🎁 1h 10m` (`awake`: their state word; `chip`: the gift chip's words; each left out where this build hides it). */
export const spotLabel = (name: string, awake?: string, chip?: string): string =>
  [name, awake, chip && `gift ${chip}`].filter(Boolean).join(', ');
