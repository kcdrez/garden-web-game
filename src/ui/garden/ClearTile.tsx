import { isBuilding } from '../../game/buildSlot';
import { clearStrandsGarden } from '../../game/plotUnlocks';
import { DetailsPopover } from '../details/DetailsPopover';
import { isSelected } from '../uiState';
import type { ViewProps } from '../viewProps';
import { BuildDetails } from '../common/BuildDetails';
import { clearTagText, clearTileLabel, ROCKY_PLOT } from './labels';
import { IconText } from '../common/IconText';

type ClearTileProps = ViewProps & { index: number; t: string; cost: number; buildMs: number };

/**
 * A plot to clear: a tap always opens its details, with the Clear button inside (D37). Short of
 * coins it looks different before you tap (warning tag), and the details say why not (R2 #15).
 */
export function ClearTile({ s, now, ui, actions, index, t, cost, buildMs }: ClearTileProps) {
  const short = s.coins < cost;
  const open = isSelected(ui, 'plot', index);
  const busy = isBuilding(s);
  const stranded = clearStrandsGarden(s, now, index);
  const tag = clearTagText(cost);
  const tile = (
    <button className={`plot locked clear${short ? ' short' : ''}${open ? ' selected' : ''}${t}`} data-action="clear-details" data-plot={index}
      aria-label={clearTileLabel(cost, busy)}>
      <span className="plot-icon rock" aria-hidden="true">🪨</span>
      <span className={`tag${short ? ' warn dash' : ''}`} aria-hidden="true"><IconText text={tag} /></span>
    </button>
  );
  return (
    <DetailsPopover open={open} onOpenChange={(o) => actions.showBuildDetails('plot', index, o, short)} trigger={tile}>
      <BuildDetails s={s} now={now} head={ROCKY_PLOT} action="unlock-plot" verb="Clear plot" plot={index} cost={cost} buildMs={buildMs}
        onBuild={() => actions.unlockPlot(index)} onBlocked={actions.blockedTap} stranded={stranded} />
    </DetailsPopover>
  );
}
