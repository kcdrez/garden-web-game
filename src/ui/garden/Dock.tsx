import { SHOWS } from '../../mode';
import type { ViewProps } from '../viewProps';
import { SeedBar } from './SeedBar';
import { SeedInfo } from './SeedInfo';
import { SeedlingBar } from './SeedlingBar';

/**
 * The dock: the seed tray, then the picked seed's card. Under the bed below 1200px; the Seeds panel's body on desktop (D47).
 * With the seed shop hidden (D211) it holds only seedlings, and isn't there while you have none.
 */
export function Dock(props: ViewProps) {
  if (!SHOWS.shop && props.s.seedlings.length === 0) return null;
  return (
    <div className="dock">
      {SHOWS.shop ? <SeedBar {...props} /> : <SeedlingBar {...props} />}
      <SeedInfo {...props} />
    </div>
  );
}
