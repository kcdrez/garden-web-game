import { WELL_LEVELS } from '../../game/content';
import type { GameState } from '../../game/state';
import { waterAt, wellBatch, wellStatus } from '../../game/well';
import type { Actions } from '../actions/types';
import { BuildButton } from '../common/BuildButton';
import { Row } from '../common/Row';
import { Upgrading } from '../common/Upgrading';
import { formatDuration } from '../format';
import { WellMothersRow } from '../mothers/WellMothersRow';
import type { ViewProps } from '../viewProps';

/** The well: its size (and upgrade), how it fills, and the mothers drinking from it. */
export function WellTab({ s, now, actions }: ViewProps) {
  const water = waterAt(s, now);
  const batch = wellBatch(s);
  return (
    <>
      <WellSizeRow s={s} now={now} actions={actions} />
      {/* The well fills in batches (design/water.md); 💧 Water levels make them bigger. */}
      <Row>
        <span className="stack"><span>Fills +{batch.amount} <span className="ic">💧</span> every {formatDuration(batch.everyMs)}</span>
          <span className="muted">{water.nextInMs === null ? 'Full' : `Next in ${formatDuration(water.nextInMs)}`}</span>
        </span>
      </Row>
      <WellMothersRow s={s} now={now} />
    </>
  );
}

/** The well's size: being upgraded, the next size to build, or max. */
function WellSizeRow({ s, now, actions }: { s: GameState; now: number; actions: Actions }) {
  const well = wellStatus(s, now);
  const size = WELL_LEVELS[well.level].capacity;
  if (well.kind === 'upgrading') {
    const next = WELL_LEVELS[well.level + 1].capacity;
    const upgrading = <Upgrading progress={well.progress} remainingMs={well.remainingMs} />;
    return <Row><span className="stack"><span>Size: {size} → {next} <span className="ic">💧</span></span> {upgrading}</span></Row>;
  }
  if (!well.next) return <Row><span className="stack"><span>Size: {size} <span className="ic">💧</span></span> <span className="muted">max</span></span></Row>;
  const { level, cost, buildMs } = well.next;
  return (
    <Row>
      <span className="stack"><span>Size: {size} <span className="ic">💧</span></span>
        <span className="muted">→ {WELL_LEVELS[level].capacity} <span className="ic">💧</span> · {formatDuration(buildMs)}</span>
      </span>
      <BuildButton s={s} now={now} action="upgrade-well" verb="Make bigger" cost={cost} onClick={actions.upgradeWell}
        onBlocked={actions.blockedTap} />
    </Row>
  );
}
