/** The drawn keep heart (#165, look B, #60): one path, so it centres exactly (the 💛 emoji couldn't). */
const HEART = 'M12 20.5 C 5.5 15.5 1.5 11.6 1.5 7.2 C 1.5 3.9 4 1.5 7.1 1.5 C 9.2 1.5 11 2.7 12 4.4 C 13 2.7 14.8 1.5 16.9 1.5 C 20 1.5 22.5 3.9 22.5 7.2 C 22.5 11.6 18.5 15.5 12 20.5 Z';

/**
 * A rose heart with an ink edge: this kind can be kept (#137). `packet`: on the packet's top edge like a seal (its label
 * says it); `inline`: before the seed card's keep note (D103).
 */
export const KeepMark = ({ size }: { size: 'packet' | 'inline' }) => (
  <span className={`keep-mark keep-mark-${size}`} aria-hidden="true">
    <svg viewBox="0 0 24 22"><path d={HEART} /></svg>
  </span>
);
