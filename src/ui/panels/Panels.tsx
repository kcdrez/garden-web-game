import { hiveStatus } from '../../game/hive';
import type { ViewProps } from '../viewProps';
import { MothersTab } from '../mothers/MothersTab';
import { BeesTab } from './BeesTab';
import { lockedTabHint, panelTabs, shownTab } from './labels';
import { ResearchTab } from './ResearchTab';
import { ShopTab } from './ShopTab';
import { TabNav } from './TabNav';
import { WellTab } from './WellTab';

const BODIES = { well: WellTab, bees: BeesTab, research: ResearchTab, shop: ShopTab, mothers: MothersTab };

/** The side panel: its tabs and the open tab's body (or how to unlock it). */
export function Panels(props: ViewProps) {
  const { s, now, ui, actions } = props;
  const hive = hiveStatus(s, now);
  const tabs = panelTabs(s, hive);
  const tab = shownTab(tabs, ui.tab);
  const open = tabs.find((t) => t.id === tab)?.open !== false;
  const Body = BODIES[tab];
  return (
    <aside>
      <TabNav tabs={tabs} shown={tab} actions={actions} />
      <section className="tab-body">
        {open ? <Body {...props} /> : <p className="unlock-hint">{lockedTabHint(hive)}</p>}
      </section>
    </aside>
  );
}
