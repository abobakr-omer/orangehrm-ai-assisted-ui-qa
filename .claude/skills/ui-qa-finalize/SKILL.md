---
name: ui-qa-finalize
description: Milestone 7 - produce the final QA summary, traceability report and reusable workflow diagram. Use when the tester asks to finalize the QA cycle.
disable-model-invocation: true
---

# Reusable AI QA Workflow Diagram

As part of finalization, generate or update:

`artifacts/final/reusable-ui-qa-flow.html`

This HTML file must provide a visual flowchart and/or sequence-flow diagram
showing how the reusable AI-assisted UI QA solution works across all milestones.

The diagram must describe the reusable solution rather than only the current
OrangeHRM implementation.

---

## Required Milestones

The diagram must include:

1. Milestone 1 — PRD
   `/ui-qa-prd`

2. Milestone 2 — UI Exploration
   `/ui-qa-exploration`

3. Milestone 3 — Test Design
   `/ui-qa-test-design`

4. Milestone 4 — UI Test Execution
   `/ui-qa-execution`

5. Milestone 5 — Playwright Automation
   `/ui-qa-automation`

6. Milestone 6 — Automation Healing
   `/ui-qa-healing`

7. Milestone 7 — Finalization
   `/ui-qa-finalize`

---

# Diagram Roles

Clearly represent the interaction between:

- Tester / QA Engineer
- AI Agent
- Reusable Claude Skills
- Project configuration
- Playwright MCP
- Playwright Test
- Test artifacts
- Evidence
- Reports

The diagram must make it clear that the tester remains the controller of the
workflow and explicitly invokes each milestone.

The AI agent must not appear to autonomously progress through milestones.

---

# Overall Reusable Flow

The visual flow should communicate:

Tester defines/configures
→ Tester invokes milestone skill
→ AI agent reads shared policy
→ AI agent reads milestone inputs
→ AI agent performs the milestone
→ tools are used when required
→ artifacts/evidence are generated
→ outputs are validated
→ tester reviews/approves
→ tester explicitly invokes the next milestone

---

# Per-Milestone Information

For each milestone show:

- milestone number
- skill command
- primary inputs
- AI-agent activity
- tools used
- primary outputs
- applicable gate
- tester review point

---

# Milestone 1 — PRD

Show:

Input:
`config/project.md`

AI Agent:
- reads project scope
- creates testable requirements
- defines acceptance criteria
- preserves unknowns

Tool:
- file/document operations

Output:
`artifacts/01-prd/prd.md`

Then:

Tester Review / Approval

---

# Milestone 2 — Exploration

Show:

Input:
- project config
- approved PRD

AI Agent:
- plans scoped exploration
- distinguishes OBSERVED / INFERRED / UNKNOWN
- records UI behavior

Tool:
`Playwright MCP`

Output:
- `artifacts/02-exploration/exploration.md`
- screenshots/evidence

Then:

Tester Review / Approval

---

# Milestone 3 — Test Design

Show:

Input:
- PRD
- exploration findings

AI Agent:
- creates traceable test cases
- defines scope classification
- defines automation classification
- maintains test-suite review history

Tool:
- file generation / validation

Output:
- `artifacts/03-test-design/test-cases.csv`
- `artifacts/03-test-design/test-suite-review.md`

Then:

Tester Review / Approval

---

# Milestone 4 — UI Execution

Show:

Input:
- approved current test-cases.csv

Execution Gate:

`Valid in Scope = Yes`

AI Agent:
- reads current test definition
- executes live UI
- compares Expected vs Actual
- records PASS / FAIL / BLOCKED / REVIEW REQUIRED
- identifies product defects
- captures evidence

Tool:

`Playwright MCP`

Output:

- `execution-results.csv`
- manual execution HTML report
- screenshots
- bug reports

Then:

Tester Review / Approval

---

# Milestone 5 — Automation

Show:

Input:
- approved test design
- manual execution knowledge

Automation Gate:

`Valid in Scope = Yes`

AND

`Needs Automation = Yes`

AI Agent:
- generates Playwright TypeScript
- creates/updates POM
- validates automation IDs
- runs Playwright --list
- runs initial automated suite
- classifies initial failures

Tool:

`Playwright Test + TypeScript`

Output:

- automation source code
- `results.json`
- initial automation execution report
- screenshots/traces/videos where available

Then:

Tester Review / Decision

---

# Milestone 6 — Healing

Show:

Input:
- initial automation results
- failures
- bugs

AI Agent:

1. classify failure
2. determine whether healing is allowed
3. preserve product defects
4. heal automation defects only
5. rerun failed test
6. rerun related tests
7. rerun full suite

Allowed healing classifications include:

- SELECTOR_DEFECT
- SYNCHRONIZATION_DEFECT
- TEST_DATA_DEFECT
- AUTOMATION_LOGIC_DEFECT

A confirmed:

`PRODUCT_DEFECT`

must follow:

`Preserved — Not Healed`

Output:

- healing-report.md
- final authoritative results
- final automation execution report

---

# Milestone 7 — Finalization

Show:

Input:

All lifecycle artifacts.

AI Agent validates:

- scope
- test counts
- automation count
- traceability
- bugs
- evidence
- reports
- credentials/secrets
- artifact freshness
- final project consistency

Output:

- `artifacts/final/qa-summary.md`
- `artifacts/final/traceability-report.md`
- `artifacts/final/reusable-ui-qa-flow.html`

---

# Required Control Gates

The diagram must visually show the following control gates.

## Execution Gate

`Valid in Scope = Yes`

Only these tests enter Milestone 4 execution.

## Automation Gate

`Valid in Scope = Yes`

AND

`Needs Automation = Yes`

Only these tests become permanent Playwright automation.

## Healing Gate

Failure must be classified BEFORE any automation change.

Product defects must remain:

`PRODUCT_DEFECT — Preserved — Not Healed`

---

# Tester Control

Clearly show tester checkpoints between milestones.

Recommended flow:

Milestone Output
↓
Tester Review
↓
Tester Approval
↓
Explicit Next Skill Invocation

Do not visually suggest that the AI agent independently advances through the
entire QA lifecycle.

---

# HTML Requirements

The output must be a standalone HTML file.

It should:

- open directly in a browser
- require no build step
- be presentation-friendly
- use clear cards/arrows/lanes
- be responsive
- be readable on a laptop/projector
- visually distinguish tester, AI-agent, tool, gate, and output responsibilities

Prefer a self-contained HTML/CSS implementation.

Avoid external dependencies when practical so the file remains portable.

---

# Final Validation

Before completion verify that:

1. All seven milestones are shown.
2. Every milestone shows its skill command.
3. Tester review points are visible.
4. Playwright MCP is shown only for relevant live UI activities.
5. Playwright Test is shown for permanent automation.
6. Execution Gate is correct.
7. Automation Gate is correct.
8. Healing classification happens before changes.
9. Product defects are shown as preserved/not healed.
10. Inputs and outputs are traceable.
11. The diagram describes a reusable solution, not just OrangeHRM.
12. The HTML opens without broken layout.
13. No credentials or secrets appear.
14. The final file exists at:

    `artifacts/final/reusable-ui-qa-flow.html`