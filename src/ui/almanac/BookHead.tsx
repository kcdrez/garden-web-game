import { CHAPTERS, type ChapterId } from '../../game/content';
import type { Actions } from '../actions/types';
import { ProgressLine } from '../common/ProgressLine';
import type { Goal } from './bookLabels';
import { GoalLine } from './GoalLine';

type BookHeadProps = { chapter: ChapterId; level: number; goal: Goal; open: boolean; progress: number | null; actions: Actions };

/**
 * A book's spine (spec §2): the chapter's disc, name and `Lv N`, its goal line and the chevron; a study in it draws a
 * progress line along the bottom. The whole head is the toggle's tap target (its `::after`).
 */
export function BookHead({ chapter, level, goal, open, progress, actions }: BookHeadProps) {
  const { name, emoji } = CHAPTERS[chapter];
  const spoken = goal.kind === 'words' ? `. ${goal.spoken}` : '';
  return (
    <div className="book-head">
      <span className={`book-disc disc-${chapter}`} aria-hidden="true">{emoji}</span>
      <span className="book-spine">
        <span className="book-name">
          <button className="book-toggle" data-action="book" data-book={chapter} aria-expanded={open} aria-controls={`book-${chapter}`}
            onClick={() => actions.toggleBook(chapter)}>
            {name}<span className="sr-only">, Lv {level}{spoken}</span>
          </button>
          <span className="lv" aria-hidden="true">Lv {level}</span>
        </span>
        <GoalLine goal={goal} actions={actions} />
      </span>
      <span className="chev" aria-hidden="true">▸</span>
      {progress !== null && <span className="book-progress"><ProgressLine progress={progress} /></span>}
    </div>
  );
}
