import { describe, expect, it } from 'vitest';
import { designTimeText, paceLabel } from './paceDesign';

describe('dev pace rows: design time (D155 item 4)', () => {
  it('names each timer with its design time', () => {
    expect(paceLabel('Pairing', 'pairing')).toBe('Pairing · 12h');
    expect(designTimeText('gifts')).toBe('12h');
    expect(designTimeText('friendStages')).toBe('56h+');
    expect(designTimeText('motherUpkeep')).toBe('1h');
  });
});
