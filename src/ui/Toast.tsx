import type { Toast as ToastMessage } from './useToast';

/** The message that fades out at the bottom; the key restarts the fade for each new one. */
export const Toast = ({ toast }: { toast: ToastMessage | null }) =>
  toast && <div key={toast.id} className={`toast ${toast.kind} show`}>{toast.text}</div>;
