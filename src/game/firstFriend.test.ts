import { describe, expect, it } from 'vitest';
import { colourName } from './colourNames';
import { FIRST_FRIEND, MEADOW_START, PLAY_PACE } from './content';
import { elderSeedBlock, offeredElders, offerOnReturn, takeElderSeed } from './elderSeeds';
import { familyMembers, hasCrossed, type Member } from './family';
import { rollPersonality } from './hatch';
import { nearestStarter } from './lineage';
import { meadowStart } from './meadowStart';
import { spotAt } from './nursery';
import { pairCandidates, startPairing, type PairingRules } from './pairing';
import { bloom, nameInRow, raiseStage } from './raising';
import { hasSprouted, letDrift, plantedIn, plantInRow } from './cradle';
import { closeHuff, isReturn, openGame, stayInGame } from './returns';
import { meetSeedling } from './seedlings';
import { callBeeBack } from './callBeeBack';
import { outsideColour, spotsWaiting, withSport } from './sport';
import { settle } from './settle';
import type { GameState } from './state';
import { friendVoice } from './voice';
import { ok, seq, T0 } from './testing';

const pace = { ...PLAY_PACE, ...MEADOW_START.pace };
const RULES: PairingRules = {
  ladder: MEADOW_START.pairingLadderMs, bees: MEADOW_START.bees, voices: FIRST_FRIEND.voices, spotsAt: FIRST_FRIEND.spotsAtPairing,
};
const HOUR = 3_600_000;
const start = meadowStart(T0, pace, seq(0.5));

/** When the seed in `spot` opens. */
const opensAt = (s: GameState, spot: number): number => {
  const c = spotAt(s, spot).clearing!;
  if (c.stage === 'planted') throw new Error('Already planted');
  return c.stage === 'pairing' ? c.startedAt + c.ms : c.hatchedAt;
};

/** The spot a pairing just started in (the newest seed still closed). */
const newestSpot = (s: GameState): number =>
  s.nursery.reduce((best, n, i) => (n.clearing?.stage === 'pairing' && (best < 0 || n.clearing.startedAt >= (spotAt(s, best).clearing as { startedAt: number }).startedAt) ? i : best), -1);

/** Every opened seed planted in its place at `at`. */
const plantAll = (s: GameState, at: number): GameState =>
  s.nursery.reduce((acc, n, i) => (n.clearing?.stage === 'hatched' ? ok(plantInRow(acc, i, at, MEADOW_START.childGrowMs)) : acc), s);

/** Plant the seed in `spot` in its place when it opens: the state, the place, and when it sprouts. */
function plantFrom(s: GameState, spot: number, at: number): { s: GameState; spot: number; at: number } {
  const t = Math.max(at, opensAt(s, spot));
  const planted = ok(plantInRow(s, spot, t, MEADOW_START.childGrowMs));
  return { s: planted, spot, at: t + plantedIn(planted, spot)!.growMs };
}

/** Name the sprout in `spot`, then bloom them as soon as their flower is due: they step into the Meadow. */
function raise({ s, spot, at }: { s: GameState; spot: number; at: number }, name: string): { s: GameState; at: number } {
  const named = ok(nameInRow(s, spot, at, pace, name, seq(0.5)));
  const flowerAt = Math.max(at, plantedIn(named, spot)!.friend!.raise!.flowerAt);
  return { s: ok(bloom(named, spot, flowerAt, pace)), at: flowerAt };
}

describe('the first choice (F2, D204)', () => {
  const picked = ok(takeElderSeed(start, 0, T0, pace, seq(0.5), RULES));
  const seed = spotAt(picked, 0).clearing!.seedling;

  it('the picked elder\'s own seed opens in a nursery spot on the ladder\'s first step, as pairing 1', () => {
    expect(seed.parents).toEqual([0, 0]);
    expect(opensAt(picked, 0) - T0).toBe(MEADOW_START.pairingLadderMs[0]);
    expect(picked.pairings).toBe(1);
    expect(picked.gardener).toEqual({ given: [0] });
    expect(picked.mothers![0].pairing).toBe(true);
  });

  it('is a true primary, within the blend\'s few degrees of their elder, and plain', () => {
    for (const r of [0, 0.25, 0.5, 0.75, 0.99]) {
      const s = ok(takeElderSeed(start, 2, T0, pace, seq(r), RULES));
      const own = spotAt(s, 0).clearing!.seedling;
      const gap = Math.abs(own.colour.hue - start.mothers![2].colour!.hue);
      expect(Math.min(gap, 360 - gap)).toBeLessThanOrEqual(4);
      expect(own.pattern).toEqual({ kind: 'plain' });
      expect(colourName(own.colour)).toBe('Cornflower');
    }
  });

  it('only one pick: then no elder offers until a return', () => {
    expect(offeredElders(picked)).toEqual([]);
    expect(elderSeedBlock(picked, 1, T0, RULES)).toBe('Not on offer');
  });

  it('their voice is mostly the elder\'s; 1 in 5 any of the three', () => {
    expect(seed.personality).toBe('spicy');
    expect(rollPersonality('spicy', 'spicy', seq(0.1, 0.5), FIRST_FRIEND.voices)).toBe('eager'); // the "any" roll
  });
});

describe('raising a friend in the cradle row (R2, S2; D225, D227)', () => {
  const picked = ok(takeElderSeed(start, 2, T0, pace, seq(0.5), RULES));
  const planted = plantFrom(picked, 0, T0);

  it('the pick is the planting: the seed grows right in its place, then sprouts with no name yet', () => {
    const cell = plantedIn(planted.s, 0)!;
    expect(cell.seedling).toEqual(spotAt(settle(picked, planted.at), 0).clearing!.seedling);
    expect(planted.s.seedlings).toEqual([]);
    expect(hasSprouted(cell, planted.at - 1)).toBe(false);
    expect(hasSprouted(cell, planted.at)).toBe(true);
    expect(planted.at - T0).toBeLessThan(25_000);
  });

  it('naming makes them a friend with the voice they sprouted with; the first friend is on the ladder\'s first step', () => {
    expect(nameInRow(planted.s, 0, planted.at - 1, pace, 'Fern').ok).toBe(false);
    const named = ok(nameInRow(planted.s, 0, planted.at, pace, 'Fern'));
    const cell = plantedIn(named, 0)!;
    expect(cell.friend!.personality).toBe('generous');
    expect(cell.friend!.raise).toEqual({ leavesAt: cell.plantedAt + 60_000, flowerAt: cell.plantedAt + 180_000 });
  });

  it('the leaves come on their own (L1); the bloom waits for its tap, then they step into the Meadow and the place closes', () => {
    const named = ok(nameInRow(planted.s, 0, planted.at, pace, 'Fern'));
    const friend = plantedIn(named, 0)!.friend!;
    const r = friend.raise!;
    expect(raiseStage(r, r.leavesAt).kind).toBe('leaves');
    expect(friendVoice({ plant: 'corn' }, friend, r.leavesAt).moment).toBe('leaves');
    expect(raiseStage(r, r.flowerAt + HOUR).kind).toBe('flowerDue'); // waits, even long after
    expect(bloom(named, 0, r.flowerAt - 1, pace).ok).toBe(false);
    const bloomed = ok(bloom(named, 0, r.flowerAt + HOUR, pace));
    expect(bloomed.mothers![3]).toMatchObject({ name: 'Fern', parents: [2, 2], graduatedAt: r.flowerAt + HOUR });
    expect(bloomed.nursery).toEqual([]);
  });

  it('an old raise whose leaves weren\'t tapped is in flower once due (a due Leaves tap counts as done)', () => {
    expect(raiseStage({ leavesAt: T0, flowerAt: T0 + 10 }, T0 + 10).kind).toBe('flowerDue');
  });

  it('the flower time follows the raise ladder by friends raised so far: 3, 3, 3, 3, 5, 10 min (D227)', () => {
    const flowerMs = (raised: number): number => {
      const friends = Array.from({ length: raised }, () => ({ ...start.mothers![0], elder: undefined }));
      const s = { ...planted.s, mothers: [...start.mothers!, ...friends] };
      const cell = plantedIn(ok(nameInRow(s, 0, planted.at, pace, 'Wren')), 0)!;
      return (cell.friend!.raise!.flowerAt - cell.plantedAt) / 60_000;
    };
    expect([0, 1, 2, 3, 4, 5, 9].map(flowerMs)).toEqual([3, 3, 3, 3, 5, 10, 10]);
  });

  it('a friend named while another is still growing counts them as raised', () => {
    const named = ok(nameInRow(planted.s, 0, planted.at, pace, 'Fern'));
    const s = { ...named, mothers: [...named.mothers!, ...[1, 2, 3].map(() => ({ ...start.mothers![0], elder: undefined }))] };
    const second = ok(takeElderSeed({ ...s, gardener: { given: [2], offer: 0 } }, 0, planted.at, pace, seq(0.5), RULES));
    const next = plantFrom(second, 1, planted.at);
    const cell = plantedIn(ok(nameInRow(next.s, 1, next.at, pace, 'Wren')), 1)!;
    expect(cell.friend!.raise!.flowerAt - cell.plantedAt).toBe(5 * 60_000); // 3 rooted + Fern: the 5th step
  });
});

describe('the first pollination (P2) and who pairs with whom', () => {
  const picked = ok(takeElderSeed(start, 0, T0, pace, seq(0.5), RULES));
  const first = raise(plantFrom(picked, 0, T0), 'Fern');

  it('your flowered friend can be pollinated by any elder, their own parent included; elders only with yours', () => {
    expect(pairCandidates(first.s, 3)).toEqual([0, 1, 2]);
    expect(pairCandidates(first.s, 1)).toEqual([3]);
    expect(hasCrossed(first.s)).toBe(false);
    const crossed = ok(startPairing(first.s, 3, 2, first.at, pace, seq(0.5), RULES));
    expect(hasCrossed(crossed)).toBe(true);
    expect(startPairing(first.s, 0, 1, first.at, pace, seq(0.5), RULES).ok).toBe(false);
  });

  it('the lineage skips the elders: the first friend is the root of the family', () => {
    const crossed = ok(startPairing(first.s, 3, 2, first.at, pace, seq(0.5), RULES));
    const child = raise(plantFrom(crossed, newestSpot(crossed), first.at), 'Wren');
    expect(nearestStarter(child.s.mothers!, 3)).toBeNull();
    expect(nearestStarter(child.s.mothers!, 4)).toEqual({ index: 3, generations: 1 });
  });
});

describe('the spots moment (T2, D207; the stowaway, D216)', () => {
  /** A straight play-through, each tap as soon as it's allowed, pairing the first friend with each elder in turn. */
  function playToFourth(): { s: GameState; minutes: number; seed: ReturnType<typeof spotAt>['clearing'] } {
    const picked = ok(takeElderSeed(start, 0, T0, pace, seq(0.5), RULES));
    let { s, at } = raise(plantFrom(picked, 0, T0), 'Fern');
    for (let partner = 0; (s.pairings ?? 0) < FIRST_FRIEND.spotsAtPairing; partner++) {
      s = ok(startPairing(s, 3, partner % 3, at, pace, seq(0.5), RULES));
      at = opensAt(s, newestSpot(s));
    }
    const spot = newestSpot(s);
    return { s, minutes: (opensAt(s, spot) - T0) / 60_000, seed: spotAt(s, spot).clearing };
  }

  it('no pattern before the 4th pairing; its stowaway is spotted, in a colour no family member or elder has', () => {
    const { s, seed } = playToFourth();
    const stowaway = seed!.extras![0];
    const earlier = familyMembers(s).filter((m: Member) => m !== stowaway);
    expect(earlier.every((m) => !m.pattern || m.pattern.kind === 'plain')).toBe(true);
    expect(stowaway.pattern!.kind).toBe('spots');
    const spotName = colourName(stowaway.pattern!.colour!);
    const bodies = [...familyMembers(s), ...s.mothers!].map((m) => colourName(m.colour!));
    expect(bodies).not.toContain(spotName);
  });

  it('the planned child is as rolled; the stowaway is its copy wearing spots (D216)', () => {
    const { seed } = playToFourth();
    const { pattern, copies, sport, ...twin } = seed!.extras![0];
    const { pattern: planned, copies: _, ...child } = seed!.seedling;
    expect(planned).toEqual({ kind: 'plain' });
    expect(seed!.seedling.sport).toBeUndefined();
    expect(sport).toBe(true);
    expect(twin).toEqual(child);
    expect(seed!.extras).toHaveLength(1);
  });

  it('the present opens with both; picking the planned seed plants the stowaway too, in the next place (#206)', () => {
    const { s } = playToFourth();
    const spot = newestSpot(s);
    const at = opensAt(s, spot);
    const opened = meetSeedling(settle(s, at), spot);
    expect(spotsWaiting(opened)).toBe(true); // the gardener's line plays on the open
    const planned = spotAt(opened, spot).clearing!.seedling;
    const both = ok(plantInRow(opened, spot, at, MEADOW_START.childGrowMs));
    expect(plantedIn(both, spot)!.seedling).toEqual(planned);
    expect(both.nursery).toHaveLength(opened.nursery.length + 1);
    expect(plantedIn(both, both.nursery.length - 1)).toMatchObject({ plantedAt: at, seedling: { sport: true } });
    expect(spotsWaiting(both)).toBe(false);
  });

  it('let drift, the pod goes and its stowaway waits in the next place, still to plant (D228)', () => {
    const { s } = playToFourth();
    const spot = newestSpot(s);
    const at = opensAt(s, spot);
    const drifted = ok(letDrift(meetSeedling(settle(s, at), spot), spot, at));
    expect(drifted.nursery).toHaveLength(s.nursery.length);
    expect(drifted.nursery.at(-1)!.clearing).toMatchObject({ stage: 'hatched', seen: true, seedling: { sport: true } });
    expect(spotsWaiting(drifted)).toBe(true);
  });

  it('no spots line while the present is still wrapped (unseen)', () => {
    const { s } = playToFourth();
    expect(spotsWaiting(settle(s, opensAt(s, newestSpot(s))))).toBe(false);
  });

  it('a waiting stowaway counts as family: the next pairing brings none', () => {
    const { s } = playToFourth();
    const at = opensAt(s, newestSpot(s));
    const next = ok(startPairing(plantAll(settle(s, at), at), 3, 1, at, pace, seq(0.5), RULES));
    expect(spotAt(next, newestSpot(next)).clearing!.extras).toBeUndefined();
  });

  it('called back, the stowaway never happened: the next present carries one (D213)', () => {
    const { s } = playToFourth();
    const spot = newestSpot(s);
    const at = opensAt(s, spot);
    const back = ok(callBeeBack(s, spot, at - 1));
    expect(back.pairings).toBe(FIRST_FRIEND.spotsAtPairing - 1);
    expect(familyMembers(back).some((m) => m.pattern?.kind === 'spots')).toBe(false);
    const retried = ok(startPairing(plantAll(settle(back, at), at), 3, 1, at, pace, seq(0.5), RULES));
    expect(spotAt(retried, newestSpot(retried)).clearing!.extras![0].sport).toBe(true);
  });

  it('lands at a known minute on a straight play-through at R2\'s numbers (reported to Paige)', () => {
    const { minutes } = playToFourth();
    expect(minutes).toBeGreaterThan(3);
    expect(minutes).toBeLessThan(10); // PM call 1's flag: well under Desire's 15–20
  });

  it('can\'t be missed: while nothing in the family has a pattern, a later seed carries the spots', () => {
    const plain = { plant: 'corn' as const, colour: { hue: 2, saturation: 75, brightness: 80 }, pattern: { kind: 'plain' as const }, personality: 'spicy' as const, parents: [0, 0] as [number, number] };
    expect(withSport(start, plain, 3, 4).pattern!.kind).toBe('plain');
    expect(withSport(start, plain, 4, 4).pattern!.kind).toBe('spots');
    expect(withSport(start, plain, 7, 4).pattern!.kind).toBe('spots');
    const spotted = { ...start, seedlings: [{ ...plain, pattern: { kind: 'spots' as const, colour: { hue: 175, saturation: 75, brightness: 55 } } }] };
    expect(withSport(spotted, plain, 5, 4).pattern!.kind).toBe('plain');
  });

  it('the outside colour is the named hue farthest from every body colour', () => {
    const rby = start.mothers!.map((m) => m.colour!);
    expect(colourName(outsideColour(rby))).toBe('Mint'); // 150°: 95° from yellow, 75° from blue, 148° from red
  });
});

describe('returns: G1\'s offers and H1\'s huff', () => {
  const picked = ok(takeElderSeed(start, 1, T0, pace, seq(0.5), RULES)); // picked yellow

  it('a return is the first open ≥ 4 h after the game was last seen; a shorter gap is no return', () => {
    expect(isReturn(picked, T0 + 4 * HOUR - 1)).toBe(false);
    const soon = openGame(picked, T0 + 3 * HOUR);
    expect(offeredElders(soon)).toEqual([]);
    expect(soon.lastSeen).toBe(T0 + 3 * HOUR);
    expect(offeredElders(openGame(picked, T0 + 4 * HOUR))).toEqual([0]);
  });

  it('while open, last-seen moves on by the time the player was there (once a minute); a dev skip is time away', () => {
    expect(stayInGame(picked, T0 + 1000, 1000)).toBe(picked); // not every second
    expect(stayInGame(picked, T0 + 60_000, 60_000).lastSeen).toBe(T0 + 60_000);
    let s = picked;
    for (let h = 1; h <= 3; h++) s = stayInGame(s, T0 + h * HOUR, 0); // three 1 h skips: away, not there
    expect(offeredElders(s)).toEqual([]);
    expect(offeredElders(stayInGame(s, T0 + 4 * HOUR, 0))).toEqual([0]); // the 4th makes a return
  });

  it('one offer per return, red → yellow → blue skipping your pick; it waits across returns until taken', () => {
    const back = openGame(picked, T0 + 5 * HOUR);
    expect(offeredElders(back)).toEqual([0]);
    const again = openGame(back, T0 + 10 * HOUR);
    expect(offeredElders(again)).toEqual([0]); // still red, still one
    const takenAt = T0 + 10 * HOUR;
    const taken = plantAll(ok(takeElderSeed(plantAll(again, takenAt), 0, takenAt, pace, seq(0.5), RULES)), takenAt + HOUR);
    expect(offeredElders(taken)).toEqual([]);
    const third = openGame(taken, takenAt + 5 * HOUR);
    expect(offeredElders(third)).toEqual([2]);
    const last = openGame(ok(takeElderSeed(third, 2, takenAt + 5 * HOUR, pace, seq(0.5), RULES)), takenAt + 10 * HOUR);
    expect(offeredElders(last)).toEqual([]);
    expect(last.gardener!.given).toEqual([1, 0, 2]);
  });

  it('no offer before the first pick', () => {
    expect(offerOnReturn(start)).toBe(start);
  });

  it('after a day away a spicy one huffs once, never the same line twice in a row; a few hours brings no huff', () => {
    expect(openGame(picked, T0 + 5 * HOUR).huff).toBeUndefined();
    const day = openGame(picked, T0 + 25 * HOUR, seq(0));
    expect(day.huff).toEqual({ mother: 0, line: 0, at: T0 + 25 * HOUR });
    const closed = closeHuff(day);
    const next = openGame(closed, T0 + 50 * HOUR, seq(0));
    expect(next.huff!.line).toBe(1);
  });

  it('after three days away everything is as it was, the offer waiting (F6)', () => {
    const away = openGame(picked, T0 + 72 * HOUR, seq(0.5));
    expect(away.mothers!.map((m) => m.colour)).toEqual(picked.mothers!.map((m) => m.colour));
    expect(away.nursery).toEqual(picked.nursery);
    expect(offeredElders(away)).toEqual([0]);
  });

  it('the normal game has no returns', () => {
    const normal = { ...picked, gardener: undefined };
    expect(openGame(normal, T0 + 72 * HOUR)).toBe(normal);
  });
});

describe('an elder with a bee gives no seed until it leaves (D212)', () => {
  it('a G1 offer waits while the elder is a partner in a pairing', () => {
    const picked = plantAll(settle(ok(takeElderSeed(start, 0, T0, pace, seq(0.5), RULES)), T0 + HOUR), T0 + HOUR);
    const thimble = { ...picked.mothers![0], elder: undefined, name: 'Thimble' };
    const friend = { ...picked, mothers: [...picked.mothers!, thimble], gardener: { given: [0], offer: 1 } };
    expect(elderSeedBlock(friend, 1, T0 + HOUR, RULES)).toBeNull();
    const busy = ok(startPairing(friend, 3, 1, T0 + HOUR, pace, seq(0.5), RULES));
    expect(elderSeedBlock(busy, 1, T0 + HOUR + 1, RULES)).not.toBeNull();
  });
});
