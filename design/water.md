# Water: the well fills in batches (proposal, 2026-12-08)

Status: **built (2026-12-08).** The refill upgrade (coins + honey) is removed until Water lore exists. Numbers are `[PLACEHOLDER]`.

## Why
Today the well refills one unit at a time (every 3m, down to 45s with upgrades). Whenever there's
a unit, there's a 1-water crop to plant, so a player who stays can keep planting forever
("trickle play", #21). KC (2026-12-08): we don't want continuous play. Sessions should run out
(D9), and the reason to come back should be something to look forward to.

## The rule
- **The well fills in batches:** every **15 minutes**, it adds a batch of water (start: **+5 💧**),
  up to its size. Between batches nothing arrives, so a session ends when the water's planted.
- The batch rate matches today's start (5 every 15m = 1 every 3m), so the totals are the same;
  only the rhythm changes.
- **Your own timer:** batches come every 15 minutes counted from when you started your garden
  (KC). A batch that arrives while the well is full is lost, as today's trickle stops when full.
- **The well's size still matters:** it holds the batches while you're away. 160 💧 at +5 per
  15m is 8 hours of batches, the same as today.

## What the player sees
- The water pill's thin bar shows progress to the next batch; its tooltip says
  "+5 💧 in 12m".
- The Well tab: "Fills +5 💧 every 15 minutes · next in 12m".
- When a batch arrives: a small splash on the water pill and "+5 💧".

## Upgrades (Water lore, which replaces the refill building, D26)
- Each Water lore level makes **the batch bigger**; the 30-minute rhythm never changes.
  Not now: KC wants the system defined first. (Until then the current refill upgrade is
  removed, so the totals stay at +5 per 15m.)
- Bigger batches need a bigger well to hold a night's worth, which ties Water lore to the well's
  Size upgrades.

## What changes in play
- **First session:** unchanged in practice. It runs on the starting tank (24 💧) and ends when
  that's planted (today's trickle adds only ~2 💧 in the first 5 minutes). The first batch arrives
  15 minutes in.
- **Players who stay:** no more trickle. They still earn an edge by harvesting on time,
  replanting quickly, and keeping the builder and the hive busy, but not by watching the water.
- **Players who check in every 15m–1h:** every visit has fresh water.
- **Players who leave for hours:** the same as today (the well banks it up to its size).
- **Fast crops** still matter: when a batch arrives, how you split it between quick and long
  crops is the choice.

## KC's answers (2026-12-08)
- **More often:** every 10–15 minutes. Claude suggests **15 minutes, +5 💧** (10 minutes would be
  +3, which starts to feel like a trickle again).
- **Your own timer, not the clock.** (Neither can be gamed for more water: batches come at a fixed
  rate and the well's size caps them; logging in just before a batch only collects two in one
  visit.)
- **A small moment when a batch arrives** (splash), if easy.
- **Upgrades ignored for now:** define the system first.

## Open questions
1. Batch size and timing are placeholders (+5 every 15m); tune in play.
2. Upgrades: later (Water lore, bigger batches).
