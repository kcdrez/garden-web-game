import { plantedIn } from '../../game/cradle';
import { isRaised, raiseNow } from '../../game/raising';
import type { GameState } from '../../game/state';
import { friendVoice } from '../../game/voice';
import { DetailsHead } from '../details/DetailsHead';
import { Greetings } from '../firstFriend/Greetings';
import { RaiseStep } from '../firstFriend/RaiseStep';
import { CarriesLine } from '../friends/CarriesLine';
import { KindLine } from '../friends/KindLine';
import { friendArtStage } from '../friends/labels';
import { LookLine } from '../friends/LookLine';
import { PlantFace } from '../PlantFace';
import { VoiceLine } from '../voice/VoiceLine';

type RaiseCardProps = { s: GameState; spot: number; now: number };

/**
 * A friend growing in their place (R2, D225): their name and look, their latest line, the parents' greeting, and their
 * stage (D263; they bloom on their own, #108).
 */
export function RaiseCard({ s, spot, now }: RaiseCardProps) {
  const cell = plantedIn(s, spot)!;
  if (!isRaised(cell)) return null;
  const friend = cell.friend;
  const { plant, colour, pattern, copies } = cell.seedling;
  return (
    <>
      <DetailsHead tone="friend" title={friend.name} sub={<KindLine personality={friend.personality} plant={plant} />}
        lines={<><LookLine plant={plant} colour={colour} pattern={pattern} /><CarriesLine copies={copies} /></>}
        face={<PlantFace plant={plant} colour={colour} pattern={pattern} stage={friendArtStage(friend)} />} />
      <div className="details-body">
        <VoiceLine name={friend.name} personality={friend.personality} event={friendVoice(cell.seedling, friend, now)} fresh={false} />
        <Greetings s={s} hatch={cell.seedling} />
        <RaiseStep stage={raiseNow(cell, now)} />
      </div>
    </>
  );
}
