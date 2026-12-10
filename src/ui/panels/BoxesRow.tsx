import { boxesStatus } from '../../game/boxes';
import { MissingLevels } from '../almanac/MissingLevels';
import { BuildButton } from '../common/BuildButton';
import { Row } from '../common/Row';
import { Upgrading } from '../common/Upgrading';
import { formatDuration } from '../format';
import type { ViewProps } from '../viewProps';

/** `📦 Boxes · Holds 5`: how many flowers the Hive holds now. */
const holdsLine = (holds: number) => `📦 Boxes · Holds ${holds}`;

/** The row's title when it can grow: `📦 Boxes`, so it never wraps at 360 (audit W7); the numbers go on the subline. */
const BOXES_TITLE = '📦 Boxes';

/** The next level's subline (audit W7): `Holds 5 · → 6 · 10m`. */
const nextLine = (holds: number, next: number, buildMs: number) => `Holds ${holds} · → ${next} · ${formatDuration(buildMs)}`;

/**
 * The Hive's 📦 Boxes row (D131), like the Well's size row: locked until its gate's levels are learned (D171; the book
 * goal line's `🔒 Needs (🌱) Soil 3 + (💧) Water 2`, phase-4 spec §2 place 16), being built, the next level to build, or max.
 */
export function BoxesRow({ s, now, actions }: Pick<ViewProps, 's' | 'now' | 'actions'>) {
  const boxes = boxesStatus(s, now);
  if (boxes.kind === 'closed') return null;
  if (boxes.kind === 'locked') {
    const lock = <span className="boxes-lock" data-role="boxes-lock"><MissingLevels ids={boxes.needs} actions={actions} /></span>;
    return <Row><span className="stack"><span>{BOXES_TITLE}</span>{lock}</span></Row>;
  }
  if (boxes.kind === 'building') {
    const upgrading = <Upgrading progress={boxes.progress} remainingMs={boxes.remainingMs} />;
    return <Row><span className="stack"><span>{holdsLine(boxes.holds)} → {boxes.holds + 1}</span> {upgrading}</span></Row>;
  }
  if (!boxes.next) return <Row><span className="stack"><span>{holdsLine(boxes.holds)}</span> <span className="muted">max</span></span></Row>;
  const { holds, cost, buildMs } = boxes.next;
  return (
    <Row>
      <span className="stack"><span>{BOXES_TITLE}</span>
        <span className="muted">{nextLine(boxes.holds, holds, buildMs)}</span>
      </span>
      <BuildButton s={s} now={now} action="build-boxes" verb="Build" cost={cost} onClick={actions.buildBoxes} onBlocked={actions.blockedTap} />
    </Row>
  );
}
