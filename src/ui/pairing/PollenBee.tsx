import { useRef } from 'react';
import type { Clearing } from '../../game/pairing';
import { useBeeLeaving } from './useBeeLeaving';
import { useBeeRoute } from './useBeeRoute';

/** The parents while a bee is pollinating them (first-picked first: stop 1), or null. */
const flyingBetween = (clearing: Clearing | null): [number, number] | null =>
  clearing?.stage === 'pairing' ? clearing.seedling.parents : null;

/**
 * The Meadow's one pollinating bee (bee-path spec §1, D126): it flies first parent → other parent → the seed in the
 * clearing → back, in their own spots (rooted plants stay put). Leaves when the seed opens. Decoration: aria-hidden.
 */
export function PollenBee({ clearing }: { clearing: Clearing | null }) {
  const ref = useRef<HTMLSpanElement>(null);
  const parents = flyingBetween(clearing);
  const leaving = useBeeLeaving(parents !== null);
  useBeeRoute(ref, parents);
  if (!parents && !leaving) return null;
  return <span ref={ref} className={`pollen-bee${leaving ? ' leaving' : ''}`} aria-hidden="true">🐝</span>;
}
