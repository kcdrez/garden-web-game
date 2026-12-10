/** The gardener's word's ✕ (tutorial): a 44×44 hit area in the card's top-right corner. */
export const GuideClose = ({ onClose }: { onClose(): void }) => (
  <button className="guide-close" data-action="close-guide" aria-label="Close" onClick={onClose}>
    <span aria-hidden="true">✕</span>
  </button>
);
