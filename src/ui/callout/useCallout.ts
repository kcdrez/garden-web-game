import { useEffect, useState } from 'react';
import type { ResearchId } from '../../game/content';
import { calloutToken, tokenMs } from '../messageTimes';

/** What a callout says: a short line, an optional subline, and an optional shortcut button. */
export interface CalloutInfo {
  title: string;
  /** An Almanac level the title ends with, drawn with its chapter mark (phase-4 spec §2). */
  level?: ResearchId;
  sub?: string;
  go?: { label: string; onGo(): void };
}

export type ShownCallout = CalloutInfo & { target: Element; id: number };

/**
 * The one callout on screen (R2): it points at what you tapped and stays until the next tap
 * anywhere, or its time (`--dur-callout` / `--dur-callout-long`, #54). `hold` pauses that time
 * while it's hovered or focused; letting go starts it again in full. A new one replaces the old one.
 */
export function useCallout() {
  const [shown, setShown] = useState<ShownCallout | null>(null);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (!shown || held) return;
    const ms = tokenMs(calloutToken(shown));
    if (!Number.isFinite(ms)) return;
    const t = setTimeout(() => setShown(null), ms);
    return () => clearTimeout(t);
  }, [shown, held]);
  const show = (target: Element, info: CalloutInfo) => {
    setHeld(false);
    setShown({ ...info, target, id: Date.now() });
  };
  return { shown, show, hide: () => setShown(null), hold: setHeld };
}
