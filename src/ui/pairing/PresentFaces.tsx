import type { Seedling } from '../../game/hatch';
import { PlantFace } from '../PlantFace';

/** One seedling of an opened present, as the family row draws it. */
const PresentFace = ({ seedling }: { seedling: Seedling }) => (
  <span className="plot-icon"><PlantFace plant={seedling.plant} colour={seedling.colour} pattern={seedling.pattern} stage="grown" /></span>
);

/**
 * An opened present in the family row: the planned seedling, and beside it any the present also holds (D216's spotted
 * stowaway). [PLACEHOLDER: the stowaway's look beside the child is Arthur's, with the UI/UX pass (D215)]
 */
export const PresentFaces = ({ seedling, extras }: { seedling: Seedling; extras: Seedling[] }) => (
  <>
    <PresentFace seedling={seedling} />
    {extras.map((extra, i) => <PresentFace key={i} seedling={extra} />)}
  </>
);
