import type { ReactNode } from 'react';
import type { Mother } from '../../game/mothers';
import { IconText } from '../common/IconText';
import { pollinatingText } from '../pairing/labels';
import { switchHalfClass, switchSublines, type SwitchState } from './labels';
import { StateMark } from './StateMark';
import { STATE_WORD } from './stateWords';

type RestSwitchProps = {
  m: Mother; index: number; onWake(i: number): void; onRest(i: number): void;
  /** Their awake upkeep (💧/hr), for the Awake half's subline. */
  upkeep: number;
  /** While a bee pollinates them (test 2): the time left; their Resting half is disabled, saying so. */
  pairingLeftMs: number | null;
};

/**
 * Their switch, two halves (D78, D89, #160 A): `☀️ Awake` / `1 💧/hr · gift grows` and `🌙 Resting` /
 * `No Water · gift waits`, each on its disc (M1, #141), ✓ on the chosen one. The sublines never change with the state.
 */
export function RestSwitch({ m, index, onWake, onRest, upkeep, pairingLeftMs }: RestSwitchProps) {
  const words = switchSublines(upkeep);
  const pairing = pairingLeftMs !== null;
  const restSub = pairing ? pollinatingText(pairingLeftMs) : <IconText text={words.resting.shown} />;
  return (
    <div className="rest-switch" role="group" aria-label={`${m.name}: awake or resting`}>
      <SwitchHalf state="drinking" chosen={!m.resting} sub={<IconText text={words.drinking.shown} />} label={words.drinking.spoken}
        action="wake-mother" index={index} onTap={() => m.resting && onWake(index)} />
      <SwitchHalf state="resting" chosen={!!m.resting} sub={restSub} label={pairing ? undefined : words.resting.spoken}
        action="rest-mother" index={index} disabled={pairing} onTap={() => !m.resting && onRest(index)} />
    </div>
  );
}

type SwitchHalfProps = {
  state: SwitchState; chosen: boolean; sub: ReactNode;
  /** Its words for screen readers (the disc and 💧 are hidden); none while pollinating: the visible words say it. */
  label?: string;
  action: string; index: number; disabled?: boolean; onTap(): void;
};

/** One half: its disc and word, and under them what it does. */
const SwitchHalf = ({ state, chosen, sub, label, action, index, disabled = false, onTap }: SwitchHalfProps) => (
  <button className={switchHalfClass(state, chosen)} data-action={action} data-mother={index} aria-pressed={chosen} aria-label={label}
    disabled={disabled} onClick={onTap}>
    <span className="switch-head"><StateMark state={state} size="inline" />{STATE_WORD[state]}</span>
    <small>{sub}</small>
  </button>
);
