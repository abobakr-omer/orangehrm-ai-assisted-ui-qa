# OrangeHRM AI-Assisted Playwright Project

[![Playwright tests](https://github.com/abobakr-omer/orangehrm-ai-assisted-ui-qa/actions/workflows/playwright.yml/badge.svg)](https://github.com/abobakr-omer/orangehrm-ai-assisted-ui-qa/actions/workflows/playwright.yml)

An end-to-end QA portfolio project for the OrangeHRM demo. It covers login, password reset, logout, employee search and creation, and employee personal details in Chromium.

The whole QA cycle - from requirements to the final report - runs as an **agentic workflow**: Claude Code follows project skills, drives the live application through **Playwright MCP**, and writes the artifacts, while I review every milestone before the next one starts. The permanent regression suite is **Playwright Test + TypeScript**.

## How the agentic workflow works

```mermaid
flowchart LR
    C[config/project.md<br/>app, scope, data rules] --> P
    P[1 PRD] --> E[2 Exploration<br/>Playwright MCP]
    E --> D[3 Test design<br/>scope + automation gates]
    D --> X[4 Execution<br/>Playwright MCP, bug reports]
    X --> A[5 Automation<br/>Playwright Test]
    A --> H[6 Healing<br/>classify, fix automation only]
    H --> F[7 Final report<br/>summary + traceability]
    R{{Tester review}} -.-> P & E & D & X & A & H & F
```

| Milestone | Skill | Output |
|---|---|---|
| 1 PRD | `ui-qa-prd` | [`artifacts/01-prd/prd.md`](artifacts/01-prd/prd.md) |
| 2 Exploration | `ui-qa-exploration` | [`artifacts/02-exploration/exploration.md`](artifacts/02-exploration/exploration.md) |
| 3 Test design | `ui-qa-test-design` | [`artifacts/03-test-design/test-cases.csv`](artifacts/03-test-design/test-cases.csv) |
| 4 Execution | `ui-qa-execution` | [`artifacts/04-execution/`](artifacts/04-execution/), [`evidence/bugs/`](evidence/bugs/) |
| 5 Automation | `ui-qa-automation` | [`automation/`](automation/) |
| 6 Healing | `ui-qa-healing` | [`artifacts/05-automation/healing-report.md`](artifacts/05-automation/healing-report.md) |
| 7 Finalize | `ui-qa-finalize` | [`artifacts/final/`](artifacts/final/) |

**What keeps the AI honest**
- One shared policy skill ([`reusable-ui-qa`](.claude/skills/reusable-ui-qa/SKILL.md)) applies to every milestone: UI scope only, findings labelled OBSERVED / INFERRED / UNKNOWN, no invented behavior.
- Every milestone skill is manual: nothing runs until the tester asks, and nothing moves on without review.
- Gates: only `Valid in Scope = Yes` cases are executed; only those also marked `Needs Automation = Yes` are automated.
- Failures are classified before any fix. Automation defects are healed; product defects stay visible (see [BUG-PIM-001](evidence/bugs/BUG-PIM-001.md)).
- Traceability from requirement to automated test: [traceability report](artifacts/final/traceability-report.md).
- Project facts live only in [`config/project.md`](config/project.md), so the same skills work for another application.

## Results

The published run recorded **25 passed and 1 failed** - the failure is TC-PIM-003, which targets the documented product defect [BUG-PIM-001](evidence/bugs/BUG-PIM-001.md). That test is now marked as an expected failure, so CI stays green while it keeps guarding the correct behavior. Details: [QA summary](artifacts/final/qa-summary.md) and [project status](docs/status.md).

## Run locally

Requires Node.js 20.12 or newer.

```sh
npm ci
npx playwright install chromium
npm test              # headless
npm run test:headed   # watch the browser
npm run report        # open the HTML report
```

The suite targets the public OrangeHRM demo, whose availability and data can change. To point it at another environment, copy `.env.example` to `.env` and change the values.

## Repository map

| Path | Contents |
|---|---|
| [`CLAUDE.md`](CLAUDE.md) | Guidance every AI session reads first |
| [`.claude/skills/`](.claude/skills/) | The workflow skills |
| [`config/project.md`](config/project.md) | Application, scope and test-data rules |
| [`automation/`](automation/) | Page objects, fixtures, tests, test data |
| [`docs/`](docs/) | [Status](docs/status.md) and [test conventions](docs/test-conventions.md) |
| [`artifacts/`](artifacts/) | Output of each milestone |
| [`logs/session-index.md`](logs/session-index.md) | Record of the AI sessions and MCP calls |
| [`templates/`](templates/) | Reusable report templates |

## What you can reuse

- Start with the [QA summary](artifacts/final/qa-summary.md) for the scope and published results.
- Follow the [traceability report](artifacts/final/traceability-report.md) from requirements to test cases and evidence.
- Reuse the [skills](.claude/skills/), [test templates](templates/) and [Playwright page objects](automation/pages/) for another UI QA project: change `config/project.md` and run the milestones again.
