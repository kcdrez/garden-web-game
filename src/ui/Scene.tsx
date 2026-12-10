import { Garden } from './garden/Garden';
import type { ViewProps } from './viewProps';

/** The scene on grass (R2): the bed, and the dock under it below 1200px (on desktop it's the Seeds place, D47). */
export const Scene = (props: ViewProps) => (
  <div className="scene">
    <Garden {...props} />
  </div>
);
