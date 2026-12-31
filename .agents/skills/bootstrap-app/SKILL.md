---
name: bootstrap-app
description: One-time creation of the Expo app inside this repo. Run manually for the first issue.
disable-model-invocation: true
---

1. Stop if `package.json` already exists.
2. Create branch `agent/<issue>-bootstrap`.
3. Scaffold into a temporary folder inside the repo: `npx create-expo-app@latest .scaffold`.
4. Copy its contents to the root without overwriting existing files (`cp -rn .scaffold/. .`, excluding `.scaffold/.git`), then delete `.scaffold`. Keep our `AGENTS.md` and `README.md`.
5. Remove template demo screens. Create the folders from `docs/architecture.md`.
6. Set in `app.json`: name `Gym`, slug `gym-app`, `android.package` and `ios.bundleIdentifier` = `com.vihtori.gymapp`.
7. Turn on TypeScript `strict`. Add scripts: `typecheck` (`tsc --noEmit`), `lint` (`expo lint`), `test` (`jest`).
8. Install with `npx expo install`: `jest-expo jest @types/jest @testing-library/react-native expo-sqlite drizzle-orm`; `drizzle-kit` and `babel-plugin-inline-import` as dev dependencies. Configure per the Drizzle docs for Expo SQLite.
9. Add one smoke test. Give the home screen the visible text `Gym` so `.maestro/smoke.yaml` passes.
10. Record the SDK version in `docs/architecture.md`.
11. Run `bash scripts/verify.sh`, then follow steps 6 to 9 of the `ship-issue` skill.
