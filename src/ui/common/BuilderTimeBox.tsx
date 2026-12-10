import { formatDuration } from '../format';

/** A build's details row: `👷 Builder` and how long the job takes (D46). Screen readers: "Builder: 10 minutes". */
export const BuilderTimeBox = ({ buildMs }: { buildMs: number }) => (
  <div className="details-box">
    <div className="details-row">
      <span><span aria-hidden="true">👷 </span>Builder<span className="sr-only">:</span></span>
      <strong className="num">{formatDuration(buildMs)}</strong>
    </div>
  </div>
);
