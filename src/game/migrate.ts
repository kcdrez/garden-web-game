// Save upgrades: an older save shape in, today's GameState out (or null to start fresh). Pure.

import { POT } from './content';
import type { GameState } from './state';

type SaveV20 = Omit<GameState, 'version' | 'loosePots' | 'potBuild'> & { version: 20 };

/**
 * v20 → v21 (D52 pots): pots already on the bed count as owned. A save that learned 🌿 Herbs 1
 * before the gift existed and has no pot gets it now. [PLACEHOLDER: gift on migration, so no
 * player with Herbs 1 is left with no pot and a 150 🪙 first build]
 */
function fromV20(s: SaveV20): GameState {
  const gift = s.research.done.includes(POT.giftWith) && !s.pots.some(Boolean) ? 1 : 0;
  return { ...s, version: 21, loosePots: gift, potBuild: null };
}

/** Today's save from a parsed one, or null when it's too old (KC, 2026-12-09 and 12-10: no migration before v20). */
export function migrateSave(raw: { version?: number }): GameState | null {
  if (raw.version === 21) return raw as GameState;
  if (raw.version === 20) return fromV20(raw as SaveV20);
  return null;
}
