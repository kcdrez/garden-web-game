// Lens lines (D298): a plain-looking friend says once, after their Nth watering, what they carry (or that they carry
// nothing), in their own voice. Never blocking, no dew, no price. Pure rules; the words live in content/personalities.ts.

import { ALL_OF_ME_VOICE, CARRIES_VOICE, CARRIES_WORD, LENS_LINES } from './content';
import type { Friend } from './friends';
import type { Plot } from './growth';
import type { Said } from './voice';

/** The hidden pattern a plain-looking plant carries, or null (nothing hidden, or it already wears a pattern). */
const hiddenKind = (plot: Pick<Plot, 'pattern' | 'copies'>) =>
  plot.pattern?.kind === 'plain' ? plot.copies?.find((c) => c.kind !== 'plain')?.kind : undefined;

/** What this friend's lens line says, or null when they have none (wearing a pattern, or no pattern data at all). */
export function lensText(plot: Pick<Plot, 'pattern' | 'copies'>, friend: Pick<Friend, 'personality'>): string | null {
  if (plot.pattern?.kind !== 'plain') return null;
  const kind = hiddenKind(plot);
  if (kind && kind !== 'plain') return CARRIES_VOICE[friend.personality].replace('{pattern}', CARRIES_WORD[kind]);
  return ALL_OF_ME_VOICE[friend.personality];
}

/** The friend's fields after a watering at `now`: the count, the usual line, and the lens line when it's time. */
export function afterWatering(plot: Plot, friend: Friend, now: number): Pick<Friend, 'waterings' | 'told' | 'said'> {
  const waterings = (friend.waterings ?? 0) + 1;
  const tells = !friend.told && waterings >= LENS_LINES.afterWaterings && lensText(plot, friend) !== null;
  const said: Said = { line: 'watered', at: now, ...(tells ? { tells: true } : {}) };
  return { waterings, told: friend.told || tells, said };
}
