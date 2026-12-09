// Words for gift chips and boxes (a friend's or a mother's).

import type { GiftStatus } from '../../game/gifts';
import { CURRENCY_EMOJI, formatDuration } from '../format';

/** The chip's words: `🍯 ×4` (ripe), `⏸ 40m left` (paused), else `🎁 label`. */
export function giftChipText(gift: GiftStatus, label: string, paused: boolean): string {
  if (gift.kind === 'ripe') return `${CURRENCY_EMOJI[gift.currency]} ×${gift.amount}`;
  return paused ? `⏸ ${formatDuration(gift.remainingMs)} left` : `🎁 ${label}`;
}

/** Beside the chip in her details: `ripe in 4h 48m`, `paused while she naps`, or `ready for you`. */
export function giftWhenText(gift: GiftStatus, pausedBy?: 'napping' | 'resting'): string {
  if (gift.kind === 'ripe') return 'ready for you';
  if (pausedBy) return `paused while she ${pausedBy === 'napping' ? 'naps' : 'rests'}`;
  return `ripe in ${formatDuration(gift.remainingMs)}`;
}

/** The Collect button's subline: what you get. */
export const collectText = (gift: Extract<GiftStatus, { kind: 'ripe' }>): string => `+${gift.amount} ${CURRENCY_EMOJI[gift.currency]}`;
