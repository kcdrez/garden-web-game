import { hearFriend, hearMother } from '../../game/voice';
import type { ActionContext, VoiceActions } from './types';

/** Lines the player has seen (D50): saved quietly, so they don't toast or end an Undo. */
export function voiceActions({ mark }: ActionContext): VoiceActions {
  return {
    hearFriend: (plot, at) => mark((g) => hearFriend(g, plot, at)),
    hearMother: (index, at) => mark((g) => hearMother(g, index, at)),
  };
}
