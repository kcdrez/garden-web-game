import { motherStatesAt, wellMothers } from '../../game/wellMothers';
import type { ViewProps } from '../viewProps';
import { GuestBook } from './GuestBook';
import { JarLine } from './JarLine';
import { CupsLine } from './CupsLine';
import { MeadowField } from './MeadowField';
import { meadowDrinks, mothersNoteText } from './meadowWaterLabels';
import { IconText } from '../common/IconText';
import { FIRST_FRIEND_SLICE, ONE_PLACE, SHOWS } from '../../mode';
import { firstPickMade } from '../../game/elderSeeds';
import { CradleRow } from '../cradle/CradleRow';
import { GardenerNote } from '../firstFriend/GardenerNote';
import { HuffNote } from '../firstFriend/HuffNote';

/**
 * The Meadow place: the cradle row at the top (one place, D225), a friend's huff and the gardener's word (the first-friend slice), who's awake (the cups line and
 * note; not while the switch is hidden), then the fenced field (D81).
 */
export function MothersTab(props: ViewProps) {
  const { s, now } = props;
  if (!s.mothers?.length) return null;
  const w = wellMothers(s, now);
  return (
    <>
      {ONE_PLACE && firstPickMade(s) && <CradleRow {...props} />}
      {FIRST_FRIEND_SLICE && <HuffNote s={s} actions={props.actions} />}
      {FIRST_FRIEND_SLICE && <GardenerNote s={s} />}
      {SHOWS.rest && (
        <div className="details-box mothers-status">
          <CupsLine w={w} />
          {meadowDrinks(w) && <span className="muted"><IconText text={mothersNoteText(w)} /></span>}
        </div>
      )}
      <JarLine s={s} jar="dew" />
      <JarLine s={s} jar="nectar" />
      <GuestBook s={s} />
      <MeadowField {...props} states={motherStatesAt(s, now)} />
    </>
  );
}
