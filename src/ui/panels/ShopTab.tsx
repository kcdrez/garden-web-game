import { PLANTS, PLANT_IDS } from '../../game/content';
import { waterAt } from '../../game/well';
import { KindTabs } from '../common/KindTabs';
import type { ViewProps } from '../viewProps';
import { ShopRow } from './ShopRow';

/** The seed shop, by kind; every seed shows. */
export function ShopTab({ s, now, ui, actions }: ViewProps) {
  const wellCapacity = waterAt(s, now).capacity;
  return (
    <>
      <KindTabs ui={ui} actions={actions} />
      {PLANT_IDS.filter((id) => PLANTS[id].kind === ui.kind).map((id) => (
        <ShopRow key={id} s={s} id={id} wellCapacity={wellCapacity} actions={actions} />
      ))}
    </>
  );
}
