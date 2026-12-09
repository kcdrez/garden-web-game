// B+ test pace: each kind of B+ timer runs at design time ÷ its own divisor (see BPLUS_PACE).
// Rules take the pace as an argument (like `now`), so tests and a later server control it.
// Store the paced duration when a timer starts (start + duration): changing the pace then only
// affects timers started afterwards, and nothing jumps.

import { BPLUS_PACE, type BPlusPace, type BPlusTimer } from './content';

/** Real time a B+ timer takes: its design time ÷ the divisor for its kind. */
export function pacedMs(designMs: number, pace: BPlusPace, timer: BPlusTimer): number {
  return designMs / pace[timer];
}

/** A pace from a save or dev setting: unknown or invalid entries fall back to the defaults. */
export function normalizePace(raw: unknown): BPlusPace {
  const pace = { ...BPLUS_PACE };
  if (raw && typeof raw === 'object') {
    for (const timer of Object.keys(pace) as BPlusTimer[]) {
      const v = (raw as Record<string, unknown>)[timer];
      if (typeof v === 'number' && Number.isFinite(v) && v > 0) pace[timer] = v;
    }
  }
  return pace;
}
