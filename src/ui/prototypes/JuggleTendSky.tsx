import type { Garden } from './juggleTendGarden';
import { sunPosition } from './juggleTendView';

/** [PLACEHOLDER: art] The day clock: a sun crossing the top of the screen, morning on the left to evening on the right. */
export function JuggleTendSky({ garden }: { garden: Garden }) {
  return (
    <div className="jt-sky" role="img" aria-label={garden.phase === 'end' ? 'Night' : 'The sun crossing the sky'}>
      <span className="jt-sun" style={sunPosition(garden)}>{garden.phase === 'end' ? '🌙' : '☀️'}</span>
    </div>
  );
}
