import { PLANTS } from '../../game/content';
import type { PlotStatus } from '../../game/growth';
import { Bar } from '../common/Bar';
import { DetailsPopover } from '../details/DetailsPopover';
import { formatDuration } from '../format';
import { PlantFace } from '../PlantFace';
import { isSelected } from '../uiState';
import type { ViewProps } from '../viewProps';
import { GrowingDetails } from './GrowingDetails';
import { basilBadge, HelperMark, mintBadge } from './HerbBadges';
import { growingIcon } from './labels';

type Growing = Extract<PlotStatus, { kind: 'growing' }>;

/** A growing plot: its sprout (or B+ art), name, progress and time left. One tap: its details. */
export function GrowingPlot({ s, now, ui, actions, index, t, status }: ViewProps & { index: number; t: string; status: Growing }) {
  const plot = s.plots[index]!;
  const def = PLANTS[status.plant];
  const open = isSelected(ui, 'plot', index);
  const icon = growingIcon(def, plot.picks, status.progress);
  const tile = (
    <button className={`plot growing${status.boosted ? ' boosted' : ''}${open ? ' selected' : ''}${t}`} data-action="plot-details" data-plot={index}>
      <HelperMark>{[basilBadge(status.boosted), mintBadge(s, index, def.id, now)]}</HelperMark>
      <span className="plot-icon"><PlantFace plant={def.id} colour={plot.colour} pattern={plot.pattern} stage="sprout" fallback={icon} /></span>
      <span className="plot-label">{def.name}</span>
      <span className="plot-line"><Bar progress={status.progress} /><span className="plot-time">{formatDuration(status.remainingMs)}</span></span>
    </button>
  );
  return (
    <DetailsPopover open={open} onOpenChange={(o) => actions.showDetails('plot', index, o)} trigger={tile}>
      <GrowingDetails s={s} now={now} actions={actions} index={index} status={status} />
    </DetailsPopover>
  );
}
