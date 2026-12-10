import type { ReactNode } from 'react';
import { PERSONALITIES, PLANTS, type PersonalityId, type PlantId } from '../../game/content';
import { NewMark } from '../common/NewMark';

type KindLineProps = {
  personality: PersonalityId;
  plant: PlantId;
  /** What follows the kind, e.g. ` · Rooted · ☀️ Awake` (a rooted plant). */
  rest?: ReactNode;
  /** The first time you meet this personality: a `New` pill after it (W1). */
  fresh?: boolean;
};

/** Under a kept plant's name (W1): `Generous radish`, the personality word in ink. */
export const KindLine = ({ personality, plant, rest, fresh = false }: KindLineProps) => (
  <>
    <strong className="details-sub-word">{PERSONALITIES[personality].name}</strong> {PLANTS[plant].name.toLowerCase()}{rest}
    {fresh && <NewMark />}
  </>
);
