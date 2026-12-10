import { fillStyle } from './Bar';
import { useGlintDelay } from './useGlintDelay';

/** A thin progress line along the bottom of a chip or pill (gift ripening); it glints like a bar (D151 item 7). */
export function ProgressLine({ progress }: { progress: number }) {
  const delay = useGlintDelay();
  return <i className="progress-line" style={fillStyle(progress, delay)} aria-hidden="true" />;
}
