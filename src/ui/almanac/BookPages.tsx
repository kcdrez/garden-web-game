import type { ChapterId } from '../../game/content';
import type { ResearchView } from '../../game/research';
import type { GameState } from '../../game/state';
import type { Actions } from '../actions/types';
import { IconText } from '../common/IconText';
import { bookRows, learnedText } from './bookLabels';
import { StudyRow } from './StudyRow';

type BookPagesProps = { s: GameState; chapter: ChapterId; research: ResearchView; open: boolean; actions: Actions };

/**
 * A book's body (spec §3, §4): its rows, then the learned list. It's always drawn, so it can open and close in place
 * (CSS: its height); closed, it's `inert`.
 */
export function BookPages({ s, chapter, research, open, actions }: BookPagesProps) {
  const learned = learnedText(s, chapter);
  return (
    <div className="book-body" id={`book-${chapter}`} inert={!open}>
      <div className="book-pages">
        {bookRows(s, chapter).map((row) => <StudyRow key={row.key} s={s} row={row} research={research} actions={actions} />)}
        {learned && <p className="book-learned"><IconText text={learned} /></p>}
      </div>
    </div>
  );
}
