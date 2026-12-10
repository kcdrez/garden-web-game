import { PLANTS } from '../../game/content';
import type { PlotStatus } from '../../game/growth';
import { Bar } from '../common/Bar';
import { DetailsPopover } from '../details/DetailsPopover';
import { formatDuration } from '../format';
import { isSelected } from '../uiState';
import type { ViewProps } from '../viewProps';
import { SeedHead } from './SeedHead';
import { SeedingDetails } from './SeedingDetails';
import { seedingPlotLabel } from './seedingLabels';

export type Seeding = Extract<PlotStatus, { kind: 'seeding' }>;

/** A plot going to seed (D76, option A): the bowed parent and its swelling puff, `→ 🪻`, its name, striped bar and time. One tap: its details. */
export function SeedingPlot({ s, ui, actions, index, t, status }: ViewProps & { index: number; t: string; status: Seeding }) {
  const open = isSelected(ui, 'plot', index);
  const tile = (
    <button className={`plot seeding${open ? ' selected' : ''}${t}`} data-action="plot-details" data-plot={index}
      aria-label={seedingPlotLabel(status.plant, status.gives, status.remainingMs)}>
      <SeedHead parent={status.plant} gives={status.gives} progress={status.progress} />
      <span className="plot-label">{PLANTS[status.plant].name}</span>
      <span className="plot-line"><Bar progress={status.progress} cls="seed" /><span className="plot-time">{formatDuration(status.remainingMs)}</span></span>
    </button>
  );
  return (
    <DetailsPopover open={open} onOpenChange={(o) => actions.showDetails('plot', index, o)} trigger={tile}>
      <SeedingDetails s={s} actions={actions} index={index} status={status} />
    </DetailsPopover>
  );
}
