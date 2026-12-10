import type { ButtonHTMLAttributes } from 'react';
import type { Actions, Blocked } from '../actions/types';

type BlockedButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  /** Why it can't act now, or null when it can. */
  blocked: Blocked | null;
  onBlocked: Actions['blockedTap'];
};

/**
 * A player button that may be blocked (audit item 1 B): never native `disabled`. Blocked, it keeps the disabled look
 * (`.blocked`), stays focusable with `aria-disabled`, and a tap answers with the nudge instead of acting.
 */
export function BlockedButton({ blocked, onBlocked, onClick, className, ...rest }: BlockedButtonProps) {
  const cls = [className, blocked && 'blocked'].filter(Boolean).join(' ') || undefined;
  return (
    <button {...rest} className={cls} aria-disabled={blocked ? true : undefined}
      onClick={(e) => (blocked ? onBlocked(e.currentTarget, blocked) : onClick?.(e))} />
  );
}
