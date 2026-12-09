import { PLANTS, type PlantId } from '../../game/content';
import { hiveMsFor } from '../../game/hive';
import type { GameState } from '../../game/state';
import { Bar } from '../common/Bar';
import { formatDuration } from '../format';

/** One hive slot: empty, or a flower waiting; the `working` one shows its progress to honey. */
export function HiveSlot({ s, flower, working, nextHoneyInMs }: {
  s: GameState; flower: PlantId | undefined; working: boolean; nextHoneyInMs: number | null;
}) {
  if (!flower) return <span className="slot empty" />;
  const ms = hiveMsFor(s, flower);
  const progress = working ? 1 - nextHoneyInMs! / ms : 0;
  return (
    <span className={`slot${working ? ' working' : ''}`} title={`${PLANTS[flower].honey} 🍯 · ${formatDuration(ms)}`}>
      {PLANTS[flower].emoji}{working && <Bar progress={progress} />}
    </span>
  );
}
