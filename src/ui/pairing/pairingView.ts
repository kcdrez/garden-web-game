import { pairingSpotOf } from '../../game/nursery';
import { pairingOf } from '../../game/pairing';
import type { GameState } from '../../game/state';

/**
 * Who a bee is pollinating (them, then their partner), the time left and how far along it is (0–1), and the nursery spot
 * the seed is in, as views show it.
 */
export type PairingView = { them: [string, string]; remainingMs: number; progress: number; spot: number };

/** `index`'s pollinating as views show it, or null when a bee isn't at them. */
export function pairingView(s: GameState, index: number, now: number): PairingView | null {
  const p = pairingOf(s, index, now);
  if (!p) return null;
  const progress = p.ms > 0 ? 1 - p.remainingMs / p.ms : 1;
  const them: [string, string] = [s.mothers![index].name, s.mothers![p.partner].name];
  return { them, remainingMs: p.remainingMs, progress, spot: pairingSpotOf(s, index)! };
}
