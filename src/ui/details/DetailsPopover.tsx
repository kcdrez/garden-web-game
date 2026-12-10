import * as Popover from '@radix-ui/react-popover';
import type { ReactElement, ReactNode } from 'react';
import { overlayPadding } from '../common/tabBarClearance';
import { tokenPx } from '../common/tokenPx';
import { PHONE, useMediaQuery } from '../common/useMediaQuery';
import { DetailsPointer } from './DetailsPointer';

type DetailsPopoverProps = {
  open: boolean;
  onOpenChange(open: boolean): void;
  /** The tile: one button, kept as is (`asChild`), so its `data-action` hooks stay. */
  trigger: ReactElement;
  /** Which side to open on when there's room (it flips when there isn't). */
  side?: 'left' | 'right';
  /** `bar`: under a top-bar control (D45), right-aligned on phone, left-aligned on desktop. */
  under?: 'tile' | 'bar';
  children: ReactNode;
};

type Placement = Pick<Popover.PopoverContentProps, 'side' | 'align' | 'sideOffset' | 'alignOffset'>;

/** Beside a tile on desktop (its pointer below the header, #47); under it on phone. */
const besideTile = (phone: boolean, side: 'left' | 'right'): Placement =>
  phone ? { side: 'bottom', align: 'center', sideOffset: 8, alignOffset: 0 } : { side, align: 'start', sideOffset: 16, alignOffset: tokenPx('--pop-align-offset') };

/** Under a top-bar control: its right edge on phone (the hanging tag sits at the right), its left on desktop. */
const underBar = (phone: boolean): Placement => ({ side: 'bottom', align: phone ? 'end' : 'start', sideOffset: 8, alignOffset: 0 });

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

/** Esc while renaming only cancels the rename (#58); the next Esc closes the popover. */
function keepOpenWhileRenaming(e: KeyboardEvent) {
  if (document.activeElement?.closest('.rename-field')) e.preventDefault();
}

/**
 * A tile's details, beside the tile (layout pass L3). Non-modal: tapping another tile closes this
 * one and opens that one in the same tap. Esc or ✕ closes it and focus returns to the tile.
 * Phone: the same popover, under the tile (no room beside it) and kept inside the screen, above the tab bar (D120).
 */
export function DetailsPopover({ open, onOpenChange, trigger, side = 'right', under = 'tile', children }: DetailsPopoverProps) {
  const phone = useMediaQuery(PHONE);
  const placement = under === 'bar' ? underBar(phone) : besideTile(phone, side);
  return (
    <Popover.Root open={open} onOpenChange={onOpenChange} modal={false}>
      <Popover.Trigger asChild>{trigger}</Popover.Trigger>
      <Popover.Portal>
        <Popover.Content className="details-pop" {...placement}
          collisionPadding={overlayPadding()} onOpenAutoFocus={focusTitle} onCloseAutoFocus={returnFocusIfLost} onEscapeKeyDown={keepOpenWhileRenaming}>
          {children}
          <DetailsPointer />
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
