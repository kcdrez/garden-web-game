import { gatherAmount, givesInto, refillInMs } from '../../game/dew';
import type { Mother } from '../../game/mothers';
import type { GameState } from '../../game/state';
import type { Actions } from '../actions/types';
import { gatherText } from './dewLabels';

type GatherDewButtonProps = { s: GameState; m: Mother; index: number; now: number; actions: Actions };

/** A shade-leaning friend's tap: gather their dew into the jar, then they refill a while. A full jar or a refilling friend is a blocked tap. */
export function GatherDewButton({ s, m, index, now, actions }: GatherDewButtonProps) {
  if (!givesInto(m, 'dew')) return null;
  const refillMs = refillInMs(m, 'dew', now);
  const blocked = refillMs > 0 || gatherAmount(s, 'dew') <= 0;
  return (
    <button className="wide" data-action="gather-dew" data-mother={index} aria-disabled={blocked || undefined}
      onClick={() => actions.gatherDew(index)}>
      {gatherText(refillMs)}
    </button>
  );
}
