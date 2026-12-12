# ▶ Pick up here

The one current handoff note: what's built, what's next, and KC's open questions. **Read this, not the whole
decision log.** Kept by Paige. **Replace it each run; never stack old notes below** (git history keeps them; notes up to
885d85d are in [archive/pick-up-history.md](archive/pick-up-history.md)). Keep it under about 60 lines.

## Pick up here (2026-12-12, PM, main at 256c23d)

**Where things stand:** B's slice, stage words (D267), dew jar, pest card and the can are built. The nectar table (D271), button states, Open-handed + Settle later (D273), B2 layout, Ignore it on pests (D279) and **unlock gating (D281, save v40)** are built and pushed; KC has only played part of it. KC's calls today: **layout B2** (docked right column, resource chips in the top bar, D274); **drop "Meadow", the place is the Nursery while plants grow and the Garden after** (D275); rename only on screens the B2 build touches, code names stay (D276, PM call); **gardener overlay** placement A bottom-centre, no art or dev yet (D277, D278).

**What's first next** ([backlog Now](backlog.md), D285-D287, overnight 2026-12-12): Devin 1a zones (stacked band, 12 spots, Move), 1b pests in the Nursery only; Arthur proposes dock + dialogue-near-plant (KC's B2 feedback) in parallel; bee slice 1 is decided (D288: option A, quick or steady, pollinate only; KC: "do the bees tonight"); Simon runs the bite-gap sim; then the bee batches (pollinate first). Unlock gating is DONE. Timings stay placeholder (D266). Dev servers: `npm run meadow:dev` (4176), `meadow:bloom:dev` (4178).

**KC's bee slice 1 feedback (2026-12-12, phone preview, for the next bee batch; Desire/Paige to shape):** KC expected
(1) to meet the bee at the **first pollinate**, not only at a friend pairing; (2) **all the bees on the main screen**;
(3) **tap a bee like a plant** for a pop-over with its name and details. KC accepts slice 1 was meant to be small.
Phone layout is a little clunky, but not a priority: core play is tested on desktop.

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
