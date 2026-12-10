import type { ReactNode } from 'react';
import type { Actions } from '../actions/types';
import { LinkedLine } from '../common/LinkedLine';
import { plainText } from '../common/links';
import type { Recipe, RecipeRow } from './recipe';
import { RecipeSticker } from './RecipeSticker';

/**
 * The selected seed's card (seed-card clarity B): "Plant" with each cost, "Get" with what comes
 * back and when, for an herb "Helps", and a need line for each thing it's short of (D36). `icon`
 * and `title`: the kind's emoji and name, or her face and "Pip's pumpkin" for a line seed. Screen
 * readers hear one sentence; the chips and words are hidden, but a need line's link stays reachable (#51).
 */
export function SeedRecipe({ icon, title, recipe, actions }: { icon: ReactNode; title: string; recipe: Recipe; actions: Pick<Actions, 'goTo'> }) {
  const { plant, get, helps } = recipe;
  return (
    <div className="recipe" data-role="recipe">
      <span className="recipe-who" aria-hidden="true"><span>{icon}</span>{title}</span>
      <p className="sr-only">{recipe.sentence}</p>
      <div className="ledger">
        <span className="ledger-lab" aria-hidden="true">Plant</span>
        <span className="ledger-row" aria-hidden="true">
          {plant.stickers.map((st) => <RecipeSticker key={st.icon} sticker={st} />)}
          {plant.potCost && <><span className="ledger-word">pot</span><RecipeSticker sticker={plant.potCost} /></>}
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
      </div>
    </div>
  );
}

/** A fruit's "Again" row (S1): `−5 💧 → 🪙 47 in 15m`. [PLACEHOLDER: the label and the arrow, artist to check] */
const AgainRow = ({ row }: { row: RecipeRow }) => (
  <>
    <span className="ledger-lab" aria-hidden="true">Again</span>
    <span className="ledger-row" aria-hidden="true">
      {row.stickers.map((st, i) => (
        <span key={st.icon} className="ledger-item">
          {i > 0 && <span className="ledger-word">→</span>}
          <RecipeSticker sticker={st} />
        </span>
      ))}
      <span className="ledger-word">{row.when}</span>
    </span>
  </>
);
