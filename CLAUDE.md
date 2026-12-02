# OrangeHRM AI-Assisted UI QA - Project Guidance

AI-assisted end-to-end UI QA for the public OrangeHRM demo. Claude Code runs the QA workflow through
project skills and Playwright MCP; Playwright Test + TypeScript holds the permanent automation.

**Start here:** read `docs/status.md` for the current state and next steps, then `config/project.md`
for the application, scope and data rules. Do not start work before reading both.

## Structure

| Path | What it is |
|---|---|
| `config/project.md` | The only place for project facts: URL, in-scope and out-of-scope modules, browser, test-data rules. Skills read it; they never hard-code project details. |
| `.claude/skills/` | The workflow. `reusable-ui-qa` is shared policy; `ui-qa-*` are the seven milestone skills (see below). |
| `prompts/` | The prompts used to start each milestone. |
| `artifacts/01-prd` … `artifacts/05-automation`, `artifacts/final` | Output of each milestone, in order. |
| `automation/` | Playwright Test suite: `pages/` (page objects), `fixtures/`, `tests/`, `utils/` (test data, env). |
| `evidence/` | Bug reports (`evidence/bugs/`) and screenshots. |
| `logs/session-index.md` | Record of the AI sessions and MCP calls that produced the artifacts. |
| `templates/` | Clean HTML report templates. |
| `docs/` | `status.md` (progress) and `test-conventions.md` (automation rules). |

## Workflow - one milestone at a time

1. `ui-qa-prd` → `artifacts/01-prd/prd.md`
2. `ui-qa-exploration` (Playwright MCP) → `artifacts/02-exploration/exploration.md`
3. `ui-qa-test-design` → `artifacts/03-test-design/test-cases.csv` + review
4. `ui-qa-execution` (Playwright MCP) → execution results, bug reports, manual report
5. `ui-qa-automation` → `automation/` + automation report
6. `ui-qa-healing` → healed suite, final automation report
7. `ui-qa-finalize` → QA summary, traceability report, workflow diagram

Every milestone skill is manual (`disable-model-invocation: true`): it runs only when the tester asks,
and the tester reviews its output before the next milestone starts. Never chain milestones on your own.

## Rules

- **Scope:** UI testing only, limited to the modules in `config/project.md`. Report anything outside scope; do not test it.
- **Evidence over assumption:** label findings OBSERVED, INFERRED or UNKNOWN. Never invent application behavior.
- **Defects:** before calling something a product defect, check it against the PRD, exploration evidence and a second
  reproduction. Before changing automation after a failure, classify it (product defect, selector, synchronization,
  test data, environment). Never "heal" a test into passing over a real product defect.
- **Gates:** execute only `Valid in Scope = Yes`; automate only `Valid in Scope = Yes` AND `Needs Automation = Yes`.
- **Test data:** create records with the `AIQA` prefix, clean up only records the current run created, never touch other users' data.
- **Secrets:** environment values live in `.env` (gitignored; template `.env.example`). Never commit credentials,
  tokens or data from any other project, and never paste real customer or employer data into this repository.
- **Traceability:** keep IDs linked: Requirement → Exploration finding → Test case → Execution result → Bug → Automated test.

## Commands

```sh
npm ci
npx playwright install chromium
npm test            # headless run
npm run test:headed # watch it run
npm run report      # open the last HTML report
```

Keep `docs/status.md` updated at the end of every session.
