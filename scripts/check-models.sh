#!/usr/bin/env bash
# Checks that the configured free models still exist and shows today's remaining requests.
set -euo pipefail
cd "$(dirname "$0")/.."

ids=$(grep -oE '[a-z0-9-]+/[a-z0-9.-]+:free' zed/user-settings.jsonc | sort -u)
list=$(curl -fsS https://openrouter.ai/api/v1/models)

for id in $ids; do
  if grep -qF "\"id\":\"$id\"" <<<"$list"; then echo "OK      $id"; else echo "MISSING $id"; fi
done

if [ -n "${OPENROUTER_API_KEY:-}" ]; then
  curl -fsS https://openrouter.ai/api/v1/key -H "Authorization: Bearer $OPENROUTER_API_KEY" |
    python3 -c 'import json,sys; print("Daily free requests:", json.load(sys.stdin)["data"].get("free_model_daily_requests"))'
fi
