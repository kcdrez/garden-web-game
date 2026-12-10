import { describe, expect, it } from 'vitest';
import { withMothers } from '../../game/testing';
import { plainText } from '../common/links';
import { giftPause, rootedStateNote } from '../mothers/labels';
import {
  closedSeedLabel, makesText, pairingMessage, pairingNote, pairSubline, parentNames, parentsText, pickTitle,
  restWhilePairingText, seedlingName, takeSeedlingMessage, takesAfterText,
} from './labels';

describe('the pairing\'s words (plan Step 8 refresh)', () => {
  it('the pair button, its list and the toast', () => {
    expect(pairSubline(60_000)).toBe('Both skip a gift · 1m');
    expect(pickTitle('Pip')).toBe('Pair Pip with');
    expect(makesText('hybrid')).toBe('Makes a hybrid');
    expect(makesText('radish')).toBe('Makes a radish');
    expect(pairingMessage('Pip', 'Moss', 60_000)).toBe('🌸 Pip and Moss are pairing · back in 1m');
  });

  it('while they pair: the state line, the switch, the gift', () => {
    expect(pairingNote('Awake', 'Moss', 40_000)).toBe('Awake · pairing with Moss · 40s');
    expect(plainText(rootedStateNote('drinking', 1, { partner: 'Moss', remainingMs: 40_000 }))).toBe('Awake · pairing with Moss · 40s');
    expect(plainText(rootedStateNote('drinking', 1, null))).toMatch(/^Awake: 1 💧\/hr/);
    expect(restWhilePairingText(40_000)).toBe('Pairing · 40s');
    expect(giftPause('drinking', true)).toBe('pairing');
    expect(giftPause('drinking', false)).toBeUndefined();
    expect(giftPause('napping', false)).toBe('napping');
  });

  it('the seedling: its name, parents, who it takes after, and the take', () => {
    const s = withMothers(2, (i) => ({ name: ['Pip', 'Moss'][i] }));
    expect(parentNames(s, [1, 0])).toEqual(['Moss', 'Pip']);
    expect(seedlingName('Pip', 'Moss')).toBe("Pip and Moss's seedling");
    expect(parentsText('Pip', 'Moss')).toBe('Pip × Moss');
    const nameOf = (i: number) => ['Pip', 'Moss'][i];
    expect(takesAfterText({ kind: 'parent', index: 0 }, nameOf)).toBe('Takes after Pip');
    expect(takesAfterText({ kind: 'both' }, nameOf)).toBe('A bit of both');
    expect(takeSeedlingMessage("Pip and Moss's seedling")).toBe("+1 🌱 Pip and Moss's seedling · tap an empty plot to plant");
    expect(closedSeedLabel('Pip', 'Moss', 40_000)).toBe("Pip and Moss's seed, opens in 40s");
  });
});
