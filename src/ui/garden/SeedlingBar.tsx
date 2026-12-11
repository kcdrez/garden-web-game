import { activeSeedling } from '../uiState';
import type { ViewProps } from '../viewProps';
import { SeedlingPacket } from './SeedlingPacket';

/** The tray with the seed shop hidden (the Meadow builds, D211): only the seedlings you've taken, no kind tabs or sign. */
export function SeedlingBar({ s, ui, actions }: ViewProps) {
  const picked = activeSeedling(s, ui);
  return (
    <div className="seed-row">
      <div className="seeds">
        {s.seedlings.map((seedling, i) => (
          <SeedlingPacket key={`seedling-${i}`} s={s} seedling={seedling} index={i} selected={i === picked} onSelect={actions.selectSeedling} />
        ))}
      </div>
    </div>
  );
}
