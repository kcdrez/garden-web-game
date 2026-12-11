import { useEffect, useRef, useState, type RefObject } from 'react';
import { useInView } from '../common/useInView';
import { tokenMs } from '../messageTimes';

/** The clearing's one-off moment (hatch spec §3): the seed opening live, or the smaller greeting for a come-back. */
export type HatchMoment = 'hatching' | 'greeting' | null;

/** How long each moment's class stays: the live beat (its last part, the glow, ends at 105% of it), or the greeting's glow (half). */
const momentMs = (moment: Exclude<HatchMoment, null>): number => tokenMs('--dur-hatch') * (moment === 'hatching' ? 1.1 : 0.5);

/**
 * `hatching` when the seed opens while the clearing is on screen (`closed` turns false: time up, or a wrapped seed
 * tapped open, D214); else `greeting` the first time an unmet seedling comes into view. Each plays once per visit, then
 * the class goes and the picture stays still.
 */
export function useHatchMoment(ref: RefObject<Element | null>, closed: boolean, fresh: boolean): HatchMoment {
  const inView = useInView(ref);
  const [moment, setMoment] = useState<HatchMoment>(null);
  const wasClosed = useRef(closed);
  const played = useRef(false);
  useEffect(() => {
    const opened = wasClosed.current && !closed;
    wasClosed.current = closed;
    if (opened && inView) play('hatching');
  }, [closed]);
  useEffect(() => {
    if (!closed && fresh && inView) play('greeting');
  }, [closed, fresh, inView]);
  useEffect(() => {
    if (!moment) return;
    const t = window.setTimeout(() => setMoment(null), momentMs(moment));
    return () => window.clearTimeout(t);
  }, [moment]);
  function play(next: Exclude<HatchMoment, null>) {
    if (played.current) return;
    played.current = true;
    setMoment(next);
  }
  return moment;
}
