import * as Popover from '@radix-ui/react-popover';
import type { ViewProps } from '../viewProps';
import { MotherDetails } from './MotherDetails';

/**
 * A friend's card in the dock (D274): the same details the popover holds. The details' title and ✕ are
 * Radix parts, so a Root with no content around them is what makes the ✕ close it.
 */
export function FriendDockCard({ s, now, pace, ui, actions, index }: ViewProps & { index: number }) {
  return (
    <Popover.Root open onOpenChange={(open) => actions.showDetails('mother', index, open)} modal={false}>
      <div className="dock-card friend" data-role="friend-card">
        <MotherDetails s={s} now={now} pace={pace} actions={actions} index={index} prompted={ui.prompted === index} />
      </div>
    </Popover.Root>
  );
}
