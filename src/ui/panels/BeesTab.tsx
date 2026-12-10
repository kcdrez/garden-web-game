import { hiveStatus, type HiveStatus } from '../../game/hive';
import type { GameState } from '../../game/state';
import { BuildButton } from '../common/BuildButton';
import { LinkedLine } from '../common/LinkedLine';
import { Row } from '../common/Row';
import { Upgrading } from '../common/Upgrading';
import type { ViewProps } from '../viewProps';
import { HiveSlot } from './HiveSlot';
import { hiveBuiltText, hiveNoteText } from './labels';

/** The beehive: build it, watch it being built, then its slots. */
export function BeesTab({ s, now, actions }: ViewProps) {
  const hive = hiveStatus(s, now);
  switch (hive.kind) {
    case 'locked':
      return null;
    case 'available': {
      const note = <span className="muted"><LinkedLine text={hiveNoteText(s, hive.buildMs)} actions={actions} /></span>;
      return (
        <Row>
          <span className="stack">Beehive {note}</span>
          <BuildButton s={s} now={now} action="build-hive" verb="Build" cost={hive.cost} onClick={actions.buildHive} />
        </Row>
      );
    }
    case 'building':
      return <Row><span className="stack">Beehive <Upgrading progress={hive.progress} remainingMs={hive.remainingMs} /></span></Row>;
    case 'built':
      return (
        <>
          <Hive s={s} hive={hive} />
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
        <HiveSlot key={i} s={s} flower={hive.queue[i]} working={i === 0 && hive.nextHoneyInMs !== null}
          nextHoneyInMs={hive.nextHoneyInMs} />
      ))}
    </div>
  );
}
