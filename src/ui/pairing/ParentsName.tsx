/** A seedling's parents, `Pip × Moss`: the `×` is muted where a title shows it, and read as "and". */
export const ParentsName = ({ names: [a, b] }: { names: [string, string] }) => (
  <>{a}<span className="cross" aria-hidden="true"> × </span><span className="sr-only"> and </span>{b}</>
);
