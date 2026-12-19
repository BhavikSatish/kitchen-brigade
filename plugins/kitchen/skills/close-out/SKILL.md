---
name: close-out
description: Run the kitchen-brigade close-out after a change - tick the task, rewrite docs/CURRENT_STATE.md, append the monthly history entry, log decisions, commit with the task ID, then ask before pushing. Use after every finished change, when the user says "close out", or runs /kitchen:close-out.
argument-hint: "[task ID, e.g. M02-T03]"
---

# Close-out

Task: $ARGUMENTS (empty = the task just finished in this conversation; ask if unclear)

Do every step; never skip one. You may give `kitchen:prep` the drafting of steps 1–4 with exact notes, but you check its work and you commit.

1. **Tick the task** in its milestone file: `- [x] **Mxx-Tyy** … _Done YYYY-MM-DD: one line on what was done._` Work found on the way becomes a new task with the next free number; never renumber.
2. **Rewrite `docs/CURRENT_STATE.md`**: the whole file, same headings, new date. If a milestone's status changed, update the table in `docs/README.md` too.
3. **History**: append an entry to this month's `docs/history/YYYY-MM.md` in the format given in `docs/history/README.md`. A new month means a new file and a new row in that README's table. If the file is over ~400 lines, rename it to `YYYY-MMa.md`, continue in `YYYY-MMb.md`, and fix the table. Include the line `Brigade: <who did what>` (or `Chef only`).
4. **Decisions**: every choice someone could later ask "why?" about goes in `docs/DECISIONS.md` as the next `D-nnn`, with why and what was rejected.
5. **Commit**: run `git status`; stage only this change's files. List changes you didn't make for the user and leave them out. The message starts with the task ID: `M02-T03: add Davis resistance`. Only the Head Chef commits.
6. **Ask before pushing**: say what would be pushed and where, then ask. Push only after a clear yes. No remote: say the commit is local.

Report: commit hash and message, the files in it, and the next task.
