// The 👷 build button's subline (D46, #73/#74): pure, amounts in, words out.

import { moreCoins } from '../garden/needLines';
import { spokenDuration } from '../garden/recipe';
import { formatDuration } from '../format';

/** What the button says under its verb, the same for screen readers, and whether it can start. */
export type BuildButtonWords = { sub: string; spoken: string; canStart: boolean };

/**
 * Short of coins wins (you can act on it; busy resolves itself): `Need 88 more 🪙`; then
 * `Builder busy · 12m`; else the cost, minus first (§4a): `−40 🪙`. The time sits beside the button.
 */
export function buildButtonWords(short: number, busyMs: number | null, cost: number): BuildButtonWords {
  if (short > 0) return { sub: `Need ${short} more 🪙`, spoken: `need ${moreCoins(short)}`, canStart: false };
  if (busyMs !== null) return { sub: `Builder busy · ${formatDuration(busyMs)}`, spoken: `builder busy, ${spokenDuration(busyMs)}`, canStart: false };
  return { sub: `−${cost} 🪙`, spoken: `−${cost} coins`, canStart: true };
}
