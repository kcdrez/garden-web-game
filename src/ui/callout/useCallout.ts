import { useEffect, useState } from 'react';

/** What a callout says: a short line, an optional subline, and an optional shortcut button. */
export interface CalloutInfo {
  title: string;
  sub?: string;
  go?: { label: string; onGo(): void };
}

export type ShownCallout = CalloutInfo & { target: Element; id: number };

/** How long a callout stays (style guide `--dur-callout`). */
const CALLOUT_MS = 3000;

/**
 * The one callout on screen (R2): it points at what you tapped and stays until the next tap
 * anywhere or 3s. Showing a new one replaces the old one.
 */
export function useCallout() {
  const [shown, setShown] = useState<ShownCallout | null>(null);
  useEffect(() => {
    if (!shown) return;
    const t = setTimeout(() => setShown(null), CALLOUT_MS);
    return () => clearTimeout(t);
  }, [shown]);
  const show = (target: Element, info: CalloutInfo) => setShown({ ...info, target, id: Date.now() });
  return { shown, show, hide: () => setShown(null) };
}
