// Dev actions that replace the whole garden (Reset, Jump to): the dev panel's dialog asked first.

import type { BPlusPace } from '../../game/content';
import type { GameState } from '../../game/state';
import type { UiState } from '../uiState';
import type { Say } from '../useToast';
import { buildPreset, type Preset } from './presets';

type DevContext = {
  pace: BPlusPace;
  reset(): void;
  replace(build: (now: number) => GameState): void;
  patchUi(p: Partial<UiState>): void;
  say: Say;
  /** The well's splash forgets the old garden's water (the new water isn't a batch). */
  forgetSplash(): void;
};

export function devActions({ pace, reset, replace, patchUi, say, forgetSplash }: DevContext) {
  /** The UI lets go of the old garden's picks. */
  const freshUi = (message: string) => {
    forgetSplash();
    patchUi({ selectedSeed: 'radish', selectedLine: null, lastHerb: null, selected: null });
    say(message);
  };
  return {
    startOver: () => {
      reset();
      freshUi('Fresh garden!');
    },
    // A preset that no longer fits the rules says which step refused, and the save stays as it was.
    jumpTo: (preset: Preset) => {
      try {
        replace((now) => buildPreset(preset, now, pace));
      } catch (e) {
        return say(`${preset.label}: ${(e as Error).message}`, 'error');
      }
      freshUi(`Jumped to ${preset.label}.`);
    },
  };
}
