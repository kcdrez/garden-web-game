import { Bar } from './Bar';
import { jobBoxSpoken, jobBoxText } from './buildButtonWords';

type JobBoxProps = { cost: number; buildMs: number; have: number };

/**
 * A build's price and time while its button can't start (#94): plain while the builder is busy; short of
 * coins it's dashed warning with a coin line filling as you save. The button under it says why.
 */
export function JobBox({ cost, buildMs, have }: JobBoxProps) {
  const short = have < cost;
  return (
    <div className={`job-box${short ? ' short' : ''}`} data-role="job-box">
      <span aria-hidden="true">{jobBoxText(cost, buildMs)}</span>
      {short && <Bar progress={have / cost} cls="wide save" />}
      <span className="sr-only">{jobBoxSpoken(cost, buildMs, have)}</span>
    </div>
  );
}
