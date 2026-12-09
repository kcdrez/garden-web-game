import { Fragment } from 'react';
import type { PlantDef } from '../../game/content';
import type { Recipe } from './recipe';
import { RecipeSticker } from './RecipeSticker';

/** An arrow between the recipe's groups. */
const Arrow = () => <span className="arrow" aria-hidden="true">→</span>;

/** The selected seed as stickers (R2 #8, S1): what goes in → how long → what comes out. */
export function SeedRecipe({ def, recipe }: { def: PlantDef; recipe: Recipe }) {
  const groups = [recipe.inputs, recipe.times, recipe.outputs];
  return (
    <p className="recipe" data-role="recipe">
      <span className="recipe-who"><span aria-hidden="true">{def.emoji}</span>{def.name}</span>
      {groups.map((group, g) => (
        <Fragment key={g}>
          {g > 0 && <Arrow />}
          {group.map((st) => <RecipeSticker key={st.icon + st.label} sticker={st} />)}
        </Fragment>
      ))}
    </p>
  );
}
