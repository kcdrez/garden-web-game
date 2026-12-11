import { friendStage, type Friend, type FriendStage } from '../../game/friends';
import { raiseStage } from '../../game/raising';
import { giftDetails } from '../../game/gifts';
import type { Plot } from '../../game/growth';
import { wateringOpen } from '../../game/petals';
import type { GameState } from '../../game/state';
import { firstOfPersonality, friendVoice } from '../../game/voice';
import type { Actions } from '../actions/types';
import { MoreInfo } from '../common/MoreInfo';
import { DetailsHead } from '../details/DetailsHead';
import { PlantFace } from '../PlantFace';
import { useFreshLine } from '../voice/useFreshLine';
import { VoiceLine } from '../voice/VoiceLine';
import { CareBox } from './CareBox';
import { FriendGift } from './FriendGift';
import { GiftDetailsView } from './GiftDetailsView';
import { KindLine } from './KindLine';
import { LineageLines } from './LineageLines';
import { LookLine } from './LookLine';
import { CarriesLine } from './CarriesLine';
import { lineParentName, personalityNote, SEEDS_LATER, WATERING_INFO } from './labels';
import { PerkLine } from './PerkLine';
import { NextStage } from './NextStage';
import { NextStep } from './NextStep';
import { IconText } from '../common/IconText';
import { SHOWS } from '../../mode';
import { Greetings } from '../firstFriend/Greetings';
import { RaiseStep } from '../firstFriend/RaiseStep';
import { friendArtStage } from './labels';

type FriendDetailsProps = { s: GameState; now: number; actions: Actions; index: number };

/** A kept plant's details (popover beside their plot), if there's one on this plot. */
export function FriendDetails(props: FriendDetailsProps) {
  const plot = props.s.plots[props.index];
  return plot?.friend ? <KeptPlantDetails {...props} plot={plot} friend={plot.friend} /> : null;
}

/**
 * ✏️ their name and who they are, their voice (D50), next step or stage, gift, Care, and More info.
 * The first time you meet a personality, its word wears `New` while their first meeting shows.
 */
function KeptPlantDetails({ s, now, actions, index, plot, friend }: FriendDetailsProps & { plot: Plot; friend: Friend }) {
  const stage = friendStage(plot, friend, now);
  const voice = friendVoice(plot, friend, now);
  const fresh = useFreshLine(voice, friend.heard, (at) => actions.hearFriend(index, at));
  const meeting = fresh && voice.moment === 'named' && firstOfPersonality(s, friend);
  const her = { s, now, actions, index };
  const kind = { personality: friend.personality, plant: plot.plant, like: lineParentName(s, plot) };
  const looks = (
    <><LookLine plant={plot.plant} colour={plot.colour} pattern={plot.pattern} /><CarriesLine copies={plot.copies} />
      <LineageLines s={s} parents={plot.hatch?.parents} /></>
  );
  const face = <PlantFace plant={plot.plant} colour={plot.colour} pattern={plot.pattern} stage={friendArtStage(friend, now)} />;
  return (
    <>
      <DetailsHead tone="friend" title={friend.name} sub={<KindLine {...kind} fresh={meeting} />} lines={looks}
        note={personalityNote(friend.personality, SHOWS.gifts)} face={face}
        rename={{ onRename: (name) => actions.renameFriend(index, name), role: 'rename-friend' }} />
      <div className="details-body">
        <VoiceLine name={friend.name} personality={friend.personality} event={voice} fresh={fresh} />
        {friend.raise ? <RaisedSteps {...her} plot={plot} friend={friend} /> : <GrownSteps {...her} stage={stage} />}
        {SHOWS.gifts && <FriendGift {...her} friend={friend} />}
        <CareBox {...her} friend={friend} />
        <FriendMoreInfo s={s} friend={friend} />
      </div>
    </>
  );
}

/** A friend being raised (the first-friend slice): the parents' greeting until their leaves, then their next raise step. */
function RaisedSteps({ s, now, actions, index, plot, friend }: FriendDetailsProps & { plot: Plot; friend: Friend }) {
  return (
    <>
      {plot.hatch && raiseStage(friend.raise!, now).kind === 'sprout' && <Greetings s={s} hatch={plot.hatch} />}
      <RaiseStep raise={friend.raise!} now={now} index={index} actions={actions} />
    </>
  );
}

/** A kept plant's next step once they're ready (🌳 Move to the Meadow), and their next stage. */
const GrownSteps = (props: FriendDetailsProps & { stage: FriendStage }) => (
  <>
    {props.stage.kind === 'ready' && <NextStep {...props} />}
    <NextStage stage={props.stage} />
  </>
);

/** More info: the gift's numbers, what watering does (once it's open), their perk, and that their seeds come later (D147 item 1). */
const FriendMoreInfo = ({ s, friend }: { s: GameState; friend: Friend }) => (
  <MoreInfo action="friend-details" role="gift-details">
    {SHOWS.gifts && <GiftDetailsView d={giftDetails(s, friend)} />}
    {wateringOpen(s) && <span><IconText text={WATERING_INFO} /></span>}
    <PerkLine personality={friend.personality} />
    <span className="more-info-later">{SEEDS_LATER}</span>
  </MoreInfo>
);
