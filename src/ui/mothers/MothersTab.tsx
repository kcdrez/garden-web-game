import { motherStatesAt, wellMothers } from '../../game/wellMothers';
import type { ViewProps } from '../viewProps';
import { CupsLine } from './CupsLine';
import { MotherTile } from './MotherTile';
import { mothersNoteText } from './labels';

/** The Mothers place (R2 M1): who's drinking, then every mother in a 3-column grid. */
export function MothersTab(props: ViewProps) {
  const { s, now } = props;
  if (!s.mothers?.length) return null;
  const states = motherStatesAt(s, now);
  const w = wellMothers(s, now);
  return (
    <>
      <div className="details-box mothers-status">
        <CupsLine w={w} />
        <span className="muted">{mothersNoteText(w)}</span>
      </div>
      <div className="mother-grid">
        {s.mothers.map((_, i) => <MotherTile key={i} {...props} index={i} state={states[i]} />)}
      </div>
    </>
  );
}
