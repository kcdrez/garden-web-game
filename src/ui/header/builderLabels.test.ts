import { describe, expect, it } from 'vitest';
import { builderWords } from './builderLabels';

describe('the builder chip words (#44)', () => {
  it('says the builder is free', () => {
    expect(builderWords({ kind: 'free' })).toEqual({
      title: 'Builder free', sub: 'Tap to see what to build', short: 'free', label: 'Builder free. Open what you can build.',
    });
  });

  it('says what is being built and the time left', () => {
    const words = builderWords({ kind: 'well', remainingMs: 29 * 60_000, progress: 0.4 });
    expect(words).toEqual({
      title: 'Well getting bigger', sub: '29m left', short: '29m', label: 'Builder busy: Well getting bigger, 29m left.',
    });
    expect(builderWords({ kind: 'plot', index: 3, remainingMs: 60_000, progress: 0 }).title).toBe('Clearing a plot');
    expect(builderWords({ kind: 'hive', remainingMs: 60_000, progress: 0 }).title).toBe('Building the hive');
  });
});
