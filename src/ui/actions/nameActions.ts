import { renameGarden } from '../../game/names';
import type { ActionContext, NameActions } from './types';

export function nameActions({ apply }: ActionContext): NameActions {
  return {
    renameGarden: (name) => apply((g) => renameGarden(g, name), ''),
  };
}
