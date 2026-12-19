# M00 — Foundation

**Goal:** a safe, versioned project that Claude can build, run and test, with the layout the whole project will use.

**Done when:** {{DONE_WHEN}} <!-- e.g. "the repo is on its remote, every profile line is verified, and one trivial test passes through the profile's test command" -->

## Tasks
<!-- Keep the tasks that apply, add stack-specific ones and one per "to verify" line of the profile. -->
- [ ] **M00-T01** Version control: set up as the profile says (git: `git init`, ignore rules, line endings) and save a first change.
- [ ] **M00-T02** Large files: rules from the profile (skip if none).
- [ ] **M00-T03** Remote or server, and the first share (**the user confirms before sharing**). Team: teammates join with `/kitchen:join`.
- [ ] **M00-T04** Verify the Project profile on this machine: open and close the editor or dev server, build, run the tests. Fix each *to verify* line or mark it proven.
- [ ] **M00-T05** Folder layout from the profile ("Where things go").
- [ ] **M00-T06** One trivial test passes through the profile's test command (proves the test loop works).
- [ ] **M00-T07** Dry-run the brigade: `kitchen:prep` checks every link in `docs/`, `kitchen:sous-chef` (effort low) reviews the last saved change read-only; both report their tools.
{{MORE_TASKS}}

## Notes
- `CLAUDE.md` and `docs/` were created by `/kitchen:kickoff` on {{DATE}}.
