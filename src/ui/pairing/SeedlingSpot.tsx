import type { Clearing } from '../../game/pairing';
import { NewMark } from '../common/NewMark';
import { DetailsPopover } from '../details/DetailsPopover';
import { PlantFace } from '../PlantFace';
import { isSelected } from '../uiState';
import type { ViewProps } from '../viewProps';
import { parentNames, seedlingName, seedlingSpotLabel } from './labels';
import { SeedlingCard } from './SeedlingCard';

type SeedlingSpotProps = ViewProps & { hatched: Extract<Clearing, { stage: 'hatched' }> };

/** The seedling standing in the clearing, in its own colour (two-tone for the hybrid), `New` until met. A tap: its card. */
export function SeedlingSpot({ s, ui, actions, hatched }: SeedlingSpotProps) {
  const { seedling } = hatched;
  const open = isSelected(ui, 'seedling', 0);
  const fresh = !hatched.seen;
  const spot = (
    <button className={`clearing-seedling${open ? ' selected' : ''}`} data-action="seedling" data-role="seedling"
      aria-label={seedlingSpotLabel(seedlingName(...parentNames(s, seedling.parents)), fresh)}>
      {fresh && <NewMark />}
      <span className="plot-icon" aria-hidden="true"><PlantFace plant={seedling.plant} colour={seedling.colour} stage="sprout" /></span>
    </button>
  );
  return (
    <DetailsPopover open={open} onOpenChange={(o) => actions.showDetails('seedling', 0, o)} trigger={spot}>
      <SeedlingCard s={s} hatched={hatched} actions={actions} />
    </DetailsPopover>
  );
}
