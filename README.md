# OrangeHRM AI-Assisted Playwright Project

[![Playwright tests](https://github.com/abobakr-omer/orangehrm-ai-assisted-ui-qa/actions/workflows/playwright.yml/badge.svg)](https://github.com/abobakr-omer/orangehrm-ai-assisted-ui-qa/actions/workflows/playwright.yml)

An end-to-end QA portfolio project for the OrangeHRM demo. It covers login, password reset, logout, employee search and creation, and employee personal details in Chromium.

The whole QA cycle - from requirements to the final report - runs as an **agentic workflow**: Claude Code follows project skills, drives the live application through **Playwright MCP**, and writes the artifacts, while I review every milestone before the next one starts. The permanent regression suite is **Playwright Test + TypeScript**, and every run is kept as its own record.

## How the agentic workflow works

```mermaid
flowchart LR
    I[Intake<br/>new scope] -.-> C
    C[config/project.md<br/>app, scope, data rules] --> P[1 PRD]
    P --> E[2 Exploration<br/>Playwright MCP]
    E --> D[3 Test design<br/>scope + automation gates]
    D -->|Manual route| X[4 Execution<br/>manual report, bugs]
    D -->|Automation route| A[5 Automation<br/>Playwright Test]
    A --> R[(runs/RUN_ID<br/>one record per run)]
    A -.->|only on request| H[6 Healing]
    H --> F
    A --> F[7 Finalize<br/>summary + traceability]
```

Every arrow passes a **tester review**: each skill stops after its milestone, and nothing continues without approval.

| Step | Skill | Output |
|---|---|---|
| Intake | `ui-qa-intake` | Approved proposal for a new module, feature or user story |
| 1 PRD | `ui-qa-prd` | [`artifacts/01-prd/prd.md`](artifacts/01-prd/prd.md) |
| 2 Exploration | `ui-qa-exploration` | [`artifacts/02-exploration/exploration.md`](artifacts/02-exploration/exploration.md) |
| 3 Test design | `ui-qa-test-design` | [`artifacts/03-test-design/test-cases.csv`](artifacts/03-test-design/test-cases.csv) |
| 4 Execution | `ui-qa-execution` | [`artifacts/04-execution/`](artifacts/04-execution/), [`evidence/bugs/`](evidence/bugs/) |
| 5 Automation | `ui-qa-automation` | [`automation/`](automation/) |
| 6 Healing | `ui-qa-healing` | [`artifacts/05-automation/healing-report.md`](artifacts/05-automation/healing-report.md) |
| 7 Finalize | `ui-qa-finalize` | [`artifacts/final/`](artifacts/final/) |

**What keeps the AI honest**
- One shared policy ([`reusable-ui-qa`](.claude/skills/reusable-ui-qa/SKILL.md)) for every step: UI scope only, findings labelled OBSERVED / INFERRED / UNKNOWN, no invented behavior.
- A status check and route choice before any work; missing inputs are declared as gaps, never filled with guesses.
- Gates: only `Valid in Scope = Yes` cases run; only those also marked `Needs Automation = Yes` are automated.
- Failures are classified before any fix. Automation defects are healed; product defects stay visible (see [BUG-PIM-001](evidence/bugs/BUG-PIM-001.md)).
- Passwords never go through AI tool calls - the AI browser starts from a saved session.
- Generated code is checked against the docs for the installed Playwright version (Context7).
- Traceability from requirement to automated test to run: [traceability report](artifacts/final/traceability-report.md).

## How to use

Set-up details: [docs/prerequisites.md](docs/prerequisites.md).

### 1. Run the test suite

```sh
npm ci
npx playwright install chromium
npm test              # headless run (about 4 minutes)
npm run test:headed   # watch the browser
npm run test:list     # list the 26 tests without running them
npm run report        # open the latest run's HTML report
```

To test another environment, copy `.env.example` to `.env` and change `BASE_URL` and the credentials.

### 2. Read the results of a run

Each run creates one folder in [`runs/`](runs/):

- `summary.md` - the result table (passed, expected failures, failed, flaky, skipped)
- `run-info.json` - date, git commit, browser, environment and every test's outcome
- `results.json` - raw Playwright results (local and CI only - it contains machine paths)
- `report/` and `test-results/` - HTML report, traces and screenshots (kept locally, attached to CI runs)

A healthy run reads **25 passed · 1 expected failure**: the expected failure is TC-PIM-003, which keeps guarding BUG-PIM-001 until it is fixed.

### 3. Run the AI workflow (Claude Code)

1. Open the repository in Claude Code and approve the project MCP servers once with `/mcp`.
2. If the AI browser needs to be logged in, run `npm run auth:session` first.
3. Ask Claude for the project status. It reports every milestone and asks which route to run:
   - **Manual route:** `/ui-qa-prd` → `/ui-qa-exploration` → `/ui-qa-test-design` → `/ui-qa-execution`
   - **Automation route:** `/ui-qa-prd` → `/ui-qa-exploration` → `/ui-qa-test-design` → `/ui-qa-automation` → `/ui-qa-finalize` (use `/ui-qa-healing` when tests fail)
   - **One step:** call any single skill; it shows which inputs exist and asks before running.
4. Review each output before the next step. Claude asks "visible or headless?" before every browser session.
5. At the end of the session, ask Claude to update [docs/status.md](docs/status.md).

### 4. Add new scope (another module, feature or user story)

1. Run `/ui-qa-intake` and paste the user story or describe the module.
2. Review its proposal: the `config/project.md` change, overlaps with existing test cases, new IDs, risks.
3. Approve it, then run the Manual or Automation route for the new scope.

### 5. Reuse the workflow for another application

Edit [`config/project.md`](config/project.md) (URL, modules, data rules) and `.env`, then run the milestones from step 1. The skills hold no OrangeHRM-specific facts.

### 6. CI

Every push and pull request to `main` runs the suite on GitHub Actions. Open a run under **Actions** to see the summary on the job page and download the full run folder. Start it by hand with **Run workflow**.

## Repository map

| Path | Contents |
|---|---|
| [`CLAUDE.md`](CLAUDE.md) | Guidance every AI session reads first |
| [`.claude/skills/`](.claude/skills/) | Intake, the seven milestone skills and the shared policy |
| [`config/project.md`](config/project.md) | Application, scope and test-data rules |
| [`automation/`](automation/) | Page objects, fixtures, tests, test data, run reporter |
| [`runs/`](runs/) | One record per test run |
| [`artifacts/`](artifacts/) | Design output of each milestone |
| [`docs/`](docs/) | [Status](docs/status.md) · [Prerequisites](docs/prerequisites.md) · [Test conventions](docs/test-conventions.md) · [Lessons learned](docs/lessons-learned.md) · [Changelog](docs/CHANGELOG.md) |
| [`evidence/`](evidence/) | Bug reports and screenshots |
| [`logs/session-index.md`](logs/session-index.md) | Record of the AI sessions and MCP calls |
| [`templates/`](templates/) | Reusable report templates |

## Results

The published run recorded **25 passed and 1 failed** - the failure is TC-PIM-003, the documented product defect [BUG-PIM-001](evidence/bugs/BUG-PIM-001.md). Details: [QA summary](artifacts/final/qa-summary.md). Every later run is in [`runs/`](runs/).
