import type { PlantShortfall } from '../../game/plots';
import { tankBatch } from '../../game/well';
import { shortfallCallout } from './nudges';
import { showPlace } from './panelActions';
import type { ActionContext } from './types';

/** Say at `at` what a planting tap is short of, and pulse the missing currency (a well too small links to the Well). */
export function nudgeShortfall({ game, patchUi, nudge }: ActionContext, at: Element, short: PlantShortfall): void {
  const { info, resource } = shortfallCallout(short, tankBatch(game).amount, () => showPlace(patchUi, 'well'));
  nudge(at, info, resource);
}
