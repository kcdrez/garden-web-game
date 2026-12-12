import { quoted } from '../voice/labels';

/** What a friend told about themselves (lens lines, D298), kept on their card so it isn't missed. [PLACEHOLDER: Arthur's look] */
export const LensQuote = ({ text }: { text: string }) => (
  <p className="look-line" data-role="lens-quote">{quoted(text)}</p>
);
