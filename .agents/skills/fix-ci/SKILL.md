---
name: fix-ci
description: Diagnoses a failing GitHub Actions check on the current pull request.
---

1. `gh pr checks`, then `gh run view <run-id> --log-failed`.
2. Name the first real error and its cause before changing anything.
3. Reproduce locally if possible (`bash scripts/verify.sh`).
4. Fix the cause. Never weaken a test or a workflow to get green.
5. Push and `gh pr checks --watch`. Infrastructure flakes: `gh run rerun <run-id> --failed`, once.
