# Garden Web Game — Project Workspace

A **cozy, real-time garden game for the browser** (possibly an app later), designed by **KC Drez**.
Things take real time to grow, build and research (OGame-style timers), so players come back
regularly because they look forward to it. No raids, no punishment. Players live in
**neighborhoods** where they visit, trade and help each other. KC makes all design decisions;
Claude helps brainstorm, document, implement and test.

Background: this branched from KC's board game idea in `kcdrez/garden-game` (Dec 2026). The board
game is paused, not abandoned. The shared heart: **plants that feel like friends, and the joy of
watching them grow.** Earlier projects: `kcdrez/arena-ai`, `kcdrez/chocolatier`.

## Where things are
- `design/brainstorm.md`: KC's brainstorm summary (vision, daily loop, resources, research,
  buildings, neighborhoods, endgame, technical notes). Treat it as KC's words; don't rewrite it.
- `design/pick-up-here.md`: **start here.** The one current handoff note: what's built, what's
  next, and KC's open questions. Short by design.
- `design/open-questions.md`: every decision (D#) and open question (#), dated; KC decides. It's
  ~90k tokens: **search it for a number or topic, never read it whole.**
- `design/backlog.md`: Now / Next session / Stretch / Rejected. `design/archive/`: old handoff
  notes and backlog history; read only when tracing how a call was made.
- `src/game/`: pure game rules (take `now` as an argument; no browser code) and
  `content/` (all placeholder plants and numbers, one topic per file: plants, garden, hive, chapters, research,
  session, pace, looks, personalities, friends, meadow, firstFriend; `content/index.ts` lists them and re-exports
  everything, so `import … from './content'` still works). `src/ui/` (React: `App.tsx` holds game state,
  the 1-second clock and actions; `Garden.tsx`, `Panels.tsx`), `src/main.tsx`: rendering and input.
  `src/clock.ts`: game clock with the dev speed-up. `src/storage.ts`: localStorage save.
- Run: `npm install`, then `npm run dev` (http://localhost:5173). `npm test` runs the rule tests.
- **Phone preview:** KC often tests on a phone, where localhost doesn't reach. After a change, build
  with `npx vite build --mode meadow-bloom-dev --base=./ --outDir <scratch dir>` and republish the private claude.ai artifact
  "Garden (preview)" so KC can refresh the same link. Republish with the **file-upload tool
  (`publish_files`) pointing at the built files**, never by pasting the built page into a message:
  that would cost tens of thousands of tokens per republish.
  Always pass `--mode`: a build without it plays the old plots-and-almanac garden. The preview is the Bloom
  dev build (tab title "Garden · Bloom (dev)"); use `--mode meadow-dev` only when KC asks for the slow core.
- Create other folders only when needed.

## Agent team (experiment, started 2026-12-09)
Project subagents live in `.claude/agents/`. KC directs; the main session coordinates and commits.
KC calls them by name (2026-12-10); the agent types keep their role names. KC may use names or
roles; both mean the same agent. Every agent runs on Sonnet (`model:` in each file, 2026-12-12, to
cut token use). If one agent's quality drops, change just that file's line to `model: opus`.
- `game-designer` (**Desmond**): 2–4 options (one bold) with pros, cons and a recommendation; pushes back;
  records each question in `design/proposals/` (proposes, never decides)
- `artist` (**Arthur**; renamed from ui-designer, 2026-12-11): owns the visual feel: style guide (`design/ui/style-guide.md`, explicit hex
  codes), theme variables (`src/theme.css`), mockups and proposals in `design/ui/`; spot-checks
  built screens
- `product-manager` (**Paige** Turner): writes the brief for each intent (`design/briefs/`); owns the overall experience (flows, onboarding, friction), scope and priority
  (`design/backlog.md`: Now / Next session / Stretch / Rejected) and the decision log
  (`design/open-questions.md`); settles disagreements; final say after KC
- `developer` (**Devin**): full-stack, builds approved work lean (SRP, standard naming), follows the style guide
  exactly, leaves room for known future features, raises tradeoffs/refactors/scope creep to the PM;
  writes no tests in the idea phase, runs the typecheck (doesn't commit)
- `tester` (**Quinn**; renamed from Manny, 2026-12-11): owns the Playwright end-to-end tests (`e2e/`), checks the build against mockups and the
  style guide, verifies accessibility; logs bugs with impact and frequency in `design/bugs.md` for
  the PM to triage. **On call only** (KC, 2026-12-10): before the alpha, after a big rework (e.g. #88) settles, or
  when KC suspects breakage. In the idea phase (KC, 2026-12-12) the developer runs only the typecheck
  and writes, changes or runs no tests at all (KC, 2026-12-11; see `developer.md`)
- `simulator` (**Simon**): owns `tools/` (sims of the built game) and `tools/progression/` (an economy model of
  the progression design, run before it's built); answers one specific pacing/balance question per
  run across several player profiles; reports in `design/sim/`; proposes number changes, never decides

Who owns what: game designer = what the player does; artist = how it looks and moves;
PM = how the whole experience feels, and what's in scope. PM calls are logged "KC can override";
core direction and monetization go to KC.

Typical flow: **0. KC or the PM states an intent** ("a progression system", "players can find a
glossary") → PM writes a short brief in `design/briefs/` → game-designer / artist propose →
PM scopes, KC decides → PM records →
developer builds (typecheck green) → artist spot-checks → PM signs off → main session commits →
play build for KC. The tester is on call, not a step. Edit the agent files as we learn.

**Small-task fast path (2026-12-12, to cut token use).** A bug fix, a copy or number tweak, or a
small change KC asked for directly skips the brief, the proposal and the sign-off: KC → Devin →
main session commits. Paige updates the backlog and `pick-up-here.md` at the end of a batch of
small tasks, not after each one. Call Arthur to spot-check only when what the player sees changed.
Use the full flow for new features and anything KC hasn't already decided.

**Keeping token use down (all agents and the main session):**
- Start from `design/pick-up-here.md`. Search the decision log and backlog; don't read them whole.
- Open the one topic file you need (`src/game/content/*.ts`, `src/styles/*.css`), not a whole table or stylesheet;
  for long proposals and reports read only the range you need.
- When tests are run, use `--reporter=dot` (`npm test -- --reporter=dot`, `npm run e2e -- --reporter=dot`).
- Agent replies to the main session are short (each agent file gives a limit) and link to the
  files instead of repeating them. The main session doesn't re-read a file an agent just reported
  on unless it needs a detail.

**The main session's model:** start each session on Sonnet. Switch to Opus with `/model` only for a
session of big design calls where KC wants stronger pushback.

**Tell KC when to start a fresh session (KC, 2026-12-12).** A long session re-sends its whole
history on every turn, so the main session watches for a good break and suggests one. KC rarely
has a clear breaking point, so this is your job.
- **Suggest a fresh session when a piece of work has just landed** (committed and pushed, or KC's
  questions answered and recorded) **and any one of these is true:**
  - KC's next message moves to a different topic from what this session was about
  - this session has run about 6 or more agents
  - the conversation has been summarized to save space (an earlier part shows up as a summary)
  - KC has sent about 25 or more messages in this session
- **Never mid-task:** not while an agent is running, a build is uncommitted, or KC is answering
  questions that need this session's context.
- **Before suggesting it,** make sure everything is committed and pushed and
  `design/pick-up-here.md` says what's next (ask Paige if it's out of date), so the new session
  loses nothing.
- **How:** one line at the end of your reply, e.g. "🔄 Good point for a fresh session: batch 2 is
  pushed and pick-up-here.md is current. Next up: batch 3." Suggest it once per break; if KC keeps
  going, wait for the next break before saying it again.

**Dev servers:** KC keeps playing on the dev server at port 5173. Never stop or restart it. If you
need your own server, start it on another port (e.g. `npx vite --port 5191 --strictPort`) and stop
only that process by its PID, never with `pkill` patterns.

## KC's preferences (learned on Arena / Chocolatier / Garden)
- **Find the fun first.** Build a small playable slice and feel the loop before balancing numbers.
  Use simulation or analytics only to answer a specific question play raises. (Lesson from the
  garden board game, 2026-11-30: tuning before the fun was found felt like "speeding up
  disappointment".)
- **Keep scope small.** Prefer a thin vertical slice over a wide platform. Say when something is
  big before starting it.
- **Options with a recommendation;** KC makes the call. Record rejected directions with the reason.
- **No player math or lookup tables** where avoidable; visible state and simple comparisons.
- **Choices over passive effects; no "solved" best picks.**
- **Identity first, numbers second, names last.**
- **Communication:** keep tasks small, report results as they come, don't stack long runs or side
  investigations without saying so, don't repeat known caveats in every message.
  Refer to the agents by name only (Paige, Desmond, Arthur, Devin, Simon, Quinn), without their roles (KC, 2026-12-11).

## Workflow
- Record decisions and open questions in Markdown with dates. **Placeholders** Claude fills in are
  marked `[PLACEHOLDER: reason]` and listed in the open questions until KC decides.
- Commit each logical change separately with a descriptive message; push after committing.
  Subject prefixes: `design:`, `docs:`, `feat:`, `fix:`, `chore:`, `test:`.
- Technical direction from the brainstorm: store timestamps (start + duration) and compute state on
  read (no per-second ticking); the server is the authority on time; web push for "crops ready".
  Prototype stack: Vite + TypeScript + React, browser-only, localStorage (decision D2); server later.

## Git
- Private repo on KC's personal GitHub account (`kcdrez`). Repo-local git identity: KC Drez,
  `46850705+kcdrez@users.noreply.github.com`.
- If the active `gh` account is the work account (`kcdrez-wh`), **never run `gh auth switch`**.
  Prefix `gh` commands with `GH_TOKEN=$(gh auth token --user kcdrez)`.
