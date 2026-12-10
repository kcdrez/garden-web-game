import { hiveStatus } from '../../game/hive';
import { tutorialDone } from '../../game/tutorial';
import { LinkedLine } from '../common/LinkedLine';
import { LockLine } from '../common/LockLine';
import type { Place } from '../uiState';
import type { ViewProps } from '../viewProps';
import { HiveBuildRow } from './HiveBuildRow';
import { lockedPlaceHint } from './places';

/** The Hive coming (D65): once the tutorial ends, its build row shows under the lock line with the price, disabled. */
function HiveComing({ s, now, actions }: ViewProps) {
  const hive = hiveStatus(s, now);
  if (hive.kind !== 'locked' || !tutorialDone(s)) return null;
  return <HiveBuildRow s={s} now={now} actions={actions} cost={hive.cost} buildMs={hive.buildMs} locked />;
}

/** A place that isn't open yet: its lock line (#62), and for the Hive what it will cost. */
export function LockedPlace(props: ViewProps & { place: Place }) {
  const { s, actions, place } = props;
  return (
    <>
      <LockLine><LinkedLine text={lockedPlaceHint(place, s)} actions={actions} /></LockLine>
      {place === 'bees' && <HiveComing {...props} />}
    </>
  );
}
