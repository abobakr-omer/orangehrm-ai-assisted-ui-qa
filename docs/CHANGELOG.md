# Changelog

## 2026-12-02 - Run history, routes and intake

- **Run history:** every `npm test` writes `runs/<RUN_ID>/` with `summary.md` and `run-info.json` (date, commit, browser,
  environment, per-test outcome); raw `results.json`, the HTML report and traces stay local and are attached to CI runs.
  `npm run report` opens the latest run.
- **Two routes:** Manual (1 → 2 → 3 → 4) and Automation (1 → 2 → 3 → 5 → 7, healing on request), with a status check
  and route choice before any work.
- **New `ui-qa-intake` skill** for new modules, features or user stories: overlap check and an approved proposal before anything is created.
- **Shared policy additions:** missing-input handling (stop, or continue with declared gaps), headed/headless choice before
  every browser session, no secrets in AI tool calls (`npm run auth:session`), Context7 for version-matched Playwright docs.
- **MCP servers:** `playwright` (visible), `playwright-headless`, `context7`.
- **CI:** each run gets its own `RUN_ID`, the summary is shown on the job page, and the whole run folder is uploaded.
- **Docs:** `prerequisites.md`, this changelog, `lessons-learned.md`.
- **Healing (environment):** the shared demo's date format changed to `dd-yyyy-mm`, failing TC-PIM-012 and TC-PIM-015.
  Both now read the format from the field placeholder (`PersonalDetailsPage.dateFormat()` / `formatDate()`); expected behavior unchanged.

## 2026-12-02 - Restructure

- Added `CLAUDE.md`, `docs/status.md`, `docs/test-conventions.md`; skill headers and descriptions.
- Renamed `automation script/` to `automation/`; base URL and credentials moved to `automation/utils/env.ts` (`.env` override).
- TC-PIM-003 marked as an expected failure for BUG-PIM-001.
- Pinned the Playwright MCP version; added the GitHub Actions workflow.
- Removed a report template that did not belong to this project, including from the git history.

## 2026-09-10 - First complete QA cycle

- Milestones 1-7 completed for Authentication and PIM: PRD, exploration, 29 test cases, manual execution,
  26 automated tests, healing, final report. Published run: 25 passed, 1 failed on the documented BUG-PIM-001.
