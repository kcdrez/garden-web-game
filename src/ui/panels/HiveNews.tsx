import { hiveStatus } from '../../game/hive';
import type { GameState } from '../../game/state';
import { useBecameTrue } from '../common/useBecameTrue';
import { HIVE_OPEN_NEWS } from './labels';

/** The bloom's news for screen readers (D65): one polite line when the Hive opens on screen; nothing visible pops up. */
export function HiveNews({ s, now }: { s: GameState; now: number }) {
  const opened = useBecameTrue(hiveStatus(s, now).kind === 'available');
  return <p className="sr-only" role="status">{opened ? HIVE_OPEN_NEWS : ''}</p>;
}
