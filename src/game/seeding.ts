// Going to seed (D29 slice 1, D76): a ready parent with a Relative gives up its harvest and grows a seed head on its
// plot; when the head is done, the plot frees and the child kind is learned (its seeds can be bought). It opens with
// 🌱 Soil 2 (D160). A head already growing finishes, and kinds already learned stay, whatever the gate says (old saves
// that opened it with the first honey lose nothing). Pure rules: `now` comes in as an argument.

import { offeredChild, SEEDING_OPENS_WITH, type PlantId } from './content';
import { headDoneAt, type Plot } from './growth';
import { tileStatus } from './plots';
import { hasResearched } from './research';
import type { GameState, Result } from './state';
import { settle } from './settle';
import { isStuck } from './stuck';

/** Is going to seed open? (D160: with 🌱 Soil 2 learned) */
export const seedingOpen = (s: GameState): boolean => hasResearched(s, SEEDING_OPENS_WITH);

/** Is a plot already going to seed for this kind? (one head per child at a time) */
const seedingFor = (s: GameState, child: PlantId): boolean => s.plots.some((p) => p?.seeding?.gives === child);

/**
 * The kind this plot would give by going to seed now, or null: a ready plot (not a friend) whose kind has a Relative
 * not learned yet and not already seeding elsewhere, once going to seed is open. Only kinds offered now (D167: 🪻 lavender).
 */
export function seedOffer(s: GameState, tile: number, now: number): PlantId | null {
  const plot = s.plots[tile];
  const child = plot ? offeredChild(plot.plant) : undefined;
  if (!plot || !child || plot.friend || !seedingOpen(s)) return null;
  if (s.relatives.includes(child) || seedingFor(s, child)) return null;
  return tileStatus(s, tile, now).kind === 'ready' ? child : null;
}

export const canGoToSeed = (s: GameState, tile: number, now: number): boolean => seedOffer(s, tile, now) !== null;

/** Let this ready plot go to seed: its harvest is given up, nothing is paid. Refused if the garden would be stuck once the head is done. */
export function goToSeed(state: GameState, tile: number, now: number): Result {
  const s = settle(state, now);
  const gives = seedOffer(s, tile, now);
  if (!gives) return { ok: false, error: "This one can't go to seed now" };
  if (isStuck(withPlot(s, tile, null), now)) return { ok: false, error: 'Sell this one so you can buy seeds' };
  return { ok: true, state: withPlot(s, tile, { ...s.plots[tile]!, seeding: { startedAt: now, gives } }) };
}

const withPlot = (s: GameState, tile: number, plot: Plot | null): GameState => {
  const plots = s.plots.slice();
  plots[tile] = plot;
  return { ...s, plots };
};

/** Settle step: every seed head done by `now` frees its plot and teaches its kind, in the order they finished. */
export function finishSeeding(s: GameState, now: number): GameState {
  const done = s.plots
    .map((p, tile) => ({ tile, at: p ? headDoneAt(p) : null, gives: p?.seeding?.gives }))
    .filter((d): d is { tile: number; at: number; gives: PlantId } => d.at !== null && d.at <= now)
    .sort((a, b) => a.at - b.at);
  if (!done.length) return s;
  const plots = s.plots.map((p, tile) => (done.some((d) => d.tile === tile) ? null : p));
  const learned = done.map((d) => d.gives).filter((id, k, all) => !s.relatives.includes(id) && all.indexOf(id) === k);
  return { ...s, plots, relatives: [...s.relatives, ...learned] };
}

/** A kind learned by going to seed that you haven't tried yet (no seed in hand, none in the ground, never harvested): its packet says New. */
export const untriedRelative = (s: GameState, id: PlantId): boolean =>
  s.relatives.includes(id) && !s.seeds[id] && !s.harvested[id] && !s.plots.some((p) => p?.plant === id);
