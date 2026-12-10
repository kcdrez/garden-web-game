import { describe, expect, it } from 'vitest';
import { newGame } from '../../game/state';
import { T0 } from '../../game/testing';
import { plainText } from '../common/links';
import { placeAbout } from './aboutLines';

const fresh = newGame(T0);
const about = (place: Parameters<typeof placeAbout>[0]) => placeAbout(place, fresh);

describe('about lines (D139): one sentence per place, the same locked and open', () => {
  it('every place but Seeds has one, one sentence with a full stop', () => {
    for (const place of ['well', 'bees', 'research', 'mothers'] as const) {
      const text = plainText(about(place)!);
      expect(text.endsWith('.')).toBe(true);
      expect(text.split('. ').length).toBe(1);
    }
    expect(about('seeds')).toBeNull();
  });

  it('the Hive keeps #107’s line, linking the flowers once seen (D40, #64), reading the same either way', () => {
    const line = 'Bees turn flowers into 🍯 Honey: when you harvest one, choose Hive.';
    expect(plainText(about('bees')!)).toBe(line);
    expect(about('bees')!.link).toBeUndefined();
    const seen = { ...fresh, seedsSeen: [...fresh.seedsSeen, 'sunflower' as const] };
    expect(placeAbout('bees', seen)!.link).toEqual({ to: 'kind', kind: 'flower' });
    expect(plainText(placeAbout('bees', seen)!)).toBe(line);
  });

  it('the Meadow says why you would want your plants there (gifts, while awake)', () => {
    expect(plainText(about('mothers')!)).toBe("Plants you keep live here and bring gifts while they're awake.");
  });
});
