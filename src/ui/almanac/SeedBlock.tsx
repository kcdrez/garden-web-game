import { Fragment } from 'react';
import { IconText } from '../common/IconText';
import type { SeedLines } from './seedLines';

/** A seed a level opens (j2): its name, then `Plant`, `Get` and a fruit's `Regrow`, one line each. Heard as one sentence. */
export const SeedBlock = ({ seed }: { seed: SeedLines }) => (
  <span className="study-seed" data-role="study-seed">
    <span className="sr-only">{seed.spoken}</span>
    <span className="study-seed-name" aria-hidden="true"><IconText text={seed.name} /></span>
    <SeedLine label="Plant" text={seed.plant} />
    <SeedLine label="Get" text={seed.get} />
    {seed.regrow && <SeedLine label="Regrow" text={seed.regrow} />}
  </span>
);

/** `Plant −95 🪙 −30 💧`: the label word, then the seed card's numbers, each tag kept whole (J1). */
const SeedLine = ({ label, text }: { label: string; text: string[] }) => (
  <span className="study-seed-line" aria-hidden="true">
    <b>{label}</b>{text.map((tag, i) => <Fragment key={i}> <span className="nums"><IconText text={tag} /></span></Fragment>)}
  </span>
);
