import { useEffect, useState } from 'react';
import { REDUCED_MOTION, useMediaQuery } from '../common/useMediaQuery';
import { tokenMs } from '../messageTimes';

/** Beat 2 starts `--dur-voice-beat` after beat 1 has finished appearing (`--dur-base`). */
const beatGapMs = () => tokenMs('--dur-base') + tokenMs('--dur-voice-beat');

/**
 * How many of `count` bubbles show now (D50). A line already heard shows at once. A new one starts
 * empty, so the status region reads it when it's added: beat 1 on the next frame, beat 2 a beat
 * later. Under reduced motion both appear together, with no wait.
 */
export function useBeats(count: number, fresh: boolean): number {
  const reduced = useMediaQuery(REDUCED_MOTION);
  const [shown, setShown] = useState(fresh ? 0 : count);
  useEffect(() => {
    if (!fresh) return;
    const first = requestAnimationFrame(() => setShown(reduced ? count : 1));
    const rest = count > 1 && !reduced ? window.setTimeout(() => setShown(count), beatGapMs()) : undefined;
    return () => {
      cancelAnimationFrame(first);
      window.clearTimeout(rest);
    };
  }, []);
  return shown;
}
