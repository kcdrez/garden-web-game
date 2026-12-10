import type { MotherState } from '../../game/drinking';
import { motherGiftStatus } from '../../game/mothers';
import { canRestInstead } from '../../game/restSwitch';
import type { GameState } from '../../game/state';
import { DetailsBox } from '../details/DetailsBox';
import { MotherFace } from './MotherFace';
import { cancelWakeText, whoRestsGiftText, whoRestsText } from './labels';

type WhoRestsProps = { s: GameState; states: MotherState[]; waking: number; now: number; onPick(i: number): void; onCancel(): void };

/** "Who rests instead?": a grid of the awake mothers' faces (not one pairing, test 2); picking one wakes `waking` in her place. */
export function WhoRests({ s, states, waking, now, onPick, onCancel }: WhoRestsProps) {
  const mothers = s.mothers ?? [];
  const awake = mothers.flatMap((m, i) => (canRestInstead(s, states, i) ? [{ m, i }] : []));
  const her = mothers[waking];
  return (
    <>
      <DetailsBox title="Who rests instead?" tone="friend" role="who-rests">
        <span>{whoRestsText(awake.length, her.name)}</span>
      </DetailsBox>
      <div className="who-rests-grid">
        {awake.map(({ m, i }) => (
          <button key={i} data-action="rest-instead" data-mother={i} onClick={() => onPick(i)}>
            <MotherFace m={m} />{m.name}<small>{whoRestsGiftText(motherGiftStatus(s, m, now))}</small>
          </button>
        ))}
      </div>
      <button className="wide sub" data-action="cancel-wake" onClick={onCancel}>Cancel<small>{cancelWakeText(her.name, states[waking])}</small></button>
    </>
  );
}
