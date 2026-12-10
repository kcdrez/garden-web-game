// Dev presets (D87): a scripted play-through that runs the real rules on a moving clock, so a
// preset stays valid when the rules change. A rule that refuses breaks the preset loudly.

import type { Rng } from '../../game/colour';
import { settle } from '../../game/settle';
import { newGame, type GameState, type Result } from '../../game/state';
import { rebaseWater, tankBatch, waterFor } from '../../game/well';

type Wallet = Partial<Record<'coins' | 'honey' | 'notes', number>>;

/** A game being played by a script: its state and the time it's at. */
export class Play {
  s: GameState;
  constructor(public at: number, readonly rng: Rng) {
    this.s = newGame(at);
  }

  /** Run a rule now; a refusal means the preset no longer fits the rules. */
  do(label: string, rule: (s: GameState, at: number) => Result): this {
    const r = rule(this.s, this.at);
    if (!r.ok) throw new Error(`${label}: ${r.error}`);
    this.s = r.state;
    return this;
  }

  wait(ms: number): this {
    this.at += ms;
    this.s = settle(this.s, this.at);
    return this;
  }

  /** Dev Give: set these currencies (as the Give row does, not earned). */
  set(wallet: Wallet): this {
    this.s = { ...settle(this.s, this.at), ...wallet };
    return this;
  }

  /** Dev Give: the well holds `amount` now (up to its capacity). */
  water(amount: number): this {
    const s = settle(this.s, this.at);
    const info = waterFor(s.water, s.well, this.at, tankBatch(s));
    this.s = { ...s, water: rebaseWater(info, this.at, Math.min(info.capacity, amount)) };
    return this;
  }
}

/**
 * Play `script` so that it ends at `now`: a dry run measures how long it takes (rule times don't
 * depend on when you start), then the real run starts that long before `now`.
 */
export function playToNow(script: (p: Play) => void, now: number, rng: Rng): GameState {
  const dry = new Play(0, rng);
  script(dry);
  const real = new Play(now - dry.at, rng);
  script(real);
  return settle(real.s, now);
}
