import type { MotherState } from '../../game/drinking';
import { STATE_EMOJI } from './stateWords';

type StateMarkProps = { state: MotherState; size: 'spot' | 'inline' };

/**
 * A rooted plant's mark (M1, #141): its emoji on a disc. Beside a word all three states have the same disc
 * (☀️ on day, 😴 nap, 🌙 dusk), so toggling never changes a line's height. On a spot awake has no mark: the
 * 😴 / 🌙 stand out because awake is plain. Always aria-hidden: the word says it.
 */
export function StateMark({ state, size }: StateMarkProps) {
  if (state === 'drinking' && size === 'spot') return null;
  return <span className={`state-mark ${size} ${state}`} aria-hidden="true">{STATE_EMOJI[state]}</span>;
}
