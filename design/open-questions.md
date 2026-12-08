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
9. **First playable slice:** what is the smallest version worth building first? [PLACEHOLDER
   suggestion: one player, one garden, real-time growth, sell/buy loop, one neighbor interaction.]
10. **Tech stack:** frontend, backend, database, hosting.
11. **What carries over from the board game** (`kcdrez/garden-game`): plant personalities, weather
    and seasons, "plants as friends"?
