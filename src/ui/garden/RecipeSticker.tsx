import type { Sticker } from './recipe';

/** One chip on the seed card: a cost reads "−1 🪙", a gain "🪙 4". The card's sentence carries the words. */
export const RecipeSticker = ({ sticker }: { sticker: Sticker }) => (
  <span className={`st ${sticker.kind}`}>
    {sticker.lead && <span>{sticker.lead}</span>}
    <span className="st-icon">{sticker.icon}</span>
    {sticker.text && <span>{sticker.text}</span>}
  </span>
);
