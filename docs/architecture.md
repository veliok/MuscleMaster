# Architecture

## Stack
- Expo (latest stable SDK at bootstrap), React Native, TypeScript `strict`
- Expo Router
- `expo-sqlite` + Drizzle ORM with generated migrations
- Jest (`jest-expo`) + React Native Testing Library
- Maestro for end-to-end flows
- Chart library: chosen in the charts issue and recorded in `docs/decisions/`

## Layers (dependencies point downward only)
```
app/              routes and screens, no business logic
src/features/*    components and hooks per feature
src/db/           schema, migrations, repositories (only place that touches SQL)
src/domain/       pure TypeScript: progression, 1RM, volume (no React, no DB)
```

## Data model
- `exercise(id, name, muscle_group, is_custom, weight_step_g)`
- `program(id, name)`, `program_day(id, program_id, name, position)`
- `program_item(id, day_id, exercise_id, position, sets, rep_min, rep_max)`
- `session(id, day_id?, started_at, finished_at?)`
- `set_entry(id, session_id, exercise_id, position, weight_g, reps, completed_at)`

Weights are integers in grams. Timestamps are UTC epoch milliseconds.

## Progression rules (double progression)
For each program item, look at the last finished session containing the exercise:
1. No history: no weight suggestion, target `rep_min`.
2. All target sets reached `rep_max` at the top weight: add `weight_step_g`, target `rep_min`.
3. Otherwise: same weight, target one more rep than the weakest set, capped at `rep_max`.
4. Missed `rep_min` in the last two sessions at the same weight: reduce by 10 %, rounded down to `weight_step_g`.

Rule 4 wins over rule 3. Every rule has a unit test.

## Estimated 1RM
Epley: `weight * (1 + reps / 30)`; only for sets with 1 to 12 reps; a single rep returns the weight itself.
