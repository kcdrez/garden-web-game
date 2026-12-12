import type { JarId } from '../../game/content';
import { jarAmount, hasGiver } from '../../game/dew';
import type { GameState } from '../../game/state';
import { jarLineText } from './jarLabels';

/** A jar's line in the Meadow: how much it holds; there once a friend who gives into it is in the Meadow. */
export function JarLine({ s, jar }: { s: GameState; jar: JarId }) {
  if (!hasGiver(s, jar) && jarAmount(s, jar) === 0) return null;
  return <p className="details-box" data-role={`${jar}-jar`}>{jarLineText(jar, jarAmount(s, jar))}</p>;
}
