import { describe, expect, it } from 'vitest';
import type { Seedling } from './hatch';
import { changeSpot, spotAt } from './nursery';
import type { Clearing } from './pairing';
import type { Pattern } from './patterns';
import { defaultPick, pickFromPod, podSeed } from './pod';
import { takeSeedling } from './seedlings';
import type { GameState } from './state';
import { T0, ok, withPairs } from './testing';

const PLAIN: Pattern = { kind: 'plain' };
const SPOTS: Pattern = { kind: 'spots', colour: { hue: 296, saturation: 55, brightness: 45 } };
const STRIPES: Pattern = { kind: 'stripes', colour: { hue: 54, saturation: 35, brightness: 98 } };

/** A corn seed of the first pair with these two copies, wearing `pattern`. */
const seed = (a: Pattern, b: Pattern, pattern: Pattern): Seedling =>
  ({ plant: 'corn', colour: { hue: 2, saturation: 75, brightness: 80 }, personality: 'eager', parents: [0, 1], pattern, copies: [a, b] });
const spotted = seed(SPOTS, SPOTS, SPOTS);
const carrierAB = seed(PLAIN, SPOTS, PLAIN);
const carrierBA = seed(SPOTS, PLAIN, PLAIN);
const plain = seed(PLAIN, PLAIN, PLAIN);
const carrierPod = [plain, carrierAB, carrierBA, spotted];

describe('the pod (D221, option C)', () => {
  it('four alike (copies in either order) open straight to that seed: nothing to pick', () => {
    expect(podSeed([plain, plain, plain, plain])).toEqual({ seedling: plain });
    expect(podSeed([carrierAB, carrierBA, carrierAB, carrierBA])).toEqual({ seedling: carrierAB });
    expect(podSeed([plain])).toEqual({ seedling: plain });
  });

  it('a pod that differs keeps all four; the one shown by default wears the newest pattern (first on a tie)', () => {
    expect(podSeed(carrierPod)).toEqual({ seedling: spotted, pod: carrierPod });
    const somethingNew = seed(STRIPES, STRIPES, STRIPES);
    expect(defaultPick([spotted, spotted, spotted, somethingNew])).toBe(3);
    expect(defaultPick([carrierAB, spotted, carrierBA, spotted])).toBe(1);
  });

  it('a pick takes that seed; without one, the shown seed; a missing seed is null', () => {
    const stored = podSeed(carrierPod);
    expect(pickFromPod(stored, 0)).toBe(plain);
    expect(pickFromPod(stored)).toBe(spotted);
    expect(pickFromPod(stored, 4)).toBeNull();
    expect(pickFromPod({ seedling: plain }, 0)).toBe(plain);
  });
});

describe('raising one seed from a pod (D222)', () => {
  const opened = (): GameState => {
    const clearing: Clearing = { stage: 'hatched', hatchedAt: T0, ...podSeed(carrierPod), seen: true };
    return changeSpot(withPairs(), 0, () => ({ clearing }));
  };

  it('the picked seed goes to your seeds; the others drift off and nothing is kept of them', () => {
    const s = ok(takeSeedling(opened(), T0, 0, 1));
    expect(s.seedlings).toEqual([carrierAB]);
    expect(spotAt(s, 0).clearing).toBeNull();
  });

  it('no pick takes the seed shown (the build until the pod card)', () => {
    expect(ok(takeSeedling(opened(), T0, 0)).seedlings).toEqual([spotted]);
  });

  it('a pick that isn\'t in the pod is refused', () => {
    expect(takeSeedling(opened(), T0, 0, 7)).toEqual({ ok: false, error: 'No such seed in the pod' });
  });
});
