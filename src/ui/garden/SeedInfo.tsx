import { PLANTS } from '../../game/content';
import type { GameState } from '../../game/state';
import { waterAt } from '../../game/well';
import type { UiState } from '../uiState';
import { cropSeedText, herbSeedText, HERBS_LOCKED_TEXT } from './labels';

/** The selected seed in words: what you have, what it costs, what it needs and makes. */
export function SeedInfo({ s, now, ui, herbsOpen }: { s: GameState; now: number; ui: UiState; herbsOpen: boolean }) {
  const def = PLANTS[ui.selectedSeed];
  if (ui.kind === 'herb' && !herbsOpen) {
    return <p className="seed-info">{HERBS_LOCKED_TEXT}</p>;
  }
  const text = ui.kind === 'herb' ? herbSeedText(def, s.seeds[def.id]) : cropSeedText(def, s.seeds[def.id], waterAt(s, now).capacity);
  return <p className="seed-info"><strong>{def.emoji} {def.name}</strong>{text}</p>;
}
