import { Fragment } from 'react';
import { RESEARCH, researchTitle, type ResearchId } from '../../game/content';
import { ChapterMark } from './ChapterMark';
import { IconText } from './IconText';

/** One Almanac level, or either of a few (`Soil 1 or Water 1`, j1). */
export type Levels = ResearchId | readonly ResearchId[];

const levelList = (level?: Levels): readonly ResearchId[] => (level === undefined ? [] : typeof level === 'string' ? [level] : level);

/** A line ending in an Almanac level (`Studying (💧) Water 1`), or in either of a few: its words, then each level with its chapter mark (spec §2). */
export const LevelText = ({ text, level }: { text: string; level?: Levels }) => (
  <>
    <IconText text={level ? `${text} ` : text} />
    {levelList(level).map((id, i) => (
      <Fragment key={id}>{i > 0 && ' or '}<ChapterMark chapter={RESEARCH[id].chapter} />{researchTitle(id)}</Fragment>
    ))}
  </>
);

/** The same line as plain words, for screen readers and keys: `Studying Water 1`. */
export const levelWords = (text: string, level?: Levels): string =>
  (level ? `${text} ${levelList(level).map(researchTitle).join(' or ')}` : text);
