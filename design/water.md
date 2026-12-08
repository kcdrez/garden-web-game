# Water: the well fills in batches (proposal, 2026-12-08)

Status: **proposal for KC to review.** Not built. Numbers are `[PLACEHOLDER]`.

## Why
Today the well refills one unit at a time (every 3m, down to 45s with upgrades). Whenever there's
a unit, there's a 1-water crop to plant, so a player who stays can keep planting forever
("trickle play", #21). KC (2026-12-08): we don't want continuous play. Sessions should run out
(D9), and the reason to come back should be something to look forward to.

## The rule
- **The well fills in batches:** every **15 minutes** (was 30), it adds a batch of water (start: **+5 💧**),
  up to its size. Between batches nothing arrives, so a session ends when the water's planted.
- The batch rate matches today's start (10 every 30m = 1 every 3m), so the totals are the same;
  only the rhythm changes.
- **Batches arrive on the clock**, at :00 and :30. Easy to remember ("the well fills on the half
  hour"), the same for everyone in a neighborhood later, and a natural moment for a notification.
  (Alternative: every 30m from when *you* started. Recommend the clock.)
- **The well's size still matters:** it holds the batches while you're away. 160 💧 at +10 per
  30m is 8 hours of batches, the same as today.

## What the player sees
- The water pill's thin bar shows progress to the next batch; its tooltip says
  "+10 💧 at 3:30 (in 22m)".
- The Well tab: "Fills +10 💧 every 30 minutes · next at 3:30".

## Upgrades (Water lore, which replaces the refill building, D26)
- Each Water lore level makes **the batch bigger**; the 30-minute rhythm never changes.
  [PLACEHOLDER] +10 → 15 → 20 → 25 → 30 → 40 → 50 → 60.
- Bigger batches need a bigger well to hold a night's worth, which ties Water lore to the well's
  Size upgrades.

## What changes in play
- **First session:** unchanged in practice. It runs on the starting tank (24 💧) and ends when
  that's planted (today's trickle adds only ~2 💧 in the first 5 minutes). The first batch arrives
  at the next :00 or :30.
- **Players who stay:** no more trickle. They still earn an edge by harvesting on time,
  replanting quickly, and keeping the builder and the hive busy, but not by watching the water.
- **Players who check in every 30m–1h:** every visit has a fresh batch.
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
1. 30-minute batches, or hourly (+20)? 30m gives players who stay a reason to look in twice an
   hour; hourly makes the rhythm calmer.
2. Clock times (:00 / :30) or your own timer?
3. Should something happen *at* the batch (a small splash animation, a notification later)?
4. The current refill building (coins + honey) goes away once Water lore exists. Until the Almanac
   is built, keep it as the batch-size upgrade?
