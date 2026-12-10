import type { ChapterId } from '../../game/content';
import type { ResearchView } from '../../game/research';
import type { GameState } from '../../game/state';
import type { Actions } from '../actions/types';
import { BookHead } from './BookHead';
import { bookGoal, chapterProgress, studiedProgress, type Goal } from './bookLabels';
import { BookPages } from './BookPages';

type AlmanacBookProps = { s: GameState; chapter: ChapterId; research: ResearchView; open: boolean; glow: boolean; actions: Actions };

/** The card's classes: open, locked (its next level waits on another chapter: dashed, sunken), glowing (a link). */
const bookClass = (open: boolean, goal: Goal, glow: boolean): string =>
  ['book', open && 'open', goal.kind === 'lock' && 'locked', glow && 'glow'].filter(Boolean).join(' ');

/** One chapter on the Almanac shelf (D132, spec §2–§3): its spine, and its pages, open in place. */
export function AlmanacBook({ s, chapter, research, open, glow, actions }: AlmanacBookProps) {
  const goal = bookGoal(s, chapter, research.current);
  return (
    <article className={bookClass(open, goal, glow)} data-book={chapter}>
      <BookHead chapter={chapter} level={chapterProgress(s, chapter).level} goal={goal} open={open}
        progress={studiedProgress(chapter, research.current)} actions={actions} />
      <BookPages s={s} chapter={chapter} research={research} open={open} actions={actions} />
    </article>
  );
}
