import { PLANTS } from '../../game/content';
import { drinkCost, drinkShortfall } from '../../game/fruitDrink';
import type { GameState } from '../../game/state';
import type { Actions } from '../actions/types';
import { DetailsBox } from '../details/DetailsBox';
import { drinkButtonLabel, drinkButtonText, drinkEffectText, drinkRowText } from './labels';
import { IconText } from '../common/IconText';

type DrinkBoxProps = { s: GameState; now: number; actions: Actions; index: number };

/** "Care" in a waiting fruit's details (the kept plant's Care box pattern, S1): the drink button, and what it brings. */
export function DrinkBox({ s, now, actions, index }: DrinkBoxProps) {
  const def = PLANTS[s.plots[index]!.plant];
  const cost = drinkCost(s, index);
  const short = drinkShortfall(s, index, now) !== null;
  const what = drinkRowText(def);
  return (
    <DetailsBox title="Care" role="drink">
      <div className="details-row">
        <span><span className="ic">💧</span> {what}</span>
        <button data-action="give-drink" data-plot={index} disabled={short} aria-label={drinkButtonLabel(what, cost, short)}
          onClick={() => actions.giveDrink(index)}>
          <IconText text={drinkButtonText(cost, short)} />
        </button>
      </div>
      <span className="muted"><IconText text={drinkEffectText(def)} /></span>
    </DetailsBox>
  );
}
