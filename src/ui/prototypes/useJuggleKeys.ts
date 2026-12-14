import { useEffect } from 'react';

const DIRS: Record<string, [number, number]> = {
  ArrowLeft: [-1, 0], a: [-1, 0], ArrowRight: [1, 0], d: [1, 0], ArrowUp: [0, -1], w: [0, -1], ArrowDown: [0, 1], s: [0, 1],
};

/** Arrow keys and WASD move one cell; Space or E acts at the current cell; Escape closes. */
export function useJuggleKeys(nudge: (dc: number, dr: number) => void, onAct: () => void, onClose: () => void) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') return onClose();
      if (e.key === ' ' || e.key.toLowerCase() === 'e') {
        if (!e.repeat && !e.metaKey && !e.ctrlKey && !e.altKey) { e.preventDefault(); onAct(); }
        return;
      }
      const dir = DIRS[e.key.length === 1 ? e.key.toLowerCase() : e.key];
      if (!dir || e.metaKey || e.ctrlKey || e.altKey) return;
      e.preventDefault();
      nudge(dir[0], dir[1]);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [nudge, onAct, onClose]);
}
