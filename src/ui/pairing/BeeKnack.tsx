import type { Knack } from '../../game/content';
import { KNACK_ICONS, knackSays } from './beeLabels';

/**
 * A bee's knack as two icons, wing for the flight and pillow for the rest: the strength bright, the weakness dim
 * (D288). Placeholder emoji until the art; read out in words.
 */
export const BeeKnack = ({ knack }: { knack: Knack }) => (
  <span className="bee-knack" data-knack={knack}>
    <span className="sr-only">{knackSays(knack)}</span>
    <span aria-hidden="true" data-bright={KNACK_ICONS[knack].flight.bright}>{KNACK_ICONS[knack].flight.icon}</span>
    <span aria-hidden="true" data-bright={KNACK_ICONS[knack].rest.bright}>{KNACK_ICONS[knack].rest.icon}</span>
  </span>
);
