import type { ViewProps } from '../viewProps';
import { SeedBar } from './SeedBar';
import { SeedInfo } from './SeedInfo';

/** The dock: the seed tray, then the picked seed's card. Under the bed below 1200px; the Seeds panel's body on desktop (D47). */
export const Dock = (props: ViewProps) => (
  <div className="dock">
    <SeedBar {...props} />
    <SeedInfo {...props} />
  </div>
);
