import { useEffect, useRef, useState } from 'react';
import { useBecameTrue } from '../common/useBecameTrue';

/** The bee on a tile (D65): flying in (it landed while on screen), resting, flying off (the Hive was built), or none. */
export type BeeState = 'arriving' | 'resting' | 'leaving' | null;

/** How long a leaving bee stays at most: its 400ms flight off, and a little more (J2). */
const LEAVE_MS = 450;

/**
 * Where the bee is on this tile, given whether it rests `here` now. After a reload it's simply resting; when it
 * goes it plays its leaving until its flight's time is up, or `left` is called first (the animation's end). The
 * timer lives here, not in the bee's cleanup, so StrictMode's extra cleanup can't end the flight at once (J2).
 */
export function useBee(here: boolean): { bee: BeeState; left(): void } {
  const arrived = useBecameTrue(here);
  const was = useRef(here);
  const [leaving, setLeaving] = useState(false);
  useEffect(() => {
    if (was.current && !here) setLeaving(true);
    was.current = here;
  }, [here]);
  useEffect(() => {
    if (!leaving) return undefined;
    const timer = setTimeout(() => setLeaving(false), LEAVE_MS);
    return () => clearTimeout(timer);
  }, [leaving]);
  const bee: BeeState = here ? (arrived ? 'arriving' : 'resting') : leaving ? 'leaving' : null;
  return { bee, left: () => setLeaving(false) };
}
