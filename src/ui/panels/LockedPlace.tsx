import { friendsUnlocked } from '../../game/friends';
import { hiveStatus } from '../../game/hive';
import { tutorialDone } from '../../game/tutorial';
import { LinkedLine } from '../common/LinkedLine';
import { plainText } from '../common/links';
import { LockLine } from '../common/LockLine';
import { IconText } from '../common/IconText';
import { KeepLevelLinks } from '../friends/KeepLevelLinks';
import { MEADOW_KEEP_LOCK } from '../friends/keepLock';
import type { Place } from '../uiState';
import type { ViewProps } from '../viewProps';
import { HiveBuildRow } from './HiveBuildRow';
import { PlaceAbout } from './PlaceAbout';
import { lockedPlaceHint } from './places';

/** The Hive coming (D65): once the tutorial ends, its build row shows under the lock line with the price, blocked (a tap says what opens it). */
function HiveComing({ s, now, actions }: ViewProps) {
  const hive = hiveStatus(s, now);
  if (hive.kind !== 'locked' || !tutorialDone(s)) return null;
  return <HiveBuildRow s={s} now={now} actions={actions} cost={hive.cost} buildMs={hive.buildMs}
    locked={{ title: plainText(lockedPlaceHint('bees', s)) }} />;
}

/**
 * A place that isn't open yet: its lock line (#62; the Meadow's also says which levels open keeping while it's locked,
 * j1), then its about line (D140), and for the Hive what it will cost.
 */
export function LockedPlace(props: ViewProps & { place: Place }) {
  const { s, actions, place } = props;
  const keepingLocked = place === 'mothers' && !friendsUnlocked(s);
  return (
    <>
      <LockLine>
        <LinkedLine text={lockedPlaceHint(place, s)} actions={actions} />
        {keepingLocked && <><IconText text={MEADOW_KEEP_LOCK} /><KeepLevelLinks actions={actions} />.</>}
      </LockLine>
      <PlaceAbout place={place} s={s} actions={actions} />
      {place === 'bees' && <HiveComing {...props} />}
    </>
  );
}
