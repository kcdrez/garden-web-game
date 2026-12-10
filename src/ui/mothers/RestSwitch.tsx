import type { Mother } from '../../game/mothers';
import { StateMark } from './StateMark';
import { STATE_WORD } from './stateWords';

type RestSwitchProps = { m: Mother; index: number; onWake(i: number): void; onRest(i: number): void };

/** Her switch, two labelled halves (D78, D89): ☀️ Awake | 🌙 Resting, each on its disc (M1, #141). ✓ on the chosen one. */
export function RestSwitch({ m, index, onWake, onRest }: RestSwitchProps) {
  return (
    <div className="rest-switch" role="group" aria-label={`${m.name}: awake or resting`}>
      <button className={m.resting ? '' : 'chosen'} data-action="wake-mother" data-mother={index} aria-pressed={!m.resting}
        onClick={() => m.resting && onWake(index)}><StateMark state="drinking" size="inline" />{STATE_WORD.drinking}</button>
      <button className={m.resting ? 'chosen rest' : ''} data-action="rest-mother" data-mother={index} aria-pressed={!!m.resting}
        onClick={() => !m.resting && onRest(index)}><StateMark state="resting" size="inline" />{STATE_WORD.resting}</button>
    </div>
  );
}
