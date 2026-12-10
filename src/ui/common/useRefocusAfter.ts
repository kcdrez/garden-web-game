import { useEffect, useRef } from 'react';

/**
 * When `active` ends (a rename closes) and focus was lost with the field, it goes to the returned ref's element.
 * If the player tapped something else, focus stays there.
 */
export function useRefocusAfter<T extends HTMLElement>(active: boolean) {
  const target = useRef<T>(null);
  const was = useRef(false);
  useEffect(() => {
    const lost = !document.activeElement || document.activeElement === document.body;
    if (was.current && !active && lost) target.current?.focus();
    was.current = active;
  }, [active]);
  return target;
}
