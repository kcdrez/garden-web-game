import { useState } from 'react';
import { tokenMs } from '../messageTimes';

/** A glint delay at the page clock's phase: every bar mounted at any time glints at the same moment. */
export const glintDelay = (nowMs: number, periodMs: number): string =>
  Number.isFinite(periodMs) && periodMs > 0 ? `${-Math.round(nowMs % periodMs)}ms` : '0ms';

/**
 * This progress fill's glint delay (D151 item 7: all bars in sync), fixed at mount so the glint never jumps; the CSS
 * reads it as `--glint-delay`.
 */
export function useGlintDelay(): string {
  const [delay] = useState(() => glintDelay(performance.now(), tokenMs('--dur-glint')));
  return delay;
}
