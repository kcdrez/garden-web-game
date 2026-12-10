import { PLANTS } from '../../game/content';
import { SeedHead } from './SeedHead';
import type { SeedLeaving } from './useSeedLeaving';

/** A head that just finished (seed head spec): its seeds lift off while the parent fades; then the tile is the empty plot. */
export const SeedLeavingTile = ({ index, leaving }: { index: number; leaving: SeedLeaving }) => (
  <div className="plot seeding leaving" data-plot={index} aria-hidden="true">
    <SeedHead parent={leaving.parent} gives={leaving.gives} progress={1} leaving />
    <span className="plot-label">{PLANTS[leaving.parent].name}</span>
    <span className="plot-line" />
  </div>
);
