import { describe, expect, it } from 'vitest';
import type { Seedling } from './hatch';
import { seenKinds } from './seedReveal';
import { signKind } from './seedSigns';
import { hasHybrid, seenSeedsIn, seenTabs, tabKind, tabOf } from './seedTabs';
import { newGame, type GameState } from './state';
import { T0, mother, withMothers } from './testing';

const seen = (...ids: GameState['seedsSeen']): GameState => ({ ...newGame(T0), seedsSeen: ids });
const hybridSeedling: Seedling = { plant: 'hybrid', colour: { hue: 30, saturation: 70, brightness: 60 }, personality: 'eager', parents: [0, 1] };

describe('the seed tabs (D165)', () => {
  it('files a hybrid under Hybrids, every other plant under its kind', () => {
    expect([tabOf('radish'), tabOf('sunflower'), tabOf('basil'), tabOf('hybrid')]).toEqual(['veggie', 'flower', 'herb', 'hybrids']);
  });

  it('keeps the hybrid out of Veggies: its tab, not its kind, changes', () => {
    const s = seen('radish', 'pumpkin', 'hybrid');
    expect(seenSeedsIn(s, 'veggie')).toEqual(['radish', 'pumpkin']);
    expect(seenSeedsIn(s, 'hybrids')).toEqual(['hybrid']);
    expect(seenKinds(s)).toEqual(['veggie']);
  });

  it('shows Hybrids last, and only once you have one', () => {
    expect(seenTabs(seen('radish', 'sunflower'))).toEqual(['veggie', 'flower']);
    expect(seenTabs(seen('hybrid', 'radish', 'sunflower'))).toEqual(['veggie', 'flower', 'hybrids']);
  });

  it('counts a hybrid seedling in the tray, or a hybrid line with seeds, as having one', () => {
    expect(hasHybrid({ ...seen('radish'), seedlings: [hybridSeedling] })).toBe(true);
    expect(hasHybrid(withMothers(1, () => ({ plant: 'hybrid', seeds: 2 })))).toBe(true);
    expect(hasHybrid(withMothers(1, () => ({ plant: 'hybrid' })))).toBe(false);
    expect(hasHybrid({ ...withMothers(0), mothers: [mother(0)] })).toBe(false);
  });

  it('has no kind and no More sign on the Hybrids tab', () => {
    expect(tabKind('hybrids')).toBeNull();
    expect(signKind(seen('hybrid'), 'hybrids')).toBeNull();
    expect(signKind(seen(), 'veggie')).toBe('veggie');
    expect(signKind(seen(), 'herb')).toBeNull();
  });
});
