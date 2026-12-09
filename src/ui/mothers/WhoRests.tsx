import type { MotherState } from '../../game/drinking';
import type { GameState } from '../../game/state';
import type { Actions } from '../actions/types';
import { MotherFace } from './MotherFace';

type WhoRestsProps = { s: GameState; actions: Actions; waking: number; states: MotherState[]; onDone: () => void };

/** "Who rests instead?": the drinking mothers' faces; picking one wakes `waking` in her place. */
export function WhoRests({ s, waking, states, actions, onDone }: WhoRestsProps) {
  const mothers = s.mothers ?? [];
  const pick = (i: number) => {
    actions.wakeMother(waking, i);
    onDone();
  };
  return (
    <div className="pot-info who-rests" data-role="who-rests">
      <strong>Who rests instead?</strong>
      <span className="muted">Every seat is taken. {mothers[waking].name} drinks in her place.</span>
      {mothers.map((m, i) => states[i] === 'drinking' && (
        <button key={i} className="who-rests-pick" data-action="rest-instead" data-mother={i} onClick={() => pick(i)}>
          <MotherFace m={m} /> {m.name}
        </button>
      ))}
      <button data-action="cancel-wake" title="Cancel" onClick={onDone}>✕</button>
    </div>
  );
}
