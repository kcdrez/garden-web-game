import * as RadixToast from '@radix-ui/react-toast';
import { useRef } from 'react';
import { toastToken, tokenMs } from './messageTimes';
import type { Toast as ToastMessage } from './useToast';
import { useToastPlacement } from './useToastPlacement';

/**
 * The message at the bottom (Radix Toast: a live region, pause on hover and focus, F8 to reach it
 * by keyboard). A new message replaces the old one; an undoable action adds ↩ Undo (D31/#28), and
 * on phones that toast sits at the plot or pot it belongs to (placement B). It stays `--dur-toast`, an
 * error `--dur-toast-error` (#54), paused while hovered or focused (F8 focuses it).
 * The Provider is keyed per message: Radix stops listening for "pointer/focus left" once its toast
 * closes, so a pause left over from clicking Undo would otherwise keep every later toast open.
 */
export function Toast({ toast }: { toast: ToastMessage | null }) {
  const viewport = useRef<HTMLOListElement>(null);
  useToastPlacement(toast?.anchor, toast?.id, viewport);
  const duration = tokenMs(toastToken(toast?.kind ?? 'ok'));
  return (
    <RadixToast.Provider key={toast?.id ?? 0} duration={duration} swipeDirection="down" label="Garden messages">
      {toast && (
        <RadixToast.Root key={toast.id} className={`toast ${toast.kind}`} type={toast.kind === 'error' ? 'foreground' : 'background'}>
          <RadixToast.Description>{toast.text}</RadixToast.Description>
          {toast.undo && (
            <RadixToast.Action altText="Undo" asChild>
              <button className="toast-undo" data-action="undo" onClick={toast.undo}>↩ Undo</button>
            </RadixToast.Action>
          )}
        </RadixToast.Root>
      )}
      <RadixToast.Viewport ref={viewport} className="toast-viewport" />
    </RadixToast.Provider>
  );
}
