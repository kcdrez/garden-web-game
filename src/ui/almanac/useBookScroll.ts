import { useEffect } from 'react';
import type { ChapterId } from '../../game/content';
import { REDUCED_MOTION, useMediaQuery } from '../common/useMediaQuery';
import { tokenMs } from '../messageTimes';

/**
 * Once a book has opened (`--dur-base`), or a link made it glow (`glow` changes per tap), bring its end into view if it's
 * below the screen (spec §3). Reduced motion: at once, no smooth scroll.
 */
export function useBookScroll(book: ChapterId | null, glow: number | undefined): void {
  const reduced = useMediaQuery(REDUCED_MOTION);
  useEffect(() => {
    if (!book) return;
    const scroll = () => document.querySelector(`.book[data-book="${book}"]`)?.scrollIntoView({ block: 'nearest', behavior: reduced ? 'auto' : 'smooth' });
    const t = setTimeout(scroll, reduced ? 0 : tokenMs('--dur-base'));
    return () => clearTimeout(t);
  }, [book, glow]);
}
