# Working as a team

Several people work on {{PROJECT}}, each with their own Claude session. These rules keep work from colliding. The version control commands are in the Project profile (`docs/PROJECT_PROFILE.md`).

## Who is who
| Person | Role | Approves plans for |
|---|---|---|
{{PEOPLE_ROWS}}

Your name and preferences live in your own `CLAUDE.local.md`, which is never shared. New teammate: install the kitchen plugin, then run `/kitchen:join`.

## Rules
1. **Sync first.** Every session starts by syncing to the latest. With unsaved changes, Claude asks before syncing.
2. **Claim before you start.** A task you take gets your name in its milestone file: `- [ ] **M02-T03** … — @alex`. Claude saves the claim and, after your yes, shares it before building, so others see it. Never take a task someone else has claimed: ask them.
3. **Take numbers right after a sync.** New task IDs and `D-nnn` decisions are numbered only right after syncing. If a sync shows the same number twice, the later one takes the next free number and its references are fixed.
4. **Your row only.** `CURRENT_STATE.md` has a "Who is on what" table: each person changes only their own row. Other sections are updated, not rewritten: keep what others wrote.
5. **Name your entries.** History entries and decisions end their title with `@name`. History is append-only: when a sync brings two new entries, keep both, in date order.
6. **Lock what can't be merged.** Before editing a file that can't be merged (the profile lists them), lock it. If someone else holds the lock, stop and tell the user who. Unlock after sharing.
7. **Share small and often**, always with the user's yes. If a share is refused because others shared first: sync, then ask again. Conflicts in `docs/`: Claude keeps both sides by these rules and shows you the result. Conflicts in any other file: Claude stops and asks you.
8. **One vision.** Before working on a part, read the pages in the `VISION.md` index that fit it. A change of meaning needs the yes of the person who approves plans for that area.
9. **Personal vs shared.** Rules for everyone go in `CLAUDE.md`; personal preferences go in your own `CLAUDE.local.md`.
