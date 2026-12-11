import { describe, expect, it } from 'vitest';
import { spotAt } from './nursery';
import { FRIENDS, MEADOW_START, PLAY_PACE, TUTORIAL } from './content';
import { offeredElders } from './elderSeeds';
import { friendsUnlocked } from './friends';
import { motherGiftStatus } from './mothers';
import { meadowStart } from './meadowStart';
import { offersPair, pairBlock, pairCandidates } from './pairing';
import { restMother } from './restSwitch';
import { almanacOpen } from './research';
import { tutorialDone } from './tutorial';
import { waterAt } from './well';
import { motherStatesAt } from './wellMothers';
import { ok, seq, T0 } from './testing';

const s = meadowStart(T0, PLAY_PACE, seq(0.3, 0.7));

describe('the Meadow start (the first-friend slice, D208)', () => {
  it('three of the gardener\'s elders: corn in red, yellow and blue, all plain, three voices, all awake', () => {
    expect(s.mothers!.map((m) => `${m.name} ${m.plant} ${m.personality}`)).toEqual(['Old Rowan corn spicy', 'Old Linden corn eager', 'Old Yew corn generous']);
    expect(s.mothers!.map((m) => m.colour!.hue)).toEqual([2, 55, 225]);
    expect(s.mothers!.every((m) => m.elder && m.pattern?.kind === 'plain' && !m.parents)).toBe(true);
    expect(motherStatesAt(s, T0)).toEqual(['drinking', 'drinking', 'drinking']);
  });

  it('the elders\' names (D237) stand apart: no tree names or titles in the stock list', () => {
    const trees = ['Rowan', 'Linden', 'Yew', 'Juniper', 'Maple', 'Oak', 'Willow', 'Birch', 'Ash', 'Elm', 'Pine', 'Cedar', 'Hazel', 'Alder'];
    const elderWords = MEADOW_START.friends.flatMap((f) => f.name.split(' '));
    expect(FRIENDS.names.filter((n) => [...trees, ...elderWords].includes(n))).toEqual([]);
  });

  it('elders never pair with each other, so none offers 🐝 Pollinate yet; the nursery is empty', () => {
    expect(spotAt(s, 0).clearing).toBeNull();
    expect(pairCandidates(s, 0)).toEqual([]);
    expect(offersPair(s, 0)).toBe(false);
    expect(pairBlock(s, 0, T0)).toBe('No partner in the Meadow yet');
  });

  it('one choice waits: every elder offers their own seed; seen now', () => {
    expect(offeredElders(s)).toEqual([0, 1, 2]);
    expect(s.gardener).toEqual({ given: [] });
    expect(s.lastSeen).toBe(T0);
  });

  it('their gifts are still staggered (hidden in the Meadow builds, D185)', () => {
    const ends = s.mothers!.map((m) => m.gift.startedAt + m.gift.ms);
    expect(ends).toEqual([...ends].sort((a, b) => a - b));
    expect(motherGiftStatus(s, s.mothers![0], T0).kind).toBe('ripe');
  });

  it('past the tutorial, two beds, the start\'s coins, a full well; keeping open; the Hive and the Almanac still locked', () => {
    expect(tutorialDone(s)).toBe(true);
    expect(s.seeds[TUTORIAL.gift.seed]).toBe(1);
    expect(s.owned.filter(Boolean)).toHaveLength(MEADOW_START.plots);
    expect(s.coins).toBe(MEADOW_START.coins);
    const water = waterAt(s, T0);
    expect(water.amount).toBe(water.capacity);
    expect(friendsUnlocked(s)).toBe(true);
    expect(s.hive.built).toBe(false);
    expect(almanacOpen(s)).toBe(false);
  });

  it('starts the playtest timer now, with no pairings yet', () => {
    expect(s.startedAt).toBe(T0);
    expect(s.pairings).toBeUndefined();
  });
});

describe('resting in the Meadow start', () => {
  it('resting by choice still works', () => {
    const rested = ok(restMother(s, 0, T0));
    expect(motherStatesAt(rested, T0)[0]).toBe('resting');
  });
});
