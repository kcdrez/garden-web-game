import { Garden } from './garden/Garden';
import type { ViewProps } from './viewProps';

/** The scene on grass (R2): only the bed and the dock; the mothers are a place on the rail. */
export const Scene = (props: ViewProps) => (
  <div className="scene">
    <Garden {...props} />
  </div>
);
