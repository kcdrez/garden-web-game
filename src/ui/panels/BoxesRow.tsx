import { boxesStatus } from '../../game/boxes';
import { BuildButton } from '../common/BuildButton';
import { Row } from '../common/Row';
import { Upgrading } from '../common/Upgrading';
import { formatDuration } from '../format';
import type { ViewProps } from '../viewProps';

/** `📦 Boxes · holds 5`: how many flowers the Hive holds now. */
const holdsLine = (holds: number) => `📦 Boxes · holds ${holds}`;

/** The Hive's 📦 Boxes row (D131), like the Well's size row: being built, the next level to build, or max. */
export function BoxesRow({ s, now, actions }: Pick<ViewProps, 's' | 'now' | 'actions'>) {
  const boxes = boxesStatus(s, now);
  if (boxes.kind === 'closed') return null;
  if (boxes.kind === 'building') {
    const upgrading = <Upgrading progress={boxes.progress} remainingMs={boxes.remainingMs} />;
    return <Row><span className="stack"><span>{holdsLine(boxes.holds)} → {boxes.holds + 1}</span> {upgrading}</span></Row>;
  }
  if (!boxes.next) return <Row><span className="stack"><span>{holdsLine(boxes.holds)}</span> <span className="muted">max</span></span></Row>;
  const { holds, cost, buildMs } = boxes.next;
  return (
    <Row>
      <span className="stack"><span>{holdsLine(boxes.holds)}</span>
        <span className="muted">→ {holds} · {formatDuration(buildMs)}</span>
      </span>
      <BuildButton s={s} now={now} action="build-boxes" verb="Build" cost={cost} onClick={actions.buildBoxes} />
    </Row>
  );
}
