import { PLANTS, type PlantId } from '../../game/content';
import { hiveMsFor, queuedHoney } from '../../game/hive';
import type { GameState } from '../../game/state';
import { Bar } from '../common/Bar';
import { flowerHoney, formatDuration } from '../format';

/** One hive slot (queue place `index`): empty, or a flower waiting; the `working` one shows its progress to honey. */
export function HiveSlot({ s, index, flower, working, nextHoneyInMs }: {
  s: GameState; index: number; flower: PlantId | undefined; working: boolean; nextHoneyInMs: number | null;
}) {
  if (!flower) return <span className="slot empty" />;
  const ms = hiveMsFor(s, flower);
  const progress = working ? 1 - nextHoneyInMs! / ms : 0;
  const title = `${flowerHoney(queuedHoney(s, index))} 🍯 · ${formatDuration(ms)}`;
  return (
    <span className={`slot${working ? ' working' : ''}`} title={title}>
      {PLANTS[flower].emoji}{working && <Bar progress={progress} />}
    </span>
  );
}
