import { VOICE } from '../../game/content';
import { DiscoveryTestArt } from '../prototypes/DiscoveryTestArt';
import { FRET_LINE, SIZE_OF } from './companyData';
import { sentence, type Friend, type Mood } from './companyRules';

const LOOK = {
  tall: { leaf: 'long', petal: 'tall' }, small: { leaf: 'round', petal: 'round' }, wide: { leaf: 'frilly', petal: 'ruffled' },
};

/** What a friend says about where they sit: the content line is an existing voice line, the fretting one a stand-in. */
export const banter = (f: Friend, mood: Mood) => (mood.content ? VOICE.roots[f.voice][0] : FRET_LINE[f.voice]);

type Props = {
  index: number; friend: Friend | null; mood: Mood | null; held: boolean; open: boolean;
  onTap(): void; onDrop(from: number): void; onSend?: () => void;
};

/** One seat: an empty place or a friend with a mood face. Tap to pick up (or put down); drag works too. */
export function CompanySeat({ index, friend, mood, held, open, onTap, onDrop, onSend }: Props) {
  const look = friend ? LOOK[SIZE_OF[friend.base]] : null;
  const state = mood ? (mood.content ? 'content' : 'fretting') : 'empty';
  return (
    <div className="cg-seat-wrap">
      <button
        data-seat={index} className={`cg-seat ${state}${held ? ' selected' : ''}`} aria-pressed={held}
        draggable={!!friend} onDragStart={(e) => e.dataTransfer.setData('text/plain', String(index))}
        onDragOver={(e) => e.preventDefault()} onDrop={(e) => onDrop(Number(e.dataTransfer.getData('text/plain')))}
        onClick={onTap}
      >
        {friend && look ? (
          <>
            <span className="cg-art"><DiscoveryTestArt colour={friend.colour} leaf={look.leaf} petal={look.petal} glow={false} show="shape" /></span>
            <span className="cg-name">{friend.name}</span>
            <span className="cg-face" role="img" aria-label={state}>{mood?.content ? '🙂' : '😟'}</span>
          </>
        ) : <span className="cg-empty">Empty seat</span>}
      </button>
      {friend && mood && open && <p className="cg-rule">{sentence(friend)} <q>{banter(friend, mood)}</q></p>}
      {onSend && friend && <button data-action="cg-send-old" onClick={onSend}>Send {friend.name} to the meadow</button>}
    </div>
  );
}
