import { GARDEN_SPOTS } from '../../game/content';

/** The Garden's free spots after the friends in it (D284: 12 in all): a dashed place each, a still picture for screen readers. */
export const EmptyGardenSpots = ({ taken }: { taken: number }) => (
  <>
    {Array.from({ length: Math.max(0, GARDEN_SPOTS - taken) }, (_, i) => (
      <div key={i} className="garden-empty" data-role="garden-empty" aria-hidden="true" />
    ))}
  </>
);
