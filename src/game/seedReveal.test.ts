import { describe, expect, it, onTestFinished } from 'vitest';
import { harvest } from './harvest';
import { PLANTS } from './content';
import { nextSeed, nextSeedIn, revealSeeds, seenKinds, seenSeeds } from './seedReveal';
import { settle } from './settle';
import { seedShortfall } from './seeds';
import { newGame, type GameState } from './state';
import { P, T0, ok, pastTutorial, ripe, withHerbs } from './testing';

describe('seeds appear as you reach them', () => {
  it('starts with the radish (1 🪙 buys it, D35), and the carrot as the next goal', () => {
    const s = settle(newGame(T0), T0);
    expect(seenSeeds(s)).toEqual(['radish']);
    expect(seenKinds(s)).toEqual(['veggie']);
    expect(nextSeed(s)).toBe('carrot');
  });

  it('during the tutorial only its three seeds show, however rich (D62)', () => {
    const s = settle({ ...newGame(T0), coins: 10_000 }, T0);
    expect(seenSeeds(s)).toEqual(['radish', 'carrot', 'pumpkin']);
    expect(nextSeed(s)).toBeNull();
  });

  it('shows a seed once you first have its coins, and keeps it after you spend them', () => {
    const s = settle({ ...newGame(T0), coins: 5 }, T0);
    expect(seenSeeds(s)).toEqual(['radish', 'carrot']);
    expect(nextSeed(s)).toBe('pumpkin');
    const spent = settle({ ...s, coins: 0 }, T0);
    expect(seenSeeds(spent)).toEqual(seenSeeds(s));
  });

  it('after the tutorial the held seeds reveal by price; lettuce is gone (D61)', () => {
    const s = settle(pastTutorial({ ...newGame(T0), coins: 7 }), T0);
    expect(seenSeeds(s)).toEqual(['radish', 'sunflower', 'carrot', 'peas']);
    expect(seenKinds(s)).toEqual(['veggie', 'flower']);
    expect(nextSeed(s)).toBe('pumpkin');
  });

  it('a harvest that pays for new seeds shows them on the next read', () => {
    const sold = ok(harvest(ripe({ ...newGame(T0), coins: 1 }, T0, 'radish'), P, T0)); // +4 🪙
    expect(seenSeeds(settle(sold, T0))).toEqual(['radish', 'carrot']);
  });

  it("doesn't show a locked seed however rich", () => {
    const s = revealSeeds(pastTutorial({ ...newGame(T0), coins: 10_000 }));
    expect(s.seedsSeen).not.toContain('lavender'); // from a sunflower gone to seed (D76)
    expect(s.seedsSeen).not.toContain('lettuce'); // D61
    expect(seenSeeds(s, 'veggie')).toContain('potato');
    expect(nextSeed(s)).toBeNull(); // every unlocked seed is shown
  });

  it('returns the same object when nothing is new', () => {
    const s = revealSeeds(newGame(T0));
    expect(revealSeeds(s)).toBe(s);
  });

  it('shows the next seed only in its own kind\'s tab (D39, KC #61)', () => {
    // Strawberry appears at its price (34, S1), so a veggie (onion, 42) is next while the Fruits tab is open.
    const s = revealSeeds(pastTutorial({ ...newGame(T0), coins: PLANTS.strawberry.seedPrice }));
    expect(nextSeed(s)).toBe('onion');
    expect(nextSeedIn(s, 'veggie')).toBe('onion');
    expect(nextSeedIn(s, 'fruit')).toBeNull();
    expect(nextSeedIn(s, 'flower')).toBeNull();
  });
});

describe('seeds research opens show at once (D43, KC #76)', () => {
  const researched = (done: GameState['research']['done']): GameState =>
    settle({ ...newGame(T0), coins: 0, research: { done, current: null } }, T0);

  it('Herbs 1 done at 0 🪙: basil is in the tray, short of coins, with its Herbs tab', () => {
    onTestFinished(withHerbs());
    const s = researched(['soil2', 'herbs1']);
    expect(seenSeeds(s, 'herb')).toEqual(['basil']);
    expect(seenKinds(s)).toContain('herb');
    expect(seedShortfall(s, 'basil', T0)).toEqual({ kind: 'coins', missing: PLANTS.basil.seedPrice });
  });

  it('Soil 1 done at 0 🪙: corn is in the veggie tray', () => {
    expect(seenSeeds(researched(['soil1']), 'veggie')).toContain('corn');
  });

  it('starting seeds still wait for their coins', () => {
    const s = researched(['soil1']);
    expect(s.seedsSeen).not.toContain('radish'); // 1 🪙, and this game has 0
    expect(nextSeed(s)).toBe('radish');
  });
});
