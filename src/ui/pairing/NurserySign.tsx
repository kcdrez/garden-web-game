import { NURSERY_SIGN } from './labels';

/**
 * The Nursery's sign (D149, style guide §4 "Nursery sign"): `🌱 Nursery`, on the busy clearing's top-left and as the
 * seedling card's eyebrow. Hidden from screen readers: the clearing's label already starts `Nursery: `.
 */
export const NurserySign = () => <span className="nursery-sign" aria-hidden="true">{NURSERY_SIGN}</span>;
