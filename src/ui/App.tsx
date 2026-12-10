import { useEffect, useState } from 'react';
import type { BPlusPace } from '../game/content';
import { loadPace, loadPlace, savePace } from '../storage';
import { Panels } from './panels/Panels';
import { Scene } from './Scene';
import type { ActionContext, Actions } from './actions/types';
import { friendActions } from './actions/friendActions';
import { gardenActions } from './actions/gardenActions';
import { motherActions } from './actions/motherActions';
import { panelActions } from './actions/panelActions';
import { potActions } from './actions/potActions';
import { loosePotActions } from './actions/loosePotActions';
import { detailsActions } from './actions/detailsActions';
import { nameActions } from './actions/nameActions';
import { builderActions } from './actions/builderActions';
import { linkActions } from './actions/linkActions';
import { voiceActions } from './actions/voiceActions';
import { startingUi, type UiState } from './uiState';
import { isDesktop } from './common/useMediaQuery';
import { startPlace } from './panels/seedsPlace';
import { usePlaceForWidth } from './panels/usePlaceForWidth';
import { DevPanel } from './dev/DevPanel';
import { BuilderChip } from './header/BuilderChip';
import { GardenName } from './header/GardenName';
import { ResourceBar } from './header/ResourceBar';
import { useWellSplash } from './header/useWellSplash';
import { Callout } from './callout/Callout';
import { useNudge } from './callout/useNudge';
import { Toast } from './Toast';
import { useGame } from './useGame';
import { useToast } from './useToast';

export function App() {
  const { toast, say, sayUndo, dismiss } = useToast();
  const { game, s, now, apply, mark, give, reset, tick } = useGame(say, sayUndo);
  const nudge = useNudge();
  const [ui, setUi] = useState<UiState>(() => startingUi(startPlace(isDesktop(), loadPlace())));
  // B+ timer divisors (dev). Later B+ rules take this as an argument, like `now`.
  const [pace, setPace] = useState<BPlusPace>(loadPace);
  const patchUi = (p: Partial<UiState>) => setUi((u) => ({ ...u, ...p }));
  usePlaceForWidth(ui.place, patchUi);

  // The clock: computed state is redrawn once a second (React only touches what changed).
  useEffect(() => {
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, []);

  const splash = useWellSplash(s, now, say);

  const ctx: ActionContext = {
    game, ui, pace, apply, mark, patchUi, nudge: nudge.nudge, explain: nudge.explain, pulse: nudge.pulseResource,
  };
  const actions: Actions = {
    ...gardenActions(ctx), ...potActions(ctx), ...loosePotActions(ctx), ...friendActions(ctx), ...motherActions(ctx),
    ...panelActions(ctx), ...detailsActions(ctx), ...nameActions(ctx), ...builderActions(ctx), ...linkActions(ctx),
    ...voiceActions(ctx),
  };

  const changePace = (p: BPlusPace) => {
    setPace(p);
    savePace(p);
  };
  const startOver = () => {
    reset();
    splash.forget();
    patchUi({ selectedSeed: 'radish', selectedLine: null, selectedPot: null, selected: null });
    say('Fresh garden!');
  };

  return (
    <>
      <header className="top">
        <GardenName name={s.gardenName} actions={actions} />
        <ResourceBar s={s} now={now} splashing={splash.splashing} pulse={nudge.pulse} onExplain={nudge.explain} actions={actions} />
        <BuilderChip s={s} now={now} actions={actions} />
      </header>

      <main>
        <Scene s={s} now={now} ui={ui} actions={actions} />
        <Panels s={s} now={now} ui={ui} actions={actions} />
      </main>

      <DevPanel pace={pace} onPace={changePace} onGive={give} onReset={startOver} onClock={tick} />
      <Toast toast={toast} onDismiss={dismiss} />
      <Callout shown={nudge.shown} onClose={nudge.hide} onHold={nudge.hold} />
    </>
  );
}
