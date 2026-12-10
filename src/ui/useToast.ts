import { useState } from 'react';
import type { Levels } from './common/LevelText';
import { AT_BOTTOM, type ToastAnchor, type UndoAt } from './toastPlacement';

/** A kept plant speaking in a toast (D50, putting down roots): their face, their line, and what screen readers hear. */
export type ToastVoice = { face: string; line: string; said: string };

/**
 * What a message says: plain words, or plain words under a kept plant's line (the voice toast). `guide`: it's the
 * master gardener's word (tutorial), with no timer. `anchor`: on phones it sits at that plot (toast placement B).
 * `keep`: the drawn keep heart leads it (D151 item 1a; an emoji can't say it). `level`: it ends with an Almanac level (or
 * either of a few, j1), drawn with its chapter mark (phase-4 spec §2).
 */
export type Message = string | { text: string; voice?: ToastVoice; guide?: true; anchor?: ToastAnchor; keep?: true; level?: Levels };

/**
 * A message at the bottom; `undo` adds an Undo button that puts things back. `anchor`: the plot or
 * pot it belongs to (on phones the toast sits there). `voice`: it's in a kept plant's voice.
 */
export type Toast = {
  text: string; kind: 'ok' | 'error'; id: number; undo?: () => void; anchor?: ToastAnchor; voice?: ToastVoice; guide?: true; keep?: true;
  level?: Levels;
  /** It's going (its time is up, or it was dismissed): it fades out. */
  closed?: true;
};
export type Say = (message: Message, kind?: Toast['kind']) => void;
export type SayUndo = (message: Message, undo: () => void, at: UndoAt) => void;

/** A message's words and voice, ready for a toast. */
const parts = (m: Message): Pick<Toast, 'text' | 'voice' | 'guide' | 'anchor' | 'keep' | 'level'> => (typeof m === 'string' ? { text: m } : m);

/**
 * The latest message, `say` to show one, `sayUndo` for one with Undo, and `dismiss` to let it go. Any new
 * message ends the chance to undo; empty text says nothing new but still takes an Undo toast away (something changed).
 */
export function useToast(): { toast: Toast | null; say: Say; sayUndo: SayUndo; dismiss(): void } {
  const [toast, setToast] = useState<Toast | null>(null);
  const id = () => Date.now() + Math.random();
  const say: Say = (message, kind = 'ok') => {
    const said = parts(message);
    if (said.text) setToast({ ...said, kind, id: id() });
    else setToast((t) => (t?.undo ? null : t));
  };
  const sayUndo: SayUndo = (message, undo, at) =>
    setToast({ ...parts(message), kind: 'ok', id: id(), undo, anchor: at === AT_BOTTOM ? undefined : at });
  return { toast, say, sayUndo, dismiss: () => setToast((t) => (t ? { ...t, closed: true } : t)) };
}
