import type { Mother } from '../../game/mothers';
import { StateMark } from './StateMark';
import { STATE_EMOJI } from './stateWords';

type RestSwitchProps = { m: Mother; index: number; onWake(i: number): void; onRest(i: number): void };

/** Her switch, two labelled halves (D78): ☀️ Wake | 🌙 Rest, the moon on its dusk disc (M1). ✓ on the chosen one. */
export function RestSwitch({ m, index, onWake, onRest }: RestSwitchProps) {
  return (
    <div className="rest-switch" role="group" aria-label={`${m.name}: wake or rest`}>
      <button className={m.resting ? '' : 'chosen'} data-action="wake-mother" data-mother={index} aria-pressed={!m.resting}
        onClick={() => m.resting && onWake(index)}>{STATE_EMOJI.drinking} Wake</button>
      <button className={m.resting ? 'chosen rest' : ''} data-action="rest-mother" data-mother={index} aria-pressed={!!m.resting}
        onClick={() => !m.resting && onRest(index)}><StateMark state="resting" size="inline" />Rest</button>
    </div>
  );
}
