// Words and class names for the friend views.

import { CURRENCIES, PERSONALITIES, PETALS, type Currency } from '../../game/content';
import type { Friend, FriendStage } from '../../game/friends';
import type { WellMothers } from '../../game/wellMothers';
import { CURRENCY_EMOJI } from '../format';

/** What a ready friend says. */
export const READY_LINE = '“I think I’m ready.”';

/** What putting down roots means (their Next step box), name first. */
export const nextStepText = (name: string): string =>
  `${name} can move to the meadow. They keep giving gifts there while they drink, and this plot frees up.`;

/** More info's last line: `Eager: grows faster`. */
export const perkText = (friend: Friend): string => `${PERSONALITIES[friend.personality].name}: ${PERSONALITIES[friend.personality].perk}`;

/**
 * The stage row on the front of their details (KC #22, W1): where they are and the next change,
 * `🌱 Young · full-grown in` / `12m 25s`, `🌿 Grown · to the meadow in` / `4d 20h`; null once ready.
 */
export function nextStageRow(stage: FriendStage): { label: string; ms: number } | null {
  if (stage.kind === 'friend') return { label: '🌱 Young · full-grown in', ms: stage.grownInMs };
  if (stage.kind === 'grown') return { label: '🌿 Grown · to the meadow in', ms: stage.readyInMs };
  return null;
}

/** Put down roots' subline: where they go, and how many drink there now. */
export const graduateSubline = (w: WellMothers | null): string =>
  w ? `to the meadow · ${w.drinking} of ${w.total} drinking` : 'to the meadow';

/** What the 💧 petal does, filled or not. */
export function petalEffectText(filled: boolean): string {
  const leans = CURRENCY_EMOJI[PETALS.water.tilts];
  return filled ? `Their next gift leans to ${leans} and is a little bigger.` : `Fill it: their next gift leans to ${leans} and grows a little.`;
}

/** Her tile's classes: stage, a ripe gift (ready ring), selected, touched by the selected pot. */
export function friendTileClass(stage: FriendStage, ripe: boolean, selected: boolean, t: string): string {
  return `plot friend stage-${stage.kind}${ripe ? ' ready' : ''}${selected ? ' selected' : ''}${t}`;
}

/** 🪙/🍯/📖 numbers in that order, e.g. "50/40/10". */
export const triple = (n: Record<Currency, number>) => CURRENCIES.map((c) => n[c]).join('/');
