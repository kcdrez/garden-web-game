import type { WellMothers } from '../../game/wellMothers';
import { cupsText } from './labels';

/** Past this many mothers the cups line is words only. */
const MAX_CUPS = 12;

/** `💧 5 of 8 drinking` and one cup per mother: filled = drinking, dashed = not. */
export function CupsLine({ w }: { w: WellMothers }) {
  return (
    <span className="cups-line" data-role="cups">
      <span>{cupsText(w)}</span>
      {w.total <= MAX_CUPS && (
        <span className="cups" aria-hidden="true">
          {Array.from({ length: w.total }, (_, i) => <i key={i} className={`cup${i < w.drinking ? '' : ' off'}`} />)}
        </span>
      )}
    </span>
  );
}
