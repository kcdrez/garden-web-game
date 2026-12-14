import { useState } from 'react';
import { toCss } from './DiscoveryTestArt';
import { firstWords, shelfLine, type Plant } from './discoveryTestRules';

/** One bred plant on the shelf: swatch, shape and name on one line. Tap for parents, lineage and first words. */
export function DiscoveryTestShelfRow({ plant, a, b }: { plant: Plant; a: Plant | undefined; b: Plant | undefined }) {
  const [open, setOpen] = useState(false);
  return (
    <li className="dc-shelf-row">
      <button data-shelf-row={plant.id} aria-expanded={open} onClick={() => setOpen(!open)}>
        <span className="dc-swatch" style={{ background: toCss(plant.colour) }} aria-hidden="true" />
        <span className="dc-shelf-shape">{plant.leaf} leaf, {plant.petal} petal</span>
        <span className="dc-shelf-name">{plant.name}</span>
      </button>
      {open && (
        <p className="dc-shelf-detail">
          {shelfLine(plant, a, b)}
          <br />
          {firstWords(plant)}
        </p>
      )}
    </li>
  );
}
