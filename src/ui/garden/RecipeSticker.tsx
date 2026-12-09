import type { Sticker } from './recipe';

/** One sticker in the recipe strip: icon + number; screen readers hear the words instead. */
export const RecipeSticker = ({ sticker }: { sticker: Sticker }) => (
  <span className={`st ${sticker.kind}`}>
    <span className="st-icon" aria-hidden="true">{sticker.icon}</span>
    <span aria-hidden="true">{sticker.text}</span>
    <span className="sr-only">{sticker.label}</span>
  </span>
);
