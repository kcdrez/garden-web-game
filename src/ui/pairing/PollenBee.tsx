import { useRef, type RefObject } from 'react';
import type { Clearing } from '../../game/pairing';
import { beeFolk } from '../../game/beeKnack';
import { beeStatus } from '../../game/beeStatus';
import { NURSERY } from '../../mode';
import { beeLabel } from '../bees/beeWords';
import { BeePopover } from '../bees/BeePopover';
import { isSelected } from '../uiState';
import type { ViewProps } from '../viewProps';
import { useBeeLeaving } from './useBeeLeaving';
import { useBeeRoute } from './useBeeRoute';

/** The parents while a bee is pollinating them (first-picked first: stop 1), or null. */
const flyingBetween = (clearing: Clearing | null): [number, number] | null =>
  clearing?.stage === 'pairing' ? clearing.seedling.parents : null;

/**
 * A nursery spot's pollinating bee (bee-path spec §1, D126; one per spot, D183): it flies first parent → other parent →
 * the seed in its spot → back, in their own spots (rooted plants stay put). Leaves when the seed opens. Where the bees
 * are folk (the Meadow builds) it is the bee's tap target, opening its card, and the flight waits while it's open
 * (bee batch 2); else decoration: aria-hidden.
 */
export function PollenBee({ spot, clearing, ...props }: ViewProps & { spot: number; clearing: Clearing | null }) {
  const ref = useRef<HTMLElement>(null);
  const parents = flyingBetween(clearing);
  const leaving = useBeeLeaving(parents !== null);
  useBeeRoute(ref, spot, parents);
  if (!parents && !leaving) return null;
  const folk = clearing?.stage === 'pairing' && !leaving ? beeFolk(clearing.bee, NURSERY) : null;
  if (!folk || clearing?.stage !== 'pairing') return <span ref={ref as RefObject<HTMLSpanElement>} className={`pollen-bee${leaving ? ' leaving' : ''}`} aria-hidden="true">🐝</span>;
  const { bee } = clearing;
  const button = (
    <button ref={ref as RefObject<HTMLButtonElement>} className={`pollen-bee tappable${isSelected(props.ui, 'bee', bee) ? ' selected' : ''}`} data-action="bee" data-bee={bee} data-status="flying"
      aria-label={beeLabel(folk.name, beeStatus(props.s, bee, props.now))}>🐝</button>
  );
  return <BeePopover {...props} bee={bee} trigger={button} />;
}
