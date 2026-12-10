// Words and class names for the friend views.

import { CURRENCIES, PERSONALITIES, PETALS, type Currency, type PersonalityId } from '../../game/content';
import type { Friend, FriendStage } from '../../game/friends';
import type { Plot } from '../../game/growth';
import type { GameState } from '../../game/state';
import type { WellMothers } from '../../game/wellMothers';
import type { Blocked } from '../actions/types';
import { withPlaceLink, type LinkedText } from '../common/links';
import { CURRENCY_EMOJI, formatHalves } from '../format';
import { awakeCountText } from '../mothers/stateWords';

/** What moving to the Meadow means (their Next step box), name first, the Meadow a place link (D56). */
export const nextStepText = (name: string): LinkedText =>
  withPlaceLink(`${name} can move to the `, 'mothers', ". There they bring gifts while they're awake, and this plot frees up.");

/** A line plant's personality and where it came from (#63): `Generous, like Maple`. */
export const likeParentText = (personality: PersonalityId, parent: string): string => `${PERSONALITIES[personality].name}, like ${parent}`;

/** The rooted plant whose line seed this plot grew from (#63), or undefined (a shop seed, a seedling). */
export const lineParentName = (s: GameState, plot: Pick<Plot, 'line'>): string | undefined =>
  plot.line ? s.mothers?.[plot.line.mother]?.name : undefined;

/** More info's last line: `Eager: grows faster`. */
export const perkText = (friend: Friend): string => `${PERSONALITIES[friend.personality].name}: ${PERSONALITIES[friend.personality].perk}`;

/**
 * The stage row on the front of their details (KC #22, W1): where they are and the next change,
 * `🌱 Young · full-grown in` / `12m 25s`, `🌿 Grown · to the meadow in` / `4d 20h`; null once ready.
 */
export function nextStageRow(stage: FriendStage): { label: string; ms: number } | null {
  if (stage.kind === 'friend') return { label: '🌱 Young · full-grown in', ms: stage.grownInMs };
  if (stage.kind === 'grown') return { label: '🌿 Grown · to the Meadow in', ms: stage.readyInMs };
  return null;
}

/** Move to the Meadow's subline (D107): how many are awake there now, or, with no Meadow yet, what it frees. */
export const graduateSubline = (w: WellMothers | null): string =>
  w ? `${awakeCountText(w.drinking, w.total)} there` : 'This plot frees up';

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

/** More info's size line (D93), in the player's own units: `Gift size: 192 🪙, or 16 🍯, or 16 📖`. */
export const giftSizeText = (sizes: Record<Currency, number>): string =>
  `Gift size: ${CURRENCIES.map((c) => `${sizes[c]} ${CURRENCY_EMOJI[c]}`).join(', or ')}`;
