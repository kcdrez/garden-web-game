import type { CSSProperties } from 'react';
import { useGlintDelay } from './useGlintDelay';

/** A fill's width and its glint's phase (D151 item 7). */
export const fillStyle = (progress: number, delay: string): CSSProperties =>
  ({ width: `${(progress * 100).toFixed(1)}%`, '--glint-delay': delay }) as CSSProperties;

/**
 * A progress bar; `cls` adds a size class (e.g. `wide`), or `still` for a paused timer (no glint). A running fill eases
 * between ticks and glints in step with every other bar (D151 item 7).
 */
export function Bar({ progress, cls = '' }: { progress: number; cls?: string }) {
  const delay = useGlintDelay();
  return <div className={`bar ${cls}`}><div className="bar-fill" style={fillStyle(progress, delay)} /></div>;
}
