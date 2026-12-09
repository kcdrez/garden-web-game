// Words and class names for the friend views.

import { CURRENCIES, PERSONALITIES, PLANTS, type Currency, type PlantId } from '../../game/content';
import type { Friend, FriendStage } from '../../game/friends';
import type { GiftStatus } from '../../game/gifts';
import { formatDuration } from '../format';

/** Her stage in words: the tile's short form, or the card's with the time to the next one. */
export function stageText(stage: FriendStage, long: boolean): string {
  switch (stage.kind) {
    case 'friend':
      return long ? `Friend · grows up in ${formatDuration(stage.grownInMs)}` : 'Friend';
    case 'grown':
      return long ? `Grown · ready to be a mother in ${formatDuration(stage.readyInMs)}` : 'Grown';
    case 'ready':
      return '“I think I’m ready”';
  }
}

/** The tile's line under her name: `Eager · Friend`, or just what she says once ready. */
export const tileStageText = (friend: Friend, stage: FriendStage): string =>
  stage.kind === 'ready' ? stageText(stage, false) : `${PERSONALITIES[friend.personality].name} · ${stageText(stage, false)}`;

/** The card after her name: ` · Eager radish · perk · `. */
export function cardSummary(friend: Friend, plant: PlantId): string {
  const personality = PERSONALITIES[friend.personality];
  return ` · ${personality.name} ${PLANTS[plant].name.toLowerCase()} · ${personality.perk} · `;
}

/** Before her gift chip on the card. */
export const giftIntro = (gift: GiftStatus): string =>
  gift.kind === 'ripe' ? 'a gift for you:' : `next gift in ${formatDuration(gift.remainingMs)}:`;

/** Her tile's classes: stage, a ripe gift (it bounces), selected, touched by the selected pot. */
export function friendTileClass(stage: FriendStage, ripe: boolean, selected: boolean, t: string): string {
  return `plot friend stage-${stage.kind}${ripe ? ' ready' : ''}${selected ? ' selected' : ''}${t}`;
}

/** 🪙/🍯/📖 numbers in that order, e.g. "50/40/10". */
export const triple = (n: Record<Currency, number>) => CURRENCIES.map((c) => n[c]).join('/');
