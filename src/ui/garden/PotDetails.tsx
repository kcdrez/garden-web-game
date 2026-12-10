import { plotStatus } from '../../game/growth';
import { pickedHerb } from '../uiState';
import type { ViewProps } from '../viewProps';
import { EmptyPotDetails } from './EmptyPotDetails';
import { FullPotDetails } from './FullPotDetails';
import { GrowingPotDetails } from './GrowingPotDetails';

/** A pot's details (D48, #101): empty, growing or full. */
export function PotDetails({ s, now, ui, actions, corner }: ViewProps & { corner: number }) {
  const herb = s.pots[corner]?.herb ?? null;
  if (!herb) return <EmptyPotDetails s={s} now={now} actions={actions} corner={corner} picked={pickedHerb(s, ui)} />;
  const status = plotStatus(herb, now);
  if (status.kind === 'growing') return <GrowingPotDetails now={now} actions={actions} corner={corner} herb={herb} status={status} />;
  return <FullPotDetails s={s} now={now} actions={actions} corner={corner} herb={herb} />;
}
