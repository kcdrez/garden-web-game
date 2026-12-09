import { isBuilding } from '../../game/buildSlot';
import { DetailsPopover } from '../details/DetailsPopover';
import { isSelected } from '../uiState';
import type { ViewProps } from '../viewProps';
import { ClearPlotDetails } from './ClearPlotDetails';
import { clearTagText } from './labels';

type ClearTileProps = ViewProps & { index: number; t: string; cost: number; buildMs: number };

/**
 * A plot to clear that you can't clear yet (coins short or the builder busy): it looks different
 * before you tap (warning tag), and a tap opens its details with the reason (R2 #15).
 */
export function ClearTile({ s, now, ui, actions, index, t, cost, buildMs }: ClearTileProps) {
  const short = s.coins < cost;
  const open = isSelected(ui, 'plot', index);
  const tile = (
    <button className={`plot locked clear${short ? ' short' : ''}${open ? ' selected' : ''}${t}`} data-action="clear-details" data-plot={index}>
      <span className="plot-icon rock" aria-hidden="true">🪨</span>
      <span className={`tag${short ? ' warn dash' : ''}`}>{clearTagText(cost, isBuilding(s))}</span>
    </button>
  );
  return (
    <DetailsPopover open={open} onOpenChange={(o) => actions.showClearDetails(index, o, short)} trigger={tile}>
      <ClearPlotDetails s={s} now={now} actions={actions} index={index} cost={cost} buildMs={buildMs} />
    </DetailsPopover>
  );
}
