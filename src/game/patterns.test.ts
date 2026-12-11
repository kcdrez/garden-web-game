import { describe, expect, it } from 'vitest';
import { MEADOW_START, PLAY_PACE } from './content';
import { rollSeedling } from './hatch';
import { meadowStart } from './meadowStart';
import { inheritPattern, nextPattern, type Looks } from './patterns';
import { T0, mother, seq } from './testing';

const RED = { hue: 2, saturation: 75, brightness: 80 };
const BLUE = { hue: 225, saturation: 70, brightness: 78 };
const PLUM = { hue: 296, saturation: 55, brightness: 45 };
const BUTTER = { hue: 54, saturation: 35, brightness: 98 };
const spotted: Looks = { colour: RED, pattern: { kind: 'spots', colour: PLUM } };
const striped: Looks = { colour: BLUE, pattern: { kind: 'stripes', colour: BUTTER } };
const plain = (colour = RED): Looks => ({ colour, pattern: { kind: 'plain' } });

describe('how patterns pass on (D182 item 5)', () => {
  it('different patterns: the child takes one parent\'s, with that parent\'s pattern colour, 50/50', () => {
    expect(inheritPattern(spotted, striped, seq(0.2))).toEqual(spotted.pattern);
    expect(inheritPattern(spotted, striped, seq(0.7))).toEqual(striped.pattern);
    expect(inheritPattern(plain(), striped, seq(0.2))).toEqual({ kind: 'plain' });
  });

  it('the ring: plain → spots → stripes → rings → patches → dipped → plain', () => {
    const ring = ['plain', 'spots', 'stripes', 'rings', 'patches', 'dipped'] as const;
    expect(ring.map(nextPattern)).toEqual(['spots', 'stripes', 'rings', 'patches', 'dipped', 'plain']);
  });

  it('the same pattern: the next one along, in their pattern colours mixed', () => {
    const other: Looks = { colour: BLUE, pattern: { kind: 'spots', colour: BUTTER } };
    const child = inheritPattern(spotted, other, seq(0.5));
    expect(child.kind).toBe('stripes');
    expect(child.colour!.hue).toBe(355); // 296° and 54° meet the short way round, through red
  });

  it('plain × plain stays plain, always (D209), selfing included', () => {
    for (const r of [0, 0.3, 0.5, 0.99]) {
      expect(inheritPattern(plain(RED), plain(BLUE), seq(r))).toEqual({ kind: 'plain' });
      expect(inheritPattern(plain(RED), plain(RED), seq(r))).toEqual({ kind: 'plain' });
    }
  });

  it('dipped × dipped → plain, with no colour', () => {
    const dipped: Looks = { colour: RED, pattern: { kind: 'dipped', colour: PLUM } };
    expect(inheritPattern(dipped, dipped, seq(0.5))).toEqual({ kind: 'plain' });
  });
});

describe('patterns on a pair\'s seedling', () => {
  const s = meadowStart(T0, PLAY_PACE, seq(0.5));
  const m = s.mothers!;

  it('the elders are all plain (D208)', () => {
    expect(m.map((x) => x.pattern)).toEqual(MEADOW_START.friends.map((f) => f.pattern));
    expect(m.map((x) => x.pattern!.kind)).toEqual(['plain', 'plain', 'plain']);
  });

  it('a child of patterned parents takes a pattern; plain elders make a plain child', () => {
    const spots = [mother(0, { colour: RED, pattern: spotted.pattern }), mother(1, { colour: BLUE, pattern: striped.pattern })];
    expect(rollSeedling(spots, [0, 1], seq(0.2)).pattern).toEqual(spotted.pattern);
    expect(rollSeedling(m, [0, 2], seq(0.5)).pattern).toEqual({ kind: 'plain' });
  });

  it('parents without a pattern (the normal game) make a child with none', () => {
    const plainOnes = [mother(0, { colour: RED }), mother(1, { colour: BLUE })];
    expect(rollSeedling(plainOnes, [0, 1], seq(0.5))).not.toHaveProperty('pattern');
  });
});
