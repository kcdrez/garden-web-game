/**
 * A 💛 on a rose disc: this kind can be kept (#137). `packet`: at a packet's top-left (its label says it);
 * `inline`: before the seed card's keep note, the same disc size as the ☀️ / 🌙 beside a word (D103).
 */
export const KeepMark = ({ size }: { size: 'packet' | 'inline' }) => <span className={`keep-mark ${size}`} aria-hidden="true">💛</span>;
