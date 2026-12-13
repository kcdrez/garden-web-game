import { biteBlock, biteSavesMs } from '../../game/bite';
import { hasGiver } from '../../game/dew';
import { plantedIn, sproutAt } from '../../game/cradle';
import { drinksOf, leftPests } from '../../game/pests';
import { isBloomed, isRaised, raiseNow } from '../../game/raising';
import { moveBlock } from '../../game/moveToGarden';
import { canLean, lovesNow } from '../../game/stageMoments';
import { helperBusyMs, isFirstPest, pestNow } from '../../game/tending';
import type { GameState } from '../../game/state';
import { friendOrder, friendVoice } from '../../game/voice';
import { DetailsHead } from '../details/DetailsHead';
import { Greetings } from '../firstFriend/Greetings';
import type { Actions } from '../actions/types';
import { RaiseStep } from '../firstFriend/RaiseStep';
import { CarriesLine } from '../friends/CarriesLine';
import { KindLine } from '../friends/KindLine';
import { friendArtStage } from '../friends/labels';
import { LookLine } from '../friends/LookLine';
import { TraitLines } from '../friends/TraitLines';
import { PlantFace } from '../PlantFace';
import { BiteButton } from './BiteButton';
import { LeanAsk } from './LeanAsk';
import { MoveButton } from './MoveButton';
import { PestAsk } from './PestAsk';
import { VoiceLine } from '../voice/VoiceLine';

type RaiseCardProps = { s: GameState; spot: number; now: number; actions: Actions };

/**
 * A friend growing in their place (R2, D225): their name and look, their latest line, the parents' greeting, and their
 * stage (D263; they bloom on their own, #108), the leaves' question while it's open and what they've shown (batch 2).
 */
export function RaiseCard({ s, spot, now, actions }: RaiseCardProps) {
  const cell = plantedIn(s, spot)!;
  if (!isRaised(cell)) return null;
  const friend = cell.friend;
  const { plant, colour, pattern, copies } = cell.seedling;
  const bloomed = isBloomed(cell, now);
  const pest = bloomed ? undefined : pestNow(cell, now);
  const pests = friend.raise.pests ?? [];
  return (
    <>
      <DetailsHead tone="friend" title={friend.name} sub={<KindLine personality={friend.personality} plant={plant} />}
        lines={<><LookLine plant={plant} colour={colour} pattern={pattern} /><CarriesLine copies={copies} /></>}
        face={<PlantFace plant={plant} colour={colour} pattern={pattern} stage={bloomed ? 'grown' : friendArtStage(friend)} />} />
      <div className="details-body">
        <VoiceLine name={friend.name} personality={friend.personality} event={friendVoice(cell.seedling, friend, now)} fresh={false} order={friendOrder(s, friend)} />
        <Greetings s={s} hatch={cell.seedling} child={friend.name} />
        {bloomed
          ? <MoveButton block={moveBlock(s, spot, now)} onMove={() => actions.moveToGarden(spot, friend.name)} />
          : <RaiseStep stage={raiseNow(cell, now)} />}
        {!bloomed && canLean(s, spot, now) && <LeanAsk onLean={(lean) => actions.leanToward(spot, lean)} />}
        {pest && <PestAsk kind={pest.kind} seen={!!pest.seen} ignored={!!pest.ignored} first={isFirstPest(s, spot)} helperBusyMs={helperBusyMs(s, now)} onSee={() => actions.seePest(spot, now)} onIgnore={() => actions.ignorePest(spot, now)} onTend={() => actions.tendPest(spot, pest.kind)} />}
        {!bloomed && hasGiver(s, 'dew') && <BiteButton savesMs={biteSavesMs(cell, now)} block={biteBlock(s, cell, now)} onBite={() => actions.takeBite(spot, friend.name)} />}
        <TraitLines lean={friend.raise.lean} loves={lovesNow(s, spot, now)} drinks={drinksOf(pests)} marks={leftPests(cell.stages, sproutAt(cell), pests, now)} />
      </div>
    </>
  );
}
