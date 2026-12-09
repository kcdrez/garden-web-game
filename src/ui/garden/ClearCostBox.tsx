import { Bar } from '../common/Bar';

/** What clearing costs and what you have; short of coins it's a "not yet" box with how close you are. */
export function ClearCostBox({ cost, have }: { cost: number; have: number }) {
  const short = cost - have;
  return (
    <div className={`details-box${short > 0 ? ' warn' : ''}`} data-role="clear-cost">
      <div className="details-row"><span>Costs <strong>{cost} 🪙</strong></span><span>you have <strong className="num">{have}</strong></span></div>
      {short > 0 && <Bar progress={Math.min(1, have / cost)} cls="wide save" />}
      {short > 0 && <span className="muted">{short} more · sell a few harvests</span>}
    </div>
  );
}
