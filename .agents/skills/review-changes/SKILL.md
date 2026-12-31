---
name: review-changes
description: Read-only review of the current branch against its issue. Use in a fresh subagent after implementation.
---

You did not write this code. Do not edit anything.

1. `gh issue view <n>` and `git diff main...HEAD`.
2. Check in this order:
   - Each acceptance criterion: met, with evidence (file and line) or not
   - Bugs: empty data, app restart, async races, units (grams, UTC)
   - Tests: would they fail if the logic were wrong? Any deleted, skipped or weakened?
   - Rules in `AGENTS.md` and layer boundaries
3. Report findings as `blocker` or `note`, each with file, line and a concrete failing scenario. No style opinions. If there is nothing, say so.
