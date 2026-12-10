// Toast text for the actions. Pure: names and amounts in, words out.

import { PETALS, PLANTS, type PersonalityId, type PetalId, type PlantId } from '../../game/content';
import type { GiftStatus } from '../../game/gifts';
import { harvestValue, notesValue } from '../../game/harvest';
import { spokenText, voiceText } from '../../game/voice';
import { CURRENCY_EMOJI } from '../format';
import type { Message } from '../useToast';
import { quoted, saysText } from '../voice/labels';

/** What a harvest gave: `+3 🪙`, `+2 📖`, or `🌻 → 🐝`. `coins`: what it sold for, if not the kind's price (a Generous line). */
export function harvestMessage(plant: PlantId, use: 'sell' | 'bees' | 'notes', coins = harvestValue(plant)): string {
  if (use === 'bees') return `${PLANTS[plant].emoji} → 🐝`;
  return use === 'notes' ? `+${notesValue(plant)} 📖` : `+${coins} 🪙`;
}

/** Picking a pot up (D52): `🪴 The pot waits by the bed`, or with an herb in it `🪴 Basil dug up · the pot waits by the bed`. */
export const pickUpMessage = (herb: PlantId | null): string =>
  `🪴 ${herb ? `${PLANTS[herb].name} dug up · the pot` : 'The pot'} waits by the bed`;

/** Setting a waiting pot down (D52). */
export const SET_DOWN_MESSAGE = '🪴 Pot set down';

export const dugUpMessage = (name: string, seedBack: boolean): string =>
  seedBack ? `Dug up the ${name} · seed back` : `Dug up the ${name}`;

/** `💛 Meet Pip` (keeping a plant, with Undo; W1). */
export const stayMessage = (name: string): string => `💛 Meet ${name}`;

/**
 * Putting down roots, in their voice (the voice toast, D50, with Undo): `“So much room. Thank you for
 * all of it.”` over `🌳 Pip put down roots in the meadow`.
 */
export function rootsMessage(name: string, personality: PersonalityId, plant: PlantId): Message {
  const what = `${name} put down roots in the meadow`;
  const said = `${saysText(name, spokenText('roots', personality, name))} ${what}.`;
  return { text: `🌳 ${what}`, voice: { face: PLANTS[plant].emoji, line: quoted(voiceText('roots', personality, name)), said } };
}

/** `🎁 +16 🍯 from Pip` for a ripe gift (the D50 script); nothing otherwise. */
export const giftMessage = (gift: GiftStatus | null, name: string): string =>
  gift?.kind === 'ripe' ? `🎁 +${gift.amount} ${CURRENCY_EMOJI[gift.currency]} from ${name}` : '';

/** `+3 🎃 Pip's seeds · tap an empty plot to plant` for a tap on her ripe gift (the take picks her line, D47). */
export const lineSeedsMessage = (emoji: string, seeds: number, name: string): string =>
  `+${seeds} ${emoji} ${name}'s seed${seeds === 1 ? '' : 's'} · tap an empty plot to plant`;

/** `💧 Pip is watered.` (no Undo; D50). */
export const petalMessage = (petal: PetalId, name: string): string => `${PETALS[petal].emoji} ${name} is watered.`;

/** Waking a mother; with `other`, she rests in her place. */
export const wakeMessage = (name: string, other: string | null | undefined): string =>
  other ? `💧 ${name} drinks; 🌙 ${other} rests.` : `💧 ${name} is awake.`;
