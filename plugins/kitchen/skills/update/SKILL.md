---
name: update
description: Update the kitchen plugin, and only this plugin, after asking the user. Use when a session-start note says a newer kitchen version is available, or when the user runs /kitchen:update or asks to update the kitchen plugin or change its update reminders.
---

# Update the kitchen plugin

If the user asked for the update themselves, that is their yes: go to **Yes**. Otherwise ask once with AskUserQuestion, naming the installed and the new version. Offer exactly these answers:

1. **Yes, update**
2. **Remind me in 24 hours**
3. **Remind me later**: I choose when
4. **No, don't ask again**

Then do what they chose and continue with their original request. Run commands in the PowerShell tool on Windows.

- **Yes**: run these from the project folder, exactly as written, one after the other. Stop at the first one that fails.
  1. `git -C "${CLAUDE_PLUGIN_DATA}/../../marketplaces/kitchen-brigade" rev-parse --is-shallow-repository`
  2. Only if that printed `true`: `git -C "${CLAUDE_PLUGIN_DATA}/../../marketplaces/kitchen-brigade" fetch --unshallow`. Claude Code refuses to update this SHA-256 repo from a copy without its history, and every update leaves such a copy again.
  3. `claude plugin marketplace update kitchen-brigade`
  4. `claude plugin update kitchen@kitchen-brigade`

  Never leave out a name (that would touch other plugins), and update nothing else. Then give the new version, say it loads in the next session, and link what changed: https://github.com/BhavikSatish/kitchen-brigade/blob/main/CHANGELOG.md
  If a command fails, show its error and link the manual steps: https://github.com/BhavikSatish/kitchen-brigade#update-or-remove. Save no answer.
- **Remind me in 24 hours**: `node "${CLAUDE_PLUGIN_ROOT}/hooks/update-check.js" later "${CLAUDE_PLUGIN_DATA}" 24`
- **Remind me later**: ask when, turn the answer into hours, and run the same command with that number instead of 24.
- **No**: `node "${CLAUDE_PLUGIN_ROOT}/hooks/update-check.js" never "${CLAUDE_PLUGIN_DATA}"`. Tell the user `/kitchen:update` still works whenever they want it.
- **No answer** (they closed the question): save nothing and don't ask again in this session.

If the user later wants the reminders back, run the "later" command with 0.
