# Open questions and decisions

Started 2026-12-08. KC decides; Claude records the decision and date.

## Decided (from the brainstorm, 2026-12-07)
- **W1:** cozy, friendly real-time garden game; browser first, maybe an app later.
- **W2:** OGame-style real-time timers for growing, building and research; no raids or punishment.
- **W3:** daily loop: collect harvest → sell for coins → buy seeds → plant (costs water) → queue
  builds/research, help neighbors, log off.
- **W4:** resources: Water (well), Honey (beehives), Wood (grove/pruning), Coins (selling); Stone
  maybe later. Rejected: sunlight as a resource (better as a weather/growth modifier).
- **W5:** players live in neighborhoods; helping a neighbor spends your water and can reward seeds,
  honey or friendship. Hybrids come only from social play, but solo play must still work.
- **W6:** technical: timestamps + compute on read, server-authoritative time, web push.

## Decided (2026-12-08)
- **D1 (was #9): first playable slice.** One player, one garden with 6 plots. Plant a seed (costs
  water), it grows in real time, harvest into the basket, sell for coins, buy seeds. A well refills
  water over time. 3 placeholder plants with different grow times. Deferred to later slices: honey,
  wood, buildings, research, queues, neighbors. Possible slice 2: one NPC neighbor to water.
- **D2 (was #10, prototype stage): browser-only prototype.** Vite + TypeScript, no UI framework yet,
  state in localStorage, Vitest for rule tests. Game rules live in a pure module (`src/game/`) that
  takes `now` as an argument, so it can move to a server later unchanged. Server stack (likely Node
  + SQLite) is decided when multiplayer matters. Rejected for now: Node + SQLite from day one
  (slower to iterate; doesn't matter until there are several players).
- **D3: dev time speed-up.** A debug control speeds up time (e.g. 60x) for testing. Real pacing
  stays open (#5).

## Decided: onboarding (2026-12-08)
- **D4: phases.** Early game is designed in bands: first 5 minutes, first hour, first 24 hours,
  first week. Each band has one job; choice opens up gradually.
- **D5: guide NPC.** A master gardener NPC is the game's mascot. They appear whenever new
  information or a new tutorial step comes up, and later become your first neighbor and introduce
  the neighbor mechanics. Name TBD.
- **D6: first 5 minutes are a straight path, no choices.**
  1. Master gardener introduces themself and hands you a starter seed.
  2. Plant it; it grows in about 10 seconds (eventually with a full growing animation).
  3. Harvest → sell → buy.
  4. Master gardener: "Great work, plant this one, it takes 5 minutes. Feel free to come back after
     a siesta."
  5. The straight path ends when you harvest the 5-minute crop.
- **D7: after the straight path,** the next step should be obvious but not forced. Possibly this is
  where well (water) upgrades open up.
- **Parked: plants as friends / plant personalities.** May show up only in animation; personality
  traits are far down the road. Don't raise it again until KC does. (Closes #11 for now.)

## Open (from the brainstorm)
1. Which endgame goals to prioritize.
2. Neighborhood size, and how inactive neighbors get refreshed.
3. Moving costs and cooldown details.
4. Exact hybrid mechanic.
5. Progression pacing (day 1 vs. month 1).
6. Monetization (leaning cosmetics over speed-ups).
7. Art style.
8. Build/research queue structure: one shared queue, separate queues, or an unlockable second slot.

## Open (added by Claude, 2026-12-08)
9. ~~First playable slice~~ → decided, see D1.
10. **Tech stack (server side):** backend, database, hosting. Prototype stack decided, see D2.
11. ~~What carries over from the board game~~ → parked (see Parked under D4–D7). Originally: **What carries over from the board game** (`kcdrez/garden-game`): plant personalities, weather
    and seasons, "plants as friends"?

## Placeholders (slice 1, 2026-12-08)
Numbers and art Claude filled in so the skeleton runs. All live in `src/game/content.ts`.
- **P1:** art is emoji and plain shapes [PLACEHOLDER: art style is open, #7].
- **P2:** starting resources, well rate and capacity [PLACEHOLDER: pacing is open, #5].
- **P3:** the 3 plants, their seed prices, water costs, grow times and sell prices
  [PLACEHOLDER: pacing #5; plant identity first, then numbers, then names].
- **P4:** no board game carryover in slice 1 [PLACEHOLDER: #11; plant personalities could be a
  slice 2 experiment].

## Open (onboarding, 2026-12-08)
12. **Starter plant:** its own special plant that can't be bought (leaning this way), or a
    regular cheap, fast plant? Not committed yet.
13. **Master gardener name,** and a possible clash with the "Master Gardener" prestige ribbon
    idea in the brainstorm endgame list.
14. **What opens after the straight path** (well upgrades? something else?), the first-hour design.
