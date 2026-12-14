import { DiscoveryTestArt } from './DiscoveryTestArt';
import type { Plant } from './discoveryTestRules';

/** One plant on the shelf: its shape and name stay in view. Picked ones show a ring and a tick; tap again to put back. */
export function DiscoveryTestPlant({ plant, picked, onPick }: { plant: Plant; picked: boolean; onPick(): void }) {
  return (
    <button data-plant={plant.id} className={`dc-plant${picked ? ' selected' : ''}`} aria-pressed={picked} onClick={onPick}>
      {picked && <span className="dc-tick" aria-hidden="true">✓</span>}
      <span className="dc-plant-art"><DiscoveryTestArt colour={plant.colour} leaf={plant.leaf} petal={plant.petal} glow={plant.glow} show="shape" /></span>
      <span className="dc-plant-name">{plant.name}</span>
    </button>
  );
}
