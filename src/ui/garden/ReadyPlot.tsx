import { PLANTS, type PlantId } from '../../game/content';
import { PlantFace } from '../PlantFace';
import type { ViewProps } from '../viewProps';
import { DigUpButton } from './DigUpButton';
import { HarvestChoice } from './HarvestChoice';
import { Badges, mintBadge } from './HerbBadges';

/** A ready plot: it bounces, and shows what you can get for it. */
export function ReadyPlot(props: ViewProps & { index: number; t: string; plant: PlantId }) {
  const { s, now, actions, index, t, plant } = props;
  const def = PLANTS[plant];
  return (
    <div className={`plot ready${t}`}>
      {/* A fruit plant stays after picking; the ✕ digs it up to free the plot. */}
      {def.kind === 'fruit' && <DigUpButton index={index} actions={actions} />}
      <Badges>{[mintBadge(s, index, plant, now)]}</Badges>
      <span className="plot-icon bounce"><PlantFace plant={plant} colour={s.plots[index]?.colour} stage="grown" /></span>
      <HarvestChoice {...props} />
    </div>
  );
}
