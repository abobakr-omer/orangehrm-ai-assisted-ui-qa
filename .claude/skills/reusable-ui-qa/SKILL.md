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