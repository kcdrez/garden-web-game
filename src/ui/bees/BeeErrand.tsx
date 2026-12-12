import { beeFolk } from '../../game/beeKnack';
import type { BeeStatus } from '../../game/beeStatus';
import { ERRAND } from '../../game/content';
import { errandBlock } from '../../game/forage';
import { pendingFind } from '../../game/errand';
import type { GameState } from '../../game/state';
import { jarsUnlocked } from '../../game/unlocks';
import { NURSERY } from '../../mode';
import type { Actions } from '../actions/types';
import { backLine, sendButtonText } from './errandLabels';

type BeeErrandProps = { s: GameState; now: number; bee: number; status: BeeStatus; actions: Actions };

/**
 * The bee's treat errand (D296) on its card: the send button (disabled with its reason shown, like the dish), nothing
 * while it's out (the card says so), then the find when it's back, to take.
 */
export function BeeErrand({ s, now, bee, status, actions }: BeeErrandProps) {
  const folk = beeFolk(bee, NURSERY);
  if (!folk || !jarsUnlocked(s) || status.kind === 'foraging' || status.kind === 'flying') return null;
  const find = pendingFind(s, bee, now);
  if (find) {
    return (
      <>
        <p className="details-row" data-role="bee-find">{backLine(folk.name, find)}</p>
        <button className="wide" data-action="take-find" data-bee={bee} data-state="enabled" onClick={() => actions.takeFind(bee)}>{ERRAND.takeButton}</button>
      </>
    );
  }
  const block = errandBlock(s, bee, now, NURSERY);
  return (
    <>
      <button className="wide" data-action="send-foraging" data-bee={bee} data-state={block ? 'disabled' : 'enabled'} disabled={!!block}
        onClick={() => actions.sendForaging(bee)}>
        {sendButtonText()}
      </button>
      {block && <p className="details-row muted" data-role="bee-errand-block">{block}</p>}
    </>
  );
}
