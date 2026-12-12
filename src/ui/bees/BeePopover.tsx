import type { ReactElement } from 'react';
import { beeStatus } from '../../game/beeStatus';
import { DetailsPopover } from '../details/DetailsPopover';
import { isSelected } from '../uiState';
import type { ViewProps } from '../viewProps';
import { BeeCard } from './BeeCard';

/** Wraps a bee (its own button, kept as is) so a tap opens its card, beside it like a plant's; closes with another tile's tap or ✕. */
export function BeePopover({ s, now, ui, actions, bee, trigger }: ViewProps & { bee: number; trigger: ReactElement }) {
  return (
    <DetailsPopover open={isSelected(ui, 'bee', bee)} onOpenChange={(o) => actions.showDetails('bee', bee, o)} trigger={trigger}>
      <BeeCard s={s} now={now} bee={bee} status={beeStatus(s, bee, now)} actions={actions} />
    </DetailsPopover>
  );
}
