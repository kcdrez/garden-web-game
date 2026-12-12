// Toast text for the actions. Pure: names and amounts in, words out.

import { PETALS, PLANTS, TUTORIAL, type PersonalityId, type PetalId, type PlantId } from '../../game/content';
import type { GiftStatus } from '../../game/gifts';
import { harvestValue, notesValue } from '../../game/harvest';
import { NOTES_LEVELS } from '../../game/research';
import { keepHintText } from '../friends/keepLock';
import { spokenText, voiceText } from '../../game/voice';
import { CURRENCY_EMOJI } from '../format';
import type { Message } from '../useToast';
import type { SeedTake } from '../../game/lineSeeds';
import { keptText } from '../mothers/labels';
import { STATE_EMOJI } from '../mothers/stateWords';
import { atPlot } from '../toastPlacement';
import { quoted, saysText } from '../voice/labels';
import { VOICE_LINES } from '../../mode';

/** What a harvest gave: `+3 🪙`, `+2 📖`, or `🌻 Sunflower to the 🐝 Hive`. `coins`: what it sold for, if not the kind's price (a Generous line). */
export function harvestMessage(plant: PlantId, use: 'sell' | 'bees' | 'notes', coins = harvestValue(plant)): string {
  if (use === 'bees') return `${PLANTS[plant].emoji} ${PLANTS[plant].name} to the 🐝 Hive`;
  return use === 'notes' ? `+${notesValue(plant)} 📖` : `+${coins} 🪙`;
}

/** A sale that also says which levels open keeping (j1): `+4 🪙 · To keep one, learn (🌱) Soil 1 or (💧) Water 1`. */
export const keepHintMessage = (sold: string): Message => ({ text: keepHintText(sold), level: NOTES_LEVELS });

/**
 * What planting used (j3, the mirror of a sale's `+4 🪙`): the seed, then the water, `−24 🪙 −8 💧`; a seed you own
 * `−1 🌻 seed −1 💧`, `−1 🎃 Pip's seed −8 💧`, `−1 seedling −8 💧` (the seed card's own-seed words).
 */
export const plantMessage = (seed: string, water: number): string => `${seed} −${water} 💧`;

/** A bought seed's part of the planting toast: `−24 🪙`. */
export const boughtSeedText = (price: number): string => `−${price} 🪙`;

/** A seed you own, used: `−1 🌻 seed`, `−1 🎃 Pip's seed`, `−1 seedling`. */
export const ownSeedText = (what: string): string => `−1 ${what}`;

/** Picking a pot up (D52): `🪴 The pot waits by the bed`, or with an herb in it `🪴 Basil dug up · The pot waits by the bed`. */
export const pickUpMessage = (herb: PlantId | null): string =>
  `🪴 ${herb ? `${PLANTS[herb].name} dug up · The pot` : 'The pot'} waits by the bed`;

/** Setting a waiting pot down (D52). */
export const SET_DOWN_MESSAGE = '🪴 Pot set down';

export const dugUpMessage = (name: string, seedBack: boolean): string =>
  seedBack ? `Dug up the ${name} · Seed back` : `Dug up the ${name}`;

/** `♥ Meet Pip` (keeping a plant, with Undo; W1), the drawn heart leading it (D151 item 1a). */
export const stayMessage = (name: string): Message => ({ text: `Meet ${name}`, keep: true });

/**
 * Moving to the Meadow, in their voice (the voice toast, D50, with Undo): `“So much room. Thank you for
 * all of it.”` over `🌳 Pip moved to the Meadow` (D107); in the cradle row, `what` is their bloom (D225).
 */
export function rootsMessage(name: string, personality: PersonalityId, plant: PlantId, order = 0, what = `🌳 ${name} moved to the Garden`): Message {
  const said = `${saysText(name, spokenText('roots', personality, name, VOICE_LINES, order))} ${what.replace(/^\S+ /, '')}.`;
  return { text: what, voice: { face: PLANTS[plant].emoji, line: quoted(voiceText('roots', personality, name, VOICE_LINES, order)), said } };
}

/** `🎁 +16 🍯 from Pip` for a ripe gift (the D50 script); nothing otherwise. */
export const giftMessage = (gift: GiftStatus | null, name: string): string =>
  gift?.kind === 'ripe' ? `🎁 +${gift.amount} ${CURRENCY_EMOJI[gift.currency]} from ${name}` : '';

/**
 * `+3 🎃 Pip's seeds · Tap an empty plot to plant` for a tap on her ripe gift (the take picks her line, D47);
 * with the rest of the gift, `+1 🎃 Pip's seed + 128 🪙 · …` (D79).
 */
export const lineSeedsMessage = (emoji: string, take: SeedTake, name: string): string =>
  `+${take.seeds} ${emoji} ${name}'s seed${take.seeds === 1 ? '' : 's'}${keptText(take)} · Tap an empty plot to plant`;

/** `💧 Pip is watered` (no Undo; D50). */
export const petalMessage = (petal: PetalId, name: string): string => `${PETALS[petal].emoji} ${name} is watered`;

/** Waking a mother; with `other`, she rests in her place. */
export const wakeMessage = (name: string, other: string | null | undefined): string =>
  other ? `${STATE_EMOJI.drinking} ${name} is awake · ${STATE_EMOJI.resting} ${other} is resting` : `${STATE_EMOJI.drinking} ${name} is awake`;

/** The gift in words: `🎁 🌻 Sunflower seed · 💧 1`, and as screen readers hear it, `a sunflower seed and 1 Water`. */
export function giftWords(): { shown: string; spoken: string } {
  const { seed, water } = TUTORIAL.gift;
  const def = PLANTS[seed];
  return { shown: `🎁 ${def.emoji} ${def.name} seed · 💧 ${water}`, spoken: `a ${def.name.toLowerCase()} seed and ${water} Water` };
}

/**
 * The master gardener's word at the tutorial's end (D62), instead of that harvest's toast: their line over the gift,
 * under the plot the pumpkin left (on phones). Read as one sentence: "The master gardener says: … Gift: …".
 */
export function guideMessage(plot: number): Message {
  const { face, line } = TUTORIAL.gardener;
  const gift = giftWords();
  const said = `${saysText('The master gardener', line)} Gift: ${gift.spoken}.`;
  return { text: gift.shown, voice: { face, line: quoted(line), said }, guide: true, anchor: atPlot(plot) };
}
