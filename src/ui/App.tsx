import { useEffect, useState } from 'react';
import type { BPlusPace } from '../game/content';
import { loadBook, loadPace, loadPlace, savePace } from '../storage';
import { Rooms } from './Rooms';
import { TabBar } from './panels/TabBar';
import type { ActionContext, Actions } from './actions/types';
import { friendActions } from './actions/friendActions';
import { gardenActions } from './actions/gardenActions';
import { motherActions } from './actions/motherActions';
import { openPlace, panelActions } from './actions/panelActions';
import { potActions } from './actions/potActions';
import { potModeActions } from './actions/potModeActions';
import { loosePotActions } from './actions/loosePotActions';
import { detailsActions } from './actions/detailsActions';
import { nameActions } from './actions/nameActions';
import { builderActions } from './actions/builderActions';
import { linkActions } from './actions/linkActions';
import { voiceActions } from './actions/voiceActions';
import { beeActions } from './actions/beeActions';
import { pairingActions } from './actions/pairingActions';
import { firstFriendActions } from './actions/firstFriendActions';
import { cradleActions } from './actions/cradleActions';
import { useReturns } from './firstFriend/useReturns';
import { blockedActions } from './actions/blockedActions';
import { patched, startingUi, type UiState } from './uiState';
import { arrivalBook } from './almanac/openBook';
import { DESKTOP, isDesktop, useMediaQuery } from './common/useMediaQuery';
import { startPlace } from './panels/seedsPlace';
import { linkedPlace, usePlaceHash } from './panels/usePlaceHash';
import { DevPanel } from './dev/DevPanel';
import { devActions } from './dev/devActions';
import { BuilderChip } from './header/BuilderChip';
import { ResearcherChip } from './header/ResearcherChip';
import { GardenName } from './header/GardenName';
import { playedFor } from '../game/playTime';
import { MeadowChips } from './header/MeadowChips';
import { ResourceBar } from './header/ResourceBar';
import { useWellSplash } from './header/useWellSplash';
import { useTopBarHeight } from './header/useTopBarHeight';
import { Callout } from './callout/Callout';
import { useNudge } from './callout/useNudge';
import { Toast } from './Toast';
import { useGame } from './useGame';
import { useLearnedToast } from './garden/useLearnedToast';
import { useHatchToast } from './pairing/useHatchToast';
import { useUnlockToast } from './useUnlockToast';
import { useBloomPrompt } from './cradle/useBloomPrompt';
import { useToast } from './useToast';
import { buildPace, DEV_TOOLS, HOME_PLACE, ONE_PLACE, SHOWS, visiblePlace } from '../mode';


export function App() {
  const { toast, say, sayUndo, dismiss } = useToast();
  const { game, s, now, apply, mark, give, edit, reset, replace, tick } = useGame(say, sayUndo);
  const nudge = useNudge();
  // Desktop opens on Seeds (D47), unless the shop is hidden (D211): then like a phone, on the Meadow.
  const opensOnSeeds = isDesktop() && SHOWS.shop;
  const [ui, setUi] = useState<UiState>(() =>
    startingUi(startPlace(opensOnSeeds, visiblePlace(linkedPlace()), visiblePlace(loadPlace()) ?? HOME_PLACE), arrivalBook(s, now, loadBook())));
  // B+ timer divisors (dev). Later B+ rules take this as an argument, like `now`.
  const [pace, setPace] = useState<BPlusPace>(() => buildPace(loadPace()));
  const patchUi = (p: Partial<UiState>) => setUi((u) => patched(u, p));
  const desktop = useMediaQuery(DESKTOP);
  const topBar = useTopBarHeight();
  usePlaceHash(ui.place, (place) => openPlace({ game, ui, patchUi }, place));

  // The clock: computed state is redrawn once a second (React only touches what changed).
  useEffect(() => {
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, []);

  const splash = useWellSplash(s, now, say);
  useLearnedToast(game, s, say);
  useHatchToast(game, s, say);
  useUnlockToast(game, s, say);
  useBloomPrompt(game, s, patchUi);
  useReturns(now, mark);

  const ctx: ActionContext = {
    game, ui, pace, apply, mark, patchUi, nudge: nudge.nudge, block: nudge.block, explain: nudge.explain, pulse: nudge.pulseResource,
  };
  const actions: Actions = {
    ...gardenActions(ctx), ...potActions(ctx), ...potModeActions(ctx), ...loosePotActions(ctx), ...friendActions(ctx), ...motherActions(ctx),
    ...panelActions(ctx), ...detailsActions(ctx), ...nameActions(ctx), ...builderActions(ctx), ...linkActions(ctx),
    ...voiceActions(ctx), ...pairingActions(ctx), ...beeActions(ctx), ...firstFriendActions(ctx), ...cradleActions(ctx), ...blockedActions(ctx),
  };

  const changePace = (p: BPlusPace) => {
    setPace(p);
    savePace(p);
  };
  const dev = devActions({ pace, reset, replace, edit, patchUi, say, forgetSplash: splash.forget });

  return (
    <>
      <header className="top" ref={topBar}>
        <GardenName name={s.gardenName} actions={actions} />
        {ONE_PLACE && <MeadowChips s={s} guestBook={ui.guestBook} actions={actions} onExplain={nudge.explain} />}
        <ResourceBar s={s} now={now} splashing={splash.splashing} pulse={nudge.pulse} onExplain={nudge.explain} actions={actions} />
        <div className="helpers">
          <ResearcherChip s={s} now={now} actions={actions} />
          {SHOWS.coins && <BuilderChip s={s} now={now} actions={actions} />}
        </div>
      </header>

      <Rooms s={s} now={now} pace={pace} ui={ui} actions={actions} desktop={desktop} toastUp={!!toast && !toast.closed} />
      {!desktop && !ONE_PLACE && <TabBar s={s} now={now} ui={ui} actions={actions} />}

      {!DEV_TOOLS && <p className="play-timer" aria-hidden="true">Playing for {playedFor(s, now)}</p>}
      {DEV_TOOLS && (
        <DevPanel pace={pace} research={s.research} onPace={changePace} onGive={give} onLearn={dev.learn} onReset={dev.startOver}
          onJump={dev.jumpTo} meadow={dev.meadow} onClock={tick} />
      )}
      <Toast toast={toast} onDismiss={dismiss} />
      <Callout shown={nudge.shown} onClose={nudge.hide} onHold={nudge.hold} />
    </>
  );
}
