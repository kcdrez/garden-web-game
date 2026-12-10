import { describe, expect, it } from 'vitest';
import { beeRoute, type Box } from './beeRoute';

const box = (left: number, top: number, width = 64, height = 64): Box => ({ left, top, width, height });
const FIELD = box(100, 1000, 360, 800);

describe('the bee route (bee-path spec §1, D126)', () => {
  it('lands on each parent\'s upper right, hovers over the seed, rests on its shoulder, all relative to the field', () => {
    const route = beeRoute(FIELD, box(110, 1300), box(350, 1500), box(260, 1100, 40, 40), 12);
    expect(route).toMatchObject({
      '--ax': '37.7px', '--ay': '295.2px', // 10 + 64 × .62 − 12, 300 − 12 × .4
      '--bx': '277.7px', '--by': '495.2px',
      '--sx': '168.0px', '--sy': '80.8px', // 160 + 20 − 12, 100 − 12 × 1.6
      '--rx': '176.0px', '--ry': '96.4px', // 160 + 28 − 12, 100 − 3.6
    });
  });

  it('faces where it flies next: mirrored (−1) on a leg going right', () => {
    const right = beeRoute(FIELD, box(110, 1300), box(350, 1500), box(260, 1100, 40, 40), 12);
    expect([right['--f1'], right['--f2'], right['--f3']]).toEqual(['-1', '1', '1']);
    const left = beeRoute(FIELD, box(350, 1300), box(110, 1500), box(260, 1100, 40, 40), 12);
    expect([left['--f1'], left['--f2'], left['--f3']]).toEqual(['1', '-1', '-1']);
  });
});
