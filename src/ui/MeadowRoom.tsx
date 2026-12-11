import { MothersTab } from './mothers/MothersTab';
import { PLACE_NAMES } from './panels/placeNames';
import type { ViewProps } from './viewProps';

const { name, emoji } = PLACE_NAMES.mothers;

/** One place (D225): the page under the top bar is the Meadow alone, the cradle row at its top. No rail, no tab bar. */
export const MeadowRoom = (props: ViewProps) => (
  <main className="one-place">
    <section className="place-panel" aria-label={name}>
      <h2><span className="place-icon tint-mothers" aria-hidden="true">{emoji}</span>{name}</h2>
      <MothersTab {...props} />
    </section>
  </main>
);
