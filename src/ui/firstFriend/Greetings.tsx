import type { PlotHatch } from '../../game/seedlings';
import type { GameState } from '../../game/state';
import { MotherFace } from '../mothers/MotherFace';
import { greetingText } from '../../game/elderVoice';

/** The parents greet their named child (S3): one line for an elder's own seed, two for a cross; each by their face. */
export function Greetings({ s, hatch, child }: { s: GameState; hatch: PlotHatch; child: string }) {
  const parents = [...new Set(hatch.parents)].flatMap((i) => (s.mothers?.[i] ? [s.mothers[i]] : []));
  return (
    <div className="details-box" data-role="greetings">
      {parents.map((m) => (
        <p key={m.name} className="details-row greeting">
          <MotherFace m={m} /><span><strong>{m.name}:</strong> {`“${greetingText(m.name, m.personality, child)}”`}</span>
        </p>
      ))}
    </div>
  );
}
