// Words for gift chips and boxes (a friend's or a mother's).

import type { Currency } from '../../game/content';
import { giftLeaning, type GiftStatus } from '../../game/gifts';
import { CURRENCY_EMOJI, formatDuration } from '../format';
import { STATE_WORD } from '../mothers/stateWords';
import { POLLINATING_WORD } from '../pairing/labels';

/** The chip's words: `🍯 ×4` (ripe), `⏸ 40m` (paused, as in the R2 mockups), else `🎁 label`. */
export function giftChipText(gift: GiftStatus, label: string, paused: boolean): string {
  if (gift.kind === 'ripe') return `${CURRENCY_EMOJI[gift.currency]} ×${gift.amount}`;
  return paused ? `⏸ ${formatDuration(gift.remainingMs)}` : `🎁 ${label}`;
}

/** The ripening chip's glance label (D113): its likely currencies as icons, `🪙 🍯`; screen readers keep the words. */
export const giftIcons = (percent: Record<Currency, number>): string => giftLeaning(percent).map((c) => CURRENCY_EMOJI[c]).join(' ');

/** Why a rooted plant's gift waits: they nap, rest, or a bee is pollinating them (test 2: both skip a gift). */
export type GiftPause = 'napping' | 'resting' | 'pairing';

const PAUSE_WORD: Record<GiftPause, string> = { napping: STATE_WORD.napping, resting: STATE_WORD.resting, pairing: POLLINATING_WORD };

/** Beside a ripening chip in their details: `Ripe in 4h 48m` or `Paused · Napping` (D89), `Paused · Pollinating`. */
export function giftWhenText(gift: Extract<GiftStatus, { kind: 'ripening' }>, pausedBy?: GiftPause): string {
  if (pausedBy) return `Paused · ${PAUSE_WORD[pausedBy]}`;
  return `Ripe in ${formatDuration(gift.remainingMs)}`;
}

/** The Collect button's subline: what you get. */
export const collectText = (gift: Extract<GiftStatus, { kind: 'ripe' }>): string => `+${gift.amount} ${CURRENCY_EMOJI[gift.currency]}`;
