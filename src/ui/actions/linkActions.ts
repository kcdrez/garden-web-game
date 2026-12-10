import { showPlace } from './panelActions';
import type { ActionContext, LinkActions } from './types';

/** Links in plain text and callout shortcuts (#51, D40): each goes where its name points, in one tap. */
export function linkActions({ patchUi }: ActionContext): LinkActions {
  return {
    goTo: (target) => showPlace(patchUi, target.place),
  };
}
