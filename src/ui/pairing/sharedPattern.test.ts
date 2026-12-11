import { describe, expect, it } from 'vitest';
import { sharedPattern } from './sharedPattern';

const RED = { hue: 2, saturation: 75, brightness: 80 };

describe('a pattern two plants share (B2-1)', () => {
  it('is the pattern when both wear the same one, never plain', () => {
    expect(sharedPattern({ pattern: { kind: 'spots', colour: RED } }, { pattern: { kind: 'spots', colour: RED } })).toBe('spots');
    expect(sharedPattern({ pattern: { kind: 'spots', colour: RED } }, { pattern: { kind: 'stripes', colour: RED } })).toBeNull();
    expect(sharedPattern({ pattern: { kind: 'plain' } }, { pattern: { kind: 'plain' } })).toBeNull();
    expect(sharedPattern({}, { pattern: { kind: 'spots', colour: RED } })).toBeNull();
  });
});
