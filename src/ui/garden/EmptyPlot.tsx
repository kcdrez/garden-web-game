import { PLANTS } from '../../game/content';
import { herbHelp, waterCostAt } from '../../game/herbs';
import { plantingId, signShowing } from '../uiState';
import type { ViewProps } from '../viewProps';
import { HelperMark, HerbBadge } from './HerbBadges';
import { emptyPlotLabel, emptyTagText } from './labels';
import { IconText } from '../common/IconText';
import { RestingBee } from './RestingBee';
import { SHOWS } from '../../mode';

type EmptyPlotProps = ViewProps & { index: number; t: string; beeLeaving: boolean; onBeeLeft(): void };

/**
 * An empty plot: tap to plant the selected seed, shown faded on the soil (R2); no `Plant` pill (D144). Chives next to
 * it: planting takes less water, and the tag says how much. While the unlock sign is on, plain soil: nothing is picked
 * until the sign is off (phase 4 P2). A bloom that just left for the Hive (or was sold) leaves its bee here to finish
 * flying off (D174 follow-up 3); with reduced motion it's simply gone.
 */
export function EmptyPlot({ s, now, ui, actions, index, t, beeLeaving, onBeeLeft }: EmptyPlotProps) {
  const id = plantingId(s, ui, SHOWS.shop);
  const def = id === null ? null : PLANTS[id];
  // Herbs go in pots on the corners, not in plots; with nothing picked (the shop hidden, D211), plain soil.
  const chives = !def || def.kind === 'herb' ? null : herbHelp(s, index, now, 'water');
  const chivesWater = chives && def ? waterCostAt(s, index, def.id, now) : null;
  const tag = emptyTagText(chivesWater);
  const sign = signShowing(s, ui);
  const showSeed = !!def && def.kind !== 'herb' && !sign;
  return (
    <button className={`plot empty${t}`} data-action="plant" data-plot={index} aria-label={emptyPlotLabel(def, chivesWater, sign)}
      onClick={(e) => actions.plant(index, e.currentTarget)}>
      {chives && <HelperMark>{[<HerbBadge key="chives" herb={chives.herb} tip="less Water" />]}</HelperMark>}
      {showSeed && <span className="plot-icon ghost" aria-hidden="true">{def?.emoji}</span>}
      {beeLeaving && <span className="plot-icon bee-perch" aria-hidden="true"><RestingBee bee="leaving" onLeft={onBeeLeft} /></span>}
      {showSeed && tag && <span className="tag" aria-hidden="true"><IconText text={tag} /></span>}
    </button>
  );
}
