import { bedReadyCount } from '../garden/bedReady';
import type { ViewProps } from '../viewProps';
import { placeList } from './places';
import { Tab } from './Tab';
import { FULL_BAR, gardenTab, tabSlots } from './tabs';

/**
 * The tab bar on phones and tablets (D120): five slots fixed at the bottom, never scrolling, Well · Hive ·
 * Garden (raised) · Almanac · Meadow. Each tab swaps the whole room; tapping the open one scrolls it to the top.
 */
export function TabBar({ s, now, ui, actions }: Pick<ViewProps, 's' | 'now' | 'ui' | 'actions'>) {
  const tabs = tabSlots(placeList(s, now), gardenTab(bedReadyCount(s, now)));
  return (
    <nav className={`tabbar${tabs.length < FULL_BAR ? ' few' : ''}`} aria-label="Places">
      {tabs.map((p) => <Tab key={p.id} place={p} current={p.id === ui.place} onPick={() => actions.setPlace(p.id)} />)}
    </nav>
  );
}
