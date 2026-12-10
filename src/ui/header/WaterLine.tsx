import { fillStyle } from '../common/Bar';
import { useGlintDelay } from '../common/useGlintDelay';

type WaterLineProps = { progress: number; /** The next batch's due time, or null when the well is full. */ dueAt: number | null };

/**
 * The fill toward the next batch (phase-4 spec §3): the shared glint while a batch is coming, still when full. Keyed by
 * the batch, so a landed batch restarts the line from empty instead of easing back from full.
 */
export function WaterLine({ progress, dueAt }: WaterLineProps) {
  const delay = useGlintDelay();
  return (
    <span className={`res-line${dueAt === null ? ' still' : ''}`}>
      <i key={dueAt ?? 'full'} style={fillStyle(progress, delay)} />
    </span>
  );
}
