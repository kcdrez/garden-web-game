import type { Toast as ToastMessage } from './useToast';

/**
 * The message that fades out at the bottom; the key restarts the fade for each new one. The
 * status region is always there (screen readers only announce changes to a region they've seen).
 */
export const Toast = ({ toast }: { toast: ToastMessage | null }) => (
  <div role="status" className="toast-region">
    {toast && <div key={toast.id} className={`toast ${toast.kind} show`}>{toast.text}</div>}
  </div>
);
