import type { PlantColour } from '../../game/colour';
import type { PlantId } from '../../game/content';
import type { Pattern } from '../../game/patterns';
import { LOOKS_WORDS } from '../../mode';
import { lookWords } from './lookLabels';

type LookLineProps = { plant: PlantId; colour?: PlantColour; pattern?: Pattern };

/** A plant's look in words (the Looks slice, Meadow start only): `Plum pumpkin, butter spots`. None without a colour. */
export function LookLine({ plant, colour, pattern }: LookLineProps) {
  if (!LOOKS_WORDS || !colour) return null;
  return <span className="look-line" data-role="look">{lookWords(plant, colour, pattern)}</span>;
}
