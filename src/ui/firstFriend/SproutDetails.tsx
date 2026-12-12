import type { Seedling } from '../../game/hatch';
import type { GameState } from '../../game/state';
import { keptCount, voiceText } from '../../game/voice';
import { VOICE_LINES } from '../../mode';
import { DetailsHead } from '../details/DetailsHead';
import { KindLine } from '../friends/KindLine';
import { LookLine } from '../friends/LookLine';
import { CarriesLine } from '../friends/CarriesLine';
import { NameFriendStep } from '../garden/NameFriendStep';
import { PlantFace } from '../PlantFace';
import { quoted, saysText } from '../voice/labels';
import { VoiceBubble } from '../voice/VoiceBubble';
import { sproutTitle } from './labels';

type SproutDetailsProps = { s: GameState; seedling: Seedling; onName(name: string): void; onCancel(): void };

/**
 * The sprout's first words (S2), on their place's card in the row: their voice shows for the first time (the kind line
 * names it), their line in their voice, then the name prompt. Cancel closes the card; the sprout waits.
 */
export function SproutDetails({ s, seedling, onName, onCancel }: SproutDetailsProps) {
  const { plant, colour, pattern, copies, personality } = seedling;
  const line = voiceText('sprouted', personality, plant, VOICE_LINES, keptCount(s, personality));
  return (
    <>
      <DetailsHead tone="friend" title={sproutTitle(plant)} sub={<KindLine personality={personality} plant={plant} />}
        lines={<><LookLine plant={plant} colour={colour} pattern={pattern} /><CarriesLine copies={copies} /></>}
        face={<PlantFace plant={plant} colour={colour} pattern={pattern} stage="sprout" />} />
      <div className="details-body">
        <div className="voice-lines" role="status" data-role="voice">
          <VoiceBubble line="sprouted" arrive text={quoted(line)} said={saysText(sproutTitle(plant), line)} />
        </div>
        <NameFriendStep s={s} onStay={onName} onCancel={onCancel} />
      </div>
    </>
  );
}
