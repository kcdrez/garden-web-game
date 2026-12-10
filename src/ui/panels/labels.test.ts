import { describe, expect, it } from 'vitest';
import { hiveSlotLabel } from './labels';

describe('a filled Hive slot as heard (J3)', () => {
  it('says the flower is waiting for the build, waiting its turn, or being made into honey', () => {
    expect(hiveSlotLabel('sunflower', 2, { kind: 'building' })).toBe('Sunflower, waiting for the Hive to be built');
    expect(hiveSlotLabel('sunflower', 2, { kind: 'waiting' })).toBe('Sunflower, waiting, 2 Honey');
    expect(hiveSlotLabel('sunflower', 2, { kind: 'working', remainingMs: 48_000 })).toBe('Sunflower, making 2 Honey, 48 seconds left');
  });
});
