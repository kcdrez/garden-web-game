// Words and class names for the friend views.

import { CURRENCIES, PERSONALITIES, PETALS, PLANTS, type Currency, type PlantId } from '../../game/content';
import type { Friend, FriendStage } from '../../game/friends';
import type { WellMothers } from '../../game/wellMothers';
import { CURRENCY_EMOJI, formatDuration } from '../format';

/** What a ready friend says. */
export const READY_LINE = '“I think I’m ready.”';

/** What graduating means (her Next step box). */
export const NEXT_STEP_TEXT =
  'She can move to the mother garden. She keeps giving gifts there while she drinks, and frees this plot.';

/** Her stage in words: the short form, or with the time to the next one (More info). */
export function stageText(stage: FriendStage, long: boolean): string {
  switch (stage.kind) {
    case 'friend':
      return long ? `Friend · grows up in ${formatDuration(stage.grownInMs)}` : 'Friend';
    case 'grown':
      return long ? `Grown · ready to be a mother in ${formatDuration(stage.readyInMs)}` : 'Grown';
    case 'ready':
      return long ? 'Grown · ready to be a mother' : 'Grown';
  }
}

/** Under her name in her details: `Eager radish · Friend`. */
export const friendSubline = (friend: Friend, plant: PlantId, stage: FriendStage): string =>
  `${PERSONALITIES[friend.personality].name} ${PLANTS[plant].name.toLowerCase()} · ${stageText(stage, false)}`;

/** More info's last line: `Eager: grows faster · Friend · grows up in 3m`. */
export const perkAndStageText = (friend: Friend, stage: FriendStage): string =>
  `${PERSONALITIES[friend.personality].name}: ${PERSONALITIES[friend.personality].perk} · ${stageText(stage, true)}`;

/** Graduate's subline: where she goes, and how many mothers drink there now. */
export const graduateSubline = (w: WellMothers | null): string =>
  w ? `to the mother garden · ${w.drinking} of ${w.total} drinking` : 'to the mother garden';

/** What the 💧 petal does, filled or not. */
export function petalEffectText(filled: boolean): string {
  const leans = CURRENCY_EMOJI[PETALS.water.tilts];
  return filled ? `Her next gift leans to ${leans} and is a little bigger.` : `Fill it: her next gift leans to ${leans} and grows a little.`;
}

/** Her tile's classes: stage, a ripe gift (ready ring), selected, touched by the selected pot. */
export function friendTileClass(stage: FriendStage, ripe: boolean, selected: boolean, t: string): string {
  return `plot friend stage-${stage.kind}${ripe ? ' ready' : ''}${selected ? ' selected' : ''}${t}`;
}

/** 🪙/🍯/📖 numbers in that order, e.g. "50/40/10". */
export const triple = (n: Record<Currency, number>) => CURRENCIES.map((c) => n[c]).join('/');
