import { useRef } from 'react';
import { NewMark } from '../common/NewMark';
import { shownLook } from '../friends/LookLine';
import { DetailsPopover } from '../details/DetailsPopover';
import { isSelected } from '../uiState';
import type { ViewProps } from '../viewProps';
import { ClosedMiddle, OpenMiddle } from './ClearingMiddle';
import type { ClearingView } from './clearingView';
import { closedClearingLabel, nurseryLabel, openClearingLabel } from './labels';
import { NurserySign } from './NurserySign';
import { SeedlingCard } from './SeedlingCard';
import { useHatchMoment, type HatchMoment } from './useHatchMoment';

type BusyClearingProps = ViewProps & { view: ClearingView };

/** The clearing's classes: closed (`pollinating`) or `open`, its moment, selected. */
const clearingClass = (view: ClearingView, moment: HatchMoment, selected: boolean): string =>
  `meadow-clearing ${view.stage === 'pairing' ? 'pollinating' : 'open'}${moment ? ` ${moment}` : ''}${selected ? ' selected' : ''}`;

/** What the clearing reads aloud, after `Nursery: `: the bee at work and when the seed opens, or the seedling, its look
 *  when shown, and `, new` until met. */
const clearingLabel = (view: ClearingView): string =>
  nurseryLabel(view.stage === 'pairing'
    ? closedClearingLabel(...view.names, view.remainingMs)
    : openClearingLabel(...view.names, view.fresh, shownLook(view.seedling)));

/**
 * The clearing while it holds a seed or a seedling: a nursery (bee-path spec §4, D126), one button. No parent faces:
 * they stay rooted in their spots and the field's bee flies to them. The seed opens live (`hatching`) or greets a
 * come-back (`greeting`); the hatch toast says it (D149, useHatchToast). A tap: the seed's or the seedling's card.
 */
export function BusyClearing({ s, ui, actions, view }: BusyClearingProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const moment = useHatchMoment(ref, view.stage, view.fresh);
  const open = isSelected(ui, 'seedling', view.spot);
  const clearing = (
    <button ref={ref} className={clearingClass(view, moment, open)} data-action="seedling" data-role="clearing" data-spot={view.spot} data-stage={view.stage}
      aria-label={clearingLabel(view)}>
      <NurserySign />
      {view.fresh && <NewMark />}
      {view.stage === 'pairing' ? <ClosedMiddle {...view} /> : <OpenMiddle {...view} live={moment === 'hatching'} />}
    </button>
  );
  return (
    <DetailsPopover open={open} onOpenChange={(o) => actions.showDetails('seedling', view.spot, o)} trigger={clearing}>
      <SeedlingCard s={s} view={view} actions={actions} />
    </DetailsPopover>
  );
}
