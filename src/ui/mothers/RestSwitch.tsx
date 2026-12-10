import type { ReactNode } from 'react';
import type { Mother } from '../../game/mothers';
import type { Actions } from '../actions/types';
import { BlockedButton } from '../common/BlockedButton';
import { IconText } from '../common/IconText';
import { pollinatingText } from '../pairing/labels';
import { switchHalfClass, switchSublines, type SwitchState } from './labels';
import { StateMark } from './StateMark';
import { STATE_WORD } from './stateWords';

type RestSwitchProps = {
  m: Mother; index: number; onWake(i: number): void; onRest(i: number): void; onBlocked: Actions['blockedTap'];
  /** Their awake upkeep (💧/hr), for the Awake half's subline. */
  upkeep: number;
  /** While a bee pollinates them (test 2): the time left; their Resting half is blocked, saying so. */
  pairingLeftMs: number | null;
};

/**
 * Their switch, two halves (D78, D89, #160 A): `☀️ Awake` / `1 💧/hr · gift grows` and `🌙 Resting` /
 * `No Water · gift waits`, each on its disc (M1, #141), ✓ on the chosen one. The sublines never change with the state.
 */
export function RestSwitch({ m, index, onWake, onRest, onBlocked, upkeep, pairingLeftMs }: RestSwitchProps) {
  const words = switchSublines(upkeep);
  const pairing = pairingLeftMs !== null;
  const restSub = pairing ? pollinatingText(pairingLeftMs) : <IconText text={words.resting.shown} />;
  return (
    <div className="rest-switch" role="group" aria-label={`${m.name}: awake or resting`}>
      <SwitchHalf state="drinking" chosen={!m.resting} sub={<IconText text={words.drinking.shown} />} label={words.drinking.spoken}
        action="wake-mother" index={index} onBlocked={onBlocked} onTap={() => m.resting && onWake(index)} />
      <SwitchHalf state="resting" chosen={!!m.resting} sub={restSub} label={pairing ? undefined : words.resting.spoken}
        action="rest-mother" index={index} blocked={pairing} onBlocked={onBlocked} onTap={() => !m.resting && onRest(index)} />
    </div>
  );
}

type SwitchHalfProps = {
  state: SwitchState; chosen: boolean; sub: ReactNode;
  /** Its words for screen readers (the disc and 💧 are hidden); none while pollinating: the visible words say it. */
  label?: string;
  action: string; index: number; blocked?: boolean; onBlocked: Actions['blockedTap']; onTap(): void;
};

/** One half: its disc and word, and under them what it does. */
const SwitchHalf = ({ state, chosen, sub, label, action, index, blocked = false, onBlocked, onTap }: SwitchHalfProps) => (
  <BlockedButton className={switchHalfClass(state, chosen)} data-action={action} data-mother={index} aria-pressed={chosen} aria-label={label}
    blocked={blocked ? {} : null} onBlocked={onBlocked} onClick={onTap}>
    <span className="switch-head"><StateMark state={state} size="inline" />{STATE_WORD[state]}</span>
    <small>{sub}</small>
  </BlockedButton>
);
