import type { GameState } from '../../game/state';
import type { Actions } from '../actions/types';
import { MotherFace } from '../mothers/MotherFace';
import { GuideClose } from '../voice/GuideClose';
import { quoted, saysText } from '../voice/labels';
import { huffText } from './labels';

/** A spicy friend's huff after a day away (H1), above the gardener's word, until closed. One line that ends warm. */
export function HuffNote({ s, actions }: { s: GameState; actions: Actions }) {
  const huff = s.huff;
  const m = huff && !huff.closed ? s.mothers?.[huff.mother] : undefined;
  if (!huff || !m) return null;
  const line = huffText(huff.line);
  return (
    <div className="meadow-note friend" data-role="huff">
      <span className="voice-toast-face" aria-hidden="true"><MotherFace m={m} /></span>
      <p className="voice-toast-text">
        <span className="voice-toast-line" aria-hidden="true">{quoted(line)}</span>
        <span className="sr-only">{saysText(m.name, line)}</span>
      </p>
      <GuideClose onClose={actions.closeHuff} />
    </div>
  );
}
