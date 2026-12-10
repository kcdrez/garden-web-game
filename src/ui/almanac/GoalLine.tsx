import type { Actions } from '../actions/types';
import { IconText } from '../common/IconText';
import type { Goal } from './bookLabels';
import { MissingLevels } from './MissingLevels';

/**
 * A closed book's goal line (spec §2), one line with `…` (D144 item 4). Its words are in the spine's toggle for screen
 * readers, in full; the lock line's links sit above the toggle, so they stay links.
 */
export function GoalLine({ goal, actions }: { goal: Goal; actions: Actions }) {
  if (goal.kind === 'lock') return <span className="book-goal lock"><MissingLevels ids={goal.missing} actions={actions} /></span>;
  return <span className={`book-goal${goal.live ? ' live' : ''}`} aria-hidden="true"><IconText text={goal.text} /></span>;
}
