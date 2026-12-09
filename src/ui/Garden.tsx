import type { CSSProperties, ReactNode } from 'react';
import { GARDEN, PERSONALITIES, PLANTS, PLANT_IDS, POT, researchName, type PlantId, type PlantKind } from '../game/content';
import { canBefriend, giftLabel, giftOdds, giftStatus } from '../game/friends';
import {
  areaOpen, CORNER_COLUMNS, CORNERS, cornerTiles, harvestValue, hasResearched, herbFullAt, herbHelp, hiveCapacity,
  honeyAt, isBuilding, notesValue, almanacOpen, plotBuildStatus, plotStatus, seedUnlocked, tileStatus, waterAt, waterCostAt,
  type Friend,
  type GameState,
} from '../game/state';
import type { Actions, UiState } from './App';
import { CURRENCY_EMOJI, formatDuration, herbText, isFlower } from './format';
import { hasPlantArt, PlantArt } from './PlantArt';

type Props = { s: GameState; now: number; ui: UiState; actions: Actions };

const KINDS: { id: PlantKind; label: string }[] = [
  { id: 'veggie', label: '🥕 Veggies' },
  { id: 'flower', label: '🌸 Flowers' },
  { id: 'fruit', label: '🍓 Fruits' },
  { id: 'herb', label: '🌿 Herbs' },
];

export function KindTabs({ ui, actions }: { ui: UiState; actions: Actions }) {
  return (
    <span className="kinds">
      {KINDS.map((k) => (
        <button key={k.id} className={`kind${ui.kind === k.id ? ' selected' : ''}`} data-action="kind" data-kind={k.id} onClick={() => actions.setKind(k.id)}>
          {k.label}
        </button>
      ))}
    </span>
  );
}

export const Bar = ({ progress, cls = '' }: { progress: number; cls?: string }) => (
  <div className={`bar ${cls}`}><div className="bar-fill" style={{ width: `${(progress * 100).toFixed(1)}%` }} /></div>
);

/** A small herb badge in the plot's corner: which fully grown herb is helping it right now. */
const HerbBadge = ({ herb, tip }: { herb: PlantId; tip: string }) => (
  <span data-tip={`${PLANTS[herb].name} next to it: ${tip}`}>{PLANTS[herb].emoji}</span>
);
const Badges = ({ children }: { children: ReactNode[] }) =>
  children.some(Boolean) ? <span className="boost">{children}</span> : null;

export function Garden({ s, now, ui, actions }: Props) {
  const water = waterAt(s, now);
  const herbsOpen = hasResearched(s, 'herbs1');

  // ---------- Seed bar: pick a seed, then tap a plot (buys one if you have none) ----------
  const seeds = PLANT_IDS.filter((id) => PLANTS[id].kind === ui.kind && (seedUnlocked(s, id) || s.seeds[id] > 0));
  const sel = PLANTS[ui.selectedSeed];

  // The selected seed in words: what you have, what it costs, what it needs and makes.
  const seedInfo = ui.kind === 'herb'
    ? herbsOpen
      ? <p className="seed-info"><strong>{sel.emoji} {sel.name}</strong> · You have {s.seeds[sel.id]} · {sel.seedPrice} 🪙 · {sel.waterCost} 💧 · {formatDuration(sel.growMs)} · {herbText(sel)} · pick {harvestValue(sel.id)} 🪙 · pot {POT.cost} 🪙</p>
      : <p className="seed-info">🔒 Study {researchName('herbs1')} in the Almanac for herb pots: herbs on plot corners that help the plots around them.</p>
    : (
      <p className="seed-info">
        <strong>{sel.emoji} {sel.name}</strong> · You have {s.seeds[sel.id]} · {sel.seedPrice} 🪙 each · {sel.waterCost} 💧 · {formatDuration(sel.growMs)} · sells for {harvestValue(sel.id)} 🪙
        {isFlower(sel.id) ? ` or ${sel.honey} 🍯` : ''}
        {sel.regrowMs ? `, then again every ${formatDuration(sel.regrowMs)}` : ''}
        {sel.waterCost > water.capacity ? ' · needs a bigger well' : ''}
      </p>
    );

  // ---------- Herb pots on plot corners (KC, 2026-12-08) ----------
  const rows = GARDEN.size / GARDEN.columns;
  const potPos = (c: number): CSSProperties => ({
    left: `calc(${c % CORNER_COLUMNS} * (100% + var(--gap)) / ${GARDEN.columns} - var(--gap) / 2)`,
    top: `calc(${Math.floor(c / CORNER_COLUMNS)} * (100% + var(--gap)) / ${rows} - var(--gap) / 2)`,
  });
  const touched = ui.selectedPot !== null && s.pots[ui.selectedPot] ? cornerTiles(ui.selectedPot) : [];

  return (
    <section className="garden">
      <div className="seed-row">
        <KindTabs ui={ui} actions={actions} />
        <div className="seeds">
          {seeds.map((id) => {
            const def = PLANTS[id];
            const owned = s.seeds[id];
            const canGet = owned > 0 || (def.waterCost <= water.capacity && s.coins >= def.seedPrice);
            // The price always shows; seeds you own are a badge on the corner (used before buying more).
            return (
              <button key={id} className={`chip${id === ui.selectedSeed ? ' selected' : ''}${canGet ? '' : ' dim'}`} data-action="select" data-plant={id} onClick={() => actions.selectSeed(id)}>
                {def.emoji}<span className="price">{def.seedPrice} 🪙</span>
                {owned > 0 && <span className="badge corner">×{owned}</span>}
              </button>
            );
          })}
        </div>
      </div>
      {seedInfo}

      <div className="plots">
        {s.plots.map((_, i) => (
          <Tile key={i} s={s} now={now} ui={ui} actions={actions} index={i} touched={touched.includes(i)} />
        ))}
        {!areaOpen(s, 2) && <div className="fence" aria-hidden="true" />}
        {Array.from({ length: CORNERS }, (_, c) => {
          const pot = s.pots[c];
          if (!pot) {
            // Empty corners show a ＋ only while you're looking at herbs.
            if (!herbsOpen || ui.kind !== 'herb') return null;
            return (
              <button key={c} className="pot-spot" style={potPos(c)} data-action="place-pot" data-corner={c} disabled={s.coins < POT.cost} data-tip={`Place a pot: ${POT.cost} 🪙`} onClick={() => actions.placePot(c)}>＋</button>
            );
          }
          const selected = ui.selectedPot === c ? ' selected' : '';
          if (!pot.herb) {
            return <button key={c} className={`pot empty${selected}`} style={potPos(c)} data-action="pot" data-corner={c} data-tip="Empty pot" onClick={() => actions.tapPot(c)} />;
          }
          const full = plotStatus(pot.herb, now).kind === 'ready';
          return (
            <button key={c} className={`pot ${full ? 'full' : 'growing'}${selected}`} style={potPos(c)} data-action="pot" data-corner={c} onClick={() => actions.tapPot(c)}>
              {full ? PLANTS[pot.herb.plant].emoji : '🌱'}
            </button>
          );
        })}
      </div>
      <PotInfo s={s} now={now} ui={ui} actions={actions} />
      <FriendInfo s={s} now={now} ui={ui} actions={actions} />
    </section>
  );
}

/** The selected pot's state and buttons, under the garden (so nothing above it moves). */
function PotInfo({ s, now, ui, actions }: Props) {
  if (ui.selectedPot === null) return null;
  const pot = s.pots[ui.selectedPot];
  if (!pot) return null;
  const close = <button data-action="close-pot" title="Close" onClick={actions.closePot}>✕</button>;
  if (!pot.herb) return <p className="pot-info">Empty pot · choose an herb seed, then tap the pot to plant it. {close}</p>;
  const def = PLANTS[pot.herb.plant];
  const full = plotStatus(pot.herb, now).kind === 'ready';
  const helping = cornerTiles(ui.selectedPot).filter((t) => s.owned[t]).length;
  return (
    <p className="pot-info">
      <strong>{def.emoji} {def.name} pot</strong> ·{' '}
      {full ? `fully grown, helping ${helping} plot${helping === 1 ? '' : 's'}` : `growing · helps in ${formatDuration(herbFullAt(pot.herb) - now)}`}
      {full && <button data-action="pick-herb" onClick={() => actions.pickHerb('sell')}>Pick +{harvestValue(def.id)} 🪙</button>}
      {full && almanacOpen(s) && <button data-action="pick-herb" data-use="notes" onClick={() => actions.pickHerb('notes')}>+{notesValue(def.id)} 📖</button>}
      <button data-action="remove-herb" onClick={actions.removeHerb}>Dig up</button> {close}
    </p>
  );
}

/** Her gift at a glance: while ripening, what it tends to be; once ripe, what it is (tap to collect). */
function GiftChip({ s, now, actions, index, friend }: Props & { index: number; friend: Friend }) {
  const gift = giftStatus(s.plots[index]!, friend, now);
  if (gift.kind === 'ripe') {
    return (
      <button className="gift-chip ripe" data-action="collect-gift" data-plot={index} onClick={() => actions.collectGift(index)}>
        {CURRENCY_EMOJI[gift.currency]} ×{gift.amount}
      </button>
    );
  }
  return <span className="gift-chip">🎁 {giftLabel(giftOdds(friend))}</span>;
}

/** The tapped friend's card, under the garden (like the pot's): name, personality, her gift. */
function FriendInfo({ s, now, ui, actions }: Props) {
  if (ui.selectedFriend === null) return null;
  const index = ui.selectedFriend;
  const plot = s.plots[index];
  const friend = plot?.friend;
  if (!plot || !friend) return null;
  const personality = PERSONALITIES[friend.personality];
  const gift = giftStatus(plot, friend, now);
  return (
    <p className="pot-info friend-info">
      <strong>💛 {friend.name}</strong> · {personality.name} {PLANTS[plot.plant].name.toLowerCase()} · {personality.perk} ·{' '}
      {gift.kind === 'ripe' ? 'a gift for you:' : `next gift in ${formatDuration(gift.remainingMs)}:`}
      <GiftChip s={s} now={now} ui={ui} actions={actions} index={index} friend={friend} />
      <button data-action="close-friend" title="Close" onClick={() => actions.selectFriend(null)}>✕</button>
    </p>
  );
}

/** A plant that stayed: her art, name and personality, and her gift. Tap her for her card (it shows the time left). */
function FriendTile({ s, now, ui, actions, index, t }: Props & { index: number; t: string }) {
  const plot = s.plots[index]!;
  const friend = plot.friend!;
  const gift = giftStatus(plot, friend, now);
  const selected = ui.selectedFriend === index ? ' selected' : '';
  const art = plot.colour && hasPlantArt(plot.plant) ? <PlantArt plant={plot.plant} colour={plot.colour} stage="grown" /> : PLANTS[plot.plant].emoji;
  return (
    <div className={`plot friend${gift.kind === 'ripe' ? ' ready' : ''}${selected}${t}`}>
      <button className="friend-face" data-action="friend" data-plot={index} onClick={() => actions.selectFriend(index)}>
        <span className={`plot-icon${gift.kind === 'ripe' ? ' bounce' : ''}`}>{art}</span>
        <span className="plot-label">{friend.name}</span>
        <span className="friend-personality">{PERSONALITIES[friend.personality].name}</span>
      </button>
      <GiftChip s={s} now={now} ui={ui} actions={actions} index={index} friend={friend} />
    </div>
  );
}

function Tile(props: Props & { index: number; touched: boolean }) {
  const { s, index, touched } = props;
  const t = touched ? ' touched' : '';
  return s.owned[index] ? <PlotTile {...props} t={t} /> : <LockedTile {...props} t={t} />;
}

function PlotTile(props: Props & { index: number; t: string }) {
  if (props.s.plots[props.index]?.friend) return <FriendTile {...props} />;
  const { s, now, ui, actions, index, t } = props;
  const status = tileStatus(s, index, now);
  const digUp = <button className="dig-up" data-action="remove" data-plot={index} title="Dig up" onClick={() => actions.removePlant(index)}>✕</button>;
  // Mint next to a flower: more honey (shown on the plot and in the honey button).
  const plant = status.kind === 'empty' ? null : status.plant;
  const mint = plant && isFlower(plant) ? herbHelp(s, index, now, 'honey') : null;
  const mintBadge = mint ? <HerbBadge key="mint" herb={mint.herb} tip="more honey" /> : null;
  // B+: radish and pumpkin show tinted art in their own colour instead of the emoji.
  const colour = s.plots[index]?.colour;
  const art = (stage: 'sprout' | 'grown') => plant && colour && hasPlantArt(plant) ? <PlantArt plant={plant} colour={colour} stage={stage} /> : null;

  switch (status.kind) {
    case 'empty': {
      const def = PLANTS[ui.selectedSeed];
      // Herbs go in pots on the corners, not in plots. Chives next to it: planting here takes less water.
      const chives = def.kind === 'herb' ? null : herbHelp(s, index, now, 'water');
      return (
        <button className={`plot empty${t}`} data-action="plant" data-plot={index} onClick={() => actions.plant(index)}>
          {chives && <Badges>{[<HerbBadge key="chives" herb={chives.herb} tip="less water" />]}</Badges>}
          <span className="plot-label">{def.kind === 'herb' ? '' : `Plant ${def.emoji}`}</span>
          {chives && <span className="plot-time">{waterCostAt(s, index, def.id, now)} 💧</span>}
        </button>
      );
    }
    case 'growing': {
      const def = PLANTS[status.plant];
      const icon = def.kind === 'fruit' && s.plots[index]!.picks ? '🌳' : status.progress < 0.5 ? '🌱' : '🌿';
      // A basil next to it is fully grown: it grows faster.
      const basil = status.boosted ? <HerbBadge key="basil" herb="basil" tip="growing faster" /> : null;
      return (
        <div className={`plot growing${status.boosted ? ' boosted' : ''}${t}`}>
          {digUp}
          <Badges>{[basil, mintBadge]}</Badges>
          <span className="plot-icon">{art('sprout') ?? icon}</span>
          <span className="plot-label">{def.name}</span>
          <Bar progress={status.progress} />
          <span className="plot-time">{formatDuration(status.remainingMs)}</span>
        </div>
      );
    }
    case 'ready': {
      const def = PLANTS[status.plant];
      // The plot shows what you get: sell, send flowers to the bees (once there's a hive), or put
      // it in the Almanac as 📖 notes (KC, 2026-12-08; replaces the basket).
      const bees = isFlower(def.id) && s.hive.built;
      const room = hiveCapacity(s) - s.hive.queue.length >= 1;
      return (
        <div className={`plot ready${t}`}>
          {/* A fruit plant stays after picking; the ✕ digs it up to free the plot. */}
          {def.kind === 'fruit' && digUp}
          <Badges>{[mintBadge]}</Badges>
          <span className="plot-icon bounce">{art('grown') ?? def.emoji}</span>
          <span className="harvest-choice">
            <button data-action="harvest" data-plot={index} onClick={() => actions.harvest(index, 'sell')}>+{harvestValue(def.id)} 🪙</button>
            {bees && (
              <button data-action="harvest" data-use="bees" data-plot={index} disabled={!room} title={room ? undefined : 'The hive is full'} onClick={() => actions.harvest(index, 'bees')}>
                +{honeyAt(s, index, def.id, now)} 🍯
              </button>
            )}
            {almanacOpen(s) && <button data-action="harvest" data-use="notes" data-plot={index} data-tip="To the Almanac: notes for research" onClick={() => actions.harvest(index, 'notes')}>+{notesValue(def.id)} 📖</button>}
            {canBefriend(s, index, now) && <button data-action="let-it-stay" data-plot={index} data-tip="Keep her as a friend: a name, a personality, and gifts" onClick={() => actions.letItStay(index)}>💛 Let it stay</button>}
          </span>
        </div>
      );
    }
  }
}

/**
 * Any locked tile can be unlocked (for herbs, where a plot is matters). They all show the same
 * price: the next plot's. The fenced area says what opens it.
 */
function LockedTile({ s, now, actions, index, t }: Props & { index: number; t: string }) {
  const plotBuild = plotBuildStatus(s, now);
  const busy = isBuilding(s);
  // The fenced area: research opens it (KC, 2026-12-08, option A).
  if (!areaOpen(s, index)) {
    return (
      <div className={`plot locked fenced${t}`} data-tip={`Study ${researchName('soil2')} in the Almanac to open this part of the garden`}>
        <span className="plot-icon">📖</span><span className="plot-label">{researchName('soil2')}</span>
      </div>
    );
  }
  if (plotBuild.kind === 'building') {
    return plotBuild.index === index ? (
      <div className={`plot locked${t}`}>
        <span className="plot-icon">🛠️</span>
        <Bar progress={plotBuild.progress} />
        <span className="plot-time">{formatDuration(plotBuild.remainingMs)}</span>
      </div>
    ) : (
      <div className={`plot locked later${t}`}><span className="plot-icon">🔒</span></div>
    );
  }
  if (plotBuild.next === null) {
    return (
      <div className={`plot locked later${t}`}>
        <span className="plot-icon">📖</span>
        <span className="plot-label">{plotBuild.needsResearch ? researchName(plotBuild.needsResearch) : ''}</span>
      </div>
    );
  }
  return (
    <button className={`plot locked${t}`} data-action="unlock-plot" data-plot={index} disabled={busy || s.coins < plotBuild.next.cost} onClick={() => actions.unlockPlot(index)}>
      <span className="plot-icon">{busy ? '🔨' : '🔒'}</span>
      <span className="plot-label">{plotBuild.next.cost} 🪙</span>
      <span className="plot-time">{formatDuration(plotBuild.next.buildMs)}</span>
    </button>
  );
}
