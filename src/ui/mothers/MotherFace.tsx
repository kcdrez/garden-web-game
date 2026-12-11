import type { Mother } from '../../game/mothers';
import { PlantFace } from '../PlantFace';

/** Her face: her art in her colour, or her kind's emoji. */
export const MotherFace = ({ m }: { m: Mother }) => (
  <span className="plot-icon"><PlantFace plant={m.plant} colour={m.colour} pattern={m.pattern} stage="grown" /></span>
);
