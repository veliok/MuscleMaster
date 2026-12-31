---
name: plan-issues
description: Splits a feature idea or roadmap item into small GitHub issues with testable acceptance criteria.
---

1. Read `docs/product.md`. Reject anything out of scope and say why.
2. Split into issues that each fit one PR (roughly under 400 changed lines).
3. Each issue has: Goal (one sentence), Acceptance criteria (checkable), Out of scope, Depends on.
4. Create with `gh issue create --label ready`. Use `--label blocked` if a dependency is still open.
