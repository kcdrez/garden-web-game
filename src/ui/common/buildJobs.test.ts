import { describe, expect, it, onTestFinished } from 'vitest';
import { GARDEN, POT } from '../../game/content';
import { buildPot } from '../../game/potBuilds';
import { newGame } from '../../game/state';
import { boxesGateMet, herbal, ok, pastTutorial, rich, T0, withHerbs } from '../../game/testing';
import { upgradeWell } from '../../game/well';
import { buildJobs } from './buildJobs';

const fresh = () => newGame(T0);
const hiveReady = () => ({ ...fresh(), hive: { ...fresh().hive, unlocked: true } });

describe('"What to build" jobs (D45)', () => {
  it('lists the well and the next plot from the start, short of coins or not', () => {
    const jobs = buildJobs(fresh(), T0);
    expect(jobs.map((j) => j.kind)).toEqual(['well', 'plot']);
    expect(jobs[1]).toMatchObject({ kind: 'plot', index: expect.any(Number) });
  });

  it('adds the hive once it can be built, always in the order Well, Hive, plot', () => {
    expect(buildJobs(hiveReady(), T0).map((j) => j.kind)).toEqual(['well', 'hive', 'plot']);
  });

  it("offers the Hive's next 📦 Boxes level in the Hive's place once it's built, not while one builds or at max", () => {
    const built = boxesGateMet({ ...pastTutorial(fresh()), hive: { ...fresh().hive, unlocked: true, built: true } });
    expect(buildJobs(built, T0).map((j) => j.kind)).toEqual(['well', 'boxes', 'plot']);
    expect(buildJobs(built, T0)[1]).toEqual({ kind: 'boxes', cost: 60, buildMs: 10 * 60_000, holds: 6 });
    const building = { ...built, hive: { ...built.hive, boxesStartedAt: T0 } };
    expect(buildJobs(building, T0).map((j) => j.kind)).not.toContain('boxes');
    const max = { ...built, hive: { ...built.hive, boxes: 15 } };
    expect(buildJobs(max, T0).map((j) => j.kind)).not.toContain('boxes');
  });

  it('drops the plot the tutorial holds (D64): plot 2 is open, plots 3 and 4 wait for the first pumpkin', () => {
    const two = { ...fresh(), owned: fresh().owned.map((o, i) => o || i === 4) };
    expect(buildJobs(two, T0).map((j) => j.kind)).toEqual(['well']);
    expect(buildJobs(pastTutorial(two), T0).map((j) => j.kind)).toEqual(['well', 'plot']);
  });

  it('drops the well while it is growing', () => {
    const s = ok(upgradeWell(rich(fresh()), T0));
    expect(buildJobs(s, T0 + 1000).map((j) => j.kind)).not.toContain('well');
  });

  it('adds a pot last once Herbs 1 is learned, at the best free corner, even while a pot waits (D52)', () => {
    onTestFinished(withHerbs());
    const jobs = buildJobs(herbal(), T0);
    expect(jobs.map((j) => j.kind).at(-1)).toBe('pot');
    expect(jobs.at(-1)).toEqual({ kind: 'pot', cost: POT.costs[0], buildMs: POT.buildMs[0], corner: 6 });
    expect(buildJobs(fresh(), T0).map((j) => j.kind)).not.toContain('pot');
  });

  it('drops the pot while one is being made, or when no free corner has an open plot', () => {
    onTestFinished(withHerbs());
    const making = ok(buildPot(herbal(), 6, T0));
    expect(buildJobs(making, T0 + 1000).map((j) => j.kind)).not.toContain('pot');
    const shut = { ...herbal(), owned: herbal().owned.map(() => false) };
    expect(buildJobs(shut, T0).map((j) => j.kind)).not.toContain('pot');
  });

  it('drops the plot once every open plot is yours', () => {
    const s = { ...fresh(), owned: Array.from({ length: GARDEN.size }, (_, i) => GARDEN.areaOf(i) === 0) };
    expect(buildJobs(s, T0).map((j) => j.kind)).toEqual(['well']);
  });
});
