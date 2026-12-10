import type { PlantId } from '../../game/content';
import { hiveStatus } from '../../game/hive';
import type { GameState } from '../../game/state';
import { Row } from '../common/Row';
import { Upgrading } from '../common/Upgrading';
import type { ViewProps } from '../viewProps';
import { BoxesRow } from './BoxesRow';
import { HiveBuildRow } from './HiveBuildRow';
import { HiveSlot } from './HiveSlot';

/**
 * The beehive: build it, watch it being built (its slots shown: a flower can wait there, D174), then its slots and its
 * 📦 Boxes (its #107 line is the about line, D139).
 */
export function BeesTab({ s, now, actions }: ViewProps) {
  const hive = hiveStatus(s, now);
  switch (hive.kind) {
    case 'locked':
      return null;
    case 'available':
      return <HiveBuildRow s={s} now={now} actions={actions} cost={hive.cost} buildMs={hive.buildMs} />;
    case 'building':
      return (
        <>
          <Row><span className="stack">Beehive <Upgrading progress={hive.progress} remainingMs={hive.remainingMs} /></span></Row>
          <Hive s={s} queue={hive.queue} capacity={hive.capacity} building nextHoneyInMs={null} />
        </>
      );
    case 'built':
      return (
        <>
          <Hive s={s} queue={hive.queue} capacity={hive.capacity} nextHoneyInMs={hive.nextHoneyInMs} />
          <BoxesRow s={s} now={now} actions={actions} />
        </>
      );
  }
}

type HiveProps = { s: GameState; queue: PlantId[]; capacity: number; building?: boolean; nextHoneyInMs: number | null };

/** One slot per flower the hive holds; the first is being turned into honey (none while the hive is being built, D174). */
function Hive({ s, queue, capacity, building = false, nextHoneyInMs }: HiveProps) {
  return (
    <div className={`hive${queue.length ? '' : ' idle'}`}>
      <span className="hive-icon">🐝</span>
      {Array.from({ length: capacity }, (_, i) => (
        <HiveSlot key={i} s={s} index={i} flower={queue[i]} building={building} nextHoneyInMs={nextHoneyInMs} />
      ))}
    </div>
  );
}
