// Words and class names for the friend views.

import { CURRENCIES, PERSONALITIES, PETALS, PLANTS, type Currency, type PlantId } from '../../game/content';
import type { Friend, FriendStage } from '../../game/friends';
import type { WellMothers } from '../../game/wellMothers';
import { CURRENCY_EMOJI } from '../format';

/** What a ready friend says. */
export const READY_LINE = '“I think I’m ready.”';

/** What putting down roots means (their Next step box), name first. */
export const nextStepText = (name: string): string =>
  `${name} can move to the Meadow. They keep giving gifts there while they drink, and this plot frees up.`;

/** Her stage in a word. */
export const stageText = (stage: FriendStage): string => (stage.kind === 'friend' ? 'Friend' : 'Grown');

/** Under her name in her details: `Eager radish · Friend`. */
export const friendSubline = (friend: Friend, plant: PlantId, stage: FriendStage): string =>
  `${PERSONALITIES[friend.personality].name} ${PLANTS[plant].name.toLowerCase()} · ${stageText(stage)}`;

/** More info's last line: `Eager: grows faster`. */
export const perkText = (friend: Friend): string => `${PERSONALITIES[friend.personality].name}: ${PERSONALITIES[friend.personality].perk}`;

/** Her next stage on the front of her details (KC #22): `Grows up in` / `12m 25s`, or null once she's ready. */
export function nextStageRow(stage: FriendStage): { label: string; ms: number } | null {
  if (stage.kind === 'friend') return { label: 'Grows up in', ms: stage.grownInMs };
  if (stage.kind === 'grown') return { label: 'Ready to put down roots in', ms: stage.readyInMs };
  return null;
}

/** Put down roots' subline: where they go, and how many drink there now. */
export const graduateSubline = (w: WellMothers | null): string =>
  w ? `to the Meadow · ${w.drinking} of ${w.total} drinking` : 'to the Meadow';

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
