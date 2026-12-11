// Planting (with Undo, j3: amends D16 for the Undo window): the seed picked in the tray, one of a kept plant's line
// seeds, or a pair's seedling. Each toast says what it used, `−24 🪙 −8 💧`, at the bottom, with ↩ Undo.

import { PLANTS, type PlantId } from '../../game/content';
import { waterCostAt } from '../../game/herbs';
import { plantLineSeed } from '../../game/lineSeeds';
import { buyAndPlant, plantShortfall, waterShortfall, type PlantShortfall } from '../../game/plots';
import { plantSeedling } from '../../game/seedlings';
import type { GameState } from '../../game/state';
import { gameNow } from '../../clock';
import { SEEDLING_PLANTING, SHOWS } from '../../mode';
import { AT_BOTTOM } from '../toastPlacement';
import { activeLine, activeSeedling, signShowing } from '../uiState';
import { boughtSeedText, ownSeedText, plantMessage } from './messages';
import { nudgeShortfall } from './shortNudge';
import type { ActionContext, GardenActions } from './types';

/** What planting a tray seed uses: one you own (`−1 🌻 seed`), else its price (`−24 🪙`), as `buyAndPlant` decides. */
const traySeedText = (game: GameState, id: PlantId): string =>
  (game.seeds[id] > 0 ? ownSeedText(`${PLANTS[id].emoji} seed`) : boughtSeedText(PLANTS[id].seedPrice));

/** Plant the picked seed, line seed or seedling on `plot`; if it can't be planted yet, the plot (`at`) says why. */
export function plantAction(ctx: ActionContext): GardenActions['plant'] {
  const { game, ui, apply, patchUi } = ctx;
  const nudgeShort = (at: Element, short: PlantShortfall) => nudgeShortfall(ctx, at, short);
  /** The toast for planting `plant` on `plot` with `seed` used: `−24 🪙 −8 💧` (chives' help counted). */
  const used = (plot: number, plant: PlantId, seed: string) => plantMessage(seed, waterCostAt(game, plot, plant, gameNow()));
  /** Plant one of their line's seeds; if the water isn't there yet, the plot (`at`) says why. */
  const plantLine = (plot: number, line: number, at: Element) => {
    const { plant, name } = game.mothers![line];
    const short = waterShortfall(game, plot, plant, gameNow());
    if (short) return nudgeShort(at, short);
    apply((g, t) => plantLineSeed(g, plot, line, t), used(plot, plant, ownSeedText(`${PLANTS[plant].emoji} ${name}'s seed`)), AT_BOTTOM);
  };
  /** Plant the picked seedling (test 2), then let go of the pick (each one is different); short of water, the plot says why. Free in the Meadow builds (D211). */
  const plantPickedSeedling = (plot: number, index: number, at: Element) => {
    const { plant } = game.seedlings[index];
    const short = SEEDLING_PLANTING.free ? null : waterShortfall(game, plot, plant, gameNow());
    if (short) return nudgeShort(at, short);
    const message = SEEDLING_PLANTING.free ? ownSeedText('seedling') : used(plot, plant, ownSeedText('seedling'));
    if (apply((g, t) => plantSeedling(g, plot, index, t, SEEDLING_PLANTING), message, AT_BOTTOM)) patchUi({ picked: null });
  };
  /** Plant the tray's picked seed, buying it first if none is owned. */
  const plantTraySeed = (plot: number, at: Element) => {
    const id = ui.selectedSeed;
    const short = plantShortfall(game, plot, id, gameNow());
    if (short) return nudgeShort(at, short);
    apply((g, t) => buyAndPlant(g, plot, id, t), used(plot, id, traySeedText(game, id)), AT_BOTTOM);
  };
  return (plot, at) => {
    // The sign is on (D173 item 2): this tap turns it off and shows the pick again; the next one plants.
    if (signShowing(game, ui)) return patchUi({ signOn: false });
    const seedling = activeSeedling(game, ui);
    if (seedling !== null) return plantPickedSeedling(plot, seedling, at);
    const line = activeLine(game, ui);
    if (line !== null) return plantLine(plot, line, at);
    // With the shop hidden (D211) a tap with nothing picked plants nothing.
    if (SHOWS.shop) plantTraySeed(plot, at);
  };
}
