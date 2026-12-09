import { isBuilding } from '../../game/buildSlot';
import type { GameState } from '../../game/state';

/** A builder button: shows 🔨 Busy while the shared build slot is in use. */
export function BuildButton({ s, action, cost, affordable, onClick }: {
  s: GameState; action: string; cost: string; affordable: boolean; onClick: () => void;
}) {
  const busy = isBuilding(s);
  return <button data-action={action} disabled={busy || !affordable} onClick={onClick}>{busy ? '🔨 Busy' : cost}</button>;
}
