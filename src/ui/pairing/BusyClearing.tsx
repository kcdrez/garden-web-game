import { useRef } from 'react';
import { NewMark } from '../common/NewMark';
import { shownLook } from '../friends/LookLine';
import { DetailsPopover } from '../details/DetailsPopover';
import { isSelected } from '../uiState';
import type { ViewProps } from '../viewProps';
import type { PlantColour } from '../../game/colour';
import type { GameState } from '../../game/state';
import { ClosedMiddle, OpenMiddle, WrappedMiddle } from './ClearingMiddle';
import type { ClearingView } from './clearingView';
import { closedClearingLabel, nurseryLabel, openClearingLabel, readyClearingLabel } from './labels';
import { NurserySign } from './NurserySign';
import { SeedlingCard } from './SeedlingCard';
import { useHatchMoment, type HatchMoment } from './useHatchMoment';

type BusyClearingProps = ViewProps & { view: ClearingView };

/** The clearing's look: a bee at work (`pollinating`), a wrapped seed (`ready`, D214), or `open`. */
const lookClass = (view: ClearingView): string => (view.stage === 'pairing' ? 'pollinating' : view.wrapped ? 'ready' : 'open');

/** The clearing's classes: its look, its moment, selected. */
const clearingClass = (view: ClearingView, moment: HatchMoment, selected: boolean): string =>
  `meadow-clearing ${lookClass(view)}${moment ? ` ${moment}` : ''}${selected ? ' selected' : ''}`;

/** What the clearing reads aloud, after `Nursery: `: the bee at work and when the seed opens, a wrapped seed ready to
 *  open, or the seedling, its look when shown, and `, new` until met. */
function clearingLabel(view: ClearingView): string {
  if (view.stage === 'pairing') return nurseryLabel(closedClearingLabel(...view.names, view.remainingMs));
  if (view.wrapped) return nurseryLabel(readyClearingLabel(...view.names));
  return nurseryLabel(openClearingLabel(...view.names, view.fresh, shownLook(view.seedling)));
}

/** The clearing's middle for its look. */
function Middle({ s, view, live }: { s: GameState; view: ClearingView; live: boolean }) {
  if (view.stage === 'pairing') return <ClosedMiddle {...view} />;
  if (view.wrapped) return <WrappedMiddle names={view.names} parents={parentColours(s, view.seedling.parents)} />;
  return <OpenMiddle {...view} live={live} />;
}

/** The parents' colours, first-picked first. */
const parentColours = (s: GameState, [a, b]: [number, number]): [PlantColour | undefined, PlantColour | undefined] =>
  [s.mothers?.[a]?.colour, s.mothers?.[b]?.colour];

/**
 * The clearing while it holds a seed or a seedling: a nursery (bee-path spec §4, D126), one button. No parent faces:
 * they stay rooted in their spots and the field's bee flies to them. The seed opens live (`hatching`) or greets a
 * come-back (`greeting`); the hatch toast says it (D149, useHatchToast). Where seeds wait wrapped (D214), the ready
 * seed stays closed until a tap opens it, live. A tap: the seed's or the seedling's card.
 */
export function BusyClearing({ s, ui, actions, view }: BusyClearingProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const moment = useHatchMoment(ref, view.stage === 'pairing' || view.wrapped, view.fresh);
  const open = isSelected(ui, 'seedling', view.spot);
  const clearing = (
    <button ref={ref} className={clearingClass(view, moment, open)} data-action="seedling" data-role="clearing" data-spot={view.spot} data-stage={view.stage}
      aria-label={clearingLabel(view)}>
      <NurserySign />
      {view.fresh && <NewMark />}
      <Middle s={s} view={view} live={moment === 'hatching'} />
    </button>
  );
  return (
    <DetailsPopover open={open} onOpenChange={(o) => actions.showDetails('seedling', view.spot, o)} trigger={clearing}>
      <SeedlingCard s={s} view={view} actions={actions} />
    </DetailsPopover>
  );
}
