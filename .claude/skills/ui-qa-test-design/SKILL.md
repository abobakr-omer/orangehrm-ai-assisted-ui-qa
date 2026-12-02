---
name: ui-qa-test-design
description: Milestone 3 - design structured UI test cases (CSV + suite review) from the approved PRD and exploration evidence, with Valid in Scope and Needs Automation gates. Use when the tester asks to design or regenerate test cases.
disable-model-invocation: true
---

# UI QA — Milestone 3: Test Design

## Purpose

Execute ONLY test design.

Do not execute tests.

Do not generate Playwright automation.

---

# Shared Policy

Read:

`.claude/skills/reusable-ui-qa/SKILL.md`

---

# Required Inputs

Read:

- `config/project.md`
- `artifacts/01-prd/prd.md`
- `artifacts/02-exploration/exploration.md`

If a prerequisite is missing:

STOP.

---

# Test Case Columns

Create the CSV with exactly these columns:

1. Test Case ID
2. Requirement ID
3. Exploration Finding ID
4. Module
5. Feature
6. Test Scenario
7. Test Type
8. Priority
9. Preconditions
10. Test Data
11. Test Steps
12. Expected Result
13. Design Technique
14. Notes
15. Valid in Scope
16. Needs Automation

---

# Allowed Values

For:

`Valid in Scope`

allowed values:

- Yes
- No

For:

`Needs Automation`

allowed values:

- Yes
- No

No other values are permitted.

---

# Design Rules

1. Every case must map to a requirement where applicable.
2. Every case should map to exploration evidence where applicable.
3. Tests should be independent where practical.
4. Do not depend on arbitrary shared demo records.
5. Use owned unique data for mutating tests.
6. Do not invent deterministic expectations for UNKNOWN behavior.
7. Unknown rules may remain manual/discovery cases.
8. Test case describes WHAT the product should do.
9. Locator/workaround details belong in:
   - Notes
   - automation implementation
10. Do not turn a locator workaround into the business objective.
11. Avoid duplicated scenarios.
12. Include positive and negative coverage.

---

# Execution Gate

`Valid in Scope = Yes`

means the case may be executed in Milestone 4.

`Valid in Scope = No`

means it must not be executed.

---

# Automation Gate

An automation candidate must satisfy:

`Valid in Scope = Yes`

AND

`Needs Automation = Yes`

---

# Outputs

Create:

`artifacts/03-test-design/test-cases.csv`

Create:

`artifacts/03-test-design/test-suite-review.md`

---

# Test Suite Review

The review should include:

- total test count
- requirement coverage
- exploration coverage
- positive/negative coverage
- design techniques
- scope validation
- automation selection
- manual-only cases
- out-of-scope cases
- data safety
- duplicates
- unknown behavior
- test-design risks

---

# CSV Validation

Before completion validate:

- correct column count
- all rows parse correctly
- unique Test Case IDs
- valid Requirement IDs
- valid Exploration IDs
- only Yes/No scope values
- only Yes/No automation values
- correct CSV quoting
- no shifted columns
- no duplicate scenarios

Calculate:

- total cases
- valid in scope
- out of scope
- automation candidates
- valid manual-only

---

# Tester Correction Mode

If tester requests corrections:

1. Read current CSV.
2. Do not regenerate entire suite unless explicitly requested.
3. Edit only specified rows.
4. Preserve IDs.
5. Preserve unrelated test cases.
6. Preserve traceability where still valid.
7. Preserve CSV column order.
8. Revalidate after edits.
9. Update `test-suite-review.md`.
10. Preserve review history.

---

# Completion Report

Report:

- total tests
- valid scope count
- out-of-scope count
- automation candidate count
- manual-only count
- validation result
- output paths

STOP.

Do not start Milestone 4.