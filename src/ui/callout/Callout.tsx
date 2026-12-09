import * as Popover from '@radix-ui/react-popover';
import { useRef } from 'react';
import type { ShownCallout } from './useCallout';

/** Keep focus on the thing you tapped (the callout only explains it). */
const keepFocus = (e: Event) => e.preventDefault();

/**
 * The callout (R2): an ink card with a pointer at what you tapped. A live region beside it reads
 * the reason to screen readers; the region is always there so the change is announced.
 */
export function Callout({ shown, onClose }: { shown: ShownCallout | null; onClose(): void }) {
  const anchor = useRef<Element | null>(null);
  anchor.current = shown?.target ?? null;
  const spoken = shown ? `${shown.title}. ${shown.sub ?? ''}` : '';
  return (
    <>
      <div role="status" className="sr-only">{spoken}</div>
      <Popover.Root open={!!shown} onOpenChange={(open) => !open && onClose()} modal={false}>
        <Popover.Anchor virtualRef={anchor} />
        <Popover.Portal>
          {shown && <CalloutCard shown={shown} onClose={onClose} />}
        </Popover.Portal>
      </Popover.Root>
    </>
  );
}

function CalloutCard({ shown, onClose }: { shown: ShownCallout; onClose(): void }) {
  const go = () => {
    shown.go?.onGo();
    onClose();
  };
  return (
    <Popover.Content key={shown.id} className="callout" side="bottom" sideOffset={10} collisionPadding={8}
      onOpenAutoFocus={keepFocus} onCloseAutoFocus={keepFocus} data-role="callout">
      <span className="callout-text">{shown.title}{shown.sub && <small>{shown.sub}</small>}</span>
      {shown.go && <button className="callout-go" data-action="callout-go" onClick={go}>{shown.go.label}</button>}
      <Popover.Arrow className="callout-arrow" width={14} height={7} />
    </Popover.Content>
  );
}
