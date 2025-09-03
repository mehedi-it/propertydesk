---
name: matching-engine
description: Use for buyer-property and developer-land matching, tolerances, match jobs, cron processing, admin match review and manual match.
---
Read docs/requirements.md section 7. Pure function lib/matching.ts (scoreMatch for buyer-property, scoreLand for developer-land) with vitest tests. Settings from the settings table, never hardcoded.
Exact: category equal, area in preferred areas, price in budget, size in range. Partial: category equal, same upazila, price within range widened by price_tolerance (50%), size widened by size_tolerance (20%). Range modes: exact, approximate (+-10%), range.
Only Active properties. Exclude draft, pending, rejected, inactive, archived, sold.
Triggers insert match_jobs rows (no heavy work in the form submit). The cron tick processes up to 20 jobs per run; nightly rescan for changed records. One match per (kind, requirement, property); re-run updates it; notify admin only for a new match or Partial->Exact. Store matched and unmatched criteria. Admin manual match: create, confirm, dismiss with reason. Statuses: new confirmed contacted dismissed. Buyers and developers see "Suggested match - not a guarantee" and public fields only.
