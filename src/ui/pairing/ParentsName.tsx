/** A seedling's parents, `Pip × Moss` (one name for an elder's own seed): the `×` is muted where a title shows it, and read as "and". */
export const ParentsName = ({ names: [a, b] }: { names: [string, string] }) =>
  a === b ? <>{a}</> : <>{a}<span className="cross" aria-hidden="true"> × </span><span className="sr-only"> and </span>{b}</>;
