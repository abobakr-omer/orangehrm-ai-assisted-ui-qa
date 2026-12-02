# OrangeHRM AI-Assisted UI QA - Project Guidance

AI-assisted end-to-end UI QA for the public OrangeHRM demo. Claude Code runs the QA workflow through
project skills and Playwright MCP; Playwright Test + TypeScript holds the permanent automation.

**Start here:** read `docs/status.md` (current state, next steps) and `config/project.md` (application,
scope, data rules). Then report the status of every milestone and ask which route to run - see below.

## Structure

| Path | What it is | Lifetime |
|---|---|---|
| `config/project.md` | The only place for project facts: URL, in-scope and out-of-scope modules, browser, test-data rules | Lasting |
| `.claude/skills/` | The workflow: `reusable-ui-qa` (shared policy), `ui-qa-intake`, and the seven milestone skills | Lasting |
| `artifacts/01-prd` … `05-automation`, `artifacts/final` | Design work of each milestone - what a later cycle starts from | Lasting, updated in place |
| `runs/<RUN_ID>/` | What happened in one test run: `summary.md`, `run-info.json`, `results.json` (+ local HTML report and traces) | Frozen once written |
| `automation/` | Playwright suite: `pages/`, `fixtures/`, `tests/`, `utils/` (test data, env), `reporters/` | Lasting |
| `evidence/` | Bug reports (`evidence/bugs/`) and screenshots | Lasting |
| `docs/` | `status.md`, `prerequisites.md`, `test-conventions.md`, `lessons-learned.md`, `CHANGELOG.md` | Lasting |
| `prompts/`, `templates/`, `logs/` | Milestone prompts, report templates, record of past AI sessions | Lasting |

**The placement rule:** design work goes to `artifacts/`; evidence of one execution goes to `runs/`; code goes to `automation/`.

## Workflow

**Before any work:** report each milestone as done / in progress / missing, then ask which route:

| Route | Milestones |
|---|---|
| **Manual** | 1 PRD → 2 Exploration → 3 Test design → 4 Execution (its report is the final output) |
| **Automation** | 1 PRD → 2 Exploration → 3 Test design → 5 Automation → 7 Finalize (6 Healing only when asked) |
| **One milestone** | Show which of its inputs exist, then wait for confirmation |

| # | Skill | Output |
|---|---|---|
| - | `ui-qa-intake` | Approved proposal for new scope (always first for a new module, feature or user story) |
| 1 | `ui-qa-prd` | `artifacts/01-prd/prd.md` |
| 2 | `ui-qa-exploration` | `artifacts/02-exploration/exploration.md` |
| 3 | `ui-qa-test-design` | `artifacts/03-test-design/test-cases.csv` + review |
| 4 | `ui-qa-execution` | `artifacts/04-execution/` results and manual report, bug reports |
| 5 | `ui-qa-automation` | `automation/` + automation report |
| 6 | `ui-qa-healing` | healed suite, final automation report |
| 7 | `ui-qa-finalize` | QA summary, traceability report, workflow diagram |

Every skill is manual (`disable-model-invocation: true`) and stops after its milestone for the tester's review.
Never chain milestones, never resume or restart without asking.

## Rules

- **Scope:** UI testing only, limited to `config/project.md`. Report anything outside it; do not test it.
- **Evidence over assumption:** label findings OBSERVED, INFERRED or UNKNOWN. Never invent behavior.
- **Missing inputs:** stop and say what is missing; continue only if the tester asks, listing the gaps in the output.
- **Defects:** confirm against the PRD, exploration evidence and a second reproduction before calling a product defect.
  Classify every failure (product, selector, synchronization, test data, environment, automation logic) before changing code.
  Never heal a product defect - mark the test `test.fail(...)` and link the bug report.
- **Gates:** execute only `Valid in Scope = Yes`; automate only `Valid in Scope = Yes` AND `Needs Automation = Yes`.
- **Browser mode:** ask headed or headless before every browser session (`playwright` = visible, `playwright-headless`).
- **Secrets:** values live in `.env` (gitignored; template `.env.example`). Never type a password into an MCP tool call -
  use `npm run auth:session`. Never commit credentials or any other project's or employer's data.
- **Docs for the installed version:** use the `context7` MCP server for Playwright APIs at the version in `package-lock.json`.
- **Run records:** never edit or delete a `runs/<RUN_ID>/` folder; cite the `RUN_ID` when an artifact uses a run's results.
- **Test data:** `AIQA` prefix, clean up only what the current run created, never touch other users' data.
- **Traceability:** Requirement → Exploration finding → Test case → Execution result → Bug → Automated test → Run.

## Commands

```sh
npm ci && npx playwright install chromium
npm test              # run the suite → runs/<RUN_ID>/
npm run test:headed   # watch it run
npm run test:list     # list the 26 tests without running them
npm run report        # open the latest run's HTML report
npm run auth:session  # save a logged-in session for the AI browser
```

Keep `docs/status.md` updated at the end of every session, and `docs/CHANGELOG.md` when structure or rules change.
