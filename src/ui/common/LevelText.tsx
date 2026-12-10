import { RESEARCH, researchTitle, type ResearchId } from '../../game/content';
import { ChapterMark } from './ChapterMark';
import { IconText } from './IconText';

/** A line ending in an Almanac level (`Studying (💧) Water 1`): its words, then the level with its chapter mark (spec §2). */
export const LevelText = ({ text, level }: { text: string; level?: ResearchId }) => (
  <>
    <IconText text={level ? `${text} ` : text} />
    {level && <><ChapterMark chapter={RESEARCH[level].chapter} />{researchTitle(level)}</>}
  </>
);

/** The same line as plain words, for screen readers and keys: `Studying Water 1`. */
export const levelWords = (text: string, level?: ResearchId): string => (level ? `${text} ${researchTitle(level)}` : text);
