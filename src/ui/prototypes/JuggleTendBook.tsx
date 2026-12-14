import { BOOK_LOOKS, BOOK_ROWS, bookKey, type Book } from './juggleTendCells';
import { PERSONALITY_WORD } from './juggleTendWorld';

/** [PLACEHOLDER: art] The meeting book: grey silhouettes, filled with a face and a name when that friend has joined. */
export function JuggleTendBook({ book, fresh, onClose }: { book: Book; fresh: string[]; onClose(): void }) {
  return (
    <section className="jt-book" aria-label="Meeting book">
      <button className="wt-close" data-action="juggle-book-close" onClick={onClose}>✕</button>
      <div className="jt-book-grid" style={{ gridTemplateColumns: `repeat(${BOOK_LOOKS.length}, 1fr)` }}>
        {BOOK_ROWS.flatMap((p) => BOOK_LOOKS.map((look) => {
          const key = bookKey(look, p);
          const name = book[key];
          return (
            <span key={key} className={`jt-book-cell${name ? ' filled' : ''}${fresh.includes(key) ? ' fresh' : ''}`} aria-label={name ? `${name}, ${PERSONALITY_WORD[p]}` : 'Not met yet'}>
              <span className="jt-icon" aria-hidden="true">{look}</span>
              {name && <span className="jt-book-name">{name}</span>}
            </span>
          );
        }))}
      </div>
    </section>
  );
}
