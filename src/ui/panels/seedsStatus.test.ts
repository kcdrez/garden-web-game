import { describe, expect, it } from 'vitest';
import { PLANTS } from '../../game/content';
import { newGame, type GameState } from '../../game/state';
import { T0, herbal, tooBig, withMothers, withSeed } from '../../game/testing';
import { seedsPick } from './seedsStatus';

const pickSeed = (s: GameState, id: keyof typeof PLANTS) => seedsPick(s, { selectedSeed: id, picked: null }, T0);

describe('the Seeds status line (D47): what a plot tap plants, first match wins', () => {
  it('a line with seeds in her pouch: her name and kind; only the sentence counts them (D91)', () => {
    const s = withMothers(1, () => ({ name: 'Pip', plant: 'pumpkin', seeds: 3 }));
    expect(seedsPick(s, { selectedSeed: 'radish', picked: { from: 'line', index: 0 } }, T0)).toEqual({
      plant: "Pip's 🎃", detail: '', words: "Picked: Pip's pumpkin, 3 left.",
    });
  });

  it('a picked seedling (test 2): 🌱 first, then its name, both parents', () => {
    const s = { ...withMothers(2, (i) => ({ name: ['Pip', 'Moss'][i] })), seedlings: [{ plant: 'hybrid' as const, colour: { hue: 9, saturation: 75, brightness: 73 }, personality: 'eager' as const, parents: [0, 1] as [number, number] }] };
    expect(seedsPick(s, { selectedSeed: 'radish', picked: { from: 'seedling', index: 0 } }, T0)).toEqual({
      plant: '🌱 Pip × Moss', detail: '', words: "Picked: Pip and Moss's seedling.",
    });
  });

  it('with the shop hidden (D211), nothing picked is nothing to plant', () => {
    expect(seedsPick(newGame(T0), { selectedSeed: 'radish', picked: null }, T0, false)).toEqual({ plant: '', detail: '', words: '' });
  });

  it('a line whose pouch is empty falls back to the picked seed', () => {
    const s = withSeed(withMothers(1, () => ({ name: 'Pip', plant: 'pumpkin', seeds: 0 })));
    expect(seedsPick(s, { selectedSeed: 'radish', picked: { from: 'line', index: 0 } }, T0).plant).toBe('🫜 Radish');
  });

  it('a well too small comes before coins, said only to screen readers (D144: the rail shows the pick alone)', () => {
    if (!tooBig) return;
    const s = { ...newGame(T0), coins: 0 };
    const pick = pickSeed(s, tooBig.id);
    expect(pick.plant).toBe(`${tooBig.emoji} ${tooBig.name}`);
    expect(pick.detail).toBe('');
    expect(pick.words).toBe(`Picked: ${tooBig.name}; your Well is too small.`);
  });

  it('not owned and short on coins: the name alone (D143); the sentence says the missing amount', () => {
    const s = { ...newGame(T0), coins: PLANTS.pumpkin.seedPrice - 3 };
    expect(pickSeed(s, 'pumpkin')).toEqual({ plant: '🎃 Pumpkin', detail: '', words: 'Picked: Pumpkin, need 3 more Coins.' });
  });

  it('an herb with no empty pot needs one', () => {
    const pick = pickSeed(herbal(), 'basil');
    expect(pick.detail).toBe('Need a 🪴 pot');
    expect(pick.words).toBe('Picked: Basil, needs an empty pot.');
  });

  it('an herb with an empty pot reads like any seed', () => {
    const s = herbal();
    const pots = s.pots.slice();
    pots[6] = { herb: null };
    expect(pickSeed({ ...s, pots }, 'basil').detail).toBe('');
  });

  it('owned: the name alone, even when coins are short; the sentence counts them (D91)', () => {
    const s = { ...withSeed(withSeed(withSeed(newGame(T0)))), coins: 0 };
    expect(pickSeed(s, 'radish')).toEqual({ plant: '🫜 Radish', detail: '', words: 'Picked: Radish, 3 left.' });
  });

  it('not owned and you can pay: the name alone, no price (D84)', () => {
    const s = { ...newGame(T0), coins: 100 };
    expect(pickSeed(s, 'lettuce')).toEqual({ plant: `${PLANTS.lettuce.emoji} Lettuce`, detail: '', words: 'Picked: Lettuce.' });
    expect(pickSeed(s, 'radish').words).toBe('Picked: Radish.');
  });
});
