import type { ReactNode } from 'react';
import { PERSONALITIES, PLANTS, type PersonalityId, type PlantId } from '../../game/content';
import { NewMark } from '../common/NewMark';

type KindLineProps = {
  personality: PersonalityId;
  plant: PlantId;
  /** What follows the kind, e.g. ` · 🌳 Rooted · ☀️ Awake` (a rooted plant). */
  rest?: ReactNode;
  /** The first time you meet this personality: a `New` pill after it (W1). */
  fresh?: boolean;
  /** Grown from a rooted plant's line seed: whose personality it shares (#63), `Generous radish, like Maple`. */
  like?: string;
};

/** Under a kept plant's name (W1): `Generous radish`, the personality word in ink. */
export const KindLine = ({ personality, plant, rest, fresh = false, like }: KindLineProps) => (
  <>
    <strong className="details-sub-word">{PERSONALITIES[personality].name}</strong> {PLANTS[plant].name.toLowerCase()}
    {like && `, like ${like}`}{rest}
    {fresh && <NewMark />}
  </>
);
