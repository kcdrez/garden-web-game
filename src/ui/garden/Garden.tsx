import { cornerTiles } from '../../game/corners';
import { areaOpen } from '../../game/plotUnlocks';
import { hasResearched } from '../../game/research';
import type { ViewProps } from '../viewProps';
import { PotInfo } from './PotInfo';
import { PotLayer } from './PotLayer';
import { SeedBar } from './SeedBar';
import { SeedInfo } from './SeedInfo';
import { Tile } from './Tile';

/** The garden: the wooden bed (plots and pots), the selected pot's card, and under it the dock (seed tray and info). */
export function Garden(props: ViewProps) {
  const { s, now, ui } = props;
  const herbsOpen = hasResearched(s, 'herbs1');
  // The selected pot's plots light up.
  const touched = ui.selectedPot !== null && s.pots[ui.selectedPot] ? cornerTiles(ui.selectedPot) : [];
  return (
    <section className="garden" aria-label="Garden">
      <div className="bed">
        <div className="plots">
          {s.plots.map((_, i) => <Tile key={i} {...props} index={i} touched={touched.includes(i)} />)}
          {!areaOpen(s, 2) && <div className="fence" aria-hidden="true" />}
          <PotLayer {...props} herbsOpen={herbsOpen} />
        </div>
      </div>
      <PotInfo {...props} />
      <div className="dock">
        <SeedBar {...props} />
        <SeedInfo s={s} now={now} ui={ui} herbsOpen={herbsOpen} />
      </div>
    </section>
  );
}
