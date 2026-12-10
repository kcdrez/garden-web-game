import { describe, expect, it } from 'vitest';
import { withMothers } from '../../game/testing';
import { plainText } from '../common/links';
import { seedlingPacketLabel } from '../garden/labels';
import { giftWhenText } from '../gifts/labels';
import { giftPause, rootedStateNote } from '../mothers/labels';
import {
  closedClearingLabel, makesText, openClearingLabel, opensInText, pairingMessage, pairingNote, pairSubline, parentNames,
  pickTitle, POLLINATE_LABEL, pollenChipText, pollinatingSpotLabel, pollinatingText, seedlingName, seedOpenedText,
  takeSeedlingMessage, takesAfterText,
} from './labels';

const view = { them: ['Pip', 'Moss'] as [string, string], remainingMs: 40_000, progress: 1 / 3 };

describe('pollinating\'s words (D111: one verb; KC: a bee does the pollinating)', () => {
  it('the button, the picker and the toast', () => {
    expect(POLLINATE_LABEL).toBe('🐝 Pollinate');
    expect(pairSubline(60_000)).toBe('Both skip a gift · 1m');
    expect(pickTitle('Pip')).toBe('Pollinate Pip with:');
    expect(makesText('hybrid')).toBe('Makes a hybrid');
    expect(makesText('radish')).toBe('Makes a radish');
    expect(pairingMessage('Pip', 'Moss', 60_000)).toBe('🐝 A bee is pollinating Pip and Moss · back in 1m');
  });

  it('while the bee works: the state line, the switch, the gift, the spot', () => {
    expect(pairingNote('Awake', ['Pip', 'Moss'], 40_000)).toBe('Awake · a bee is pollinating Pip and Moss · 40s');
    expect(plainText(rootedStateNote('drinking', 1, view))).toBe('Awake · a bee is pollinating Pip and Moss · 40s');
    expect(plainText(rootedStateNote('drinking', 1, null))).toMatch(/^Awake: 1 💧\/hr/);
    expect(pollinatingText(40_000)).toBe('Pollinating · 40s');
    expect(pollenChipText(40_000)).toBe('🐝 40s');
    expect(giftPause('drinking', true)).toBe('pairing');
    expect(giftPause('drinking', false)).toBeUndefined();
    expect(giftPause('napping', false)).toBe('napping');
    expect(giftWhenText({ kind: 'ripening', remainingMs: 39_000, progress: 0.3 } as never, 'pairing')).toBe('Paused · Pollinating');
    expect(pollinatingSpotLabel('awake', view)).toBe('Pip, awake, a bee is pollinating Pip and Moss, 40s left');
    expect(pollinatingSpotLabel('awake', view, '🪙 ×16')).toBe('Pip, awake, a bee is pollinating Pip and Moss, gift 🪙 ×16');
  });

  it('the clearing: closed, opened, and what it reads', () => {
    expect(opensInText(40_000)).toBe('Opens in 40s');
    expect(closedClearingLabel('Pip', 'Moss', 40_000)).toBe('A bee is pollinating Pip and Moss, seed opens in 40s');
    expect(openClearingLabel('Pip', 'Moss', true)).toBe("Pip and Moss's seedling, new");
    expect(openClearingLabel('Pip', 'Moss', false)).toBe("Pip and Moss's seedling");
    expect(seedOpenedText('Pip', 'Moss')).toBe("Pip and Moss's seed opened");
  });

  it('the seedling: its name, who it takes after, the take and its packet', () => {
    const s = withMothers(2, (i) => ({ name: ['Pip', 'Moss'][i] }));
    expect(parentNames(s, [1, 0])).toEqual(['Moss', 'Pip']);
    expect(seedlingName('Pip', 'Moss')).toBe("Pip and Moss's seedling");
    const nameOf = (i: number) => ['Pip', 'Moss'][i];
    expect(takesAfterText({ kind: 'parent', index: 0 }, nameOf)).toBe('Takes after Pip');
    expect(takesAfterText({ kind: 'both' }, nameOf)).toBe('A bit of both');
    expect(takeSeedlingMessage("Pip and Moss's seedling")).toBe("+1 🌱 Pip and Moss's seedling · tap an empty plot to plant");
    expect(seedlingPacketLabel("Pip and Moss's seedling", 'Hybrid', true)).toBe("Pip and Moss's seedling, hybrid, can be kept");
    expect(seedlingPacketLabel("Pip and Moss's seedling", 'Radish', false)).toBe("Pip and Moss's seedling, radish");
  });
});
