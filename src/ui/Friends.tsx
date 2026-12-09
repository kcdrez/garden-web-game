import { useState } from 'react';
import { CURRENCIES, PERSONALITIES, PETALS, PLANTS, type Currency } from '../game/content';
import { fillPetalBlock, giftDetails, giftLabel, giftOdds, giftStatus, oddsPercent, petalFilled, type GiftDetails } from '../game/friends';
import type { Friend } from '../game/state';
import type { Props } from './Garden';
import { CURRENCY_EMOJI, formatDuration } from './format';
import { hasPlantArt, PlantArt } from './PlantArt';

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
  return <span className="gift-chip">🎁 {giftLabel(oddsPercent(giftOdds(friend)))}</span>;
}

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
function WaterPetal({ s, now, actions, index, friend }: Props & { index: number; friend: Friend }) {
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
export function FriendInfo({ s, now, ui, actions }: Props) {
  const [detailsOpen, setDetailsOpen] = useState(false);
  if (ui.selectedFriend === null) return null;
  const index = ui.selectedFriend;
  const plot = s.plots[index];
  const friend = plot?.friend;
  if (!plot || !friend) return null;
  const personality = PERSONALITIES[friend.personality];
  const gift = giftStatus(plot, friend, now);
  return (
    <div className="pot-info friend-info">
      <strong>💛 {friend.name}</strong> · {personality.name} {PLANTS[plot.plant].name.toLowerCase()} · {personality.perk} ·{' '}
      {gift.kind === 'ripe' ? 'a gift for you:' : `next gift in ${formatDuration(gift.remainingMs)}:`}
      <GiftChip s={s} now={now} ui={ui} actions={actions} index={index} friend={friend} />
      <WaterPetal s={s} now={now} ui={ui} actions={actions} index={index} friend={friend} />
      <button className={detailsOpen ? 'selected' : ''} data-action="friend-details" aria-expanded={detailsOpen} onClick={() => setDetailsOpen(!detailsOpen)}>
        More info {detailsOpen ? '▾' : '▸'}
      </button>
      <button data-action="close-friend" title="Close" onClick={() => actions.selectFriend(null)}>✕</button>
      {detailsOpen && <GiftDetailsView d={giftDetails(friend)} />}
    </div>
  );
}

/** A plant that stayed: her art, name and personality, and her gift. Tap her for her card (it shows the time left). */
export function FriendTile({ s, now, ui, actions, index, t }: Props & { index: number; t: string }) {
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
