/** A thin progress line along the bottom of a chip or pill (gift ripening). */
export const ProgressLine = ({ progress }: { progress: number }) => (
  <i className="progress-line" style={{ width: `${(progress * 100).toFixed(1)}%` }} aria-hidden="true" />
);
