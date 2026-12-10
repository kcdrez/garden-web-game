import { pouchLine } from './labels';

type PouchLineProps = { name: string; inPouch: number; adding: number };

/** The seed button's subline: `Pip's pouch: 4 → 5 of 5`, the after number in the success colour (as a knob's). */
export function PouchLine({ name, inPouch, adding }: PouchLineProps) {
  const { before, after, total } = pouchLine(name, inPouch, adding);
  return <small>{before}{after !== null && <strong className="after-number">{after}</strong>}{total}</small>;
}
