# Milestone 4 — Valid UI Test Execution Prompt

## Purpose

Execute only the tester-reviewed UI test cases that are marked
`Valid in Scope = Yes`, collect evidence, classify failures correctly,
report bugs where justified, and generate a standalone HTML execution report.

## Inputs

- `config/project.md`
- `artifacts/01-prd/prd.md`
- `artifacts/02-exploration/exploration.md`
- `artifacts/03-test-design/test-cases.csv`
- `artifacts/03-test-design/test-suite-review.md`

## Required Tool

- Playwright MCP

## Expected Outputs

- `artifacts/04-execution/manual-execution-report.html`
- `artifacts/04-execution/execution-results.csv`
- screenshots under `evidence/screenshots/execution/`
- bug evidence under `evidence/bugs/` where applicable

---

# Prompt

Use the `reusable-ui-qa` skill.

Read:

- `config/project.md`
- `artifacts/01-prd/prd.md`
- `artifacts/02-exploration/exploration.md`
- `artifacts/03-test-design/test-cases.csv`
- `artifacts/03-test-design/test-suite-review.md`

Act as a Senior UI Test Executor.

Use Playwright MCP for browser interaction.

Execute Milestone 4 completely.

---

# Mandatory Execution Gate

Execute ONLY test cases where:

`Valid in Scope = Yes`

Never execute test cases where:

`Valid in Scope = No`

The `Needs Automation` column MUST NOT be used as an execution filter
in this milestone.

Therefore:

- Valid in Scope = Yes + Needs Automation = Yes -> EXECUTE
- Valid in Scope = Yes + Needs Automation = No -> EXECUTE
- Valid in Scope = No -> DO NOT EXECUTE

Based on the reviewed suite, expect:

- Total test cases: 29
- Valid in-scope cases: 28
- Out-of-scope cases: 1

Verify these counts from the CSV before execution rather than trusting
the numbers blindly.

---

# Scope Rules

UI testing only.

Stay strictly inside the scope defined in:

`config/project.md`

Do not perform:

- API testing
- Admin testing
- Leave testing
- Recruitment testing
- Performance testing
- Buzz testing
- Time testing
- Dashboard testing
- destructive actions against records not created by the current test run

---

# Test Data Rules

For tests requiring employee creation:

- generate unique `AIQA`-prefixed data
- do not depend on arbitrary existing employee records
- do not modify records belonging to other users
- clean up only records created by the current test or execution run
- perform cleanup only when safe

Do not make one test case depend on data created by another test case
unless the reviewed test case explicitly defines a shared fixture.

Prefer independent setup per test.

---

# Execution Procedure

For every valid test case:

1. Read the complete test case.
2. Confirm its preconditions.
3. Prepare safe test data.
4. Execute the documented steps using Playwright MCP.
5. Compare Actual Result with Expected Result.
6. Capture relevant evidence.
7. Assign an execution status.
8. Record any issue or observation.
9. Clean up owned test data where appropriate.

---

# Allowed Execution Statuses

Use:

- PASS
- FAIL
- BLOCKED
- REVIEW REQUIRED

Use `REVIEW REQUIRED` only where the exact product rule is intentionally
still unknown and this milestone is being used to establish the observed
behavior.

Do not use `REVIEW REQUIRED` to avoid making a clear PASS/FAIL decision.

---

# Special Handling — TC-PIM-015 and TC-PIM-016

These cases were deliberately changed to:

`Needs Automation = No`

because the exact expected product behavior is not yet sufficiently defined.

Execute them in this milestone.

For each:

1. Perform the scenario safely.
2. Record exactly what OrangeHRM does.
3. Capture screenshot/evidence.
4. Do not invent the expected rule.
5. Do not automatically report a product defect.
6. Mark as `REVIEW REQUIRED` if tester approval is needed to establish
   the final expected behavior.
7. Add a recommendation explaining whether the case becomes suitable
   for automation after tester review.

---

# Evidence Requirements

Capture screenshots for:

- important PASS states where useful
- every FAIL
- every BLOCKED case where UI evidence exists
- every REVIEW REQUIRED case
- every reported product defect

Save under:

`evidence/screenshots/execution/`

Use meaningful names containing the Test Case ID.

Examples:

- `TC-AUTH-001-pass.png`
- `TC-AUTH-004-fail.png`
- `TC-PIM-015-review-required.png`

Do not overwrite previous exploration screenshots.

---

# Failure Investigation

A failed assertion is NOT automatically a product bug.

Before reporting a defect, classify the problem as one of:

- PRODUCT_DEFECT
- TEST_DATA_DEFECT
- ENVIRONMENT_DEFECT
- REQUIREMENT_AMBIGUITY
- EXECUTION_ERROR
- BLOCKED

For a suspected product defect:

1. Re-check the requirement.
2. Re-check exploration findings.
3. Re-check the test data.
4. Reproduce once when safe.
5. Capture evidence.
6. Confirm that the failure is not caused by execution error.

Only then create a bug report.

---

# Bug Reporting

For every confirmed product defect record:

- Bug ID
- Title
- Related Test Case ID
- Related Requirement ID
- Module
- Severity
- Priority
- Environment
- Preconditions
- Test Data
- Steps to Reproduce
- Expected Result
- Actual Result
- Reproducibility
- Evidence / Screenshot
- Status
- Notes

Use bug IDs such as:

`BUG-AUTH-001`

`BUG-PIM-001`

Do not report automation problems as product defects.

---

# Execution Results CSV

Generate:

`artifacts/04-execution/execution-results.csv`

Use these columns:

Test Case ID
Requirement ID
Module
Feature
Execution Status
Expected Result
Actual Result
Failure Classification
Bug ID
Evidence
Test Data
Start Time
End Time
Notes

The results CSV must contain one row for every:

`Valid in Scope = Yes`

test case.

Do not add the out-of-scope case as an executed result.

---

# HTML Execution Report

Generate:

`artifacts/04-execution/manual-execution-report.html`

Make it standalone and readable offline.

Use embedded CSS and JavaScript if needed.

Do not depend on external libraries.

Include:

## 1. Report Header

- Project name
- Project URL
- Testing type
- Browser
- Execution date/time
- Selected UI scope

## 2. Execution Summary

Show:

- total test cases in design
- valid in-scope cases
- executed cases
- PASS
- FAIL
- BLOCKED
- REVIEW REQUIRED
- not executed due to scope
- pass percentage

Calculate values from actual results.

## 3. Scope Gate Summary

Explicitly show that:

- only `Valid in Scope = Yes` cases were executed
- the out-of-scope Delete case was not executed

## 4. Detailed Test Results

For every executed test show:

- Test Case ID
- Requirement ID
- Module
- Scenario
- Expected Result
- Actual Result
- Status
- Evidence
- Bug ID where applicable

## 5. Bug Section

For every confirmed product defect include the full bug report.

If there are no bugs, explicitly state:

`No confirmed product defects were found during this execution.`

## 6. Review Required Section

List cases requiring tester interpretation or approval.

Especially include TC-PIM-015 / TC-PIM-016 if applicable.

## 7. Environment / Execution Issues

Document:

- browser problems
- shared-demo instability
- stale Playwright sessions
- data conflicts
- blockers

Do not mix environment issues with product bugs.

## 8. Evidence Index

List screenshots and their related Test Case IDs.

## 9. Final QA Conclusion

Summarize:

- scope executed
- result quality
- confirmed defects
- unresolved observations
- risks
- readiness for automation milestone

---

# Validation Before Completion

Before finishing Milestone 4 verify:

1. The test CSV was parsed successfully.
2. Exactly the reviewed valid-in-scope cases were selected.
3. No `Valid in Scope = No` case was executed.
4. Every valid case has an execution-result row.
5. Every FAIL has evidence.
6. Every confirmed bug is reproducible and evidence-backed.
7. Environment issues are not mislabeled as bugs.
8. TC-PIM-015 / TC-PIM-016 observations are documented without inventing rules.
9. Shared/user-owned data was not destructively modified.
10. HTML summary counts match the detailed results.
11. HTML report and execution-results CSV agree.

---

# Completion Summary

At the end report:

1. Output files created
2. Total valid cases selected
3. Total cases executed
4. PASS count
5. FAIL count
6. BLOCKED count
7. REVIEW REQUIRED count
8. Product defects found
9. Environment/test-data issues found
10. Screenshots captured
11. Data created and cleaned up
12. Whether any out-of-scope case was executed
13. Cases requiring tester review before automation