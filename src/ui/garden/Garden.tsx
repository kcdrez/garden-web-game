import { cornerTiles } from '../../game/corners';
import { areaOpen } from '../../game/plotUnlocks';
import { hasResearched } from '../../game/research';
import { FriendInfo } from '../friends/FriendInfo';
import type { ViewProps } from '../viewProps';
import { PotInfo } from './PotInfo';
import { PotLayer } from './PotLayer';
import { SeedBar } from './SeedBar';
import { SeedInfo } from './SeedInfo';
import { Tile } from './Tile';

/** The garden: the seed bar, the plot grid with its pots, and the selected pot's or friend's card. */
export function Garden(props: ViewProps) {
  const { s, now, ui } = props;
  const herbsOpen = hasResearched(s, 'herbs1');
  // The selected pot's plots light up.
  const touched = ui.selectedPot !== null && s.pots[ui.selectedPot] ? cornerTiles(ui.selectedPot) : [];
  return (
    <section className="garden">
      <SeedBar {...props} />
      <SeedInfo s={s} now={now} ui={ui} herbsOpen={herbsOpen} />
      <div className="plots">
        {s.plots.map((_, i) => <Tile key={i} {...props} index={i} touched={touched.includes(i)} />)}
        {!areaOpen(s, 2) && <div className="fence" aria-hidden="true" />}
        <PotLayer {...props} herbsOpen={herbsOpen} />
      </div>
      <PotInfo {...props} />
      <FriendInfo {...props} />
    </section>
  );
}
