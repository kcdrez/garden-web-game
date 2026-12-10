import { CHAPTER_IDS, CHAPTERS, chapterOffered, researchName, type ChapterId } from '../../game/content';
import type { ResearchState } from '../../game/research';
import { nextLevel } from './devLearn';

type LearnProps = { research: ResearchState; onLearn(chapter: ChapterId): void };

/** Dev Learn (D117): one button per Almanac chapter; each learns its next level now (no confirm, the garden stays). */
export function LearnRow({ research, onLearn }: LearnProps) {
  return (
    <div className="dev-row">
      <span className="muted">Learn</span>
      {CHAPTER_IDS.filter(chapterOffered).map((chapter) => <LearnButton key={chapter} chapter={chapter} research={research} onLearn={onLearn} />)}
    </div>
  );
}

/** A chapter's button: its emoji; the tooltip names the level it learns. Disabled once the chapter is all learned. */
function LearnButton({ chapter, research, onLearn }: LearnProps & { chapter: ChapterId }) {
  const next = nextLevel(research, chapter);
  const title = next ? `Learn ${researchName(next)}` : `${CHAPTERS[chapter].name}: all learned`;
  return (
    <button data-action="learn" data-chapter={chapter} disabled={!next} title={title} aria-label={title} onClick={() => onLearn(chapter)}>
      {CHAPTERS[chapter].emoji}
    </button>
  );
}
