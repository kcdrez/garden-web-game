# Sim: KC's pot ladder: the free first pot, and do pot prices matter? (#37 follow-up)
**Date:** 2026-12-11 · **By:** simulator · **For:** KC, game designer, PM · **Source:** KC's #37 call in [open-questions](../open-questions.md) (a 👷 job of 2 → 5 → 15 → 30 min, capped, with rising costs; a free first pot with Herbs 1), the designer's ladder 50 → 75 → 100 → 150 → 200 → 300 🪙
**Model:** the **built** game through `src/game/`, days 0–35, 12 seeds per cell; the pot builder job and the free pot are modelled in the tool, as in the [pot-time sim](2026-12-11-pot-time.md) (same bot, profiles and assumptions P1–P7).
**Reproduce:** `npm install`, then `POT_LADDER=1 BUYS=1 POT_DAYS=35 npx tsx tools/progression/pots.ts` (~20 s). Another ladder: add `POT_LADDERS='{"steep":[100,400,1000,2500,6000]}'`.

**Questions:** (1) Does the free first pot with Herbs 1 matter: time to the first pot and herb value per profile, especially for the 42% of casuals who find the builder busy? (2) With KC's time ladder, does a cost ladder keep pots a real coin decision in weeks 2–4 (against a rock plot or a Well level)? If not, what ladder instead?

## Answer
**(1) The free pot matters for waiting, not for value.** For every profile it cuts the wait for the first basil to about 1 hour, instead of 7–13 hours (or 6–7 days if the player builds first). Herb value doesn't move (±2%), because basil is worth ~0 while water binds (#26).
**(2) No. With prices of 50–300, a pot is never a coin decision.** When Herbs 1 lands, casual and regular players hold 12k–30k 🪙 and earn ~6k a day, so even a 2,500 🪙 pot is under half a day's coins. Only active players are short of coins: on day 2 they hold ~200 🪙. No single ladder fits both.

## 1. Free first pot (KC's times, designer's prices, pot first; medians)
| | casual | regular | active |
|---|---|---|---|
| Herbs 1 lands · builder busy then | day 10 · 42% | day 5 · 17% | day 1.5 · 0% |
| 1st pot, bought: all · busy seeds | 2 min · **12 h** | 2 min · **8 h** | **9.8 h** (coins) |
| 1st pot, free | 0 · 0 | 0 · 0 | 0 |
| 1st basil helping: bought → free | 13 h → 1 h | 7 h → 1 h | 11 h → 1 h |
| same, if the player builds first | **6.5 days** → 1 h | **7 days** → 1 h | 11 h → 1 h |
| herb value vs no pots, +7 d · +14 d | −1% · 0% either way | +2% · +1% either way | −2% · −1% either way |
- For the busy casual, the 31-min job isn't what costs time. Their next visit is 12 hours away. The free pot removes that whole wait.
- For the active player, the wait is coins, not the builder: on day 2, 50 🪙 plus a 40 🪙 basil seed is a lot. The free pot fixes that as well.

## 2. Prices against income (designer's ladder, pot first)
| pot | casual (day 10) | regular (day 5) | active (days 2–8) |
|---|---|---|---|
| price as % of a day's 🪙 | 1–2% | 1–3% | 4–7% |
| 🪙 in hand when bought | ~30,000 | ~12,000 | 160–210 (pots 1–3), ~1,000 (pot 4) |
| could also afford the next build | 100% | 100% | 0–8% (pots 1–3), 42% (pot 4) |
- **Steep test (100 → 400 → 1000 → 2500 → 6000):** casual and regular still buy all 4 pots on the day Herbs 1 lands. The active player spreads them out instead: pot 3 at +3.5 days, pot 4 at +6.7.
- With builds first, casual and regular run out of builds (all plots and Well levels done) by about day 12–16 and keep piling coins. In weeks 2–4 there's nothing for coins to choose between.
- The bot only ever wants **about 4 pots**: one per corner that covers 2+ new plots. Pots 5 and up get bought in under half the seeds, so prices past pot 4 are barely tested by demand.

## Surprises
1. **Coins aren't scarce for anyone except actives in their first days.** Casuals reach herbs late (day 10) and rich. That's an economy-wide point (coins pile up like 🍯 and 📖 in the pacing reruns), not a pot problem.
2. **The free pot does more for the active player than for the busy casual.** It removes a 10-hour wait for coins on day 2.

## Assumptions
- Q1: the free pot arrives with Herbs 1 and is placed at once: no coins, no builder job. It counts as pot 1 on both ladders, so the next bought pot is 75 🪙 and takes 5 min.
- Q2: "a day's coins" means the average coins sold per day over the previous 3 days. "Next build" is the cheaper open plot or Well level.
- Everything else as in P1–P7 of the pot-time sim (one bot, basil only, never picked). Pots aren't removed or moved.

## Options for the designer and KC (you decide)
- **Keep the free first pot.** It costs nothing in balance and removes the only long waits (7–13 h, or ~a week if the player builds first).
- **Keep KC's time ladder (2 → 5 → 15 → 30 min).** It's the part of the pot that players actually feel. Coins can't play that role in weeks 2–4.
- **Price ladder: pick its purpose, because one ladder can't serve both profiles:**
  - (a) **The designer's 50 → 300, as is.** It matters only to actives in their first days. For everyone else it's a nod, not a choice. That's the honest version.
  - (b) **Match the plot ladder** `[PLACEHOLDER: 150 → 300 → 500 → 800 → 1200]`. It reads as a peer of a rock plot and spreads an active player's pots over about a week. For casual and regular players it's still trivial.
  - (c) **Price by share of income** (e.g. pot N costs ~a day's coins). That's player math and a passive rule, so I'd avoid it.
- If KC wants coins to mean something in weeks 2–4, that's a separate question about coin sinks across the whole economy, not about pots.

**Limits:** a bot doesn't feel that a nearly free price is "negligible", which is KC's real point. The numbers can't say whether 75 🪙 feels like nothing to someone holding 30,000. It almost certainly does, and no price under ~5,000 changes that for casual or regular players.
