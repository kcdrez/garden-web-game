# ▶ Pick up here

The one current handoff note: what's built, what's next, and KC's open questions. **Read this, not the whole
decision log.** Kept by Paige. **Replace it each run; never stack old notes below** (git history keeps them; notes up to
885d85d are in [archive/pick-up-history.md](archive/pick-up-history.md)). Keep it under about 60 lines.

## Pick up here (2026-12-11, PM, main at 34c5ccd)

**Where things stand:** B's slice and stage words (D267) are built. The mechanics round (D268) is built through the can: dew jar and gather (712a050), pest card + first-time-safe note (859fbfc), the can (34c5ccd), bite 25% / 10 dew as placeholder P-bite (48cf447). **KC decided nectar's sink (D271): the nectar table now (C), the bee's treat (B) when bees get tasks, neighbors-only gifts (D) late game;** the lens stays on dew.

**What's first next:** Devin builds the [backlog Now](backlog.md): 1 nectar jar + the nectar table (big; ship about 3 guests first; never paid rerolls); 2 the lens (big); 3 the bee spec (D270, big, small batches); 4 small leftovers ("ready to name", "Next sprout" still say "sprout"). Timings stay placeholder (D266). Desire's bee work is [#118](open-questions.md) (D269, D270). Dev servers: `npm run meadow:dev` (4176), `meadow:bloom:dev` (4178).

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
