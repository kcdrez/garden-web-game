// The 👷 build button's subline (D46, #73/#74, #94) and a build's "not yet" job box: pure, amounts in, words out.

import type { GameState } from '../../game/state';
import type { Blocked } from '../actions/types';
import type { CalloutInfo } from '../callout/useCallout';
import { builderFreeInMs } from './builder';
import { moreCoins } from '../garden/needLines';
import { spokenDuration } from '../garden/recipe';
import { formatDuration } from '../format';

/** What the button says under its verb, the same for screen readers, and whether it can start. */
export type BuildButtonWords = { sub: string; spoken: string; canStart: boolean };

/** A build's price and time, minus first (§4a): `−60 🪙 · 2m` (the button and the builder's rows say it the same way). */
export const costAndTime = (cost: number, buildMs: number): string => `−${cost} 🪙 · ${formatDuration(buildMs)}`;

/** The same, read out: `60 Coins, 2 minutes`. */
export const spokenCostAndTime = (cost: number, buildMs: number): string => `${cost} Coins, ${spokenDuration(buildMs)}`;

/**
 * Short of coins wins (you can act on it; busy resolves itself): `Need 88 more 🪙`; then
 * `Builder busy · 12m`; else the cost, minus first (§4a): `−40 🪙`. With `buildMs` (a build's details,
 * #94) the time goes on the subline too, `−40 🪙 · 30m`; the panels keep the time in their row.
 */
export function buildButtonWords(short: number, busyMs: number | null, cost: number, buildMs?: number): BuildButtonWords {
  if (short > 0) return { sub: `Need ${short} more 🪙`, spoken: `need ${moreCoins(short)}`, canStart: false };
  if (busyMs !== null) return { sub: `Builder busy · ${formatDuration(busyMs)}`, spoken: `builder busy, ${spokenDuration(busyMs)}`, canStart: false };
  if (buildMs !== undefined) return { sub: costAndTime(cost, buildMs), spoken: spokenCostAndTime(cost, buildMs), canStart: true };
  return { sub: `−${cost} 🪙`, spoken: `−${cost} Coins`, canStart: true };
}

/**
 * A build the guard would refuse, since nothing could be planted after it (#191, #197): blocked, the reason on the button.
 * [PLACEHOLDER: words; Arthur checks them in the spot-check]
 */
export const STRANDED_WORDS: BuildButtonWords = { sub: 'Keep 🪙 for a seed', spoken: 'keep enough Coins for a seed', canStart: false };

/** The button's words for this game: how many coins short, how long the builder is busy, or that it would strand the garden. */
export const buildWordsFor = (s: GameState, now: number, cost: number, buildMs?: number, stranded = false): BuildButtonWords =>
  stranded ? STRANDED_WORDS : buildButtonWords(Math.max(0, cost - s.coins), builderFreeInMs(s, now), cost, buildMs);

/**
 * Why the button can't start (audit item 1 B): not open yet, a callout says what opens it (`locked`); short of coins
 * pulses them; busy, the subline says so.
 */
export function buildBlocked(words: BuildButtonWords, coinsShort: boolean, locked?: CalloutInfo): Blocked | null {
  if (words.canStart) return null;
  if (locked) return { why: locked };
  return coinsShort ? { short: 'coins' } : {};
}

/** A build that isn't open yet (the Hive after the tutorial, D65): its price shown, the button disabled; the lock line says why. */
export const lockedBuildWords = (cost: number): BuildButtonWords => ({ sub: `−${cost} 🪙`, spoken: `${cost} Coins. Locked.`, canStart: false });

/** The "not yet" job box in a build's details (#94): `Costs 80 🪙 · 30m` (§4a: "Costs" for a price in a details box). */
export const jobBoxText = (cost: number, buildMs: number): string => `Costs ${cost} 🪙 · ${formatDuration(buildMs)}`;

/** The job box read out: `Costs 80 coins, 30 minutes.`, and when short, `You have 28.` */
export const jobBoxSpoken = (cost: number, buildMs: number, have: number): string =>
  `Costs ${spokenCostAndTime(cost, buildMs)}.${have < cost ? ` You have ${have}.` : ''}`;
