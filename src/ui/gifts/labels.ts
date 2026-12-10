// Words for gift chips and boxes (a friend's or a mother's).

import type { GiftStatus } from '../../game/gifts';
import { CURRENCY_EMOJI, formatDuration } from '../format';
import { STATE_WORD } from '../mothers/stateWords';

/** The chip's words: `🍯 ×4` (ripe), `⏸ 40m` (paused, as in the R2 mockups), else `🎁 label`. */
export function giftChipText(gift: GiftStatus, label: string, paused: boolean): string {
  if (gift.kind === 'ripe') return `${CURRENCY_EMOJI[gift.currency]} ×${gift.amount}`;
  return paused ? `⏸ ${formatDuration(gift.remainingMs)}` : `🎁 ${label}`;
}

/** Beside a ripening chip in their details: `Ripe in 4h 48m` or `Paused · Napping` (D89). */
export function giftWhenText(gift: Extract<GiftStatus, { kind: 'ripening' }>, pausedBy?: 'napping' | 'resting'): string {
  if (pausedBy) return `Paused · ${STATE_WORD[pausedBy]}`;
  return `Ripe in ${formatDuration(gift.remainingMs)}`;
}

/** The Collect button's subline: what you get. */
export const collectText = (gift: Extract<GiftStatus, { kind: 'ripe' }>): string => `+${gift.amount} ${CURRENCY_EMOJI[gift.currency]}`;
