import { PLANTS } from '../../game/content';
import { herbHelp, waterCostAt } from '../../game/herbs';
import type { ViewProps } from '../viewProps';
import { Badges, HerbBadge } from './HerbBadges';
import { plantLabel } from './labels';

/** An empty plot: tap to plant the selected seed. Chives next to it: planting takes less water. */
export function EmptyPlot({ s, now, ui, actions, index, t }: ViewProps & { index: number; t: string }) {
  const def = PLANTS[ui.selectedSeed];
  // Herbs go in pots on the corners, not in plots.
  const chives = def.kind === 'herb' ? null : herbHelp(s, index, now, 'water');
  return (
    <button className={`plot empty${t}`} data-action="plant" data-plot={index} onClick={() => actions.plant(index)}>
      {chives && <Badges>{[<HerbBadge key="chives" herb={chives.herb} tip="less water" />]}</Badges>}
      <span className="plot-label">{plantLabel(def)}</span>
      {chives && <span className="plot-time">{waterCostAt(s, index, def.id, now)} 💧</span>}
    </button>
  );
}
