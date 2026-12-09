import { useState, type ReactNode } from 'react';

/** "More info ▸": a text link that shows the numbers under it (the B+ details layer). */
export function MoreInfo({ action, role, children }: { action: string; role: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button className="text-link" data-action={action} aria-expanded={open} onClick={() => setOpen(!open)}>
        More info {open ? '▾' : '▸'}
      </button>
      {open && <div className="more-info" data-role={role}>{children}</div>}
    </>
  );
}
