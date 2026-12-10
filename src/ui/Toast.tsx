import * as RadixToast from '@radix-ui/react-toast';
import type { Toast as ToastMessage } from './useToast';

/** How long a toast stays (style guide `--dur-toast`); it pauses while hovered or focused (F8 focuses it). */
const TOAST_MS = 4000;

/**
 * The message at the bottom (Radix Toast: a live region, pause on hover and focus, F8 to reach it
 * by keyboard). A new message replaces the old one; an undoable action adds ↩ Undo (D31/#28).
 * The Provider is keyed per message: Radix stops listening for "pointer/focus left" once its toast
 * closes, so a pause left over from clicking Undo would otherwise keep every later toast open.
 */
export const Toast = ({ toast }: { toast: ToastMessage | null }) => (
  <RadixToast.Provider key={toast?.id ?? 0} duration={TOAST_MS} swipeDirection="down" label="Garden messages">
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
    <RadixToast.Viewport className="toast-viewport" />
  </RadixToast.Provider>
);
