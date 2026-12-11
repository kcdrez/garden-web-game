import { motherStatesAt, wellMothers } from '../../game/wellMothers';
import type { ViewProps } from '../viewProps';
import { CupsLine } from './CupsLine';
import { MeadowField } from './MeadowField';
import { meadowDrinks, mothersNoteText } from './meadowWaterLabels';
import { IconText } from '../common/IconText';

/** The Meadow place: who's awake (the cups line and note), then the fenced field (D81). */
export function MothersTab(props: ViewProps) {
  const { s, now } = props;
  if (!s.mothers?.length) return null;
  const w = wellMothers(s, now);
  return (
    <>
      <div className="details-box mothers-status">
        <CupsLine w={w} />
        {meadowDrinks(w) && <span className="muted"><IconText text={mothersNoteText(w)} /></span>}
      </div>
      <MeadowField {...props} states={motherStatesAt(s, now)} />
    </>
  );
}
