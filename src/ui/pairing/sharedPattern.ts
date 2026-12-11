// Two plants whose pod steps (B2-1, D223): all four seeds would wear one pattern, so one is something new (patterns.ts).
// The gardener says so. Pure: copies in, the pattern out.

import type { PatternId } from '../../game/content';
import { stepsFrom, type PatternCopies } from '../../game/patterns';

type Patterned = { copies?: PatternCopies };

/** The pattern a pair's pod steps from, or null (no step: mixed looks, plain × plain, the ring's last; D209, D223). */
export const sharedPattern = (a: Patterned, b: Patterned): PatternId | null =>
  (a.copies && b.copies ? stepsFrom(a.copies, b.copies) : null);
