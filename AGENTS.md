# AGENTS.md

Gym tracker for Android and iOS. Portfolio project built by coding agents; the owner reviews and merges PRs, nothing else.

## Read when relevant
- `docs/product.md`: what to build and what not to build
- `docs/architecture.md`: stack, layers, data model, progression rules
- `docs/roadmap.md`: task order

## Commands
- Verify everything: `bash scripts/verify.sh` (must pass before every commit)
- One test: `npx jest path/to/file.test.ts`
- Add a dependency: `npx expo install <pkg>` (never plain `npm install` for native or Expo packages)

## Hard rules
1. One issue = one branch = one PR. Branch name: `agent/<issue>-<slug>`. Never commit to `main`.
2. Never merge a PR, force-push, rewrite history or add the `infra-approved` label.
3. Never weaken a check to make it pass: no deleted or skipped tests, no `any`, `@ts-ignore` or `eslint-disable`, no loosened config.
4. Do not edit `AGENTS.md`, `.agents/`, `.github/` or `scripts/` unless the issue is about them.
5. No accounts, server, analytics or network calls in the app. Data stays on the device.
6. No secrets in the repo.
7. Check current library docs before using an API you are unsure of. Expo changes between SDK versions: use `https://docs.expo.dev` for the version in `package.json`.
8. A new dependency needs one line of justification in the PR.

## Working with limited model requests
The models are free and rate limited (20 requests/minute, 1000/day, failures count).
- Search with `grep` and `find_path` before reading files; read only what you need.
- Make related edits together. Run `verify.sh` once per batch of changes, not per file.
- At most one subagent at a time.
- If the same error survives 3 fix attempts, stop (see below).

## When blocked
Commit what works, open a **draft** PR, and write: what you tried, the exact error, and one question. Do not guess at product decisions.

## Definition of done
- Acceptance criteria in the issue are met
- New logic has tests; `bash scripts/verify.sh` passes
- UI changes have or update a Maestro flow in `.maestro/`
- PR uses the template and includes the reviewer findings
