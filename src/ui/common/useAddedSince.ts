import { useState } from 'react';

/** The items that weren't in `items` when this first showed: they appeared on screen (not on a reload). */
export function useAddedSince<T>(items: T[]): T[] {
  const [atFirst] = useState(items);
  return items.filter((i) => !atFirst.includes(i));
}
