import { plantedIn } from '../../game/cradle';
import { raiseStage } from '../../game/raising';
import type { GameState } from '../../game/state';
import { friendVoice } from '../../game/voice';
import type { Actions } from '../actions/types';
import { DetailsHead } from '../details/DetailsHead';
import { Greetings } from '../firstFriend/Greetings';
import { RaiseStep } from '../firstFriend/RaiseStep';
import { CarriesLine } from '../friends/CarriesLine';
import { KindLine } from '../friends/KindLine';
import { friendArtStage } from '../friends/labels';
import { LookLine } from '../friends/LookLine';
import { PlantFace } from '../PlantFace';
import { VoiceLine } from '../voice/VoiceLine';

type RaiseCardProps = { s: GameState; spot: number; now: number; actions: Actions };

/**
 * A friend growing in their place (R2, D225): their name and look, their latest line, the parents' greeting until their
 * leaves come, and their next step (the wait, or 🌸 Bloom).
 */
export function RaiseCard({ s, spot, now, actions }: RaiseCardProps) {
  const cell = plantedIn(s, spot)!;
  const friend = cell.friend!;
  const { plant, colour, pattern, copies } = cell.seedling;
  const sprout = raiseStage(friend.raise!, now).kind === 'sprout';
  return (
    <>
      <DetailsHead tone="friend" title={friend.name} sub={<KindLine personality={friend.personality} plant={plant} />}
        lines={<><LookLine plant={plant} colour={colour} pattern={pattern} /><CarriesLine copies={copies} /></>}
        face={<PlantFace plant={plant} colour={colour} pattern={pattern} stage={friendArtStage(friend, now)} />} />
      <div className="details-body">
        <VoiceLine name={friend.name} personality={friend.personality} event={friendVoice(cell.seedling, friend, now)} fresh={false} />
        {sprout && <Greetings s={s} hatch={cell.seedling} />}
        <RaiseStep raise={friend.raise!} now={now} onBloom={() => actions.bloom(spot)} />
      </div>
    </>
  );
}
