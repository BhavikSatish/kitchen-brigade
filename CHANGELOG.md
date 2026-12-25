# Changelog

Newest first. **Existing projects** says what to edit by hand, because updating the plugin doesn't change files kickoff already copied into a project.

## 0.7.0
- New, optional `/kitchen:manager`: one session per project that hands out the work. Each task runs in its own session, one at a time, so every conversation stays readable. The manager never edits files or commits, and starts nothing without your go-ahead.
- Starting sessions needs the Claude desktop app. Elsewhere the manager gives you the brief to paste into a new session.
- If you don't use it, nothing changes: one session still does everything.
- **Existing projects**, only if you want to use it, in `docs/WORKFLOW.md`:
  - Under "The kitchen", replace "The session you talk to is always the Head Chef." with:
    ```
    The session you talk to is always the Head Chef, except a [manager session](#manager-session-optional), which only hands out tasks.
    ```
  - Above "Useful phrases", add:
    ```
    ## Manager session (optional)
    `/kitchen:manager` turns a session into the project's manager. It names the next task, starts a session for it after your go-ahead, and checks the commit, the tick and `docs/CURRENT_STATE.md` afterwards. It never edits files or commits. You approve the plan and give feedback in the task's own session, then return to the manager and say "next". One task at a time. Without it, one session does everything, as above.
    ```
  - In the "Useful phrases" table, add:
    ```
    | `/kitchen:manager` | Makes this session the manager: one session per task |
    ```

## 0.6.1
Saving tokens must not cost Claude its understanding of the project.
- New `docs/VISION.md`: what the project is meant to be. It splits into detailed pages (art, design, code, a level, a boss) as it grows, and Claude reads the ones that fit the task.
- Every plan says how it serves the vision, and flags a conflict before anything is built.
- When the vision doesn't cover how something should look, feel or behave, Claude asks what you have in mind before it offers a design. Ask for ideas if you want some.
- The close-out first saves what was only said in the chat: ideas, choices, rejected options and preferences.
- Detail is moved out of `CURRENT_STATE.md`, never deleted. Its size is a guide, not a limit.
- For design and planning, Claude and the agents read whole documents; partial reading is for looking up facts.
- **Existing projects:** `/kitchen:next-task` offers once to draft the vision page with you. After a yes, also add this under "Rules" in `CLAUDE.md`, so that requests made without `/kitchen:next-task` follow the vision too:
  > **The vision guides every plan.** Before you plan or change a part (a level, a boss, a system, a look), open `docs/VISION.md` first, then only the pages its index lists for that part; leave the others closed. If no page or line says how that part should look, feel or behave, ask the user what they have in mind and stop there: offer no design until they answer, unless they ask you for ideas. If the request conflicts with the vision, say so first. Only the user changes what the vision means.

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
