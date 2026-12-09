import { useState } from 'react';

/** A message at the bottom; `undo` adds an Undo button that puts things back. */
export type Toast = { text: string; kind: 'ok' | 'error'; id: number; undo?: () => void };
export type Say = (text: string, kind?: Toast['kind']) => void;
export type SayUndo = (text: string, undo: () => void) => void;

/** The latest message, `say` to show one (empty text shows nothing), and `sayUndo` for one with Undo. */
export function useToast(): { toast: Toast | null; say: Say; sayUndo: SayUndo } {
  const [toast, setToast] = useState<Toast | null>(null);
  const id = () => Date.now() + Math.random();
  const say: Say = (text, kind = 'ok') => {
    if (text) setToast({ text, kind, id: id() });
  };
  const sayUndo: SayUndo = (text, undo) => setToast({ text, kind: 'ok', id: id(), undo });
  return { toast, say, sayUndo };
}
