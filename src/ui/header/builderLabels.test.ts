import { describe, expect, it } from 'vitest';
import { builderWords, jobWords } from './builderLabels';

describe('the builder chip words (#44)', () => {
  it('says the builder is free', () => {
    expect(builderWords({ kind: 'free' })).toEqual({
      title: 'Builder free', sub: 'What should I build?', short: 'Free', label: 'Builder free. What should I build?',
    });
  });

  it('says what is being built and the time left', () => {
    const words = builderWords({ kind: 'well', remainingMs: 29 * 60_000, progress: 0.4 });
    expect(words).toEqual({
      title: 'Well getting bigger', sub: '29m left', short: '29m', label: 'Builder busy: Well getting bigger, 29m left.',
    });
    expect(builderWords({ kind: 'well', remainingMs: (29 * 60 + 30) * 1000, progress: 0.4 })).toMatchObject({ sub: '29m 30s left', short: '29m' });
    expect(builderWords({ kind: 'plot', index: 3, remainingMs: 60_000, progress: 0 }).title).toBe('Clearing a plot');
    expect(builderWords({ kind: 'hive', remainingMs: 60_000, progress: 0 }).title).toBe('Building the Hive');
    expect(builderWords({ kind: 'boxes', remainingMs: 60_000, progress: 0 }).title).toBe('Adding a Hive box');
    expect(builderWords({ kind: 'pot', corner: 6, remainingMs: 4 * 60_000, progress: 0.2 })).toEqual({
      title: 'Making a pot', sub: '4m left', short: '4m', label: 'Builder busy: Making a pot, 4m left.',
    });
  });
});

describe('"What to build" rows (D45)', () => {
  const well = { kind: 'well', cost: 60, buildMs: 40 * 60_000, capacity: 240 } as const;

  it('show the link, what it does, and the cost with its time', () => {
    expect(jobWords(well, 100)).toEqual({
      link: '🪣 Well', what: '→ 240 💧', right: '−60 🪙 · 40m', short: false, label: 'Go to Well, make it bigger, 60 Coins, 40 minutes',
    });
    expect(jobWords({ kind: 'plot', cost: 40, buildMs: 10 * 60_000, index: 3 }, 40)).toMatchObject({
      what: 'One more plot to plant', label: 'Go to the next plot to clear, 40 Coins, 10 minutes',
    });
  });

  it('a pot (D52): link, what, cost and time, or how many more Coins', () => {
    const pot = { kind: 'pot', cost: 150, buildMs: 5 * 60_000, corner: 6 } as const;
    expect(jobWords(pot, 200)).toEqual({
      link: '🪴 A pot', what: 'A home for an herb', right: '−150 🪙 · 5m', short: false,
      label: 'Go to a free corner, make a pot, 150 Coins, 5 minutes',
    });
    expect(jobWords(pot, 112)).toMatchObject({ right: 'Need 38 more 🪙', short: true, label: 'Go to a free corner, make a pot, need 38 more Coins' });
  });

  it('📦 Boxes (D131): link, the Hive\'s next hold, cost and time', () => {
    const boxes = { kind: 'boxes', cost: 60, buildMs: 10 * 60_000, holds: 6 } as const;
    expect(jobWords(boxes, 100)).toEqual({
      link: '📦 Boxes', what: 'Hive holds → 6', right: '−60 🪙 · 10m', short: false,
      label: 'Go to Hive, add a box, 60 Coins, 10 minutes',
    });
  });

  it('say how many more Coins when you are short', () => {
    const hive = jobWords({ kind: 'hive', cost: 120, buildMs: 10 * 60_000 }, 48);
    expect(hive).toMatchObject({ link: '🐝 Hive', what: 'Bees make 🍯 Honey', right: 'Need 72 more 🪙', short: true, label: 'Go to Hive, need 72 more Coins' });
  });
});
