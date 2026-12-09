import * as Popover from '@radix-ui/react-popover';
import type { ReactElement, ReactNode } from 'react';
import { useMediaQuery } from '../common/useMediaQuery';

/** Phones: no room beside a tile, so details open under it (the bottom sheet comes after test 1). */
const PHONE = '(max-width: 760px)';

type DetailsPopoverProps = {
  open: boolean;
  onOpenChange(open: boolean): void;
  /** The tile: one button, kept as is (`asChild`), so its `data-action` hooks stay. */
  trigger: ReactElement;
  /** Which side to open on when there's room (it flips when there isn't). */
  side?: 'left' | 'right';
  children: ReactNode;
};

/** On open, focus goes to the title (style guide §4), not the first button. */
function focusTitle(e: Event) {
  e.preventDefault();
  (e.currentTarget as HTMLElement | null)?.querySelector<HTMLElement>('.details-title')?.focus();
}

/**
 * On close, focus goes back to the tile only if it was lost (Esc, ✕). Tapping another tile opens
 * that one first; sending focus back here would close it again.
 */
function returnFocusIfLost(e: Event) {
  const active = document.activeElement;
  if (active && active !== document.body) e.preventDefault();
}

/**
 * A tile's details, beside the tile (layout pass L3). Non-modal: tapping another tile closes this
 * one and opens that one in the same tap. Esc or ✕ closes it and focus returns to the tile.
 * Phone: the same popover, under the tile and kept inside the screen.
 */
export function DetailsPopover({ open, onOpenChange, trigger, side = 'right', children }: DetailsPopoverProps) {
  const phone = useMediaQuery(PHONE);
  return (
    <Popover.Root open={open} onOpenChange={onOpenChange} modal={false}>
      <Popover.Trigger asChild>{trigger}</Popover.Trigger>
      <Popover.Portal>
        <Popover.Content className="details-pop" side={phone ? 'bottom' : side} align={phone ? 'center' : 'start'}
          sideOffset={phone ? 8 : 16} alignOffset={phone ? 0 : -30}
          collisionPadding={8} onOpenAutoFocus={focusTitle} onCloseAutoFocus={returnFocusIfLost}>
          {children}
          <Popover.Arrow asChild width={18} height={9}><span className="details-pointer" /></Popover.Arrow>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
