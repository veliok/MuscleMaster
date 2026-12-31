---
name: write-tests
description: How to write unit and component tests in this project. Use before implementing logic or when adding test coverage.
---

- Put tests next to the code: `foo.ts` and `foo.test.ts`. Never inside `app/` (Expo Router treats files there as routes).
- `src/domain`: pure table-driven tests with edge cases (no history, zero reps, rounding, boundaries).
- Expected values come from the rules in `docs/architecture.md`, never from running the implementation and copying its output.
- Repositories: test query logic against an in-memory database; do not mock the function under test.
- Components: query by role or label, assert what the user sees.
- Write the test, see it fail for the right reason, then implement.
