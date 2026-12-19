---
name: status
description: Summarise where a kitchen-brigade project stands - active milestone and progress, next task, known problems, open questions, unsaved and unshared work. Read-only. Use when the user says "status" or "where are we", or runs /kitchen:status.
---

# Status

Read-only: change nothing. If `docs/CURRENT_STATE.md` doesn't exist, say this project has no kitchen docs yet and suggest `/kitchen:kickoff`.

1. Read `docs/CURRENT_STATE.md` and the active milestone; count ticked / total tasks in each `docs/milestones/M*.md`.
2. Use the profile's "See my changes" commands (git: `git status --short` and `git log --oneline @{u}..`).
3. Reply in at most 15 lines:
   - **Milestone:** name, x/y tasks done
   - **Next task:** ID and title (plus any "First, in a new session" item)
   - **Problems / open questions:** one line each, if any
   - **Version control:** unsaved changes, saved but not shared
   - **Team** (if `docs/TEAM.md` exists): who is on what, tasks claimed by others, locks you hold
   - **Milestones:** one line, e.g. `M00 ✓ · M01 4/13 · M02–M12 not started`
   - **Out of step:** only if `CURRENT_STATE.md` disagrees with the milestone ticks
