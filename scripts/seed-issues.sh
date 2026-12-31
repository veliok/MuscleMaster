#!/usr/bin/env bash
# Run once, yourself. Creates one issue per numbered line in docs/roadmap.md.
set -euo pipefail
cd "$(dirname "$0")/.."

if [ -n "$(gh issue list --state all --limit 1 --json number -q '.[].number')" ]; then
  echo "Issues already exist, not seeding" >&2
  exit 1
fi

grep -E '^[0-9]+\. ' docs/roadmap.md | sed -E 's/^[0-9]+\. //' | while IFS= read -r title; do
  gh issue create --title "$title" --label ready </dev/null \
    --body "Roadmap item. Follow docs/product.md and docs/architecture.md.

Acceptance criteria:
- [ ] Behaviour described in the title works as specified in the docs
- [ ] New logic is tested and verify.sh passes"
done
