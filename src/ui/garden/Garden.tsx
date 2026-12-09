import { cornerTiles } from '../../game/corners';
import { GARDEN } from '../../game/content';
import { areaOpen } from '../../game/plotUnlocks';
import { hasResearched } from '../../game/research';
import type { ViewProps } from '../viewProps';
import { HarvestTo } from './HarvestTo';
import { Meadow } from './Meadow';
import { PotInfo } from './PotInfo';
import { PotLayer } from './PotLayer';
import { SeedBar } from './SeedBar';
import { SeedInfo } from './SeedInfo';
import { Tile } from './Tile';

/** A tile in the fenced area (any one tells whether it's open). */
const FENCED_TILE = Array.from({ length: GARDEN.size }, (_, i) => i).find((i) => GARDEN.areaOf(i) !== 0) ?? 0;

/** The garden: the wooden bed (plots and pots), the selected pot's card, and under it the dock (seed tray and info). */
export function Garden(props: ViewProps) {
  const { s, ui } = props;
  const herbsOpen = hasResearched(s, 'herbs1');
  // The selected pot's plots light up.
  const touched = ui.selectedPot !== null && s.pots[ui.selectedPot] ? cornerTiles(ui.selectedPot) : [];
  return (
    <section className="garden" aria-label="Garden">
      <div className="bed">
        <div className="plots">
          {s.plots.map((_, i) => (areaOpen(s, i) ? <Tile key={i} {...props} index={i} touched={touched.includes(i)} /> : null))}
          {!areaOpen(s, FENCED_TILE) && <Meadow actions={props.actions} />}
          <PotLayer {...props} herbsOpen={herbsOpen} />
        </div>
      </div>
      <PotInfo {...props} />
      <div className="dock">
        <HarvestTo {...props} />
        <SeedBar {...props} />
        <SeedInfo {...props} />
      </div>
    </section>
  );
}
