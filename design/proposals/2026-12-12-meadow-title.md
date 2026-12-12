# Does "Meadow" carry design meaning? Drop the visible title? (2026-12-12)

Brief: none (small layout follow-up to KC's pick of meadow layout B2; see `design/ui/2026-12-11-meadow-layout-wireframes.md`). Propose only.

## Finding
Yes, the word carries meaning, but the title bar does not have to.
- **D56/D67/D68:** the Meadow is a *place* in the rail, locked from minute one (`Opens when a plant you keep puts down roots`), last in order. It teaches "a kept plant can stay for good".
- **D107 (KC approved):** the act is `Move to the Meadow`, toast `Pip moved to the Meadow`, lock line `once they're ready to move`. All point at a destination named Meadow.
- **D81/D104:** one fenced meadow, test 2's seedling hatches in its clearing. D104: the title is plain `Meadow`.
- Not found: any D-number tying "Meadow" to the build mode name. brainstorm.md has no "meadow". (Mode name is code only; I did not check `src/mode.ts`.)
- If the Meadow scene is the only scene, the title is redundant. But the *name* still lives in actions and the rail, so dropping the title alone loses little; dropping the name loses D107's wording.

## Goals
1. No redundant header chrome; scene and friend card get the space.
2. Player still knows where they are and where "Move to the Meadow" goes.
3. Nothing breaks if a second scene (garden vs meadow) is shown later.
Non-goal: renaming the place (KC's call, and D107 is approved).

## Options
- **A. Drop both headers, keep the name everywhere else (small).** Top nav shows the garden's name plus resources; the rail/tab entry still says Meadow; no title bar. Pros: matches KC's ask, loses no wording. Cons: with two places, the scene itself says nothing about which one it is, so the active rail entry must carry it.
- **B. Drop the title, show the place in the nav as a quiet suffix (small).** `Pip's Garden · Meadow` next to resources, disappears when only one place exists. Pros: orientation stays, no extra bar. Cons: small nav clutter on phones.
- **C. Bold: name nothing; the scene is the title.** No place names at all; plants say where they are in their own voice ("I like it out here"), and "Move to the Meadow" becomes "Let them stay" style acts. Pros: purely identity-first, friendly. Cons: undoes approved D107/D56 wording and the locked-place teaching; medium, touches many strings.

## Recommendation
A, with the active rail entry highlighted so orientation survives. Keep the name Meadow in D107 strings; revisit B only when a second scene is visible at once. Pushback: KC said "ditch the Meadow angle", but the angle is the lock/move story (D56, D107). Hiding the title is safe; deleting the word is not, unless KC reopens those.

## Discussion
(none yet)

## Decision
Pending.
