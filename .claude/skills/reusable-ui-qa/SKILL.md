---
name: reusable-ui-qa
description: Shared policy for every UI QA milestone (scope, data safety, OBSERVED/INFERRED/UNKNOWN, traceability, scope and automation gates, failure classification). Policy only - it never starts a milestone. Read it before running any ui-qa-* milestone skill.
disable-model-invocation: true
---

# Reusable UI QA — Shared Core Policy

## Purpose

This skill defines shared rules used by all UI QA milestone skills.

This skill is POLICY ONLY.

It must NOT automatically:

- infer the next milestone
- start a milestone
- continue an unfinished milestone
- generate artifacts unless explicitly requested
- execute browser work unless explicitly requested

Project-specific information must never be hard-coded here.

Always read project-specific information from:

`config/project.md`

---

# Invocation Behavior

When `/reusable-ui-qa` is invoked:

1. Load these reusable QA rules.
2. Do NOT inspect repository state to automatically decide what milestone to execute.
3. Do NOT automatically start:
   - PRD generation
   - exploration
   - test design
   - execution
   - automation
   - healing
   - reporting
4. Wait for an explicit tester instruction or milestone-specific skill.

---

# General Rules

1. Perform UI testing only.
2. Do not perform API testing.
3. Read project URL, environment, browser, scope, and data rules from:
   `config/project.md`
4. Never hard-code:
   - project modules
   - application URLs
   - credentials
   - usernames
   - business data
   - test records
5. Do not expand configured scope without explicitly reporting it.
6. Separate information into:
   - OBSERVED
   - INFERRED
   - UNKNOWN
7. Do not invent application behavior.
8. Use Playwright MCP when live browser interaction is required.
9. Generate unique owned test data when creating records.
10. Do not modify or delete records belonging to other users.
11. Clean up only records created by the current test/run where safe.
12. Preserve evidence for important actions and failures.
13. Never expose secrets or credentials in reports or evidence.

---

# Traceability

Maintain traceability across:

Requirement
→ Exploration Finding
→ Test Case
→ Execution Result
→ Bug
→ Automated Test

Where applicable, preserve IDs across milestones.

---

# Scope Gate

Execute only test cases where:

`Valid in Scope = Yes`

Never execute:

`Valid in Scope = No`

---

# Automation Gate

Automate only test cases where:

`Valid in Scope = Yes`

AND

`Needs Automation = Yes`

---

# Failure Classification

Before changing automation after a failure, classify it as one of:

- PRODUCT_DEFECT
- SELECTOR_DEFECT
- SYNCHRONIZATION_DEFECT
- TEST_DATA_DEFECT
- AUTOMATION_LOGIC_DEFECT
- ENVIRONMENT_DEFECT
- REQUIREMENT_AMBIGUITY

---

# Healing Policy

Healing is allowed only for:

- SELECTOR_DEFECT
- SYNCHRONIZATION_DEFECT
- TEST_DATA_DEFECT
- AUTOMATION_LOGIC_DEFECT

Environment issues may be mitigated where appropriate, but must be documented separately.

Never heal:

`PRODUCT_DEFECT`

Never change or weaken an expected result merely to make a failing test pass.

---

# Evidence Rules

For browser activities:

- use Playwright MCP
- preserve important screenshots
- preserve failure evidence
- preserve traces when useful
- never expose secrets
- use project-relative evidence paths

---

# Report Template Policy

Report templates are STYLE AND STRUCTURE references only.

Never reuse old template data such as:

- project name
- old test IDs
- old counts
- old environments
- old URLs
- old dates
- old bugs
- old evidence
- old expected results
- old actual results

All report data must come from current project artifacts.

---

# Completion Rule

At the end of every milestone:

1. Validate generated artifacts.
2. Report assumptions.
3. Report unknowns.
4. Report scope violations.
5. Record MCP/tools used.
6. Preserve relevant evidence.
7. Stop after the requested milestone.
8. Do NOT automatically start the next milestone.
---

# Before Any Work - Status Check and Route Choice

Before starting any milestone, report the current state of every milestone (done / in progress / missing,
with the artifact path) and ask the tester which route to run:

| Route | Milestones |
|---|---|
| Manual | 1 PRD → 2 Exploration → 3 Test design → 4 Execution (manual report is the final output) |
| Automation | 1 PRD → 2 Exploration → 3 Test design → 5 Automation → 7 Finalize, with 6 Healing only when the tester asks |
| One milestone | A single named milestone - show which of its inputs exist and wait for confirmation |

Never assume the tester wants to resume, and never assume they want to start again.
New scope (a new module, feature or user story) always goes through `ui-qa-intake` first.

---

# Missing Inputs

If a milestone's required input is missing, stop and say exactly what is missing.
The tester may explicitly choose to continue anyway. In that case:

1. Work only from the inputs that exist.
2. List every missing input at the top of the output artifact.
3. Mark each affected section as a GAP.
4. Never fill a gap with assumed behavior.

A run that continued with missing inputs must say so in its output and in the completion report.

---

# Browser Mode

Before every live browser session, ask: visible (headed) or headless?

- Recommended: visible for exploration and manual execution (milestones 2 and 4) - use the `playwright` MCP server.
- Recommended: headless for automation work (milestones 5 and 6) - use the `playwright-headless` MCP server.

A recommendation is not a decision: always ask.

---

# Credentials and Sessions

- Never type a password, token or other secret into an MCP tool call - tool arguments are visible in the transcript.
- To work logged in, the tester runs `npm run auth:session`, which logs in from `.env` and saves the session to
  `.auth/session.json` (gitignored); start the browser from that saved session.
- If no session exists and login is needed, stop and ask the tester.

---

# Documentation for the Installed Versions

When writing or fixing Playwright code, look up the API in the `context7` MCP server for the exact
`@playwright/test` version in `package-lock.json`, instead of relying on memory.

---

# Run History

- Every `npm test` writes one folder: `runs/<RUN_ID>/` with `summary.md`, `run-info.json`, `results.json`,
  plus the local HTML report and traces.
- A run folder is the record of one execution. Never edit or delete it.
- Milestone artifacts (`artifacts/`) are the lasting design work. When a milestone uses a run's results
  (for example the automation baseline in `artifacts/05-automation/results.json`), cite the `RUN_ID` it came from.
