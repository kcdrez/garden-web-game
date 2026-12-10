import * as Popover from '@radix-ui/react-popover';
import { useEffect, useRef, useState, type FocusEvent } from 'react';
import type { ShownCallout } from './useCallout';
import { IconText } from '../common/IconText';
import { LevelText, levelWords } from '../common/LevelText';
import { overlayPadding } from '../common/tabBarClearance';
import { calloutSpoken } from './spoken';

/** Keep focus on the thing you tapped (the callout only explains it). */
const keepFocus = (e: Event) => e.preventDefault();

type CalloutProps = { shown: ShownCallout | null; onClose(): void; onHold(held: boolean): void };

/**
 * The callout (R2): an ink card with a pointer at what you tapped. A live region beside it reads
 * the reason to screen readers; the region is always there so the change is announced. It stays above the tab bar (D120).
 */
export function Callout({ shown, onClose, onHold }: CalloutProps) {
  const anchor = useRef<Element | null>(null);
  anchor.current = shown?.target ?? null;
  const spoken = shown ? calloutSpoken(levelWords(shown.title, shown.level), shown.sub) : '';
  return (
    <>
      <div role="status" className="sr-only">{spoken}</div>
      <Popover.Root open={!!shown} onOpenChange={(open) => !open && onClose()} modal={false}>
        <Popover.Anchor virtualRef={anchor} />
        <Popover.Portal>
          {shown && <CalloutCard key={shown.id} shown={shown} onClose={onClose} onHold={onHold} />}
        </Popover.Portal>
      </Popover.Root>
    </>
  );
}

/** Holds the callout's time while the pointer is over it or focus is inside it (#54). */
function useHoldWhileUsed(onHold: (held: boolean) => void) {
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  useEffect(() => onHold(hover || focus), [hover, focus]);
  return {
    onPointerEnter: () => setHover(true),
    onPointerLeave: () => setHover(false),
    onFocus: () => setFocus(true),
    onBlur: (e: FocusEvent) => setFocus(e.currentTarget.contains(e.relatedTarget)),
  };
}

function CalloutCard({ shown, onClose, onHold }: CalloutProps & { shown: ShownCallout }) {
  const holdHandlers = useHoldWhileUsed(onHold);
  const go = () => {
    shown.go?.onGo();
    onClose();
  };
  return (
    <Popover.Content className="callout" side="bottom" sideOffset={10} collisionPadding={overlayPadding()}
      onOpenAutoFocus={keepFocus} onCloseAutoFocus={keepFocus} data-role="callout" {...holdHandlers}>
      <span className="callout-text"><LevelText text={shown.title} level={shown.level} />{shown.sub && <small><IconText text={shown.sub} /></small>}</span>
      {shown.go && <button className="callout-go" data-action="callout-go" onClick={go}>{shown.go.label}</button>}
      <Popover.Arrow className="callout-arrow" width={14} height={7} />
    </Popover.Content>
  );
}
