import { describe, expect, it } from 'vitest';
import { calloutToken, parseCssTime, toastToken } from './messageTimes';

describe('how long messages stay (#54)', () => {
  it('reads CSS times', () => {
    expect(parseCssTime('6s')).toBe(6000);
    expect(parseCssTime(' 360ms')).toBe(360);
    expect(parseCssTime('1.2s')).toBe(1200);
  });

  it('keeps a message with an unreadable time until it is dismissed', () => {
    expect(parseCssTime('')).toBe(Infinity);
    expect(parseCssTime('soon')).toBe(Infinity);
  });

  it('gives a callout with a subline or a shortcut the longer time', () => {
    expect(calloutToken({ title: 'Need 2 more 🪙' })).toBe('--dur-callout');
    expect(calloutToken({ title: 'Need 2 more 🪙', sub: 'Sell a harvest' })).toBe('--dur-callout-long');
    expect(calloutToken({ title: 'Opens with 🌱 Soil 2', go: { label: 'Almanac ›', onGo: () => {} } })).toBe('--dur-callout-long');
  });

  it('gives an error toast the longer time', () => {
    expect(toastToken('ok')).toBe('--dur-toast');
    expect(toastToken('error')).toBe('--dur-toast-error');
  });
});
