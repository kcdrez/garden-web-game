import { jarAmount, hasGiver } from '../../game/dew';
import type { GameState } from '../../game/state';
import { jarLineText } from './dewLabels';

/** The dew jar's line in the Meadow: how much it holds; there once a friend who leans toward the shade is in the Meadow. */
export function DewJar({ s }: { s: GameState }) {
  if (!hasGiver(s, 'dew') && jarAmount(s, 'dew') === 0) return null;
  return <p className="details-box" data-role="dew-jar">{jarLineText(jarAmount(s, 'dew'))}</p>;
}
