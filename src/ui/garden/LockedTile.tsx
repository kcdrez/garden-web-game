import type { ResearchId } from '../../game/content';
import { isBuilding } from '../../game/buildSlot';
import { plotBuildStatus } from '../../game/plotUnlocks';
import { Bar } from '../common/Bar';
import { formatDuration } from '../format';
import type { ViewProps } from '../viewProps';
import { ClearTile } from './ClearTile';

type TileProps = ViewProps & { index: number; t: string };

/**
 * A tile you don't own yet, in an open area (the fenced area is one meadow, see `Meadow`). Any of
 * them can be cleared (for herbs, where a plot is matters); they all show the next plot's price.
 */
export function LockedTile(props: TileProps) {
  const { s, now, index, t, actions } = props;
  const plotBuild = plotBuildStatus(s, now);
  if (plotBuild.kind === 'building') {
    if (plotBuild.index !== index) return <LaterTile t={t} />;
    return <BuildingTile t={t} progress={plotBuild.progress} remainingMs={plotBuild.remainingMs} />;
  }
  if (plotBuild.next === null) return <NeedsResearchTile t={t} research={plotBuild.needsResearch ?? 'soil2'} onTap={actions.explainResearch} />;
  const { cost, buildMs } = plotBuild.next;
  if (s.coins >= cost && !isBuilding(s)) return <OpenClearTile {...props} cost={cost} />;
  return <ClearTile {...props} cost={cost} buildMs={buildMs} />;
}

/** The plot being built: 🛠️ and its progress (bar and time share one status line, like a growing plot). */
const BuildingTile = ({ t, progress, remainingMs }: { t: string; progress: number; remainingMs: number }) => (
  <div className={`plot locked${t}`}>
    <span className="plot-icon">🛠️</span>
    <span className="plot-line"><Bar progress={progress} /><span className="plot-time">{formatDuration(remainingMs)}</span></span>
  </div>
);

/** Another plot is being built: this one waits (a faded rock, nothing to tap). */
const LaterTile = ({ t }: { t: string }) => (
  <div className={`plot locked later${t}`}><span className="plot-icon rock" role="img" aria-label="plot to clear later">🪨</span></div>
);

/** No plot to buy until research says so: a tap says which level, with a shortcut to the Almanac. */
const NeedsResearchTile = ({ t, research, onTap }: { t: string; research: ResearchId; onTap(id: ResearchId, at: Element): void }) => (
  <button className={`plot locked research${t}`} data-action="locked-land" onClick={(e) => onTap(research, e.currentTarget)}>
    <span className="plot-icon rock" aria-hidden="true">🔒</span>
  </button>
);

/** A plot you can clear now: one tap starts the builder. */
function OpenClearTile({ actions, index, t, cost }: TileProps & { cost: number }) {
  return (
    <button className={`plot locked clear${t}`} data-action="unlock-plot" data-plot={index} onClick={() => actions.unlockPlot(index)}>
      <span className="plot-icon rock" aria-hidden="true">🪨</span>
      <span className="tag">Clear · {cost} 🪙</span>
    </button>
  );
}
