---
name: close-out
description: Run the kitchen-brigade close-out after a change - tick the task, rewrite docs/CURRENT_STATE.md, append the monthly history entry, log decisions, save the change with the task ID, then ask before sharing. Use after every finished change, when the user says "close out", or runs /kitchen:close-out.
argument-hint: "[task ID, e.g. M02-T03]"
---

# Close-out

Task: $ARGUMENTS (empty = the task just finished in this conversation; ask if unclear)

Do every step; never skip one. You may give `kitchen:prep` the drafting of steps 2–5 with exact notes, but you check its work and you save.

0. **Team** (`docs/TEAM.md` exists): sync first with the profile's Sync command (it keeps your unsaved work); take new numbers only after it.
1. **Save what is only in the chat.** The next session knows nothing but the docs. Go through the whole conversation, also remarks made in passing, and write down everything about the project that no doc holds yet:
   - ideas for later: `docs/milestones/BACKLOG.md`
   - choices, constraints and options the user rejected, each with the reason: `docs/DECISIONS.md` (step 5)
   - how the user wants to work: `CLAUDE.md`, or `CLAUDE.local.md` if it is personal in a team
   - the direction, or how a part should look, feel or behave: `docs/VISION.md` or the page that fits, by its "How this grows" rules. Write what the user said, in their words; ask before you add anything you concluded yourself. No `VISION.md`: put it in `docs/DECISIONS.md`.
   - unfinished thinking: "Open questions" in `docs/CURRENT_STATE.md`

   Then check the size of the vision pages you changed and split any that got long.
2. **Tick the task** in its milestone file: `- [x] **Mxx-Tyy** … _Done YYYY-MM-DD: one line on what was done._` Work found on the way becomes a new task with the next free number; never renumber.
3. **Rewrite `docs/CURRENT_STATE.md`**: the whole file, same headings, new date. Aim for about 6,000 characters by moving detail out, never by deleting it: take something out only when it is already in the history, decisions, backlog or vision. Known problems and open questions always stay. If a milestone's status changed, update the table in `docs/README.md` too. Team: change only your row and the parts your change affects.
4. **History**: append an entry to this month's `docs/history/YYYY-MM.md` in the format given in `docs/history/README.md`. A new month means a new file and a new row in that README's table. If the file is over ~400 lines, rename it to `YYYY-MMa.md`, continue in `YYYY-MMb.md`, and fix the table. Include the line `Brigade: <who did what>` (or `Chef only`). Team: end the title with `@name`.
5. **Decisions**: every choice someone could later ask "why?" about goes in `docs/DECISIONS.md` as the next `D-nnn`, with why and what was rejected, in the format the file already uses. Team: end the title with `@name`.
6. **Save**: check your changes with the profile's Version control commands; save only this change's files; list changes you didn't make and leave them out. The message starts with the task ID: `M02-T03: add Davis resistance`. Only the Head Chef saves.
7. **Ask before sharing**: say what would be shared (push, submit) and where, then ask. Share only after a clear yes, then unlock any files you locked. If it's refused because others shared first: sync (conflicts as the profile's Sync line says), renumber any clashing task or D-number per `docs/TEAM.md`, then ask again. No remote: say the change is saved locally.

Report: the saved change's ID and message, the files in it, what step 1 saved and where (or "nothing unwritten"), so the user can spot what is missing, and the next task.
