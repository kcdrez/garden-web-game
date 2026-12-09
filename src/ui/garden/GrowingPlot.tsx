import { PLANTS } from '../../game/content';
import type { PlotStatus } from '../../game/growth';
import { Bar } from '../common/Bar';
import { formatDuration } from '../format';
import { PlantFace } from '../PlantFace';
import type { ViewProps } from '../viewProps';
import { DigUpButton } from './DigUpButton';
import { Badges, HerbBadge, mintBadge } from './HerbBadges';
import { growingIcon } from './labels';

type Growing = Extract<PlotStatus, { kind: 'growing' }>;

/** A growing plot: its sprout (or B+ art), name, progress and time left. */
export function GrowingPlot({ s, now, actions, index, t, status }: ViewProps & { index: number; t: string; status: Growing }) {
  const plot = s.plots[index]!;
  const def = PLANTS[status.plant];
  const icon = growingIcon(def, plot.picks, status.progress);
  // A basil next to it is fully grown: it grows faster.
  const basil = status.boosted ? <HerbBadge key="basil" herb="basil" tip="growing faster" /> : null;
  return (
    <div className={`plot growing${status.boosted ? ' boosted' : ''}${t}`}>
      <DigUpButton index={index} actions={actions} />
      <Badges>{[basil, mintBadge(s, index, def.id, now)]}</Badges>
      <span className="plot-icon"><PlantFace plant={def.id} colour={plot.colour} stage="sprout" fallback={icon} /></span>
      <span className="plot-label">{def.name}</span>
      <Bar progress={status.progress} />
      <span className="plot-time">{formatDuration(status.remainingMs)}</span>
    </div>
  );
}
