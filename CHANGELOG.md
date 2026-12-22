# Changelog

Newest first. **Existing projects** says what to edit by hand, because updating the plugin doesn't change files kickoff already copied into a project.

## 0.6.0
Less re-reading and fewer turns, based on measurements of a real project.
- When a conversation passes about 150,000 tokens, Claude offers a close-out and a fresh session.
- Claude and the agents read only the part of a long document or PDF they need (`read-doc`), and see a whole git change in one result (`review-diff`).
- **Changed:** the Cook now has file, shell and web tools only. Work that needs MCP tools, such as the Unity editor, stays with the Head Chef.
- New projects get shorter docs: one heading per decision and a size limit for `CURRENT_STATE.md`.
- **Existing projects**, optional:
  - `docs/CURRENT_STATE.md`: cut it to about 6,000 characters. It is read in every session.
  - `docs/DECISIONS.md`: nothing to do; the old format still works.
  - `docs/PROJECT_PROFILE.md`: if a station works through MCP tools, note that only the Head Chef uses it.

## 0.5.0
- When a newer version exists, Claude asks whether to update this plugin: yes, remind me in 24 hours, remind me later, or never ask again.
- New `/kitchen:update`. Removing and re-adding the marketplace is no longer needed.
- Prep's description no longer suggests it can rename files; it can rename text inside them.
- **Updating from 0.4.2 or older:** update once by hand, as the [README](README.md#on-042-or-older-update-once-by-hand) says.
- **Existing projects:** no files to edit.

## 0.4.2 and older
See the [commit history](https://github.com/BhavikSatish/kitchen-brigade/commits/main).
