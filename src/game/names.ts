// Names the player types: their garden's and their friends'. Pure rules.

import { NAMES } from './content';
import type { GameState, Result } from './state';

/** A typed name tidied (trimmed, single spaces, at most NAMES.maxLength), or null if nothing's left. */
export function cleanName(raw: string): string | null {
  const name = raw.trim().replace(/\s+/g, ' ').slice(0, NAMES.maxLength).trim();
  return name || null;
}

/** Name your garden (the header shows it). */
export function renameGarden(s: GameState, raw: string): Result {
  const name = cleanName(raw);
  if (!name) return { ok: false, error: 'Your garden needs a name.' };
  return { ok: true, state: { ...s, gardenName: name } };
}
