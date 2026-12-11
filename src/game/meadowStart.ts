// The "Meadow start" (cute-first §5 step 0; KC, 2026-12-10; the first-friend slice, D204–D208): a new save that begins
// with the gardener's elders awake in the Meadow, past the tutorial, with beds, coins and a full well, so picking an
// elder's seed is the first thing to do. The Hive and the Almanac stay locked; keeping a plant is open, so a seedling can be kept. Pure rules: `now`,
// the B+ `pace` and the `rng` come in as arguments.

import { FRIENDS, MEADOW_START, PLAY_PACE, TUTORIAL, type BPlusPace } from './content';
import { colourEnd, rollColour, type Rng } from './colour';
import { newGift } from './gifts';
import { changeMothers, newMother, type Mother } from './mothers';
import { pacedMs } from './pace';
import { twoCopiesOf } from './patterns';
import { firstUnlockable } from './plotUnlocks';
import { newGame, type GameState } from './state';
import { giveTutorialGift } from './tutorial';
import { rebaseWater, tankBatch, waterFor } from './well';

/** Past the tutorial (its gift given), 🌱 Soil 1 learned so keeping opens, the start's coins and beds. */
function gardenReady(now: number): GameState {
  const s = newGame(now);
  const past = { ...s, harvested: { ...s.harvested, [TUTORIAL.endsWith]: 1 } };
  const ready = { ...giveTutorialGift(past, now), coins: MEADOW_START.coins, research: { done: ['soil1' as const], current: null } };
  return withBeds(ready, MEADOW_START.plots);
}

/** The same garden owning `beds` plots: the next ones the builder would clear. */
function withBeds(s: GameState, beds: number): GameState {
  let owned = s.owned;
  while (owned.filter(Boolean).length < beds) {
    const next = firstUnlockable({ ...s, owned });
    owned = owned.map((o, i) => o || i === next);
  }
  return { ...s, owned };
}

/**
 * The gardener's elders rooted at `now`, plain with two plain copies (D221). Their gifts are staggered across one gift's time, the first ripe now and the rest
 * ripening in turn, so there's a gift to take on the first visit and another later. [PLACEHOLDER: the stagger]
 */
function rootedFriends(now: number, pace: BPlusPace, rng: Rng): Mother[] {
  const giftMs = pacedMs(FRIENDS.giftMs, pace, 'gifts');
  const count = MEADOW_START.friends.length;
  return MEADOW_START.friends.map(({ end, colour: set, ...who }, i) => {
    const colour = set ?? (end ? colourEnd(who.plant, end) : rollColour(who.plant, rng));
    const gift = newGift(now - giftMs * (1 - i / count), pace, rng);
    return newMother({ ...who, colour, copies: twoCopiesOf(who.pattern), elder: true, since: now }, gift, now, pace);
  });
}

/** The same garden with its well full now. */
function fullWell(s: GameState, now: number): GameState {
  const info = waterFor(s.water, s.well, now, tankBatch(s));
  return { ...s, water: rebaseWater(info, now, info.capacity) };
}

/** A new Meadow-start save at `now`: the gardener's elders, no seed given yet (the first choice), seen now. */
export function meadowStart(now: number, pace: BPlusPace = PLAY_PACE, rng: Rng = Math.random): GameState {
  const s = changeMothers(gardenReady(now), now, rootedFriends(now, pace, rng));
  return { ...fullWell(s, now), gardener: { given: [] }, lastSeen: now };
}
