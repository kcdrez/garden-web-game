import type { PlantKind } from '../../game/content';
import { KIND_NAMES } from './kinds';

/** The tray's one kind, as plain words (`🥕 Veggies`, #56): it becomes the kind tabs once a second kind arrives. Not a button. */
export function KindLabel({ kind }: { kind: PlantKind }) {
  const { emoji, name } = KIND_NAMES[kind];
  return <p className="kind-label"><span aria-hidden="true">{emoji} </span>{name}</p>;
}
