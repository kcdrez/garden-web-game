import { describe, expect, it } from 'vitest';
import { harvest } from './harvest';
import { PLANTS } from './content';
import { nextSeed, nextSeedIn, revealSeeds, seenKinds, seenSeeds } from './seedReveal';
import { settle } from './settle';
import { newGame } from './state';
import { P, T0, ok, ripe } from './testing';

describe('seeds appear as you reach them', () => {
  it('starts with the radish (1 🪙 buys it, D35), and the lettuce as the next goal', () => {
    const s = settle(newGame(T0), T0);
    expect(seenSeeds(s)).toEqual(['radish']);
    expect(seenKinds(s)).toEqual(['veggie']);
    expect(nextSeed(s)).toBe('lettuce');
  });

  it('shows a seed once you first have its coins, and keeps it after you spend them', () => {
    const s = settle({ ...newGame(T0), coins: 5 }, T0);
    expect(seenSeeds(s)).toEqual(['radish', 'lettuce', 'sunflower', 'carrot', 'peas']);
    expect(seenKinds(s)).toEqual(['veggie', 'flower']);
    expect(nextSeed(s)).toBe('pumpkin');
    const spent = settle({ ...s, coins: 0 }, T0);
    expect(seenSeeds(spent)).toEqual(seenSeeds(s));
  });

  it('a harvest that pays for new seeds shows them on the next read', () => {
    const sold = ok(harvest(ripe({ ...newGame(T0), coins: 0 }, T0, 'radish'), P, T0)); // +4 🪙
    expect(seenSeeds(settle(sold, T0))).toEqual(['radish', 'lettuce', 'sunflower']);
  });

  it("doesn't show a locked seed however rich", () => {
    const s = revealSeeds({ ...newGame(T0), coins: 10_000 });
    expect(s.seedsSeen).not.toContain('lavender'); // 🐝 Bees 1
    expect(seenSeeds(s, 'veggie')).toContain('potato');
    expect(nextSeed(s)).toBeNull(); // every unlocked seed is shown
  });

  it('returns the same object when nothing is new', () => {
    const s = revealSeeds(newGame(T0));
    expect(revealSeeds(s)).toBe(s);
  });

  it('shows the next seed only in its own kind\'s tab (D39, KC #61)', () => {
    // Strawberry appears at its price, so a veggie (potato) is next while the Fruits tab is open.
    const s = revealSeeds({ ...newGame(T0), coins: PLANTS.strawberry.seedPrice });
    expect(nextSeed(s)).toBe('potato');
    expect(nextSeedIn(s, 'veggie')).toBe('potato');
    expect(nextSeedIn(s, 'fruit')).toBeNull();
    expect(nextSeedIn(s, 'flower')).toBeNull();
  });
});
