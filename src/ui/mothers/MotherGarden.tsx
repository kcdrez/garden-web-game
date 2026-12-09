import { motherStatesAt, wellMothers } from '../../game/wellMothers';
import type { ViewProps } from '../viewProps';
import { CupsLine } from './CupsLine';
import { MotherTile } from './MotherTile';

/** The mother garden, in the scene beside the bed (from the first graduation): who's drinking, and each mother. */
export function MotherGarden(props: ViewProps) {
  const { s, now } = props;
  if (!s.mothers?.length) return null;
  const states = motherStatesAt(s, now);
  return (
    <section className="mother-garden" aria-label="Mother garden">
      <div className="mother-garden-head">
        <h3>💛 Mother garden</h3>
        <CupsLine w={wellMothers(s, now)} />
      </div>
      <div className="mother-grid">
        {s.mothers.map((_, i) => <MotherTile key={i} {...props} index={i} state={states[i]} />)}
      </div>
    </section>
  );
}
