import type { ChapterId } from '../../game/content';
import { ChapterMark } from './ChapterMark';
import { linkParts } from './iconParts';

/**
 * A link's visible words (audit item 5): emoji at the inline-icon size, and the underline under the words only, never
 * under an icon or the space after it (CSS `.link-words`). A level's link leads with its chapter mark (phase-4 spec §2).
 */
export function LinkWords({ text, mark }: { text: string; mark?: ChapterId }) {
  return (
    <span className="link-words">
      {mark && <ChapterMark chapter={mark} />}
      {linkParts(text).map((p, i) => <span key={i} className={p.icon ? 'ic' : 'link-text'}>{p.text}</span>)}
    </span>
  );
}
