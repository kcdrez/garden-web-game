import { Garden } from './garden/Garden';
import { MotherGarden } from './mothers/MotherGarden';
import type { ViewProps } from './viewProps';

/** The scene (layout pass L3): the garden, and the mother garden beside it. */
export const Scene = (props: ViewProps) => (
  <div className="scene">
    <Garden {...props} />
    <MotherGarden {...props} />
  </div>
);
