import { useState } from 'react';
import type { ToastAnchor } from './toastPlacement';

/**
 * A message at the bottom; `undo` adds an Undo button that puts things back. `anchor`: the plot or
 * pot it belongs to (on phones the toast sits there).
 */
export type Toast = { text: string; kind: 'ok' | 'error'; id: number; undo?: () => void; anchor?: ToastAnchor };
export type Say = (text: string, kind?: Toast['kind']) => void;
export type SayUndo = (text: string, undo: () => void, anchor: ToastAnchor) => void;

/**
 * The latest message, `say` to show one, and `sayUndo` for one with Undo. Any new message ends the
 * chance to undo; empty text says nothing new but still takes an Undo toast away (something changed).
 */
export function useToast(): { toast: Toast | null; say: Say; sayUndo: SayUndo } {
  const [toast, setToast] = useState<Toast | null>(null);
  const id = () => Date.now() + Math.random();
  const say: Say = (text, kind = 'ok') => {
    if (text) setToast({ text, kind, id: id() });
    else setToast((t) => (t?.undo ? null : t));
  };
  const sayUndo: SayUndo = (text, undo, anchor) => setToast({ text, kind: 'ok', id: id(), undo, anchor });
  return { toast, say, sayUndo };
}
