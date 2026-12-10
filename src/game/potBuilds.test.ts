import { beforeEach, describe, expect, it } from 'vitest';
import { isBuilding, SLOT_BUSY } from './buildSlot';
import { POT } from './content';
import { CORNERS } from './corners';
import { setDownPot } from './loosePots';
import { unlockPlot } from './plotUnlocks';
import { bestFreeCorner, buildPot, nextPot, ownedPots, potBuildStatus } from './potBuilds';
import { settle } from './settle';
import type { GameState } from './state';
import { T0, herbal, ok, withHerbs } from './testing';

// Herbs are off for B (D167); these tests cover them, so turn them on.
beforeEach(withHerbs);

const MIN = 60_000;
/** Herb lore done with `n` pots owned (all loose). */
const owning = (n: number): GameState => ({ ...herbal(), coins: 5000, loosePots: n });

describe('pot builds (D52)', () => {
  it('climbs with the pots you own: pot 2 is 150 🪙 / 5m, then 300 / 15m, 500 / 30m, 800, 1,200 and stays', () => {
    const ladder = [1, 2, 3, 4, 5, 6, 9].map((n) => nextPot(owning(n)));
    expect(ladder.map((p) => p.cost)).toEqual([150, 300, 500, 800, 1200, 1200, 1200]);
    expect(ladder.map((p) => p.buildMs / MIN)).toEqual([5, 15, 30, 30, 30, 30, 30]);
  });

  it('counts placed and loose pots alike', () => {
    const s = ok(setDownPot(owning(2), 6, T0));
    expect(ownedPots(s)).toBe(2);
    expect(nextPot(s)).toEqual(nextPot(owning(2)));
  });

  it('takes the coins and the builder; the pot lands on its corner when the time is up', () => {
    const s = ok(buildPot(owning(1), 6, T0));
    expect(s.coins).toBe(5000 - POT.costs[0]);
    expect(isBuilding(s)).toBe(true);
    expect(ownedPots(s)).toBe(1); // not yours until it's made
    expect(potBuildStatus(s, T0 + MIN)).toMatchObject({ kind: 'building', corner: 6, remainingMs: 4 * MIN });
    expect(settle(s, T0 + 5 * MIN - 1).pots[6]).toBeNull();
    const done = settle(s, T0 + 5 * MIN);
    expect(done.pots[6]).toEqual({ herb: null });
    expect(done.potBuild).toBeNull();
    expect(nextPot(done).cost).toBe(POT.costs[1]);
  });

  it('refuses without Herb lore, coins, a free corner with an open plot, or a free builder', () => {
    expect(buildPot({ ...owning(1), research: { done: [], current: null } }, 6, T0).ok).toBe(false);
    expect(buildPot({ ...owning(1), coins: 149 }, 6, T0)).toEqual({ ok: false, error: 'Not enough Coins' });
    expect(buildPot(ok(setDownPot(owning(1), 6, T0)), 6, T0).ok).toBe(false);
    expect(buildPot(owning(1), CORNERS - 1, T0)).toEqual({ ok: false, error: 'A pot needs an open plot beside it' });
    const busy = ok(unlockPlot(owning(1), T0));
    expect(buildPot(busy, 6, T0)).toEqual({ ok: false, error: SLOT_BUSY });
  });

  it('a corner being built on takes no other pot', () => {
    const s = ok(buildPot(owning(1), 6, T0));
    expect(setDownPot(s, 6, T0).ok).toBe(false);
    expect(setDownPot(s, 7, T0).ok).toBe(true);
  });
});

describe('the corner "What to build" opens (D52)', () => {
  it('is the free corner touching the most open plots, ties to the first in reading order', () => {
    // herbal() owns plots 0, 1, 4 and 5: corner 6 touches all four.
    expect(bestFreeCorner(owning(1))).toBe(6);
    const taken = ok(setDownPot(owning(1), 6, T0));
    expect(bestFreeCorner(taken)).toBe(1); // the first 2-plot corner in reading order
    expect(bestFreeCorner({ ...owning(1), owned: owning(1).owned.map(() => false) })).toBeNull();
  });

  it('skips a corner with a pot being made', () => {
    expect(bestFreeCorner(ok(buildPot(owning(1), 6, T0)))).toBe(1);
  });
});
