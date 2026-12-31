#!/usr/bin/env bash
# Run once, yourself, after the first push of this kit to a PUBLIC repo.
# Creates labels and protects main. Add --require-approval if the agent uses a separate GitHub account.
set -euo pipefail

for label in ready blocked infra-approved; do
  gh label create "$label" --force
done

reviews=null
if [ "${1:-}" = "--require-approval" ]; then
  reviews='{"required_approving_review_count":1}'
fi

repo=$(gh repo view --json nameWithOwner -q .nameWithOwner)
gh api -X PUT "repos/$repo/branches/main/protection" --input - <<JSON
{
  "required_status_checks": { "strict": true, "contexts": ["verify", "protected-paths", "android", "ios"] },
  "enforce_admins": true,
  "required_pull_request_reviews": $reviews,
  "restrictions": null,
  "allow_force_pushes": false,
  "allow_deletions": false
}
JSON
echo "main is protected"
