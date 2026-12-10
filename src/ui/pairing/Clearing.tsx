import type { ViewProps } from '../viewProps';
import { BusyClearing } from './BusyClearing';
import { clearingView } from './clearingView';

/**
 * The Meadow's sunny clearing (D81): decoration while empty (two dot flowers); while a bee pollinates two plants, or
 * their seedling waits to be taken, it grows into the busy clearing (test 2, hatch spec §2–3).
 */
export function Clearing(props: ViewProps) {
  const { clearing } = props.s;
  if (!clearing) return <div className="meadow-clearing" data-role="clearing" data-stage="empty" aria-hidden="true" />;
  return <BusyClearing {...props} view={clearingView(props.s, clearing, props.now)} />;
}
