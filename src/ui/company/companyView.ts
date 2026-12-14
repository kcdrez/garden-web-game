import type { Store } from './companyStore';

/** The one line about time: a quiet morning, or how long until the bee comes. */
export function dawnLabel(s: Store, now: number): string {
  if (s.arrival) return 'The bee has been.';
  const mins = Math.max(0, Math.ceil((s.dawnAt - now) / 60000));
  const left = mins >= 60 ? `${Math.floor(mins / 60)} h ${mins % 60} min` : `${mins} min`;
  const quiet = s.quiet ? 'A quiet morning: nobody sat side by side. ' : '';
  return `${quiet}The bee comes at dawn, in ${left}. Move friends any time.`;
}
