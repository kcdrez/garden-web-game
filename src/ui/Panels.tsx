import type { ReactNode } from 'react';
import { CHAPTER_IDS, CHAPTERS, CHAPTERS_WITH_MORE_LATER, PLANTS, PLANT_IDS, RESEARCH, RESEARCH_IDS, researchName, WELL_LEVELS, type PlantId, type ResearchId } from '../game/content';
import type { GameState } from '../game/state';
import { waterAt, wellBatch, wellStatus } from '../game/well';
import { almanacOpen, hasResearched, researchStatus } from '../game/research';
import { seedUnlocked } from '../game/seeds';
import { hiveMsFor, hiveStatus, isFlower } from '../game/hive';
import { isBuilding } from '../game/buildSlot';
import { harvestValue } from '../game/harvest';
import type { Actions, UiState } from './App';
import { formatDuration } from './format';
import { Bar, KindTabs } from './Garden';
import { MothersTab, WellMothersRow } from './Mothers';

export type Tab = 'well' | 'bees' | 'research' | 'shop' | 'mothers';

type Props = { s: GameState; now: number; ui: UiState; actions: Actions };

export function Panels({ s, now, ui, actions }: Props) {
  const hive = hiveStatus(s, now);
  const hiveOpen = hive.kind !== 'locked';
  // Every tab shows from the start so you can see what's coming. A locked tab is dimmed, and
  // opening it says how to unlock it.
  const tabs: { id: Tab; label: string; open: boolean }[] = [
    { id: 'well', label: '🪣 Well', open: true },
    { id: 'shop', label: '🛒 Shop', open: true },
    { id: 'bees', label: '🐝 Bees', open: hiveOpen },
    { id: 'research', label: '📖 Almanac', open: almanacOpen(s) },
    // B+: the mother garden appears with the first graduation (plan §4 "Unlocks").
    ...(s.mothers?.length ? [{ id: 'mothers' as const, label: '💛 Mothers', open: true }] : []),
  ];
  // A saved tab that isn't there (no mothers after a reset) falls back to the well.
  const tab = tabs.some((t) => t.id === ui.tab) ? ui.tab : 'well';
  const current = tabs.find((t) => t.id === tab);
  const Body = { well: WellTab, bees: BeesTab, research: ResearchTab, shop: ShopTab, mothers: MothersTab }[tab];

  return (
    <aside>
      <nav className="tabs">
        {tabs.map((t) => (
          <button key={t.id} className={`tab${t.id === tab ? ' selected' : ''}${t.open ? '' : ' locked'}`} data-action="tab" data-tab={t.id} onClick={() => actions.setTab(t.id)}>
            {t.label}
          </button>
        ))}
      </nav>
      <section className="tab-body">
        {current?.open === false
          ? hive.kind === 'locked'
            ? <p className="unlock-hint">🔒 Unlocks after your first {PLANTS[hive.unlockAfter].emoji} {PLANTS[hive.unlockAfter].name} harvest.</p>
            : <p className="unlock-hint">🔒 Opens when your 🐝 beehive is built: every chapter costs honey.</p>
          : <Body s={s} now={now} ui={ui} actions={actions} />}
      </section>
    </aside>
  );
}

const Row = ({ children, cls = '', tip }: { children: ReactNode; cls?: string; tip?: string }) => (
  <div className={`row${cls ? ` ${cls}` : ''}`} title={tip}>{children}</div>
);

/** A builder button: shows 🔨 Busy while the shared build slot is in use. */
function BuildButton({ s, action, cost, affordable, onClick }: { s: GameState; action: string; cost: string; affordable: boolean; onClick: () => void }) {
  const busy = isBuilding(s);
  return <button data-action={action} disabled={busy || !affordable} onClick={onClick}>{busy ? '🔨 Busy' : cost}</button>;
}

const Upgrading = ({ progress, remainingMs }: { progress: number; remainingMs: number }) => (
  <><Bar progress={progress} cls="wide" /><span className="muted">🔨 {formatDuration(remainingMs)}</span></>
);

function WellTab({ s, now, actions }: Props) {
  const well = wellStatus(s, now);
  const water = waterAt(s, now);
  return (
    <>
      {well.kind === 'upgrading' ? (
        <Row><span className="stack">Size: {WELL_LEVELS[well.level].capacity} → {WELL_LEVELS[well.level + 1].capacity} 💧 <Upgrading progress={well.progress} remainingMs={well.remainingMs} /></span></Row>
      ) : well.next ? (
        <Row>
          <span className="stack">Size: {WELL_LEVELS[well.level].capacity} 💧
            <span className="muted">→ {WELL_LEVELS[well.next.level].capacity} 💧 · {formatDuration(well.next.buildMs)}</span>
          </span>
          <BuildButton s={s} action="upgrade-well" cost={`${well.next.cost} 🪙`} affordable={s.coins >= well.next.cost} onClick={actions.upgradeWell} />
        </Row>
      ) : (
        <Row><span className="stack">Size: {WELL_LEVELS[well.level].capacity} 💧 <span className="muted">max</span></span></Row>
      )}
      {/* The well fills in batches (design/water.md); 💧 Water levels make them bigger. */}
      <Row>
        <span className="stack">Fills +{wellBatch(s).amount} 💧 every {formatDuration(wellBatch(s).everyMs)}
          <span className="muted">{water.nextInMs === null ? 'Full' : `Next in ${formatDuration(water.nextInMs)}`}</span>
        </span>
      </Row>
      <WellMothersRow s={s} now={now} />
    </>
  );
}

function BeesTab({ s, now, actions }: Props) {
  const hive = hiveStatus(s, now);
  switch (hive.kind) {
    case 'locked':
      return null;
    case 'available':
      return (
        <Row>
          <span className="stack">Beehive <span className="muted">Bees turn flowers into 🍯 · {formatDuration(hive.buildMs)}</span></span>
          <BuildButton s={s} action="build-hive" cost={`${hive.cost} 🪙`} affordable={s.coins >= hive.cost} onClick={actions.buildHive} />
        </Row>
      );
    case 'building':
      return <Row><span className="stack">Beehive <Upgrading progress={hive.progress} remainingMs={hive.remainingMs} /></span></Row>;
    case 'built':
      // One slot per flower the hive holds; the first is being turned into honey.
      return (
        <div className={`hive${hive.queue.length ? '' : ' idle'}`}>
          <span className="hive-icon">🐝</span>
          {Array.from({ length: hive.capacity }, (_, i) => {
            const id = hive.queue[i];
            if (!id) return <span key={i} className="slot empty" />;
            const working = i === 0 && hive.nextHoneyInMs !== null;
            const progress = working ? 1 - hive.nextHoneyInMs! / hiveMsFor(s, id) : 0;
            return (
              <span key={i} className={`slot${working ? ' working' : ''}`} title={`${PLANTS[id].honey} 🍯 · ${formatDuration(hiveMsFor(s, id))}`}>
                {PLANTS[id].emoji}{working && <Bar progress={progress} />}
              </span>
            );
          })}
        </div>
      );
  }
}

/**
 * The Almanac (research v2): one row per chapter with its level and the next level's unlock, cost
 * and time. The choice is which chapter to raise next; one at a time.
 */
function ResearchTab({ s, now, actions }: Props) {
  const research = researchStatus(s, now);
  const cur = research.current;
  return (
    <>
      {cur && (
        <Row>
          <span className="stack">Studying {researchName(cur.id)}: {RESEARCH[cur.id].unlocks}
            <Bar progress={cur.progress} cls="wide" /><span className="muted">📖 {formatDuration(cur.remainingMs)}</span>
          </span>
        </Row>
      )}
      {CHAPTER_IDS.map((ch) => {
        const levels = RESEARCH_IDS.filter((id) => RESEARCH[id].chapter === ch);
        const level = levels.filter((id) => hasResearched(s, id)).length;
        const next = levels.find((id) => !hasResearched(s, id));
        const { name, emoji } = CHAPTERS[ch];
        const learned = levels.filter((id) => hasResearched(s, id)).map((id) => RESEARCH[id].unlocks).join(' · ');
        const title = <>{emoji} {name} <span className="muted">Lv {level}</span></>;
        if (!next) {
          return (
            <Row key={ch} tip={learned}>
              <span className="stack">{title}<span className="muted">{CHAPTERS_WITH_MORE_LATER.includes(ch) ? 'More coming later' : 'All learned'}</span></span>
            </Row>
          );
        }
        const def = RESEARCH[next];
        const status = research.items.find((i) => i.id === next)!.status;
        const cost = `${def.cost} 🍯${def.notes ? ` ${def.notes} 📖` : ''}`;
        const missing = def.after.filter((a) => !hasResearched(s, a));
        return (
          <Row key={ch} cls={status === 'locked' ? 'locked' : ''} tip={learned || undefined}>
            <span className="stack">{title}
              <span className="muted">
                {status === 'locked' ? `🔒 needs ${missing.map(researchName).join(' + ')} · ` : ''}→ {def.level}: {def.unlocks} · {formatDuration(def.durationMs)}
              </span>
            </span>
            {status === 'researching' ? (
              <span className="muted">studying…</span>
            ) : (
              <button data-action="research" data-research={next} disabled={status !== 'available' || !!cur || s.honey < def.cost || s.notes < def.notes} onClick={() => actions.research(next)}>
                {cost}
              </button>
            )}
          </Row>
        );
      })}
    </>
  );
}

/** Every seed shows; locked ones say what unlocks them. */
const lockHint = (id: PlantId) => {
  const u = PLANTS[id].unlock;
  return u === 'almanac' ? '🔒 A later Almanac chapter' : `🔒 ${researchName(u as ResearchId)}`;
};

function ShopTab({ s, now, ui, actions }: Props) {
  const water = waterAt(s, now);
  return (
    <>
      <KindTabs ui={ui} actions={actions} />
      {PLANT_IDS.filter((id) => PLANTS[id].kind === ui.kind).map((id) => {
        const def = PLANTS[id];
        const tooBig = def.waterCost > water.capacity;
        if (!seedUnlocked(s, id) && s.seeds[id] === 0) {
          return (
            <div key={id} className="shop-row locked">
              <span className="shop-name">{def.emoji} {def.name}</span>
              <span className="shop-buttons" />
              <span className="shop-stats muted">{lockHint(id)}</span>
            </div>
          );
        }
        return (
          <div key={id} className={`shop-row${tooBig ? ' locked' : ''}`}>
            <span className="shop-name">{def.emoji} {def.name}{s.seeds[id] > 0 && <> <span className="badge">{s.seeds[id]}</span></>}</span>
            <span className="shop-buttons">
              {s.seeds[id] > 0 && (
                <button data-action="return" data-plant={id} title="Return a seed for a full refund" onClick={() => actions.returnSeed(id)}>↩ +{def.seedPrice}</button>
              )}
              <button data-action="buy" data-plant={id} disabled={tooBig || s.coins < def.seedPrice} onClick={() => actions.buy(id)}>{def.seedPrice} 🪙</button>
            </span>
            <span className="shop-stats muted">
              {def.waterCost} 💧 · {formatDuration(def.growMs)} · {harvestValue(id)} 🪙
              {isFlower(id) ? ` or ${def.honey} 🍯 in ${formatDuration(hiveMsFor(s, id))}` : ''}
              {def.regrowMs ? `, then again every ${formatDuration(def.regrowMs)}` : ''}
              {tooBig ? ' · needs a bigger well' : ''}
            </span>
          </div>
        );
      })}
    </>
  );
}
