import { describe, expect, it } from 'vitest';
import { anchorSelector, TOAST_GAP, toastSpot, unionBox } from './toastPlacement';

// A 390×844 phone with a 58px sticky top bar; the toast is 300×52.
const screen = { top: 58, width: 390, height: 844 };
const toast = { width: 300, height: 52 };
const plot = (top: number, left = 100) => ({ top, left, width: 80, height: 80 });

describe('toastSpot', () => {
  it('sits just under the plot, centred on it', () => {
    expect(toastSpot(plot(100, 155), toast, screen)).toEqual({ top: 100 + 80 + TOAST_GAP, left: 155 + 40 - 150 });
  });

  it('never covers the plot', () => {
    const p = plot(300);
    const spot = toastSpot(p, toast, screen)!;
    expect(spot.top >= p.top + p.height || spot.top + toast.height <= p.top).toBe(true);
  });

  it('flips above the plot when under it would go off the bottom', () => {
    expect(toastSpot(plot(740), toast, screen)?.top).toBe(740 - TOAST_GAP - toast.height);
  });

  it('just fits under the plot at the bottom edge', () => {
    const top = 844 - TOAST_GAP - toast.height - TOAST_GAP - 80;
    expect(toastSpot(plot(top), toast, screen)?.top).toBe(top + 80 + TOAST_GAP);
  });

  it('flips above a plot near the tab bar rather than overlap it (D120: the screen ends at the bar)', () => {
    const aboveBar = { ...screen, height: 844 - 64 - 16 };
    const p = plot(aboveBar.height - 80 - TOAST_GAP);
    expect(toastSpot(p, toast, screen)?.top).toBe(p.top + 80 + TOAST_GAP);
    expect(toastSpot(p, toast, aboveBar)?.top).toBe(p.top - TOAST_GAP - toast.height);
  });

  it('keeps inside the screen sideways', () => {
    expect(toastSpot(plot(100, 0), toast, screen)?.left).toBe(TOAST_GAP);
    expect(toastSpot(plot(100, 310), toast, screen)?.left).toBe(390 - TOAST_GAP - toast.width);
  });

  it("gives up (null) when there's no room above or below", () => {
    expect(toastSpot({ top: 60, left: 0, width: 390, height: 760 }, toast, screen)).toBeNull();
  });

  it("doesn't flip above into the top bar", () => {
    expect(toastSpot({ top: 100, left: 0, width: 390, height: 700 }, toast, screen)).toBeNull();
  });
});

describe('unionBox', () => {
  it('holds both boxes', () => {
    expect(unionBox(plot(100, 100), { top: 188, left: 20, width: 340, height: 300 })).toEqual({ top: 100, left: 20, width: 340, height: 388 });
  });
});

describe('anchorSelector', () => {
  it('names the plot tile or the pot', () => {
    expect(anchorSelector({ at: 'plot', index: 3 })).toBe('.plot[data-plot="3"]');
    expect(anchorSelector({ at: 'pot', index: 2 })).toBe('.pot[data-corner="2"]');
    expect(anchorSelector({ at: 'mother', index: 4 })).toBe('.meadow-spot[data-mother="4"]');
  });
});
