import type { Actions } from '../actions/types';
import type { Tab } from '../uiState';
import type { TabInfo } from './labels';

/** The panel's tabs; a locked one is dimmed but still opens (to say how to unlock it). */
export function TabNav({ tabs, shown, actions }: { tabs: TabInfo[]; shown: Tab; actions: Actions }) {
  return (
    <nav className="tabs">
      {tabs.map((t) => (
        <button key={t.id} className={`tab${t.id === shown ? ' selected' : ''}${t.open ? '' : ' locked'}`} data-action="tab" data-tab={t.id}
          onClick={() => actions.setTab(t.id)}>
          {t.label}
        </button>
      ))}
    </nav>
  );
}
