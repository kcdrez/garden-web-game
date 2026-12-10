import type { CSSProperties } from 'react';
import { PLANTS, type PlantId } from '../../game/content';
import { SeedPuff } from './SeedPuff';

/** How big the puff is at this point of the head: 45% at the start, full size when done (seed head spec). */
export const puffSwell = (progress: number): number => 0.45 + 0.55 * progress;

type SeedHeadProps = { parent: PlantId; gives: PlantId; progress: number; leaving?: boolean };

/**
 * The seeding tile's picture: the `→ 🪻` result pill (top-left), the parent bowed bottom-left and the puff behind it.
 * `leaving`: the head is done and its seeds lift off (`SeedDrift`) while the parent fades.
 */
export const SeedHead = ({ parent, gives, progress, leaving = false }: SeedHeadProps) => (
  <>
    <span className="seed-result" aria-hidden="true">→<span className="ic">{PLANTS[gives].emoji}</span></span>
    <span className="plot-icon seed-head" aria-hidden="true">
      <span className="seed-parent">{PLANTS[parent].emoji}</span>
      <span className="seed-puff-slot" style={{ '--swell': puffSwell(progress).toFixed(3) } as CSSProperties}>
        <SeedPuff />
        {leaving && <SeedDrift />}
      </span>
    </span>
  </>
);

/** Six cream seeds drifting up and right off the puff, 60ms apart (`--dur-seed-drift`). */
const SeedDrift = () => (
  <span className="seed-drift">{[1, 2, 3, 4, 5, 6].map((n) => <i key={n} style={{ '--n': n } as CSSProperties} />)}</span>
);
