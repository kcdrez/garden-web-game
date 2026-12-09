import { researchName, type ResearchId } from '../../game/content';
import { isBuilding } from '../../game/buildSlot';
import { areaOpen, plotBuildStatus } from '../../game/plotUnlocks';
import { Bar } from '../common/Bar';
import { formatDuration } from '../format';
import type { ViewProps } from '../viewProps';

type TileProps = ViewProps & { index: number; t: string };

/**
 * Any locked tile can be unlocked (for herbs, where a plot is matters). They all show the same
 * price: the next plot's. The fenced area says what opens it.
 */
export function LockedTile(props: TileProps) {
  const { s, now, index, t } = props;
  const plotBuild = plotBuildStatus(s, now);
  // The fenced area: research opens it (KC, 2026-12-08, option A).
  if (!areaOpen(s, index)) return <FencedTile t={t} />;
  if (plotBuild.kind === 'building') {
    if (plotBuild.index !== index) return <LaterTile t={t} />;
    return <BuildingTile t={t} progress={plotBuild.progress} remainingMs={plotBuild.remainingMs} />;
  }
  if (plotBuild.next === null) return <NeedsResearchTile t={t} research={plotBuild.needsResearch} />;
  return <UnlockTile {...props} cost={plotBuild.next.cost} buildMs={plotBuild.next.buildMs} />;
}

const FencedTile = ({ t }: { t: string }) => (
  <div className={`plot locked fenced${t}`} data-tip={`Study ${researchName('soil2')} in the Almanac to open this part of the garden`}>
    <span className="plot-icon">📖</span><span className="plot-label">{researchName('soil2')}</span>
  </div>
);

/** The plot being built: 🛠️ and its progress. */
const BuildingTile = ({ t, progress, remainingMs }: { t: string; progress: number; remainingMs: number }) => (
  <div className={`plot locked${t}`}>
    <span className="plot-icon">🛠️</span>
    <Bar progress={progress} />
    <span className="plot-time">{formatDuration(remainingMs)}</span>
  </div>
);

/** Another plot is being built: this one waits. */
const LaterTile = ({ t }: { t: string }) => <div className={`plot locked later${t}`}><span className="plot-icon">🔒</span></div>;

/** No plot to buy until the research says so. */
const NeedsResearchTile = ({ t, research }: { t: string; research?: ResearchId }) => (
  <div className={`plot locked later${t}`}>
    <span className="plot-icon">📖</span>
    <span className="plot-label">{research ? researchName(research) : ''}</span>
  </div>
);

/** Buy this plot: its price and build time (🔨 while the builder is busy). */
function UnlockTile({ s, actions, index, t, cost, buildMs }: TileProps & { cost: number; buildMs: number }) {
  const busy = isBuilding(s);
  return (
    <button className={`plot locked${t}`} data-action="unlock-plot" data-plot={index} disabled={busy || s.coins < cost}
      onClick={() => actions.unlockPlot(index)}>
      <span className="plot-icon">{busy ? '🔨' : '🔒'}</span>
      <span className="plot-label">{cost} 🪙</span>
      <span className="plot-time">{formatDuration(buildMs)}</span>
    </button>
  );
}
