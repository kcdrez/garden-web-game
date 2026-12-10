/** The drawn keep heart (#165, #60 Q2): one path, so it centres exactly (the 💛 emoji couldn't). */
const HEART = 'M12 20.5 C 5.5 15.5 1.5 11.6 1.5 7.2 C 1.5 3.9 4 1.5 7.1 1.5 C 9.2 1.5 11 2.7 12 4.4 C 13 2.7 14.8 1.5 16.9 1.5 C 20 1.5 22.5 3.9 22.5 7.2 C 22.5 11.6 18.5 15.5 12 20.5 Z';

/**
 * Where the heart sits: `packet`, in the packet's top-left corner; `inline`, before a line of words (the seed card's
 * keep note, the name step's title); `disc`, on a cream disc where rose or dark would swallow it (Keep buttons, the
 * toast); `corner`, a disc in a ready tile's top-left corner while keeping is new (D151 item 1).
 */
type KeepMarkSize = 'packet' | 'inline' | 'disc' | 'corner';

/** The keep heart (D151 item 1a: one drawn rose heart with an ink edge for keeping, never 💛). Hidden: words say "keep". */
export const KeepMark = ({ size }: { size: KeepMarkSize }) => (
  <span className={`keep-mark keep-mark-${size}`} aria-hidden="true">
    <svg viewBox="0 0 24 22"><path d={HEART} /></svg>
  </span>
);
