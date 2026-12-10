import { useRef } from 'react';
import { NewMark } from '../common/NewMark';
import { DetailsPopover } from '../details/DetailsPopover';
import { MotherFace } from '../mothers/MotherFace';
import { isSelected } from '../uiState';
import type { ViewProps } from '../viewProps';
import { ClosedMiddle, OpenMiddle } from './ClearingMiddle';
import type { ClearingView } from './clearingView';
import { closedClearingLabel, openClearingLabel, seedOpenedText } from './labels';
import { SeedlingCard } from './SeedlingCard';
import { useHatchMoment, type HatchMoment } from './useHatchMoment';

type BusyClearingProps = ViewProps & { view: ClearingView };

/** The clearing's classes: closed (`pollinating`) or `open`, its moment, selected. */
const clearingClass = (view: ClearingView, moment: HatchMoment, selected: boolean): string =>
  `meadow-clearing ${view.stage === 'pairing' ? 'pollinating' : 'open'}${moment ? ` ${moment}` : ''}${selected ? ' selected' : ''}`;

/** What the clearing reads aloud: the bee at work and when the seed opens, or the seedling (`, new` until met). */
const clearingLabel = (view: ClearingView): string =>
  view.stage === 'pairing' ? closedClearingLabel(...view.names, view.remainingMs) : openClearingLabel(...view.names, view.fresh);

/**
 * The clearing while it holds a seed or a seedling (hatch spec §2–3): parent · seed or seedling · parent, one button.
 * While closed a bee visits both parents (D111); the seed opens live (`hatching`) or greets a come-back (`greeting`).
 * A tap: the seed's or the seedling's card.
 */
export function BusyClearing({ s, ui, actions, view }: BusyClearingProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const moment = useHatchMoment(ref, view.stage, view.fresh);
  const open = isSelected(ui, 'seedling', 0);
  const [left, right] = view.sides.map((i) => s.mothers![i]);
  const clearing = (
    <button ref={ref} className={clearingClass(view, moment, open)} data-action="seedling" data-role="clearing" data-stage={view.stage}
      aria-label={clearingLabel(view)}>
      {view.fresh && <NewMark />}
      <span className="clearing-parent" aria-hidden="true"><MotherFace m={left} /></span>
      {view.stage === 'pairing' ? <ClosedMiddle {...view} /> : <OpenMiddle {...view} live={moment === 'hatching'} />}
      <span className="clearing-parent" aria-hidden="true"><MotherFace m={right} /></span>
      {(view.stage === 'pairing' || moment === 'hatching') && <span className="clearing-bee" aria-hidden="true">🐝</span>}
    </button>
  );
  return (
    <>
      <DetailsPopover open={open} onOpenChange={(o) => actions.showDetails('seedling', 0, o)} trigger={clearing}>
        <SeedlingCard s={s} view={view} actions={actions} />
      </DetailsPopover>
      <span className="sr-only" role="status">{moment === 'hatching' ? seedOpenedText(...view.names) : ''}</span>
    </>
  );
}
