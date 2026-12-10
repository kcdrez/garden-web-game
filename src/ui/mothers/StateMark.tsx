import type { MotherState } from '../../game/drinking';
import { STATE_EMOJI } from './stateWords';

type StateMarkProps = { state: MotherState; size: 'spot' | 'inline' };

/**
 * A rooted plant's mark (M1): 😴 / 🌙 on a dark disc wherever it sits. Awake has no mark on a spot, and a
 * plain ☀️ beside a word (it never stands alone). Always aria-hidden: the word says it.
 */
export function StateMark({ state, size }: StateMarkProps) {
  if (state === 'drinking') return size === 'inline' ? <span aria-hidden="true">{STATE_EMOJI.drinking} </span> : null;
  return <span className={`sleep-mark ${size} ${state}`} aria-hidden="true">{STATE_EMOJI[state]}</span>;
}
