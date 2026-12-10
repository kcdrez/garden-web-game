import { linkParts } from './iconParts';

/**
 * A link's visible words (audit item 5): emoji at the inline-icon size, and the underline under the words only, never
 * under an icon or the space after it (CSS `.link-words`).
 */
export function LinkWords({ text }: { text: string }) {
  return (
    <span className="link-words">
      {linkParts(text).map((p, i) => <span key={i} className={p.icon ? 'ic' : 'link-text'}>{p.text}</span>)}
    </span>
  );
}
