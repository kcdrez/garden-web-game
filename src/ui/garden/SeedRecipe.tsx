import type { ReactNode } from 'react';
import type { Actions } from '../actions/types';
import { LinkedLine } from '../common/LinkedLine';
import { plainText } from '../common/links';
import type { Recipe, RecipeRow } from './recipe';
import { RecipeSticker } from './RecipeSticker';
import { IconText } from '../common/IconText';
import { KeepMark } from './KeepMark';
import { KeepLevelLinks } from '../friends/KeepLevelLinks';
import { CARD_KEEP_LOCK } from '../friends/keepLock';

type SeedRecipeProps = {
  icon: ReactNode; title: string; recipe: Recipe; actions: Pick<Actions, 'goTo'>;
  /** A seedling's look in words, under the title (the Looks slice). */
  look?: ReactNode;
};

/**
 * The selected seed's card (seed-card clarity B): "Plant" with each cost, "Get" with what comes
 * back and when, for an herb "Helps", and a need line for each thing it's short of (D36). `icon`
 * and `title`: the kind's emoji and name, or her face and "Pip's pumpkin" for a line seed. Screen
 * readers hear one sentence; the chips and words are hidden, but a need line's link stays reachable (#51).
 */
export function SeedRecipe({ icon, title, look, recipe, actions }: SeedRecipeProps) {
  const { plant, get, helps } = recipe;
  return (
    <div className="recipe" data-role="recipe">
      <span className="recipe-who" aria-hidden="true"><span>{icon}</span>{title}</span>
      {look}
      <p className="sr-only">{recipe.sentence}</p>
      <div className="ledger">
        <span className="ledger-lab" aria-hidden="true">Plant</span>
        <span className="ledger-row" aria-hidden="true">
          {plant.stickers.map((st) => <RecipeSticker key={st.icon} sticker={st} />)}
        </span>
        <span className="ledger-lab" aria-hidden="true">Get</span>
        <span className="ledger-row" aria-hidden="true">
          {get.stickers.map((st, i) => (
            <span key={st.icon} className="ledger-item">
              {i > 0 && <span className="ledger-word">or</span>}
              <RecipeSticker sticker={st} />
            </span>
          ))}
          <span className="ledger-word">{get.when}</span>
        </span>
        {recipe.again && <AgainRow row={recipe.again} />}
        {helps && (
          <>
            <span className="ledger-lab" aria-hidden="true">Helps</span>
            <span className="ledger-row" aria-hidden="true"><span className="ledger-helps"><span>{helps.icon}</span> {helps.text}</span></span>
          </>
        )}
        {recipe.needs.map((need) => (
          <span key={plainText(need)} className="ledger-need"><span><LinkedLine text={need} actions={actions} wordsHidden /></span></span>
        ))}
        {recipe.perkNote && <LedgerNote text={recipe.perkNote} />}
        {recipe.source && <span className="ledger-note"><LinkedLine text={recipe.source} actions={actions} wordsHidden /></span>}
        {recipe.keepNote && <KeepNote text={recipe.keepNote} />}
        {recipe.keepLocked && <KeepLockNote actions={actions} />}
      </div>
    </div>
  );
}

/** A line across the card, under the rows (#148, #137). Screen readers hear it in the sentence. */
const LedgerNote = ({ text }: { text: string }) => <span className="ledger-note" aria-hidden="true"><IconText text={text} /></span>;

/** The keep note (#137): the drawn keep heart, then the words (D103). Screen readers hear it in the sentence. */
const KeepNote = ({ text }: { text: string }) => <span className="ledger-note" aria-hidden="true"><KeepMark size="inline" />{text}</span>;

/** A keepable kind while keeping is locked (j1): `🔒 Can be kept once you learn [(🌱) Soil 1] or [(💧) Water 1]`, links reachable. */
const KeepLockNote = ({ actions }: { actions: Pick<Actions, 'goTo'> }) => (
  <span className="ledger-note" data-role="keep-lock">
    <span aria-hidden="true"><IconText text={`🔒 ${CARD_KEEP_LOCK}`} /></span><KeepLevelLinks actions={actions} />
  </span>
);

/** A fruit's "Regrow" row (S1, #113): `Regrow −5 💧 → 🪙 47 in 15m`, and its note `Plant once, pick again and again` (#148). */
const AgainRow = ({ row }: { row: RecipeRow & { note: string } }) => (
  <>
    <span className="ledger-lab" aria-hidden="true">Regrow</span>
    <span className="ledger-row" aria-hidden="true">
      {row.stickers.map((st, i) => (
        <span key={st.icon} className="ledger-item">
          {i > 0 && <span className="ledger-word">→</span>}
          <RecipeSticker sticker={st} />
        </span>
      ))}
      <span className="ledger-word">{row.when}</span>
    </span>
    <LedgerNote text={row.note} />
  </>
);
