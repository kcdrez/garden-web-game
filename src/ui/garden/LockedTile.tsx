import type { ResearchId } from '../../game/content';
import { nextPlotHeld, plotBuildStatus } from '../../game/plotUnlocks';
import { Bar } from '../common/Bar';
import { formatDuration } from '../format';
import type { ViewProps } from '../viewProps';
import { ClearTile } from './ClearTile';
import { HeldTile } from './HeldTile';

type TileProps = ViewProps & { index: number; t: string };

/**
 * A tile you don't own yet, in an open area (the fenced area is one meadow, see `Meadow`). Any of
 * them can be cleared (for herbs, where a plot is matters); they all show the next plot's price.
 * During the tutorial, once plot 2 is yours or being cleared, the rest are held (D64).
 */
export function LockedTile(props: TileProps) {
  const { s, now, index, t, actions } = props;
  const plotBuild = plotBuildStatus(s, now);
  const building = plotBuild.kind === 'building' && plotBuild.index === index;
  if (!building && nextPlotHeld(s)) return <HeldTile t={t} onTap={actions.explainHeldPlot} />;
  if (plotBuild.kind === 'building') {
    if (!building) return <LaterTile t={t} />;
    return <BuildingTile t={t} index={index} progress={plotBuild.progress} remainingMs={plotBuild.remainingMs} />;
  }
  if (plotBuild.next === null) return <NeedsResearchTile t={t} research={plotBuild.needsResearch ?? 'soil2'} onTap={actions.explainResearch} />;
  // D37: every plot to clear opens its details first (a build spends coins and the builder, and can't be undone).
  return <ClearTile {...props} cost={plotBuild.next.cost} buildMs={plotBuild.next.buildMs} />;
}

/**
 * The plot being built: 🛠️ and its progress (bar and time share one status line, like a growing plot).
 * Focusable from script only, so the builder chip can bring it into view (#44).
 */
const BuildingTile = ({ t, index, progress, remainingMs }: { t: string; index: number; progress: number; remainingMs: number }) => (
  <div className={`plot locked${t}`} data-plot={index} tabIndex={-1}>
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
