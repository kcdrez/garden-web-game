# Realtime Garden Game: Brainstorm Summary

Status: early brainstorm (Dec 7, 2026). These are high-level decisions; details are still open.

## Vision
- Cute, cozy, friendly MMO garden game. Browser first, possibly an app later.
- Real-time timers in the style of OGame: things take real time to grow, build and research, so players come back regularly.
- No raids or punishment. Players return because they look forward to it, not out of fear.

## Daily loop
1. Log in and collect the harvest into a basket
2. Sell the harvest for coins
3. Buy seeds with coins
4. Plant seeds using water
5. Queue builds or research, help neighbors, then log off with timers running

## Resources
| Resource | Source | Spent on |
|---|---|---|
| Water | Well (passive; upgrades raise the rate) | Planting; helping neighbors |
| Honey | Beehives (passive) | Research |
| Wood | Passive grove plus pruning bushes and trees (TBD) | Buildings and upgrades |
| Coins | Selling harvest | Seeds, trading |
| Stone (maybe, later) | Clearing new land | Mid-game buildings |

Rejected ideas: sunlight as a resource (it fits better as a weather or growth modifier). Compost might return as an optional fertilizer.

## Research (takes real time)
- Plant branches: Flowers → Veggies → Fruit bushes → Fruit trees
- Larger or extra plots and new terrain
- Efficiency: water use, growth speed, basket size, honey output
- Systems: seed saving, market perks, late-game automation
- Possibly cosmetic unlocks

## Buildings
- Upgrades take real time
- Queue structure is undecided: one shared queue, separate build and research queues (OGame style), or an unlockable second slot
- Planting plots run independently of the build and research queues

## Multiplayer: Neighborhoods
- Players live in a neighborhood. They can visit, see what others are growing and their cosmetics, and trade.
- **Assignment and moving:** new players are placed in a random neighborhood. The first move is free; later moves cost something. There may be one free move a week on a cooldown.
- **Helping:** spend your own water to speed up a neighbor's crop. Rewards: a chance at a seed from their crop, honey, and possibly friendship points or thank-you cosmetics.
- **Hybrids are social-only.** They come only from interacting with neighbors (for example pollination or helping), to push engagement.
  - Make them rewarding, not required: solo play still works.
  - Both players should get a chance at the hybrid.
  - An NPC neighbor guides the first hybrid.
  - A hybrid recipe book serves as a long-term collection goal.
- Other ideas: a community garden or shared goals, seasonal festivals, friendly contests, notes or gifts, a trade board.

## Endgame (ideas)
- **Top-tier plants:** golden and rainbow plants. Legendary multi-step hybrids that need several neighbors and rare parents.
- **Cosmetics:** exclusive decorations and garden themes.
- **Collection book:** complete every page; milestones earn titles and badges.
- **Garden prestige or renown:** a visible rank (for example a "Master Gardener" ribbon) built from rare plants, decorations and helping.
- **Neighborhood leadership:** a "head gardener" role that starts community projects and festivals.
- **Wonders:** huge builds that take weeks (giant greenhouse, crystal fountain, ancient tree).
- **New lands:** endgame zones such as a cloud garden or moonlit garden, with exclusive plants.
- **Seasonal trophies:** limited-time plants or decorations from past seasons.

The goal is to give collectors, builders, social players and explorers each something to chase.

## Open questions
- Which endgame goals to prioritize
- Neighborhood size, and how inactive neighbors get refreshed
- Moving costs and cooldown details
- Exact hybrid mechanic
- Progression pacing (day 1 vs month 1)
- Monetization (leaning toward cosmetics over speed-ups)
- Art style

## Technical notes
- Store timestamps (start plus duration) and compute state when needed. No per-second server ticking.
- The server is the authority on time, to prevent clock cheating.
- Web push notifications to tell players crops are ready.
