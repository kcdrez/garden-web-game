import { elderSeedBlock, offeredElders } from '../../game/elderSeeds';
import type { GameState } from '../../game/state';
import { NURSERY } from '../../mode';
import type { Actions } from '../actions/types';
import { BlockedButton } from '../common/BlockedButton';
import { LeadIcon } from '../common/LeadIcon';
import { POLLINATE_ICON } from '../pairing/labels';
import { OWN_SEED_SUBLINE, takeSeedText } from './labels';

type ElderSeedButtonProps = { s: GameState; index: number; now: number; actions: Actions };

/**
 * `🐝 Take Bramble's seed` · `Their own seed` (it opens at once, D263) in an elder's details while the gardener offers it (the first
 * choice). Blocked, the subline says why (every nursery spot busy, a bee already at them).
 */
export function ElderSeedButton({ s, index, now, actions }: ElderSeedButtonProps) {
  if (!offeredElders(s).includes(index)) return null;
  const block = elderSeedBlock(s, index, now, NURSERY);
  const m = s.mothers![index];
  const subline = block ?? OWN_SEED_SUBLINE;
  return (
    <BlockedButton className="primary friend wide lead" data-action="take-elder-seed" data-mother={index} blocked={block === null ? null : {}}
      onBlocked={actions.blockedTap} onClick={() => actions.takeElderSeed(index)}>
      <LeadIcon>{POLLINATE_ICON}</LeadIcon><span>{takeSeedText(m.name)}</span><small>{subline}</small>
    </BlockedButton>
  );
}
