import { useState } from 'react';

export type Toast = { text: string; kind: 'ok' | 'error'; id: number };
export type Say = (text: string, kind?: Toast['kind']) => void;

/** The latest message and `say` to show one (empty text shows nothing). */
export function useToast(): { toast: Toast | null; say: Say } {
  const [toast, setToast] = useState<Toast | null>(null);
  const say: Say = (text, kind = 'ok') => {
    if (text) setToast({ text, kind, id: Date.now() + Math.random() });
  };
  return { toast, say };
}
