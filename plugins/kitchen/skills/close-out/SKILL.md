---
name: close-out
description: Run the kitchen-brigade close-out after a change - tick the task, rewrite docs/CURRENT_STATE.md, append the monthly history entry, log decisions, save the change with the task ID, then ask before sharing. Use after every finished change, when the user says "close out", or runs /kitchen:close-out.
argument-hint: "[task ID, e.g. M02-T03]"
---

# Close-out

Task: $ARGUMENTS (empty = the task just finished in this conversation; ask if unclear)

Do every step; never skip one. You may give `kitchen:prep` the drafting of steps 1–4 with exact notes, but you check its work and you save.

0. **Team** (`docs/TEAM.md` exists): sync first with the profile's Sync command (it keeps your unsaved work); take new numbers only after it.
1. **Tick the task** in its milestone file: `- [x] **Mxx-Tyy** … _Done YYYY-MM-DD: one line on what was done._` Work found on the way becomes a new task with the next free number; never renumber.
2. **Rewrite `docs/CURRENT_STATE.md`**: the whole file, same headings, new date, under about 6,000 characters (what is finished and explained in the history goes). If a milestone's status changed, update the table in `docs/README.md` too. Team: change only your row and the parts your change affects.
3. **History**: append an entry to this month's `docs/history/YYYY-MM.md` in the format given in `docs/history/README.md`. A new month means a new file and a new row in that README's table. If the file is over ~400 lines, rename it to `YYYY-MMa.md`, continue in `YYYY-MMb.md`, and fix the table. Include the line `Brigade: <who did what>` (or `Chef only`). Team: end the title with `@name`.
4. **Decisions**: every choice someone could later ask "why?" about goes in `docs/DECISIONS.md` as the next `D-nnn`, with why and what was rejected, in the format the file already uses. Team: end the title with `@name`.
5. **Save**: check your changes with the profile's Version control commands; save only this change's files; list changes you didn't make and leave them out. The message starts with the task ID: `M02-T03: add Davis resistance`. Only the Head Chef saves.
6. **Ask before sharing**: say what would be shared (push, submit) and where, then ask. Share only after a clear yes, then unlock any files you locked. If it's refused because others shared first: sync (conflicts as the profile's Sync line says), renumber any clashing task or D-number per `docs/TEAM.md`, then ask again. No remote: say the change is saved locally.

Report: the saved change's ID and message, the files in it, and the next task.
