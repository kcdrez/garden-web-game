import { useEffect, useState } from 'react';
import { useBecameTrue } from '../common/useBecameTrue';

/** A tab whose place opened on screen is fresh (`New`, D120) until you first visit it. One open from the start never is. */
export function useFreshTab(open: boolean, current: boolean): boolean {
  const opened = useBecameTrue(open);
  const [visited, setVisited] = useState(false);
  useEffect(() => {
    if (opened && current) setVisited(true);
  }, [opened, current]);
  return opened && !visited && !current;
}
