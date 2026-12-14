import { TOOLS, WANT_WORD, cellKind, plantAt, type Spot, type Tool, type WantKind, type PlantId } from './walkTendWorld';

export type Wants = Record<PlantId, WantKind | null>;
export type Arrival = { tool: Tool | null; wants: Wants; note: string; tended: PlantId | null };

/** What happens when the gardener arrives at a cell holding `tool`. Pure; the hook owns the clock. */
export function arrive(spot: Spot, tool: Tool | null, wants: Wants): Arrival {
  const kind = cellKind(spot);
  if (kind === 'well') return { tool: 'can', wants, tended: null, note: tool && tool !== 'can' ? 'Put the bee box back, took the water can.' : 'Filled the water can.' };
  if (kind === 'shed') return { tool: 'box', wants, tended: null, note: tool && tool !== 'box' ? 'Put the water can back, took a bee box.' : 'Took a bee box.' };
  const plant = plantAt(spot);
  if (!plant) return { tool, wants, tended: null, note: '' };
  const want = wants[plant.id];
  if (!want) return { tool, wants, tended: null, note: `${plant.name} is fine for now.` };
  if (!tool || TOOLS[tool].answers !== want) return { tool, wants, tended: null, note: `${plant.name} ${WANT_WORD[want]}. You need the ${want === 'dew' ? 'water can' : 'bee box'}.` };
  return { tool: null, wants: { ...wants, [plant.id]: null }, tended: plant.id, note: `${plant.name} is happy.` };
}
