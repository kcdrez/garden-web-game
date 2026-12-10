import { hiveStatus, type HiveStatus } from '../../game/hive';
import type { GameState } from '../../game/state';
import { LinkedLine } from '../common/LinkedLine';
import { Row } from '../common/Row';
import { Upgrading } from '../common/Upgrading';
import type { ViewProps } from '../viewProps';
import { BoxesRow } from './BoxesRow';
import { HiveBuildRow } from './HiveBuildRow';
import { HiveSlot } from './HiveSlot';
import { hiveBuiltText } from './labels';

/** The beehive: build it, watch it being built, then its slots and its 📦 Boxes. */
export function BeesTab({ s, now, actions }: ViewProps) {
  const hive = hiveStatus(s, now);
  switch (hive.kind) {
    case 'locked':
      return null;
    case 'available':
      return <HiveBuildRow s={s} now={now} actions={actions} cost={hive.cost} buildMs={hive.buildMs} />;
    case 'building':
      return <Row><span className="stack">Beehive <Upgrading progress={hive.progress} remainingMs={hive.remainingMs} /></span></Row>;
    case 'built':
      return (
        <>
          <Hive s={s} hive={hive} />
          <BoxesRow s={s} now={now} actions={actions} />
          <p className="muted hive-note"><LinkedLine text={hiveBuiltText(s)} actions={actions} /></p>
        </>
      );
  }
}

/** One slot per flower the hive holds; the first is being turned into honey. */
function Hive({ s, hive }: { s: GameState; hive: Extract<HiveStatus, { kind: 'built' }> }) {
  return (
    <div className={`hive${hive.queue.length ? '' : ' idle'}`}>
      <span className="hive-icon">🐝</span>
      {Array.from({ length: hive.capacity }, (_, i) => (
        <HiveSlot key={i} s={s} index={i} flower={hive.queue[i]} working={i === 0 && hive.nextHoneyInMs !== null}
          nextHoneyInMs={hive.nextHoneyInMs} />
      ))}
    </div>
  );
}
