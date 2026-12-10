// The derived words the Hive panel shows. (The Almanac's live in `src/ui/almanac/`.)

import { HIVE, PLANTS } from '../../game/content';

/** What screen readers hear when the first bloom opens the Hive (D65): `A bee found your sunflower. The Hive can be built now.` */
export const HIVE_OPEN_NEWS = `A bee found your ${PLANTS[HIVE.opensWithBloom].name.toLowerCase()}. The Hive can be built now.`;
