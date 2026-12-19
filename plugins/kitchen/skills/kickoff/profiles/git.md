<!-- Kickoff: for git projects, copy everything below into CLAUDE.md "Project profile" as the Version control section and fill the <placeholders>. Lines without *to verify* were used on a real project. -->
### Version control
- **Tool:** git, hosted on <HOST, e.g. GitHub>; default branch `main`.
- **Sync** (get the latest): `git pull --rebase --autostash` (keeps unsaved work). On a conflict: for files under `docs/`, merge by keeping both sides as `docs/TEAM.md` says, show the user the merged result, then `git rebase --continue`. For any other file, stop and tell the user. Never force anything.
- **See my changes:** `git status --short`; saved but not shared: `git log --oneline @{u}..`
- **Save** (stays on this machine): `git add <this change's files>` then `git commit -m "Mxx-Tyy: summary"`
- **Share** (others see it; **ask first**): `git push`
- **Find a task's changes:** `git log --grep "Mxx-Tyy"`
- **Lock** files that can't be merged: `git lfs lock <file>` / `git lfs unlock <file>`; who holds what: `git lfs locks` *to verify: needs a host with Git LFS locking, e.g. GitHub*
- **Ignore and large files:** `.gitignore` for the stack; `.gitattributes` starting with `* text=auto eol=lf`; Git LFS rules for large binary files, if any. Team projects: add `CLAUDE.local.md` to `.gitignore`, and `docs/history/*.md merge=union` to `.gitattributes` (history is append-only, so git keeps both people's entries).
- **Never** force-push, rewrite shared history or delete a branch others use without the user's explicit yes.
