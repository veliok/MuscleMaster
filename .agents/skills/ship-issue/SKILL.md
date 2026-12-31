---
name: ship-issue
description: Takes one GitHub issue from plan to a green pull request without further input. Run manually, optionally with an issue number.
disable-model-invocation: true
---

Run all steps without asking for confirmation. Stop only as described in AGENTS.md "When blocked".

1. **Pick.** Use the given issue number, else the lowest-numbered open issue labelled `ready`: `gh issue list --label ready --state open`. If none, say so and stop.
2. **Sync.** `git switch main && git pull --ff-only`, then `git switch -c agent/<issue>-<slug>`. If the tree is dirty, stop.
3. **Plan.** `gh issue view <n>`, read the relevant docs and code. Write a plan of at most 10 lines: files, tests, risks. Post it as an issue comment.
4. **Tests first** for domain and database logic (skill `write-tests`). Schema changes: skill `db-change`.
5. **Implement** the smallest change that meets the acceptance criteria. UI flows: skill `e2e-flow`.
6. **Verify.** `bash scripts/verify.sh` until green.
7. **Review.** Commit, then spawn one subagent with this task: "Load the skill review-changes and review this branch against issue #<n>. Do not edit files." Fix every `blocker`, verify again. One review round, plus one more only if a blocker was fixed.
8. **PR.** `git push -u origin HEAD`, then `gh pr create` using `.github/pull_request_template.md`. Body includes `Closes #<n>`.
9. **CI.** `gh pr checks --watch`. On failure use skill `fix-ci`, at most 3 rounds.
10. **Report** the PR link, what to look at first, and anything you were unsure about. Do not merge. Do not start another issue.
