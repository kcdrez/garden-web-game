import { formatDuration } from '../format';
import { Bar } from './Bar';

/** Something being built or upgraded: its bar and the time left. */
export const Upgrading = ({ progress, remainingMs }: { progress: number; remainingMs: number }) => (
  <><Bar progress={progress} cls="wide" /><span className="muted">🔨 {formatDuration(remainingMs)}</span></>
);
