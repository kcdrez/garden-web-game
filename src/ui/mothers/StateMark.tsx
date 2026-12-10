import type { MotherState } from '../../game/drinking';
import { shownState, STATE_EMOJI } from './stateWords';

type StateMarkProps = { state: MotherState; size: 'spot' | 'inline' };

/**
 * A rooted plant's mark (M1, #141): its emoji on a disc. Beside a word both states have the same disc
 * (☀️ on day, 🌙 dusk), so toggling never changes a line's height. On a spot awake has no mark: the
 * 🌙 stands out because awake is plain. Always aria-hidden: the word says it.
 */
export function StateMark({ state, size }: StateMarkProps) {
  const shown = shownState(state);
  if (shown === 'drinking' && size === 'spot') return null;
  return <span className={`state-mark ${size} ${shown}`} aria-hidden="true">{STATE_EMOJI[shown]}</span>;
}
