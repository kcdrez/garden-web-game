# Brief: open the garden to alpha testers

**Date:** 2026-12-10 · **For:** KC (decisions first), then developer · **Status:** Draft (intent from KC; decisions 1–7 below await KC; launch gate D125 is a PM call, KC can override). Renumbered on merge: first drafted as D67 / #45–#51, which another session had already used.
**Links:** [D125 and questions #65–#71](../open-questions.md) · [tutorial brief](2026-12-10-tutorial.md) · [monetization ideas](../monetization-ideas.md)

## Intent
KC (2026-12-10, paraphrased): open it up for alpha testers. Client-side only for now, possibly keeping the dev tools. Host somewhere free (KC's own website, or GitHub Pages, which he has used). Send it to friends and family, post it on LinkedIn. Probably add some analytics, and maybe a new agent to own player usage.

## Decisions for KC
Each has options and a recommendation below. KC decides; nothing is built until 1–3 are settled.
1. **Repo visibility** (#65): GitHub shows `kcdrez/garden-web-game` as **public** (CLAUDE.md says private). Design docs, KC's feedback and `monetization-ideas.md` are readable by anyone today.
2. **The alpha's URL** (#66): it's permanent in practice, because saves live in the browser per URL origin.
3. **Save policy** (#67): what happens to a tester's garden when the save format changes.
4. **Analytics** (#68): yes or no, which tool, and consent for EU visitors.
5. **Dev tools for testers** (#69): hidden behind a URL flag, or shown to everyone.
6. **Feedback channel** (#70): how a tester tells us something in words.
7. **A `player-insights` agent** (#71): create it, and with what scope.
8. **Launch gate and rollout** (D125, PM call, KC can override): the tutorial is built and played; after KC settles 1–4, in two waves.

## Who and why now
- Friends and family first, then KC's LinkedIn network: people who have never seen the game and won't read a design doc.
- KC has been the only player. Strangers tell us whether the first ten minutes teach themselves, whether people come back after a timer, and whether plants start to feel like friends. Those are the things only play answers.
- It's a come-back game, so the risk is in the return visits: a lost garden or a dead link ends the test for that person.

## What success feels like
- Tester: "A friend sent me a link, I planted a radish, and the next morning I went back to see my pumpkin. It was still there."
- KC: "I can see where people stopped, who came back, and what they told me, without asking each of them."

## Options and recommendations
**1. Repo visibility.** (a) Keep public and host free on GitHub Pages from it. (b) Make it private, and publish only the built files (a second public repo for Pages, or a host that deploys from private repos). (c) Make it private and host the build on KC's site.
Recommend **(b) or (c)**: a public alpha link on LinkedIn will send curious people to the repo, and the monetization notes and raw feedback aren't for them. Check GitHub's current plan rules for Pages on private repos at the time.

**2. URL.** (a) GitHub's default `kcdrez.github.io/garden-web-game/` (needs a Vite base path). (b) A subfolder of KC's site (shares its origin, and its browser storage, with the rest of that site). (c) **A subdomain of KC's own domain** (e.g. `garden.<KC's domain>`), served by Pages or anything free.
Recommend **(c)**: the domain is the origin, so the host behind it can change later without wiping anyone's garden. (a) ties saves to GitHub's address forever.

**3. Save policy.** (a) From launch, every save change ships with a migration (developer cost on every save-version bump). (b) Resets allowed, with a visible notice: "Alpha: your garden may reset". (c) Both: migrate by default; reset only when a migration would cost more than it's worth, announced in game ahead of time.
Recommend **(c)**, and launch on the tutorial's save version so wave 1 never meets today's "start fresh" drop (pre-v20 saves are dropped now). A reset breaks the no-punishment feel, so it should be rare and never a surprise.

**4. Analytics.** About 10 events, each tied to a question: tutorial step reached and where people stop; coming back after a timer finishes; time between visits; return on day 1 / 3 / 7; which crops get planted.
Tools: (a) **PostHog free tier** (events, funnels, retention); (b) Umami or Plausible (cookieless and simple, likely no consent banner, but thin on funnels and retention); (c) Google Analytics (overkill, needs consent).
Recommend **(a)**, set up as privately as it allows (no personal data, anonymous IDs). LinkedIn reaches EU people, so the consent and privacy-note question has to be answered before wave 2. Check pricing, cookie and consent details at the time; nothing here is verified.

**5. Dev tools.** Today the dev panel (clock speed and skips, pace, give, reset) shows for everyone. Recommend: show it only with a URL flag (e.g. `?dev`), and mark any save that ever used it so analytics can leave it out. Small.

**6. Feedback.** Recommend one quiet "Tell us something" link (e.g. a free form) in a corner, not a popup. At alpha size, words matter more than numbers. Small.

**7. `player-insights` agent.** Proposed scope, narrow: owns the event list (the tracking plan), reads the data, writes short reports in `design/insights/`, and triages written feedback into the backlog and bug list for the PM. Compares real pacing with the simulator's predictions. Proposes, never decides. Not created until KC says yes, and only once there's data to read (wave 1).

**8. Launch gate and rollout (D125).** (i) The tutorial is built (13620e7) and KC has played it (test 2 over, D123): done; the launch now waits on KC's decisions 1–4, not the build. (ii) Wave 1, friends and family, 1–2 weeks. (iii) Fix what wave 1 finds, settle the save policy and consent, then wave 2, LinkedIn. Tell testers up front: single-player, on one browser and device (saves don't travel), neighbourhoods not built yet.

## Constraints and out of scope
- Client-side only: no accounts, no server, no cloud saves, no cross-device play. Real server work gets its own brief (and a frontend/backend split of the developer).
- No monetization in the alpha (Stretch until KC says it's time).
- No new game features for the launch; the launch ships what's in the build.
- Out: moderation (#80 stays Stretch: nothing a player names is visible to others yet), push notifications, sharing a garden, an app port.

## Size
Small: the deploy, the `?dev` flag, the feedback link, the alpha notice. Medium: analytics (events in code, a privacy note, possibly consent). The real decisions are 1–4; say so if any of them grows into server work.
