import { describe, expect, it } from 'vitest';
import { PLAY_PACE } from './content';
import { rollPod } from './hatch';
import { meadowStart } from './meadowStart';
import {
  hasPatternCopy, nextPattern, podCells, podLooks, podPreview, shownKind, stepsFrom, twoCopiesOf, wornPattern, type Looks, type Pattern,
} from './patterns';
import { T0, mother, seq } from './testing';

const RED = { hue: 2, saturation: 75, brightness: 80 };
const BLUE = { hue: 225, saturation: 70, brightness: 78 };
const PLUM = { hue: 296, saturation: 55, brightness: 45 };
const BUTTER = { hue: 54, saturation: 35, brightness: 98 };
const PLAIN: Pattern = { kind: 'plain' };
const SPOTS: Pattern = { kind: 'spots', colour: PLUM };
const STRIPES: Pattern = { kind: 'stripes', colour: BUTTER };

/** A parent with these two copies, wearing what they show. */
const parent = (a: Pattern, b: Pattern, colour = RED): Looks => ({ colour, copies: [a, b], pattern: wornPattern([a, b], seq(0.5)) });
const spotted = parent(SPOTS, SPOTS);
const carrier = parent(PLAIN, SPOTS);
const plain = parent(PLAIN, PLAIN);

/** How many of a pod's cells show each kind. */
const shownCounts = (cells: ReturnType<typeof podCells>) =>
  cells.reduce<Record<string, number>>((n, c) => ({ ...n, [shownKind(c)]: (n[shownKind(c)] ?? 0) + 1 }), {});

/** How many of a pod's cells hold 0, 1 or 2 spots copies. */
const spotsCopies = (cells: ReturnType<typeof podCells>) => cells.map((c) => c.filter((p) => p.kind === 'spots').length).sort();

describe('which copy shows (D1: plain hides patterns; between patterns, the newer)', () => {
  it('plain shows over a pattern: a carrier looks plain', () => {
    expect(shownKind([PLAIN, SPOTS])).toBe('plain');
    expect(shownKind([SPOTS, PLAIN])).toBe('plain');
    expect(shownKind([SPOTS, SPOTS])).toBe('spots');
  });

  it('the newer on the ring shows over the older', () => {
    expect(shownKind([SPOTS, STRIPES])).toBe('stripes');
    expect(shownKind([STRIPES, SPOTS])).toBe('stripes');
  });

  it('worn: the shown copy in its colour; two copies of it in different colours mix (as built)', () => {
    expect(wornPattern([PLAIN, SPOTS], seq(0.5))).toEqual(PLAIN);
    expect(wornPattern([SPOTS, STRIPES], seq(0.5))).toEqual(STRIPES);
    expect(wornPattern([SPOTS, SPOTS], seq(0.5))).toEqual(SPOTS);
    const mixed = wornPattern([SPOTS, { kind: 'spots', colour: BUTTER }], seq(0.5));
    expect(mixed.kind).toBe('spots');
    expect(mixed.colour!.hue).toBe(355); // 296° and 54° meet the short way round, through red
  });

  it('a carrier carries a pattern; a true plain doesn\'t', () => {
    expect(hasPatternCopy(carrier)).toBe(true);
    expect(hasPatternCopy(plain)).toBe(false);
  });
});

describe('the square (D221, the pod)', () => {
  it('carrier × carrier: 1 spotted, 2 carriers, 1 plain (1:2:1)', () => {
    const cells = podCells(carrier, carrier, seq(0.5));
    expect(spotsCopies(cells)).toEqual([0, 1, 1, 2]);
    expect(shownCounts(cells)).toEqual({ plain: 3, spots: 1 });
  });

  it('spotted × true plain: four carriers, all plain-looking ("spots skip a generation")', () => {
    const cells = podCells(spotted, plain, seq(0.5));
    expect(spotsCopies(cells)).toEqual([1, 1, 1, 1]);
    expect(shownCounts(cells)).toEqual({ plain: 4 });
  });

  it('carrier × spotted: 2 spotted, 2 carriers', () => {
    const cells = podCells(carrier, spotted, seq(0.5));
    expect(spotsCopies(cells)).toEqual([1, 1, 2, 2]);
    expect(shownCounts(cells)).toEqual({ plain: 2, spots: 2 });
  });

  it('plain × plain never makes a pattern (D209 at copy level), selfing included', () => {
    for (const r of [0, 0.3, 0.5, 0.99]) {
      const cells = [...podCells(plain, parent(PLAIN, PLAIN, BLUE), seq(r)), ...podCells(plain, plain, seq(r))];
      expect(cells.flat().every((p) => p.kind === 'plain')).toBe(true);
    }
  });

  it('spotted × spotted: three spotted and one something new, two copies of the next, in their pattern colours mixed', () => {
    const other = parent({ kind: 'spots', colour: BUTTER }, { kind: 'spots', colour: BUTTER }, BLUE);
    const cells = podCells(spotted, other, seq(0.5));
    expect(shownCounts(cells)).toEqual({ spots: 3, stripes: 1 });
    const [a, b] = cells[3];
    expect(a).toEqual(b);
    expect(a).toMatchObject({ kind: 'stripes', colour: { hue: 355 } });
  });

  it('the all-alike step reads what the cells wear: stripes-carrying-spots × striped is all striped, so one is rings', () => {
    expect(shownCounts(podCells(parent(STRIPES, SPOTS), parent(STRIPES, STRIPES), seq(0.5)))).toEqual({ stripes: 3, rings: 1 });
    // Spotted × striped: every cell is spots + stripes and wears stripes, so it steps from stripes (to rings), not spots.
    expect(shownCounts(podCells(spotted, parent(STRIPES, STRIPES), seq(0.5)))).toEqual({ stripes: 3, rings: 1 });
  });

  it('the preview shows the same pod before the bee flies, the new seed as `new`', () => {
    expect(podPreview(spotted.copies, spotted.copies)).toEqual([[SPOTS, SPOTS], [SPOTS, SPOTS], [SPOTS, SPOTS], 'new']);
    expect(podPreview(carrier.copies, carrier.copies)).toEqual(podCells(carrier, carrier, seq(0.5)));
    expect(stepsFrom(spotted.copies, spotted.copies)).toBe('spots');
    expect(stepsFrom(carrier.copies, carrier.copies)).toBeNull();
    expect(stepsFrom(plain.copies, plain.copies)).toBeNull();
  });

  it('the last on the ring stops: dipped × dipped stays four dipped (D223)', () => {
    const dipped = parent({ kind: 'dipped', colour: PLUM }, { kind: 'dipped', colour: PLUM });
    expect(nextPattern('dipped')).toBe('dipped');
    expect(shownCounts(podCells(dipped, dipped, seq(0.5)))).toEqual({ dipped: 4 });
  });

  it('the ring: plain → spots → stripes → rings → patches → dipped', () => {
    const ring = ['plain', 'spots', 'stripes', 'rings', 'patches', 'dipped'] as const;
    expect(ring.map(nextPattern)).toEqual(['spots', 'stripes', 'rings', 'patches', 'dipped', 'dipped']);
  });

  it('the same copies wear the same look in a pod (a₁b₂ and a₂b₁ are one seed)', () => {
    const mixedParent = parent(SPOTS, { kind: 'spots', colour: BUTTER });
    const looks = podLooks(mixedParent, mixedParent, Math.random);
    expect(looks[1].pattern).toEqual(looks[2].pattern);
  });
});

describe('patterns on a pair\'s pod', () => {
  const s = meadowStart(T0, PLAY_PACE, seq(0.5));
  const m = s.mothers!;

  it('the elders are plain with two plain copies (D208, D221)', () => {
    expect(m.map((x) => x.pattern!.kind)).toEqual(['plain', 'plain', 'plain']);
    expect(m.every((x) => x.copies!.every((c) => c.kind === 'plain'))).toBe(true);
  });

  it('an elder\'s own seed is one seed, plain with two plain copies', () => {
    const pod = rollPod(m, [0, 0], seq(0.5));
    expect(pod.every((seed) => seed.pattern!.kind === 'plain' && seed.copies!.every((c) => c.kind === 'plain'))).toBe(true);
  });

  it('a pod is four seeds of one kind, colour and voice, one per cell', () => {
    const parents = [mother(0, carrier), mother(1, { ...carrier, colour: BLUE })];
    const pod = rollPod(parents, [0, 1], seq(0.5));
    expect(pod).toHaveLength(4);
    expect(new Set(pod.map((p) => JSON.stringify([p.plant, p.colour, p.personality]))).size).toBe(1);
    expect(pod.map((p) => p.pattern!.kind)).toEqual(['plain', 'plain', 'plain', 'spots']);
  });

  it('parents without a pattern (the normal game) make one seed with none', () => {
    const pod = rollPod([mother(0, { colour: RED }), mother(1, { colour: BLUE })], [0, 1], seq(0.5));
    expect(pod).toHaveLength(1);
    expect(pod[0]).not.toHaveProperty('pattern');
  });

  it('two copies of one pattern', () => {
    expect(twoCopiesOf(SPOTS)).toEqual([SPOTS, SPOTS]);
  });
});
