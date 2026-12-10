import { CHAPTERS, type ChapterId } from '../../game/content';

/**
 * The chapter mark (D170 item 6, phase-4 spec §2): a chapter's emoji in its book's disc, word-sized, wherever a line
 * names a chapter or level, so a bare 💧 / 🐝 / 🌱 / 🌿 always means the thing itself. Decoration: the words say the level.
 */
export const ChapterMark = ({ chapter }: { chapter: ChapterId }) => (
  <span className={`chapter-mark disc-${chapter}`} aria-hidden="true">{CHAPTERS[chapter].emoji}</span>
);
