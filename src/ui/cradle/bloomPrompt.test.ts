import { describe, expect, it } from 'vitest';
import { withPairs } from '../../game/testing';
import { bloomPrompt, patched, startingUi } from '../uiState';
import { newlyBloomed } from './useBloomPrompt';

describe('a bloom asks "Who should they visit?" (#108)', () => {
  const before = withPairs();
  const friend = before.mothers![0];

  it('the newest of your friends who bloomed, never an elder', () => {
    expect(newlyBloomed(before, before)).toBeNull();
    expect(newlyBloomed(before, { ...before, mothers: [...before.mothers!, friend, friend] })).toBe(before.mothers!.length + 1);
    expect(newlyBloomed(before, { ...before, mothers: [...before.mothers!, { ...friend, elder: true }] })).toBeNull();
  });

  it('opens their details on the question, once: anything else opened drops it', () => {
    const asked = patched(startingUi('mothers'), bloomPrompt(3));
    expect([asked.selected, asked.prompted]).toEqual([{ at: 'mother', index: 3 }, 3]);
    expect(patched(asked, { selected: null }).prompted).toBeNull();
    expect(patched(asked, { book: null }).prompted).toBe(3);
  });
});
