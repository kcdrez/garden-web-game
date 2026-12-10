import type { ReactNode } from 'react';
import type { MotherState } from '../../game/drinking';
import type { Mother } from '../../game/mothers';
import type { Actions, Blocked } from '../actions/types';
import { BlockedButton } from '../common/BlockedButton';
import { IconText } from '../common/IconText';
import { pollinatingText } from '../pairing/labels';
import { switchHalfClass, switchSublines, WELL_REST_LINE, type SwitchState } from './labels';
import { StateMark } from './StateMark';
import { shownState, STATE_WORD } from './stateWords';

type RestSwitchProps = {
  m: Mother; index: number; state: MotherState; onWake(): void; onRest(i: number): void; onBlocked: Actions['blockedTap'];
  /** Waking is possible now: resting by choice, or for the Well with someone awake to rest instead. */
  canWake: boolean;
  /** Their awake upkeep (💧/hr), for the Awake half's subline. */
  upkeep: number;
  /** While a bee pollinates them (test 2): the time left; their Resting half is blocked, saying so. */
  pairingLeftMs: number | null;
};

/** Why the Awake half can't wake them: resting for the Well with no one awake to rest instead (D148's words). */
const wakeBlock = (awake: boolean, canWake: boolean): Blocked | null => (awake || canWake ? null : { why: { title: WELL_REST_LINE } });

/**
 * Their switch, two halves (D78, D89, #160 A): `☀️ Awake` / `1 💧/hr · Gift grows` and `🌙 Resting` /
 * `No Water · Gift waits`, each on its disc (M1, #141), ✓ on the shown state (resting for the Well counts, D148).
 * The sublines never change with the state.
 */
export function RestSwitch({ m, index, state, onWake, onRest, onBlocked, upkeep, pairingLeftMs, canWake }: RestSwitchProps) {
  const words = switchSublines(upkeep);
  const pairing = pairingLeftMs !== null;
  const awake = shownState(state) === 'drinking';
  const restSub = pairing ? pollinatingText(pairingLeftMs) : <IconText text={words.resting.shown} />;
  return (
    <div className="rest-switch" role="group" aria-label={`${m.name}: awake or resting`}>
      <SwitchHalf state="drinking" chosen={awake} sub={<IconText text={words.drinking.shown} />} label={words.drinking.spoken}
        action="wake-mother" index={index} blocked={wakeBlock(awake, canWake)} onBlocked={onBlocked} onTap={() => !awake && onWake()} />
      <SwitchHalf state="resting" chosen={!awake} sub={restSub} label={pairing ? undefined : words.resting.spoken}
        action="rest-mother" index={index} blocked={pairing ? {} : null} onBlocked={onBlocked} onTap={() => awake && onRest(index)} />
    </div>
  );
}

type SwitchHalfProps = {
  state: SwitchState; chosen: boolean; sub: ReactNode;
  /** Its words for screen readers (the disc and 💧 are hidden); none while pollinating: the visible words say it. */
  label?: string;
  action: string; index: number; blocked?: Blocked | null; onBlocked: Actions['blockedTap']; onTap(): void;
};

/** One half: its disc and word, and under them what it does. */
const SwitchHalf = ({ state, chosen, sub, label, action, index, blocked = null, onBlocked, onTap }: SwitchHalfProps) => (
  <BlockedButton className={switchHalfClass(state, chosen)} data-action={action} data-mother={index} aria-pressed={chosen} aria-label={label}
    blocked={blocked} onBlocked={onBlocked} onClick={onTap}>
    <span className="switch-head"><StateMark state={state} size="inline" />{STATE_WORD[state]}</span>
    <small>{sub}</small>
  </BlockedButton>
);
