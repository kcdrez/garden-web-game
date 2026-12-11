import type { PlantColour } from '../../game/colour';
import type { PlantId } from '../../game/content';
import type { Pattern } from '../../game/patterns';
import { LOOKS_WORDS } from '../../mode';
import { lookWords } from './lookLabels';

type LookLineProps = { plant: PlantId; colour?: PlantColour; pattern?: Pattern };

/** A plant's look in words when this build shows them (the Looks slice, Meadow start only); none without a colour. */
export const shownLook = ({ plant, colour, pattern }: LookLineProps): string | null =>
  LOOKS_WORDS && colour ? lookWords(plant, colour, pattern) : null;

/** A plant's look in words (the Looks slice, Meadow start only): `Plum pumpkin, butter spots`. None without a colour. */
export function LookLine(props: LookLineProps) {
  const look = shownLook(props);
  if (!look) return null;
  return <span className="look-line" data-role="look">{look}</span>;
}
