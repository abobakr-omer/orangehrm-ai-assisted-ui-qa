# Milestone 5 — Playwright UI Automation Prompt

## Purpose

Generate, execute, debug, heal, and report Playwright UI automation for only the tester-approved automation candidates.

The automation must preserve real product defects and must never change expected results just to make tests pass.

---

## Inputs

Read:

- `config/project.md`
- `artifacts/01-prd/prd.md`
- `artifacts/02-exploration/exploration.md`
- `artifacts/03-test-design/test-cases.csv`
- `artifacts/03-test-design/test-suite-review.md`
- `artifacts/04-execution/execution-results.csv`
- `artifacts/04-execution/manual-execution-report.html`
- `evidence/bugs/BUG-PIM-001.md`

---

## Required Tools

Use:

- Claude Code
- Playwright Test
- TypeScript
- Playwright MCP when browser inspection or debugging is required

Do not perform API testing.

---

## Expected Outputs

Create or update:

- `playwright.config.ts`
- Playwright tests under `tests/`
- Page Objects under `pages/` where useful
- Fixtures under `fixtures/` where useful
- Utilities under `utils/` where useful
- `artifacts/05-automation/automation-execution-report.html`
- `artifacts/05-automation/healing-report.md`

---

# Automation Selection Gate

Read:

`artifacts/03-test-design/test-cases.csv`

Automate ONLY cases where:

`Valid in Scope = Yes`

AND

`Needs Automation = Yes`

Do NOT automate:

- `Valid in Scope = No`
- `Valid in Scope = Yes` + `Needs Automation = No`

Before generating code, recalculate the selection from the CSV.

Expected current state:

- Total test cases: 29
- Valid in scope: 28
- Automation candidates: 26
- Manual-only valid cases: 2

Do not trust these values blindly.
Verify them from the CSV first.

---

# Traceability

Every automated test must contain its Test Case ID.

Example:

```ts
test('TC-AUTH-001 - Login with valid credentials', async ({ page }) => {
  // test implementation
});