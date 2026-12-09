import { renameFriend } from '../../game/friends';
import { renameMother } from '../../game/mothers';
import { renameGarden } from '../../game/names';
import type { ActionContext, NameActions } from './types';

export function nameActions({ apply }: ActionContext): NameActions {
  return {
    renameGarden: (name) => apply((g) => renameGarden(g, name), ''),
    renameFriend: (plot, name) => apply((g) => renameFriend(g, plot, name), ''),
    renameMother: (index, name) => apply((g) => renameMother(g, index, name), ''),
  };
}
