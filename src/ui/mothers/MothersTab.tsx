import { motherStatesAt, wellMothers } from '../../game/wellMothers';
import type { ViewProps } from '../viewProps';
import { CupsLine } from './CupsLine';
import { MeadowField } from './MeadowField';
import { meadowDrinks, mothersNoteText } from './meadowWaterLabels';
import { IconText } from '../common/IconText';
import { FIRST_FRIEND_SLICE, SHOWS } from '../../mode';
import { GardenerNote } from '../firstFriend/GardenerNote';
import { HuffNote } from '../firstFriend/HuffNote';

/**
 * The Meadow place: a friend's huff and the gardener's word (the first-friend slice), who's awake (the cups line and
 * note; not while the switch is hidden), then the fenced field (D81).
 */
export function MothersTab(props: ViewProps) {
  const { s, now } = props;
  if (!s.mothers?.length) return null;
  const w = wellMothers(s, now);
  return (
    <>
      {FIRST_FRIEND_SLICE && <HuffNote s={s} actions={props.actions} />}
      {FIRST_FRIEND_SLICE && <GardenerNote s={s} />}
      {SHOWS.rest && (
        <div className="details-box mothers-status">
          <CupsLine w={w} />
          {meadowDrinks(w) && <span className="muted"><IconText text={mothersNoteText(w)} /></span>}
        </div>
      )}
      <MeadowField {...props} states={motherStatesAt(s, now)} />
    </>
  );
}
