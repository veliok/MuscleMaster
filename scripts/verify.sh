#!/usr/bin/env bash
# The single quality gate, used by the agent and by CI.
set -euo pipefail
cd "$(dirname "$0")/.."

if [ ! -f package.json ]; then
  echo "verify: app not bootstrapped yet, nothing to check"
  exit 0
fi

npm run typecheck
npm run lint -- --max-warnings=0
npm test -- --ci
npx --yes expo-doctor

if grep -rnE '\b(it|test|describe)\.(skip|only)\b|@ts-ignore|eslint-disable' app src 2>/dev/null; then
  echo "verify: skipped tests or suppressed checks found" >&2
  exit 1
fi
echo "verify: OK"
