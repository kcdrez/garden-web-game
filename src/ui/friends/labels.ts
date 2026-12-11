// Words and class names for the friend views.

import { CURRENCIES, PERSONALITIES, PETALS, type Currency, type PersonalityId } from '../../game/content';
import type { Friend, FriendStage } from '../../game/friends';
import { raiseStage } from '../../game/raising';
import type { ArtStage } from '../PlantArt';
import type { Plot } from '../../game/growth';
import type { GameState } from '../../game/state';
import type { WellMothers } from '../../game/wellMothers';
import type { Blocked } from '../actions/types';
import { withPlaceLink, type LinkedText } from '../common/links';
import { CURRENCY_EMOJI, formatHalves } from '../format';
import { awakeCountText } from '../mothers/stateWords';

/** What moving to the Meadow means (their Next step box, D147 item 5): name first, the Meadow a place link (D56). */
export const nextStepText = (name: string): LinkedText =>
  withPlaceLink(`${name} can move to the `, 'mothers', '. Their gift comes with them, and this plot frees up.');

/** A friend's art: a friend being raised is a sprout until their leaves come (L1), then in leaves; others are grown. */
export const friendArtStage = (friend: Friend, now: number): ArtStage =>
  (friend.raise ? (raiseStage(friend.raise, now).kind === 'sprout' ? 'sprout' : 'leaves') : 'grown');

/**
 * Who they are under their name: `Loves to share · Gifts a bit of everything` (W1, D50); the temper alone where gifts are
 * hidden (its words before the ` · `).
 */
export const personalityNote = (personality: PersonalityId, gifts = true): string =>
  (gifts ? PERSONALITIES[personality].note : PERSONALITIES[personality].note.split(' · ')[0]);

export const likeParentText = (personality: PersonalityId, parent: string): string => `${PERSONALITIES[personality].name}, like ${parent}`;

/** The rooted plant whose line seed this plot grew from (#63), or undefined (a shop seed, a seedling). */
export const lineParentName = (s: GameState, plot: Pick<Plot, 'line'>): string | undefined =>
  plot.line ? s.mothers?.[plot.line.mother]?.name : undefined;

/** A perk's share as a whole percent away from 1: 0.85 → 15, 1.15 → 15. */
const perkPercent = (share: number): number => Math.round(Math.abs(1 - share) * 100);

/**
 * More info's perk line, on a friend and a rooted plant (D147 item 1): what it does and where, from the numbers in
 * content. `Eager: plants from their seeds grow in 15% less time.` / `Generous: plants from their seeds sell for 15% more 🪙.`
 * None for a sale perk while `coins` are hidden (D211): nothing is sold there.
 */
export function perkText(personality: PersonalityId, coins = true): string | null {
  const { name, bonus } = PERSONALITIES[personality];
  if (bonus.growTime) return `${name}: plants from their seeds grow in ${perkPercent(bonus.growTime)}% less time.`;
  if (!bonus.value || !coins) return null; // a voice with no perk (spicy, the Meadow builds'), or coins hidden
  return `${name}: plants from their seeds sell for ${perkPercent(bonus.value)}% more 🪙.`;
}

/** How coins are named: the 🪙 on screen, `Coins` in a screen-reader sentence (as `4 Coins or 2 Honey`). */
export type CoinWord = '🪙' | 'Coins';

/** What a personality does to a crop from its seed: `sells for 15% more 🪙`, `grows in 15% less time`. */
function cropPerk(personality: PersonalityId, coins: CoinWord): string {
  const { bonus } = PERSONALITIES[personality];
  if (bonus.growTime) return `grows in ${perkPercent(bonus.growTime)}% less time`;
  return `sells for ${perkPercent(bonus.value ?? 1)}% more ${coins}`;
}

/**
 * A seedling's perk line (D155 item 2; artist's final words), on its seed card and the clearing's card:
 * `Generous: sells for 15% more 🪙` / `Eager: grows in 15% less time`.
 */
export const seedlingPerkText = (personality: PersonalityId, coins: CoinWord = '🪙'): string =>
  `${PERSONALITIES[personality].name}: ${cropPerk(personality, coins)}`;

/** A line seed's perk line, the seedling's shape with whose it is (phase-3 words 2e): `Generous, like Pip: sells for 15% more 🪙`. */
export const linePerkText = (personality: PersonalityId, parent: string, coins: CoinWord = '🪙'): string =>
  `${likeParentText(personality, parent)}: ${cropPerk(personality, coins)}`;

/** Under the perk on a friend who isn't rooted yet (D147 item 1): their seeds come later. */
export const SEEDS_LATER = "Their seeds come once they're in the Meadow.";

/**
 * The stage row on the front of their details (KC #22, W1): where they are and the next change,
 * `🌱 Young · full-grown in` / `12m 25s`, `🌿 Grown · to the meadow in` / `4d 20h`; null once ready.
 */
export function nextStageRow(stage: FriendStage): { label: string; ms: number } | null {
  if (stage.kind === 'friend') return { label: '🌱 Young · Full-grown in:', ms: stage.grownInMs };
  if (stage.kind === 'grown') return { label: '🌿 Grown · To the Meadow in:', ms: stage.readyInMs };
  return null;
}

/** Move to the Meadow's subline when the Well has no room for one more awake (D147 item 5): they'll arrive resting. */
export const NO_ROOM_SUBLINE = "No room to wake · They'll rest";

/**
 * Move to the Meadow's subline (D107, D147 item 5): with no room to wake, that they'll rest; else how many are awake
 * there now, or, with no Meadow yet, what it frees.
 */
export function graduateSubline(w: WellMothers): string {
  if (w.freeSeats === 0) return NO_ROOM_SUBLINE;
  return w.total ? `${awakeCountText(w.drinking, w.total)} there` : 'This plot frees up';
}

/** Under Care's row (D50): what watering does, before and after. */
export function careEffectText(watered: boolean): string {
  const leans = CURRENCY_EMOJI[PETALS.water.tilts];
  return watered ? `Until their gift is ripe: bigger, more ${leans}.` : `Their next gift: bigger and sweeter (more ${leans}).`;
}

/** The Water button's words (D50, D82): `Water · 6 💧`, or why not (`Need 6 💧`); its label says it with their name. */
export function waterButtonWords(name: string, blocked: string | null): { text: string; label: string } {
  const cost = PETALS.water.waterCost;
  if (!blocked) return { text: `Water · ${cost} 💧`, label: `Water ${name}, costs ${cost} Water` };
  const reason = blocked.replace('💧', 'Water');
  return { text: blocked, label: `Water ${name}: ${reason[0].toLowerCase()}${reason.slice(1)}` };
}

/** Why Water can't be tapped (audit item 1 B): short of water pulses it; any other reason (the button says it) doesn't. */
export const waterBlocked = (blocked: string | null): Blocked | null =>
  blocked === null ? null : blocked === `Need ${PETALS.water.waterCost} 💧` ? { short: 'water' } : {};

/** More info's watering line (D50; never "pay 2, get 1"). */
export const WATERING_INFO = `Watering: +${formatHalves(PETALS.water.portions)} portions to the gift, and better odds of ${CURRENCY_EMOJI[PETALS.water.tilts]}.`;

/** Her tile's classes: stage, a ripe gift (ready ring), selected, touched by the selected pot. */
export function friendTileClass(stage: FriendStage, ripe: boolean, selected: boolean, t: string): string {
  return `plot friend stage-${stage.kind}${ripe ? ' ready' : ''}${selected ? ' selected' : ''}${t}`;
}

/** More info's odds pairs (D102), 🪙 🍯 📖 in that order: `34% 🪙`, `33% 🍯`, `33% 📖`. */
export const oddsPairs = (percent: Record<Currency, number>): string[] =>
  CURRENCIES.map((c) => `${percent[c]}% ${CURRENCY_EMOJI[c]}`);

/** More info's size line (D93), in the player's own units: `Gift size: 192 🪙 or 16 🍯 or 16 📖`. */
export const giftSizeText = (sizes: Record<Currency, number>): string =>
  `Gift size: ${CURRENCIES.map((c) => `${sizes[c]} ${CURRENCY_EMOJI[c]}`).join(' or ')}`;
