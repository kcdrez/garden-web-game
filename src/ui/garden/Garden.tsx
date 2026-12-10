import { GARDEN } from '../../game/content';
import { areaOpen } from '../../game/plotUnlocks';
import { touchedTiles } from '../uiState';
import type { ViewProps } from '../viewProps';
import { Meadow } from './Meadow';
import { DESKTOP, useMediaQuery } from '../common/useMediaQuery';
import { Dock } from './Dock';
import { PotInfo } from './PotInfo';
import { LoosePotChip } from './LoosePotChip';
import { PotLayer } from './PotLayer';
import { Tile } from './Tile';

/** A tile in the fenced area (any one tells whether it's open). */
const FENCED_TILE = Array.from({ length: GARDEN.size }, (_, i) => i).find((i) => GARDEN.areaOf(i) !== 0) ?? 0;

/** The garden: the wooden bed (plots and pots), the pots waiting by it (D52), the selected pot's card, and under it the dock (seed tray and info; on desktop it's the Seeds place, D47). */
export function Garden(props: ViewProps) {
  const { s, ui } = props;
  const desktop = useMediaQuery(DESKTOP);
  const touched = touchedTiles(s, ui);
  return (
    <section className="garden" aria-label="Garden">
      <div className="bed">
        <div className="plots">
          {s.plots.map((_, i) => (areaOpen(s, i) ? <Tile key={i} {...props} index={i} touched={touched.includes(i)} /> : null))}
          {!areaOpen(s, FENCED_TILE) && <Meadow {...props} />}
          <PotLayer {...props} />
        </div>
      </div>
      <LoosePotChip loose={s.loosePots} onTap={props.actions.explainLoosePots} />
      <PotInfo {...props} />
      {!desktop && <Dock {...props} />}
    </section>
  );
}
