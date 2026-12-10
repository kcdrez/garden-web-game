import type { PlantShortfall } from '../../game/plots';
import { tankBatch } from '../../game/well';
import { shortfallCallout } from './nudges';
import { showPlace } from './panelActions';
import type { ActionContext } from './types';

/** Say at `at` what a planting tap is short of, and pulse the missing currency (a well too small links to the Well). */
export function nudgeShortfall(ctx: ActionContext, at: Element, short: PlantShortfall): void {
  const { info, resource } = shortfallCallout(short, tankBatch(ctx.game).amount, () => showPlace(ctx, 'well'));
  ctx.nudge(at, info, resource);
}
