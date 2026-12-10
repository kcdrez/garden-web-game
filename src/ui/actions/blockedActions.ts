import type { ActionContext, BlockedActions } from './types';

/** A blocked tap (audit item 1 B): with a reason to say, the full nudge; else the shake, ring and pulse alone. */
export function blockedActions({ nudge, block }: ActionContext): BlockedActions {
  return {
    blockedTap: (at, { why, short }) => (why ? nudge(at, why, short) : block(at, short)),
  };
}
