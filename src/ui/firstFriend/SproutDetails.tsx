import type { GameState } from '../../game/state';
import { VOICE_LINES } from '../../mode';
import type { Actions } from '../actions/types';
import { DetailsHead } from '../details/DetailsHead';
import { KindLine } from '../friends/KindLine';
import { LookLine } from '../friends/LookLine';
import { CarriesLine } from '../friends/CarriesLine';
import { NameFriendStep } from '../garden/NameFriendStep';
import { PlantFace } from '../PlantFace';
import { quoted, saysText } from '../voice/labels';
import { VoiceBubble } from '../voice/VoiceBubble';
import { sproutTitle } from './labels';

/**
 * The sprout's first words (S2): their voice shows for the first time (the kind line names it), their line in their
 * voice, then the name prompt. Cancel closes the details; the sprout waits.
 */
export function SproutDetails({ s, actions, index }: { s: GameState; actions: Actions; index: number }) {
  const plot = s.plots[index];
  if (!plot?.hatch) return null;
  const { personality } = plot.hatch;
  const line = VOICE_LINES.sprouted[personality];
  return (
    <>
      <DetailsHead tone="friend" title={sproutTitle(plot.plant)} sub={<KindLine personality={personality} plant={plot.plant} />}
        lines={<><LookLine plant={plot.plant} colour={plot.colour} pattern={plot.pattern} /><CarriesLine copies={plot.copies} /></>}
        face={<PlantFace plant={plot.plant} colour={plot.colour} pattern={plot.pattern} stage="sprout" />} />
      <div className="details-body">
        <div className="voice-lines" role="status" data-role="voice">
          <VoiceBubble line="sprouted" arrive text={quoted(line)} said={saysText(sproutTitle(plot.plant), line)} />
        </div>
        <NameFriendStep s={s} onStay={(name) => actions.nameSprout(index, name)} onCancel={() => actions.showDetails('plot', index, false)} />
      </div>
    </>
  );
}
