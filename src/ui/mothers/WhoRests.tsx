import type { MotherState } from '../../game/drinking';
import { motherGiftStatus, type Mother } from '../../game/mothers';
import { DetailsBox } from '../details/DetailsBox';
import { MotherFace } from './MotherFace';
import { cancelWakeText, whoRestsGiftText, whoRestsText } from './labels';

type WhoRestsProps = { mothers: Mother[]; states: MotherState[]; waking: number; now: number; onPick(i: number): void; onCancel(): void };

/** "Who rests instead?": a grid of the drinking mothers' faces; picking one wakes `waking` in her place. */
export function WhoRests({ mothers, states, waking, now, onPick, onCancel }: WhoRestsProps) {
  const drinking = mothers.flatMap((m, i) => (states[i] === 'drinking' ? [{ m, i }] : []));
  const her = mothers[waking];
  return (
    <>
      <DetailsBox title="Who rests instead?" tone="friend" role="who-rests">
        <span>{whoRestsText(drinking.length, her.name)}</span>
      </DetailsBox>
      <div className="who-rests-grid">
        {drinking.map(({ m, i }) => (
          <button key={i} data-action="rest-instead" data-mother={i} onClick={() => onPick(i)}>
            <MotherFace m={m} />{m.name}<small>{whoRestsGiftText(motherGiftStatus(m, now))}</small>
          </button>
        ))}
      </div>
      <button className="wide sub" data-action="cancel-wake" onClick={onCancel}>Cancel<small>{cancelWakeText(her.name, states[waking])}</small></button>
    </>
  );
}
