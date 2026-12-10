import type { ReactNode } from 'react';
import type { Recipe } from './recipe';
import { RecipeSticker } from './RecipeSticker';

/**
 * The selected seed's card (seed-card clarity B): "Plant" with each cost, "Get" with what comes
 * back and when, for an herb "Helps", and a need line for each thing it's short of (D36). `icon`
 * and `title`: the kind's emoji and name, or her face and "Pip's pumpkin" for a line seed. Screen readers hear one sentence; the chips are hidden.
 */
export function SeedRecipe({ icon, title, recipe }: { icon: ReactNode; title: string; recipe: Recipe }) {
  const { plant, get, helps } = recipe;
  return (
    <div className="recipe" data-role="recipe">
      <span className="recipe-who" aria-hidden="true"><span>{icon}</span>{title}</span>
      <p className="sr-only">{recipe.sentence}</p>
      <div className="ledger" aria-hidden="true">
        <span className="ledger-lab">Plant</span>
        <span className="ledger-row">
          {plant.stickers.map((st) => <RecipeSticker key={st.icon} sticker={st} />)}
          {plant.potCost && <><span className="ledger-word">pot</span><RecipeSticker sticker={plant.potCost} /></>}
        </span>
        <span className="ledger-lab">Get</span>
        <span className="ledger-row">
          {get.stickers.map((st, i) => (
            <span key={st.icon} className="ledger-item">
              {i > 0 && <span className="ledger-word">or</span>}
              <RecipeSticker sticker={st} />
            </span>
          ))}
          <span className="ledger-word">{get.when}</span>
        </span>
        {helps && (
          <>
            <span className="ledger-lab">Helps</span>
            <span className="ledger-row"><span className="ledger-helps"><span>{helps.icon}</span> {helps.text}</span></span>
          </>
        )}
        {recipe.needs.map((need) => <span key={need} className="ledger-need">{need}</span>)}
      </div>
    </div>
  );
}
