import { dishBlock, dishStatus } from '../../game/nectarTable';
import type { Mother } from '../../game/mothers';
import { TABLE } from '../../game/content';
import type { GameState } from '../../game/state';
import { jarsUnlocked } from '../../game/unlocks';
import type { Actions } from '../actions/types';
import { dishButtonText, dishWaitingText, guestsLineText } from './tableLabels';

type NectarDishProps = { s: GameState; m: Mother; index: number; now: number; actions: Actions };

/** A friend's nectar dish: set one out (blocked with its reason shown), a status line while the guest comes, then the welcome. */
export function NectarDish({ s, m, index, now, actions }: NectarDishProps) {
  if (!jarsUnlocked(s) || m.elder) return null;
  const status = dishStatus(m, now);
  if (status.kind === 'waiting') return <p className="details-row muted" data-role="dish-status">{dishWaitingText(status.remainingMs)}</p>;
  if (status.kind === 'arrived') {
    return (
      <>
        <p className="details-row muted" data-role="dish-status">{TABLE.arrived}</p>
        <button className="wide" data-action="welcome-guest" data-mother={index} data-state="enabled" onClick={() => actions.welcomeGuest(index)}>
          {TABLE.welcomeButton}
        </button>
      </>
    );
  }
  const block = dishBlock(s);
  return (
    <>
      <button className="wide" data-action="nectar-dish" data-mother={index} data-state={block ? 'disabled' : 'enabled'} disabled={!!block}
        onClick={() => actions.setDish(index)}>
        {dishButtonText()}
      </button>
      <p className="details-row muted" data-role="dish-guests">{guestsLineText(m)}</p>
      {block && <p className="details-row muted" data-role="nectar-dish-block">{block}</p>}
    </>
  );
}
