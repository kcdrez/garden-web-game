import type { ReactNode } from 'react';

/**
 * A two-line button's leading icon (D151 item 3, the builder pattern #128): one `--icon-build` slot spanning the label
 * and its subline, the pair centred. The button needs the `lead` class. Hidden from screen readers: the words say it.
 */
export const LeadIcon = ({ children }: { children: ReactNode }) => <span className="lead-icon" aria-hidden="true">{children}</span>;
