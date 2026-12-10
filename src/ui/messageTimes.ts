// How long messages stay (#54, style guide §6 "How long messages stay"). The times live in the
// theme's tokens (`src/theme.css`); this reads them, so the style sheet is the one place to change them.

import type { CalloutInfo } from './callout/useCallout';

/** A theme duration token. */
export type DurationToken = '--dur-callout' | '--dur-callout-long' | '--dur-toast' | '--dur-toast-long' | '--dur-toast-error' | '--dur-base' | '--dur-pulse' | '--dur-voice-beat' | '--dur-hatch' | '--dur-slow' | '--dur-seed-drift' | '--dur-glint';

/** A CSS time (`6s`, `360ms`) in ms; anything else is Infinity (stays until dismissed, so it's never lost). */
export function parseCssTime(value: string): number {
  const m = /^\s*([\d.]+)(ms|s)\s*$/.exec(value);
  if (!m) return Infinity;
  return Number(m[1]) * (m[2] === 's' ? 1000 : 1);
}

/** A callout's time: title only, or longer with a subline or a shortcut button. */
export const calloutToken = (info: CalloutInfo): DurationToken => (info.sub || info.go ? '--dur-callout-long' : '--dur-callout');

/** What sets an ok toast's hint apart from its news (`+1 🎃 Pip's seed · Tap an empty plot to plant`). */
const HINT_SEPARATOR = ' · ';

/** A toast's time: an error stays longest; an ok toast with a hint after ` · ` longer than a plain one (D101). */
export function toastToken(kind: 'ok' | 'error', text: string): DurationToken {
  if (kind === 'error') return '--dur-toast-error';
  return text.includes(HINT_SEPARATOR) ? '--dur-toast-long' : '--dur-toast';
}

/** A token's time in ms, read from the page's root style (browser only). */
export const tokenMs = (token: DurationToken): number =>
  parseCssTime(getComputedStyle(document.documentElement).getPropertyValue(token));
