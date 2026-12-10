import type { GameState } from '../../game/state';
import type { Actions } from '../actions/types';
import { LinkedLine } from '../common/LinkedLine';
import type { Place } from '../uiState';
import { placeAbout } from './aboutLines';

type PlaceAboutProps = { place: Place; s: GameState; actions: Pick<Actions, 'goTo'> };

/** A place's about line (D139): one muted sentence, what the place is for; none for Seeds. */
export function PlaceAbout({ place, s, actions }: PlaceAboutProps) {
  const about = placeAbout(place, s);
  if (!about) return null;
  return <p className="place-about muted"><LinkedLine text={about} actions={actions} /></p>;
}
