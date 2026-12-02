# Project Status

_Last updated: 2 Dec 2026_

## Current state

All seven milestones are complete for the configured scope (Authentication and PIM).

| Milestone | Output | State |
|---|---|---|
| 1 PRD | `artifacts/01-prd/prd.md` | Done |
| 2 Exploration | `artifacts/02-exploration/exploration.md` | Done |
| 3 Test design | `artifacts/03-test-design/test-cases.csv` | Done |
| 4 Execution | `artifacts/04-execution/` + `evidence/bugs/BUG-PIM-001.md` | Done |
| 5 Automation | `automation/` (26 tests) | Done |
| 6 Healing | `artifacts/05-automation/healing-report.md` | Done |
| 7 Finalize | `artifacts/final/` | Done |

## Latest automation run

- **Published run (Sep 2026):** 25 passed, 1 failed. The failure is TC-PIM-003, which targets the documented
  product defect BUG-PIM-001.
- **Re-run after restructuring (2 Dec 2026, local, Chromium):** 26 passed. TC-PIM-003 is now marked as an
  *expected failure* (`test.fail`) so CI stays green while the test still guards the correct behavior.
  If the defect is fixed, Playwright reports an unexpected pass, which is the signal to remove the marker.

## Changes on 2 Dec 2026

- Removed a report template that did not belong to this project, and purged it from the git history.
- Renamed `automation script/` to `automation/` (paths with spaces break links and CLI tools).
  Historical artifacts such as `artifacts/05-automation/results.json` still show the old path; they are a record of the original run.
- Moved the base URL and login credentials into `automation/utils/env.ts`, overridable through `.env` (template `.env.example`).
- Pinned the Playwright MCP version in `.mcp.json` and sent MCP output to the gitignored `.playwright-mcp/`.
- Added a GitHub Actions workflow (`.github/workflows/playwright.yml`) that runs the suite on every push and pull request.
- Added `CLAUDE.md`, this status file and `docs/test-conventions.md`; added headers and clear descriptions to all skills.

## Open items / next steps

- Watch the first CI runs: the public demo is shared, so occasional slowness is expected (CI retries once).
- Possible next scope: Admin or Leave modules - add them to `config/project.md` first, then rerun milestones 1-7 for the new scope.
- Optional: an API-level layer for the endpoints observed during exploration (currently out of scope by design).
