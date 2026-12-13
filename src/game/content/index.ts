// Every number and name here is a placeholder (see design/open-questions.md, P1–P3 and #15).
// Change them freely: nothing else in the code hard-codes these values.
//
// Tuning rules of thumb (2026-12-08):
// - Plants are listed in unlock order. Faster plants earn fewer coins per water, so fast ≠ best.
// - Water is the main limiter: the first session drains one big tank (slow refill).
// - Early seeds are gated by price; a seed you can't fit in the well can't be bought (later tiers).
// - Plot unlocks are the quick early builds (10s, 1m, 3m, ...; D99). Well upgrades keep your
//   water and refill progress; they matter between sessions.

// The tables live in topic files next to this one. This index re-exports them all, so
// `import { … } from './content'` works as before; open the topic file to read or edit one.
//
//   time.ts        Time units (SECOND, MINUTE, HOUR).
//   plants.ts      Plants: PlantId, PlantDef, the PLANTS table, relatives and going-to-seed gifts.
//   garden.ts      The garden itself: well levels and batches, plot unlocks, GARDEN size and name.
//   hive.ts        The Hive and its Boxes upgrade levels.
//   chapters.ts    Research chapters, the HERBS switch and what each build offers.
//   research.ts    Research: bee knobs, research levels and their costs, RESEARCH.
//   session.ts     First-session pieces: NAMES, POT (herb pots), TUTORIAL, START.
//   pace.ts        B+ pace dividers (BPLUS_PACE) and the dev panel choices.
//   looks.ts       Plant colours, colour names and patterns (the Looks slice).
//   personalities.ts Currencies, personalities, voice lines, petals and the CARE switch.
//   friends.ts     Friends, mothers, line seeds and pairing rules.
//   meadow.ts      The Meadow start, raise stages and the two cores (slow and bloom).
//   firstFriend.ts The first-friend slice: offers, raising, the spots moment, gifts and the huff.
//   stageMoments.ts The lean at the leaves and what a friend loves at the bud (B's slice, batch 2).
//   pests.ts       Pests, the helper, their numbers and words (B's slice, batch 3).
//   jars.ts        The jars (dew and nectar): caps, gather amounts and words (D268).
//   table.ts       The nectar table: dish cost, guests and words (D271).
//   openHanded.ts  Open-handed friends (no lean): the smaller bite and Settle later words (D273).
//   unlocks.ts     Build unlock gating: when dew, nectar and the lean ask open.
//   bite.ts        The can: the dew cost and share of a stage's wait it cuts (D268).
//   beeFolk.ts     The bees' names and knacks, quick or steady (D288).
//   errand.ts      The bee's treat errand: cost, times, find odds and words (D296).
//   gardenerFlavour.ts The gardener's flavour lines: words per moment and the sometimes rules (D300).

export { HOUR } from './time';
export * from './plants';
export * from './garden';
export * from './hive';
export * from './chapters';
export * from './research';
export * from './session';
export * from './pace';
export * from './looks';
export * from './personalities';
export * from './friends';
export * from './meadow';
export * from './firstFriend';
export * from './stageMoments';
export * from './pests';
export * from './jars';
export * from './table';
export * from './openHanded';
export * from './unlocks';
export * from './bite';
export * from './beeFolk';
export * from './errand';
export * from './gardenerFlavour';
