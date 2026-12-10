import { pairingOf } from '../../game/pairing';
import type { GameState } from '../../game/state';

/** Who a bee is pollinating (them, then their partner), the time left and how far along it is (0–1), as views show it. */
export type PairingView = { them: [string, string]; remainingMs: number; progress: number };

/** `index`'s pollinating as views show it, or null when a bee isn't at them. */
export function pairingView(s: GameState, index: number, now: number): PairingView | null {
  const p = pairingOf(s, index, now);
  if (!p) return null;
  const ms = s.clearing?.stage === 'pairing' ? s.clearing.ms : p.remainingMs;
  const progress = ms > 0 ? 1 - p.remainingMs / ms : 1;
  return { them: [s.mothers![index].name, s.mothers![p.partner].name], remainingMs: p.remainingMs, progress };
}
