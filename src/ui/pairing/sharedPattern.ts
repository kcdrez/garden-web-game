// Two plants that share a pattern (B2-1, D220): their seed won't keep it (the ring, patterns.ts), so the picker and the
// gardener say so. Pure: looks in, the shared pattern out.

import type { PatternId } from '../../game/content';
import type { Pattern } from '../../game/patterns';

type Patterned = { pattern?: Pattern };

/** The pattern both wear, or null (different patterns, or plain: plain × plain stays plain, D209). */
export function sharedPattern(a: Patterned, b: Patterned): PatternId | null {
  const kind = a.pattern?.kind ?? 'plain';
  return kind !== 'plain' && b.pattern?.kind === kind ? kind : null;
}
