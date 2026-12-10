import { describe, expect, it, onTestFinished } from 'vitest';
import { startBoxes } from '../../game/boxes';
import { buildHive } from '../../game/hive';
import { unlockPlot } from '../../game/plotUnlocks';
import { POT } from '../../game/content';
import { buildPot } from '../../game/potBuilds';
import { newGame } from '../../game/state';
import { boxesGateMet, herbal, ok, rich, T0, withHerbs } from '../../game/testing';
import { upgradeWell } from '../../game/well';
import { builderFreeInMs, builderJob, builderTarget } from './builder';

const fresh = () => rich(newGame(T0));
const hiveReady = () => ({ ...fresh(), hive: { ...fresh().hive, unlocked: true } });

describe('the builder chip (#44)', () => {
  it('is free with nothing building, and has no job to open (it opens "What to build", D45)', () => {
    const s = fresh();
    expect(builderJob(s, T0)).toEqual({ kind: 'free' });
    expect(builderFreeInMs(s, T0)).toBeNull();
    expect(builderTarget(s, T0)).toBeNull();
    expect(builderTarget(hiveReady(), T0)).toBeNull();
  });

  it('is busy on the well upgrade, and opens the Well', () => {
    const s = ok(upgradeWell(fresh(), T0));
    const job = builderJob(s, T0 + 1000);
    expect(job.kind).toBe('well');
    expect(builderFreeInMs(s, T0 + 1000)).toBe(job.kind === 'free' ? null : job.remainingMs);
    expect(builderTarget(s, T0 + 1000)).toEqual({ at: 'place', place: 'well' });
  });

  it('is busy on the hive, and opens the Hive', () => {
    const s = ok(buildHive(hiveReady(), T0));
    expect(builderJob(s, T0).kind).toBe('hive');
    expect(builderTarget(s, T0)).toEqual({ at: 'place', place: 'bees' });
  });

  it('is busy on 📦 Boxes (D131), and opens the Hive', () => {
    const built = boxesGateMet({ ...fresh(), hive: { ...fresh().hive, unlocked: true, built: true } });
    const s = ok(startBoxes(built, T0));
    expect(builderJob(s, T0 + 60_000)).toMatchObject({ kind: 'boxes', remainingMs: 9 * 60_000 });
    expect(builderTarget(s, T0)).toEqual({ at: 'place', place: 'bees' });
    expect(builderJob(s, T0 + 10 * 60_000).kind).toBe('free');
  });

  it('is busy clearing a plot, and points at that plot', () => {
    const s = ok(unlockPlot(fresh(), T0));
    const job = builderJob(s, T0);
    expect(job.kind).toBe('plot');
    expect(builderTarget(s, T0)).toEqual({ at: 'plot', index: s.plotBuild!.index });
  });

  it('is busy making a pot (D52), counts it for every 👷 button, and points at its corner', () => {
    onTestFinished(withHerbs());
    const s = ok(buildPot(herbal(), 6, T0));
    const job = builderJob(s, T0 + 60_000);
    expect(job).toMatchObject({ kind: 'pot', corner: 6, remainingMs: POT.buildMs[0] - 60_000 });
    expect(builderFreeInMs(s, T0 + 60_000)).toBe(POT.buildMs[0] - 60_000);
    expect(builderTarget(s, T0)).toEqual({ at: 'pot', corner: 6 });
  });

  it('is free again once the build is done', () => {
    const s = ok(upgradeWell(fresh(), T0));
    expect(builderJob(s, T0 + 1000 * 24 * 3600 * 365).kind).toBe('free');
  });
});
