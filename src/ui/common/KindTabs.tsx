import type { PlantKind } from '../../game/content';
import type { ViewProps } from '../viewProps';

const KINDS: { id: PlantKind; label: string }[] = [
  { id: 'veggie', label: '🥕 Veggies' },
  { id: 'flower', label: '🌸 Flowers' },
  { id: 'fruit', label: '🍓 Fruits' },
  { id: 'herb', label: '🌿 Herbs' },
];

/** The seed kinds (sub-tabs of the seed bar and the shop). */
export function KindTabs({ ui, actions }: Pick<ViewProps, 'ui' | 'actions'>) {
  return (
    <span className="kinds">
      {KINDS.map((k) => (
        <button key={k.id} className={`kind${ui.kind === k.id ? ' selected' : ''}`} data-action="kind" data-kind={k.id}
          onClick={() => actions.setKind(k.id)}>
          {k.label}
        </button>
      ))}
    </span>
  );
}
