import type { MouseEvent } from 'react';
import { PLANTS } from '../../game/content';
import { drinkCost, drinkShortfall } from '../../game/fruitDrink';
import { DetailsPopover } from '../details/DetailsPopover';
import { PlantFace } from '../PlantFace';
import { isSelected } from '../uiState';
import type { ViewProps } from '../viewProps';
import { drinkTagText, FRUIT_PLANT_ICON, waitingPlotLabel } from './labels';
import { WaitingDetails } from './WaitingDetails';

/**
 * A fruit plant waiting for its drink after a pick (S1): green and content, never drooping, with
 * `Water · 5 💧`. One tap waters it when the well has the water; otherwise the tap opens its details,
 * which say what's short. Same anatomy as an empty or ready plot: the plant, then the tag.
 */
export function WaitingPlot({ s, now, ui, actions, index, t }: ViewProps & { index: number; t: string }) {
  const plot = s.plots[index]!;
  const def = PLANTS[plot.plant];
  const open = isSelected(ui, 'plot', index);
  const cost = drinkCost(s, index);
  const canDrink = drinkShortfall(s, index, now) === null;
  const onTap = (e: MouseEvent) => {
    if (!canDrink) return;
    e.preventDefault(); // keeps the popover shut
    actions.giveDrink(index);
  };
  const tile = (
    <button className={`plot waiting${open ? ' selected' : ''}${t}`} data-action="plot-details" data-plot={index}
      data-tap={canDrink ? 'drink' : 'ask'} aria-label={waitingPlotLabel(def, cost, !canDrink)} onClick={onTap}>
      <span className="plot-icon"><PlantFace plant={def.id} colour={plot.colour} stage="grown" fallback={FRUIT_PLANT_ICON} /></span>
      <span className="tag">{drinkTagText(cost)}</span>
    </button>
  );
  return (
    <DetailsPopover open={open} onOpenChange={(o) => actions.showDetails('plot', index, o)} trigger={tile}>
      <WaitingDetails s={s} now={now} actions={actions} index={index} />
    </DetailsPopover>
  );
}
