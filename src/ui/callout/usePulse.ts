import { useState } from 'react';
import type { Resource } from '../header/labels';

export type Pulse = { resource: Resource; id: number };

/** Which currency in the top bar pulses once ("not enough"); a new pulse restarts the animation. */
export function usePulse() {
  const [pulse, setPulse] = useState<Pulse | null>(null);
  return { pulse, pulseResource: (resource: Resource) => setPulse({ resource, id: Date.now() }) };
}
