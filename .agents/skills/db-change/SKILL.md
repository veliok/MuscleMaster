---
name: db-change
description: Changing the SQLite schema or writing migrations. Use whenever a table or column changes.
---

1. Edit `src/db/schema.ts`.
2. Generate with `npx drizzle-kit generate`. Never hand-edit or delete a migration that is already on `main`.
3. Users have real data: new columns are nullable or have defaults. Dropping or renaming a column needs a data-preserving migration and a note in the PR.
4. Update `docs/architecture.md` if the model changed.
5. Test the repository functions touched.
