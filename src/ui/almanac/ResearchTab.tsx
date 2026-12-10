import { CHAPTER_IDS, chapterOffered } from '../../game/content';
import { researchStatus } from '../../game/research';
import { LinkedLine } from '../common/LinkedLine';
import type { ViewProps } from '../viewProps';
import { AlmanacBook } from './AlmanacBook';
import { honeyHint } from './studyLabels';
import { useBookScroll } from './useBookScroll';

/**
 * The Almanac (D132, D144 item 6, D158): the honey hint (D58), then the shelf, one book per chapter with one open at a
 * time (🌿 Herbs is off for now, D167). What's being studied is also on the researcher chip (#67).
 */
export function ResearchTab({ s, now, ui, actions }: ViewProps) {
  const research = researchStatus(s, now);
  const hint = honeyHint(s, research);
  useBookScroll(ui.book, ui.glow?.n);
  return (
    <>
      {hint && <p className="muted almanac-hint"><LinkedLine text={hint} actions={actions} /></p>}
      <div className="shelf">
        {CHAPTER_IDS.filter(chapterOffered).map((chapter) => {
          const glow = ui.glow?.chapter === chapter;
          // A new glow remounts the book, so its one-time ring plays again.
          return <AlmanacBook key={glow ? `glow-${ui.glow!.n}` : chapter} s={s} chapter={chapter} research={research}
            open={ui.book === chapter} glow={glow} actions={actions} />;
        })}
      </div>
    </>
  );
}
