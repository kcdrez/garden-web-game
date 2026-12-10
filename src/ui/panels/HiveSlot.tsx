import { PLANTS, type PlantId } from '../../game/content';
import { hiveMsFor, queuedHoney } from '../../game/hive';
import type { GameState } from '../../game/state';
import { Bar } from '../common/Bar';
import { flowerHoney, formatDuration } from '../format';
import { hiveSlotLabel, type HiveSlotState } from './labels';

type HiveSlotProps = { s: GameState; index: number; flower: PlantId | undefined; building: boolean; nextHoneyInMs: number | null };

/** Where queue place `index` stands: the first one works once the Hive is built and making honey. */
function slotState(index: number, building: boolean, nextHoneyInMs: number | null): HiveSlotState {
  if (building) return { kind: 'building' };
  return index === 0 && nextHoneyInMs !== null ? { kind: 'working', remainingMs: nextHoneyInMs } : { kind: 'waiting' };
}

/** One hive slot (queue place `index`): empty, or a flower waiting; the `working` one shows its progress to honey. */
export function HiveSlot({ s, index, flower, building, nextHoneyInMs }: HiveSlotProps) {
  if (!flower) return <span className="slot empty" aria-hidden="true" />;
  const ms = hiveMsFor(s, flower);
  const state = slotState(index, building, nextHoneyInMs);
  const working = state.kind === 'working';
  const progress = working ? 1 - state.remainingMs / ms : 0;
  const honey = flowerHoney(queuedHoney(s, index));
  return (
    <span className={`slot${working ? ' working' : ''}`} title={`${honey} 🍯 · ${formatDuration(ms)}`} role="img" aria-label={hiveSlotLabel(flower, honey, state)}>
      <span aria-hidden="true">{PLANTS[flower].emoji}</span>{working && <Bar progress={progress} />}
    </span>
  );
}
