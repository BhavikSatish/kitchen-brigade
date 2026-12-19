---
name: status
description: Summarise where a kitchen-brigade project stands - active milestone and progress, next task, known problems, open questions, uncommitted and unpushed work. Read-only. Use when the user says "status" or "where are we", or runs /kitchen:status.
---

# Status

Read-only: change nothing. If `docs/CURRENT_STATE.md` doesn't exist, say this project has no kitchen docs yet and suggest `/kitchen:kickoff`.

1. Read `docs/CURRENT_STATE.md` and the active milestone; count ticked / total tasks in each `docs/milestones/M*.md`.
2. Run `git status --short` and, if the branch has an upstream, `git log --oneline @{u}..` (unpushed commits).
3. Reply in at most 15 lines:
   - **Milestone:** name, x/y tasks done
   - **Next task:** ID and title (plus any "First, in a new session" item)
   - **Problems / open questions:** one line each, if any
   - **Git:** uncommitted files, unpushed commits
   - **Milestones:** one line, e.g. `M00 ✓ · M01 4/13 · M02–M12 not started`
   - **Out of step:** only if `CURRENT_STATE.md` disagrees with the milestone ticks
