import * as Popover from '@radix-ui/react-popover';
import { researchName } from '../../game/content';
import { DetailsPopover } from '../details/DetailsPopover';
import { isSelected } from '../uiState';
import type { ViewProps } from '../viewProps';
import { LockedLandDetails } from './LockedLandDetails';
import { lockedLandLabel, meadowArea } from './labels';
import { IconText } from '../common/IconText';

/** The level that opens the fenced land. */
const OPENS_WITH = 'soil2';

/**
 * The land 🌱 Soil 2 opens: one fenced meadow with one sign over its columns (R2). A tap opens its
 * details like any tile on the bed (D41), pointing at the sign.
 */
export function Meadow({ s, now, ui, actions }: ViewProps) {
  const open = isSelected(ui, 'land', 0);
  const land = (
    <button className={`meadow${open ? ' selected' : ''}`} style={meadowArea()} data-action="locked-land" aria-label={lockedLandLabel(OPENS_WITH)}>
      <span className="meadow-icon" aria-hidden="true">🔒</span>
      <Popover.Anchor asChild>
        <span className="tag dash" aria-hidden="true"><IconText text={researchName(OPENS_WITH)} /></span>
      </Popover.Anchor>
    </button>
  );
  return (
    <DetailsPopover open={open} onOpenChange={(o) => actions.showDetails('land', 0, o)} trigger={land}>
      <LockedLandDetails s={s} now={now} actions={actions} research={OPENS_WITH} />
    </DetailsPopover>
  );
}
