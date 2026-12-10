import { PLANTS } from '../../game/content';
import { herbHelp, waterCostAt } from '../../game/herbs';
import { plantingId } from '../uiState';
import type { ViewProps } from '../viewProps';
import { HelperMark, HerbBadge } from './HerbBadges';
import { emptyPlotLabel, emptyTagText } from './labels';

/**
 * An empty plot: tap to plant the selected seed, shown faded on the soil (R2). Chives next to it:
 * planting takes less water.
 */
export function EmptyPlot({ s, now, ui, actions, index, t }: ViewProps & { index: number; t: string }) {
  const def = PLANTS[plantingId(s, ui)];
  // Herbs go in pots on the corners, not in plots.
  const chives = def.kind === 'herb' ? null : herbHelp(s, index, now, 'water');
  const chivesWater = chives ? waterCostAt(s, index, def.id, now) : null;
  const tag = emptyTagText(def, chivesWater);
  return (
    <button className={`plot empty${t}`} data-action="plant" data-plot={index} aria-label={emptyPlotLabel(def, chivesWater)}
      onClick={(e) => actions.plant(index, e.currentTarget)}>
      {chives && <HelperMark>{[<HerbBadge key="chives" herb={chives.herb} tip="less water" />]}</HelperMark>}
      {tag && <span className="plot-icon ghost" aria-hidden="true">{def.emoji}</span>}
      {tag && <span className="tag">{tag}</span>}
    </button>
  );
}
