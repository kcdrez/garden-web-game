import type { WellMothers } from '../../game/wellMothers';
import { StateMark } from './StateMark';
import { awakeCountText } from './stateWords';

/** Past this many mothers the cups line is words only. */
const MAX_CUPS = 12;

/** `☀️ 5 of 8 awake` (the ☀️ on its day disc, #141) and one cup per mother: filled = awake, dashed = not. */
export function CupsLine({ w }: { w: WellMothers }) {
  return (
    <span className="cups-line" data-role="cups">
      <span><StateMark state="drinking" size="inline" />{awakeCountText(w.drinking, w.total)}</span>
      {w.total <= MAX_CUPS && (
        <span className="cups" aria-hidden="true">
          {Array.from({ length: w.total }, (_, i) => <i key={i} className={`cup${i < w.drinking ? '' : ' off'}`} />)}
        </span>
      )}
    </span>
  );
}
