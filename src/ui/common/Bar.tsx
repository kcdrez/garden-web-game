/** A progress bar; `cls` adds a size class (e.g. `wide`). */
export const Bar = ({ progress, cls = '' }: { progress: number; cls?: string }) => (
  <div className={`bar ${cls}`}><div className="bar-fill" style={{ width: `${(progress * 100).toFixed(1)}%` }} /></div>
);
