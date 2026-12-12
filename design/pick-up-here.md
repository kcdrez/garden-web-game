# ▶ Pick up here

The one current handoff note: what's built, what's next, and KC's open questions. **Read this, not the whole
decision log.** Kept by Paige. **Replace it each run; never stack old notes below** (git history keeps them; notes up to
885d85d are in [archive/pick-up-history.md](archive/pick-up-history.md)). Keep it under about 60 lines.

## Pick up here (2026-12-11, PM, main at ce45c63)

**Where things stand:** B's slice is fully built (batches 1-4: 1dcce27, 3c30339, 8d76c91, 77a93e8) plus stage words (D267,
bf16da1). **KC answered the mechanics brief (D268):** an honest once-per-stage speed bite (Simon sizes it), two jars (dew from
shade friends, nectar from sun friends), gather dew from friends (1A, maybe the foraging bee 1C later), the lean as their gift
(2A, flavour 2C, 2B eventual), pests 3A + 3C. G5 amended: a new mechanic may be big, and players need something to DO.

**What's first next:** Devin builds the [backlog Now](backlog.md) order: 1 dew jar and gather (1A); 2 pest card with both
outcomes and first-time-safe note (3A+3C); 3 Simon sizes the bite, then the can; 4 nectar (2A) and the lens. **Big items:**
the two jars, the lens and can, the speed bite. Small batches, 1-2 items each. Desire is exploring bees as friends
([#118](open-questions.md), D269: B with dialogue for the slice, C long-term, they/them; spec model D270: strength/weakness icons now, learned knacks as the goal; built after nectar and the lens, big, small batches; it shapes 1C and the bee flights). Timings stay placeholder (D266).
Leftovers: "ready to name" and "Next sprout" still say "sprout". Dev servers: `npm run meadow:dev` (4176), `meadow:bloom:dev` (4178).

**Known loose ends (nobody has checked these):**
- The UI for batches 2-4 has never been run in a browser, and Quinn hasn't tested it.
- `src/game/golden.test.ts` (golden play-through) is stale and failing; other tests may be stale too. KC ruled
  (2026-12-11, commit 7264333) that Devin writes, changes and runs no tests in the idea phase, so they stay as they are.
- **Small Devin calls, accepted (PM, KC can override):** one shared helper busy timer (10 s); only one pest is active at
  a time, so the 22% / 36% slowdowns never fire yet; "seen" means the card was open while the pest was there; words and
  icons are placeholders; no voice line for "what they love" (card fact and a toast only).
- **Watch in play:** a pest can land before the friend is named and stretches that stage after the fact; it may look odd.

**Reminders:** push with KC's personal token (`GH_TOKEN=$(gh auth token --user kcdrez)`; never `gh auth switch`).

**KC's open questions** (current copy, in KC's format): none waiting.

Decided for you, override if you want

1. **Can pests land while you're away? (#112, D264)**
   - **a.** Yes, by stage, the same away or here: your "ideally b"
   - **b.** Other options considered: only while open (rewards closing the game)

2. **How often, and how long does tending take? (D264)**
   - **a.** One pest per stage at most, on one stage in two, cap 3; one helper, 10-15 s early; tending only restores normal pace
   - **b.** Other options considered: every stage (whack-a-mole); a 30 s tend (queues on return); two helpers

3. **When does an untended pest go? (D264)**
   - **a.** When its stage ends: a return only ever has the current stage's pest
   - **b.** Other options considered: at the bloom (a backlog on return)

4. **Tools paid with game currency? (D264, #111)**
   - **a.** Wait for the long game: they bring a currency back
   - **b.** Other options considered: as the helper's upgrade now (a currency before the loop needs one)

5. **Is the second sprout 10 s or 15 s? (#113)**
   - **a.** 15 s, as built `[PLACEHOLDER: #113]`: felt ~5 s, so "growth isn't linear" lands
   - **b.** Other options considered: 10 s (felt for 0 s)

**Waiting on KC's feel from play:** B's slice. A glance that the bee flies (80de51d).
