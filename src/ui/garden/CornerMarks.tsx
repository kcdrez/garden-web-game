// A tile's corner marks (layout pass L3): state at a glance, never buttons.

const PILLS = {
  ready: { text: '✓ Ready', cls: 'corner-pill' },
  gift: { text: '✓ Gift', cls: 'corner-pill' },
  graduate: { text: '🎓 Ready', cls: 'corner-pill graduate' },
} as const;

/** ✓ Ready / ✓ Gift (top-right, sunflower) or 🎓 Ready (top-left, rose). */
export const CornerPill = ({ kind }: { kind: keyof typeof PILLS }) => <span className={PILLS[kind].cls}>{PILLS[kind].text}</span>;

/** Her 💧 petal (top-left): solid when filled, dashed when empty. */
export const PetalMark = ({ filled }: { filled: boolean }) => (
  <span className={`petal-mark${filled ? ' filled' : ''}`} role="img" aria-label={`water petal ${filled ? 'filled' : 'empty'}`}>💧</span>
);
