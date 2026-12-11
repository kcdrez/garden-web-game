import * as RadixToast from '@radix-ui/react-toast';
import { useRef } from 'react';
import { toastToken, tokenMs } from './messageTimes';
import type { Toast as ToastMessage } from './useToast';
import { useToastPlacement } from './useToastPlacement';
import { GuideClose } from './voice/GuideClose';
import { useTapAwayDismiss } from './useTapAwayDismiss';
import { VoiceToastBody } from './voice/VoiceToastBody';
import { LevelText } from './common/LevelText';
import { KeepMark } from './garden/KeepMark';

/**
 * The message at the bottom (Radix Toast: a live region, pause on hover and focus, F8 to reach it
 * by keyboard). A new message replaces the old one; an undoable action adds ↩ Undo (D31/#28), and
 * on phones that toast sits at the plot or pot it belongs to (placement B). A kept plant putting down
 * roots speaks in it (the voice toast, D50), and so does the master gardener once, at the tutorial's end (no timer:
 * it goes on the next tap outside it, ✕ or Esc). It stays `--dur-toast`, one with a hint
 * after ` · ` `--dur-toast-long` (D101), an error `--dur-toast-error` (#54), paused while hovered or focused (F8 focuses it).
 * Taps pass through a toast to whatever is under it, except on its own buttons (#208), and the next tap anywhere else
 * closes it; the gardener's card still takes its taps. The Provider is keyed per message: Radix stops listening for "pointer/focus left" once its toast
 * closes, so a pause left over from clicking Undo would otherwise keep every later toast open.
 */
/** `toast ok`, `toast error`, `toast ok voice`, or the gardener's `toast ok voice guide`. */
const toastClass = (toast: ToastMessage): string => `toast ${toast.kind}${toast.voice ? ' voice' : ''}${toast.guide ? ' guide' : ''}`;

/** How long it stays: the gardener's word has no timer (tutorial); otherwise by kind and hint (`toastToken`). */
const toastMs = (toast: ToastMessage | null): number => (toast?.guide ? Infinity : tokenMs(toastToken(toast?.kind ?? 'ok', toast?.text ?? '')));

export function Toast({ toast, onDismiss }: { toast: ToastMessage | null; onDismiss(): void }) {
  const viewport = useRef<HTMLOListElement>(null);
  useToastPlacement(toast?.anchor, toast?.id, viewport);
  useTapAwayDismiss(!!toast && !toast.closed, viewport, onDismiss);
  return (
    <RadixToast.Provider key={toast?.id ?? 0} duration={toastMs(toast)} swipeDirection="down" label="Garden messages">
      {toast && (
        <RadixToast.Root key={toast.id} className={toastClass(toast)} type={toast.kind === 'error' ? 'foreground' : 'background'}
          open={!toast.closed} onOpenChange={(open) => !open && onDismiss()}>
          {toast.voice ? <VoiceToastBody text={toast.text} voice={toast.voice} /> : <ToastText toast={toast} />}
          {toast.guide && <GuideClose onClose={onDismiss} />}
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

/** A plain toast's words, led by the keep heart when it's about keeping (D151 item 1a); a level wears its chapter mark. */
const ToastText = ({ toast }: { toast: ToastMessage }) => (
  <RadixToast.Description>{toast.keep && <KeepMark size="disc" />}<LevelText text={toast.text} level={toast.level} /></RadixToast.Description>
);
