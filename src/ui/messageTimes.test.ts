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
    expect(calloutToken({ title: 'Need 2 more 🪙', sub: 'A subline' })).toBe('--dur-callout-long');
    expect(calloutToken({ title: 'Opens with 🌱 Soil 2', go: { label: 'Almanac ›', onGo: () => {} } })).toBe('--dur-callout-long');
  });

  it('gives a plain ok toast the toast time (D101)', () => {
    expect(toastToken('ok', 'Planted 🥕 carrot')).toBe('--dur-toast');
  });

  it('gives an ok toast with a hint after · the longer time (D101)', () => {
    expect(toastToken('ok', "+1 🎃 Pip's seed + 11 🍯 · Tap an empty plot to plant")).toBe('--dur-toast-long');
  });

  it('gives an error toast the error time, hint or not', () => {
    expect(toastToken('error', 'Need 2 more 🪙')).toBe('--dur-toast-error');
    expect(toastToken('error', 'Need 2 more 🪙 · harvest first')).toBe('--dur-toast-error');
  });
});
