import { useEffect, useRef, useState } from 'react';
import { useBecameTrue } from '../common/useBecameTrue';

/** The bee on a tile (D65): flying in (it landed while on screen), resting, flying off (the Hive was built), or none. */
export type BeeState = 'arriving' | 'resting' | 'leaving' | null;

/**
 * Where the bee is on this tile, given whether it rests `here` now. After a reload it's simply resting; when it
 * goes it plays its leaving until `left` is called (the animation's end).
 */
export function useBee(here: boolean): { bee: BeeState; left(): void } {
  const arrived = useBecameTrue(here);
  const was = useRef(here);
  const [leaving, setLeaving] = useState(false);
  useEffect(() => {
    if (was.current && !here) setLeaving(true);
    was.current = here;
  }, [here]);
  const bee: BeeState = here ? (arrived ? 'arriving' : 'resting') : leaving ? 'leaving' : null;
  return { bee, left: () => setLeaving(false) };
}
