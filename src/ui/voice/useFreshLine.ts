import { useEffect, useRef } from 'react';
import { isNewLine, type VoiceEvent } from '../../game/voice';

/** A line's key: its moment and when it happened. */
export const lineKey = (event: VoiceEvent): string => `${event.moment}@${event.at}`;

/**
 * Was this line new to the player when it first showed here (D50)? The answer is kept for as long
 * as the line shows, while the line is marked heard at once, so reopening never replays it.
 */
export function useFreshLine(event: VoiceEvent, heard: number | undefined, onHeard: (at: number) => void): boolean {
  const key = lineKey(event);
  const fresh = useRef(new Map<string, boolean>());
  if (!fresh.current.has(key)) fresh.current.set(key, isNewLine(event, heard));
  useEffect(() => {
    if (isNewLine(event, heard)) onHeard(event.at);
  }, [key]);
  return fresh.current.get(key)!;
}
