import { useState } from 'react';
import { CURRENCIES, PERSONALITIES, PETALS, PLANTS, type Currency } from '../game/content';
import { friendStage, type FriendStage, type Friend } from '../game/friends';
import { fillPetalBlock, petalFilled } from '../game/petals';
import { giftDetails, giftLabel, giftOdds, giftStatus, oddsPercent, type GiftDetails, type GiftStatus } from '../game/gifts';
import type { ViewProps } from './viewProps';
import { CURRENCY_EMOJI, formatDuration } from './format';
import { hasPlantArt, PlantArt } from './PlantArt';

/**
 * Her gift at a glance (a friend's or a mother's): while ripening, what it tends to be (`label`);
 * once ripe, what it is (tap to collect). `paused`: a mother who isn't drinking (her gift waits).
 * `data` tags the button for tests and tools.
 */
export function GiftChip({ gift, label, paused = false, onCollect, data }: {
  gift: GiftStatus; label: string; paused?: boolean; onCollect: () => void; data: Record<string, string | number>;
}) {
  if (gift.kind === 'ripe') {
    return (
      <button className="gift-chip ripe" {...data} onClick={onCollect}>
        {CURRENCY_EMOJI[gift.currency]} ×{gift.amount}
      </button>
    );
  }
  return <span className={`gift-chip${paused ? ' paused' : ''}`} data-paused={paused || undefined}>🎁 {label}</span>;
}

/** A friend's gift chip on her tile and card. */
const FriendGift = ({ s, now, actions, index, friend }: ViewProps & { index: number; friend: Friend }) => (
  <GiftChip gift={giftStatus(s.plots[index]!, friend, now)} label={giftLabel(oddsPercent(giftOdds(friend)))}
    onCollect={() => actions.collectGift(index)} data={{ 'data-action': 'collect-gift', 'data-plot': index }} />
);

/** Her stage in words: the tile's short form, or the card's with the time to the next one. */
function stageText(stage: FriendStage, long: boolean): string {
  switch (stage.kind) {
    case 'friend':
      return long ? `Friend · grows up in ${formatDuration(stage.grownInMs)}` : 'Friend';
    case 'grown':
      return long ? `Grown · ready to be a mother in ${formatDuration(stage.readyInMs)}` : 'Grown';
    case 'ready':
      return '“I think I’m ready”';
  }
}

/** 🎓 Graduate: shown once she says she's ready; you pick when. */
const GraduateButton = ({ actions, index }: Pick<ViewProps, 'actions'> & { index: number }) => (
  <button data-action="graduate" data-plot={index} data-tip="She leaves this plot for the mother garden and keeps giving gifts there" onClick={() => actions.graduate(index)}>
    🎓 Graduate
  </button>
);

/** 🪙/🍯/📖 numbers in that order, e.g. "50/40/10". */
const triple = (n: Record<Currency, number>) => CURRENCIES.map((c) => n[c]).join('/');

/** "More info": `Eager 50/40/10 → 💧 +20 🍯 → 42/50/8` and the portions (base + petals). */
function GiftDetailsView({ d }: { d: GiftDetails }) {
  const shifts = d.petals.map((p) => `${PETALS[p.petal].emoji} +${p.weight} ${CURRENCY_EMOJI[p.currency]}`);
  const portions = d.petals.map((p) => ` + ${p.portions} ${PETALS[p.petal].emoji}`).join('');
  return (
    <span className="friend-details" data-role="gift-details">
      <span>
        Gift odds {CURRENCIES.map((c) => CURRENCY_EMOJI[c]).join('/')}: {PERSONALITIES[d.personality].name} {triple(d.base)}
        {shifts.map((x) => ` → ${x}`).join('')} → <strong>{triple(d.percent)} %</strong>
      </span>
      <span>Gift size: {d.portions.base} portions{portions}{d.petals.length ? <> = <strong>{d.portions.total}</strong></> : null}</span>
    </span>
  );
}

/** The 💧 petal: filled (until her gift ripens) or a fill button; disabled with the reason. */
function WaterPetal({ s, now, actions, index, friend }: ViewProps & { index: number; friend: Friend }) {
  const petal = PETALS.water;
  if (petalFilled(friend, 'water', now)) {
    return <span className="petal filled" data-role="petal" data-petal="water">{petal.emoji} {petal.name} petal filled</span>;
  }
  const blocked = fillPetalBlock(s, index, 'water', now);
  return (
    <button className="petal" data-action="fill-petal" data-petal="water" data-plot={index} disabled={!!blocked}
      data-tip={`Fill her ${petal.name} petal: her next gift leans to ${CURRENCY_EMOJI[petal.tilts]} and grows a little`}
      onClick={() => actions.fillPetal(index, 'water')}>
      {blocked ?? `${petal.emoji} Fill ${petal.name} petal · ${petal.waterCost} 💧`}
    </button>
  );
}

/** The tapped friend's card, under the garden (like the pot's): name, personality, her gift, petal, more info. */
export function FriendInfo({ s, now, ui, actions }: ViewProps) {
  const [detailsOpen, setDetailsOpen] = useState(false);
  if (ui.selectedFriend === null) return null;
  const index = ui.selectedFriend;
  const plot = s.plots[index];
  const friend = plot?.friend;
  if (!plot || !friend) return null;
  const personality = PERSONALITIES[friend.personality];
  const gift = giftStatus(plot, friend, now);
  const stage = friendStage(plot, friend, now);
  return (
    <div className="pot-info friend-info">
      <strong>💛 {friend.name}</strong> · {personality.name} {PLANTS[plot.plant].name.toLowerCase()} · {personality.perk} ·{' '}
      <span data-role="stage" data-stage={stage.kind}>{stageText(stage, true)}</span>
      {stage.kind === 'ready' && <GraduateButton actions={actions} index={index} />} ·{' '}
      {gift.kind === 'ripe' ? 'a gift for you:' : `next gift in ${formatDuration(gift.remainingMs)}:`}
      <FriendGift s={s} now={now} ui={ui} actions={actions} index={index} friend={friend} />
      <WaterPetal s={s} now={now} ui={ui} actions={actions} index={index} friend={friend} />
      <button className={detailsOpen ? 'selected' : ''} data-action="friend-details" aria-expanded={detailsOpen} onClick={() => setDetailsOpen(!detailsOpen)}>
        More info {detailsOpen ? '▾' : '▸'}
      </button>
      <button data-action="close-friend" title="Close" onClick={() => actions.selectFriend(null)}>✕</button>
      {detailsOpen && <GiftDetailsView d={giftDetails(friend)} />}
    </div>
  );
}

/**
 * A plant that stayed: her art (smaller as a Friend, full size once Grown), name, personality and
 * stage, and her gift. Tap her for her card (it shows the time left). Ready: 🎓 Graduate.
 */
export function FriendTile({ s, now, ui, actions, index, t }: ViewProps & { index: number; t: string }) {
  const plot = s.plots[index]!;
  const friend = plot.friend!;
  const gift = giftStatus(plot, friend, now);
  const stage = friendStage(plot, friend, now);
  const selected = ui.selectedFriend === index ? ' selected' : '';
  const art = plot.colour && hasPlantArt(plot.plant) ? <PlantArt plant={plot.plant} colour={plot.colour} stage="grown" /> : PLANTS[plot.plant].emoji;
  return (
    <div className={`plot friend stage-${stage.kind}${gift.kind === 'ripe' ? ' ready' : ''}${selected}${t}`}>
      <button className="friend-face" data-action="friend" data-plot={index} onClick={() => actions.selectFriend(index)}>
        <span className={`plot-icon${gift.kind === 'ripe' ? ' bounce' : ''}`}>{art}</span>
        <span className="plot-label">{friend.name}</span>
        <span className="friend-personality">
          {stage.kind === 'ready' ? stageText(stage, false) : `${PERSONALITIES[friend.personality].name} · ${stageText(stage, false)}`}
        </span>
      </button>
      {stage.kind === 'ready' && <GraduateButton actions={actions} index={index} />}
      <FriendGift s={s} now={now} ui={ui} actions={actions} index={index} friend={friend} />
    </div>
  );
}
