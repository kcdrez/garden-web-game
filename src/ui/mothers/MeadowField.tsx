import type { MotherState } from '../../game/drinking';
import { firstPickMade } from '../../game/elderSeeds';
import type { ViewProps } from '../viewProps';
import { Nursery } from '../pairing/Nursery';
import { PollenBees } from '../pairing/PollenBees';
import { MotherSpot } from './MotherSpot';
import { ONE_PLACE } from '../../mode';
import { EmptyGardenSpots } from './EmptyGardenSpots';
import { ZoneTitle } from '../common/ZoneTitle';

/**
 * The Meadow (D81, B lively): one fenced field. Sky band with hill and fence, a strip of dot flowers,
 * the nursery (test 2's clearing, one or more spots, D183: pair seeds and hatched seedlings), the spots, a flower verge,
 * and a pollinating bee per busy spot flying between them (D126). Before the first choice (the first-friend slice) the
 * nursery waits, so the elders sit right under the gardener's "Pick one" on a phone (#201). Only the spots and what's in the nursery are seen by
 * screen readers; everything else is a still picture. In one place (D225) the nursery is the cradle row, above the field.
 */
export function MeadowField({ states, ...props }: ViewProps & { states: MotherState[] }) {
  return (
    <div className="meadow-field" data-role="meadow-field">
      <div className="meadow-sky" aria-hidden="true"><span className="meadow-fence" /><span className="dot-flowers" /></div>
      {!ONE_PLACE && firstPickMade(props.s) && <Nursery {...props} />}
      <ZoneTitle zone="garden" />
      <div className="meadow-spots">
        {states.map((state, i) => <MotherSpot key={i} {...props} index={i} state={state} />)}
        {ONE_PLACE && <EmptyGardenSpots taken={states.length} />}
      </div>
      <div className="meadow-verge" aria-hidden="true"><span className="dot-flowers" /></div>
      <PollenBees {...props} />
    </div>
  );
}
