import { useState } from 'react';

/** True while `value` is true, if it was false when this first showed: it turned true on screen (not on a reload). */
export function useBecameTrue(value: boolean): boolean {
  const [atFirst] = useState(value);
  return value && !atFirst;
}
