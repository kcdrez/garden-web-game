// Toast and confirm text for the actions. Pure: names and amounts in, words out.

import { PETALS, PLANTS, type PetalId, type PlantId } from '../../game/content';
import type { GiftStatus } from '../../game/gifts';
import { harvestValue, notesValue } from '../../game/harvest';
import { CURRENCY_EMOJI } from '../format';

/** What a harvest gave: `+3 🪙`, `+2 📖`, or `🌻 → 🐝`. */
export function harvestMessage(plant: PlantId, use: 'sell' | 'bees' | 'notes'): string {
  if (use === 'bees') return `${PLANTS[plant].emoji} → 🐝`;
  return use === 'notes' ? `+${notesValue(plant)} 📖` : `+${harvestValue(plant)} 🪙`;
}

export function digUpQuestion(name: string, seedBack: boolean): string {
  return seedBack
    ? `Dig up this ${name}? You get the seed back, but not the water.`
    : `Dig up this ${name}? The plot will be free, but nothing comes back.`;
}

export const dugUpMessage = (name: string, seedBack: boolean): string =>
  seedBack ? `Dug up the ${name}; the seed is back in your bag.` : `Dug up the ${name}.`;

export function digUpHerbQuestion(name: string, seedBack: boolean): string {
  const back = seedBack ? 'You get the seed back, but not the water.' : 'Nothing comes back.';
  return `Dig up this ${name}? ${back} The pot stays.`;
}

export const letItStayQuestion = (name: string): string =>
  `Let this ${name} stay? She becomes a friend and gives gifts, but can't be harvested any more.`;

/** `+5 🍯 from Rosie` for a ripe gift; nothing otherwise. */
export const giftMessage = (gift: GiftStatus | null, name: string): string =>
  gift?.kind === 'ripe' ? `+${gift.amount} ${CURRENCY_EMOJI[gift.currency]} from ${name}` : '';

export const petalMessage = (petal: PetalId, name: string): string =>
  `${PETALS[petal].emoji} ${name}'s ${PETALS[petal].name} petal is filled.`;

export const graduateQuestion = (name: string): string =>
  `Graduate ${name}? She leaves this plot for the mother garden and keeps giving gifts there.`;

/** Waking a mother; with `other`, she rests in her place. */
export const wakeMessage = (name: string, other: string | null | undefined): string =>
  other ? `💧 ${name} drinks; 🌙 ${other} rests.` : `💧 ${name} is awake.`;
