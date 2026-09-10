# Milestone 3 — UI Test Design Prompt

## Purpose

Generate a traceable UI test suite using the approved project scope,
PRD, and exploration findings.

## Inputs

- `config/project.md`
- `artifacts/01-prd/prd.md`
- `artifacts/02-exploration/exploration.md`

## Expected Outputs

- `artifacts/03-test-design/test-cases.csv`
- `artifacts/03-test-design/test-suite-review.md`

---

# Prompt

Use the `reusable-ui-qa` skill.

Read:

- `config/project.md`
- `artifacts/01-prd/prd.md`
- `artifacts/02-exploration/exploration.md`

Act as a Senior Test Analyst.

Generate UI test cases only.

The configured project scope is authoritative.

Do not create API test cases.

Do not mark a test as in scope merely because the functionality was
observed during exploration.

A test is valid in scope only if it is supported by the configured scope
and relevant project requirements.

---

# Required CSV Output

Generate:

`artifacts/03-test-design/test-cases.csv`

Use exactly these columns:

Test Case ID
Requirement ID
Exploration Finding ID
Module
Feature
Test Scenario
Test Type
Priority
Preconditions
Test Data
Test Steps
Expected Result
Design Technique
Notes
Valid in Scope
Needs Automation

---

# Column Rules

## Test Case ID

Use unique IDs.

Recommended format:

`TC-<MODULE>-<NUMBER>`

Examples:

- `TC-AUTH-001`
- `TC-PIM-001`

## Requirement ID

Map each test to the relevant PRD requirement where applicable.

Examples:

- `AUTH-FR-003`
- `PIM-FR-006`

## Exploration Finding ID

Map the case to supporting exploration evidence where applicable.

Examples:

- `EXP-AUTH-004`
- `EXP-PIM-008`

## Valid in Scope

Allowed values only:

- Yes
- No

Set `Yes` only when the test belongs to the UI scope explicitly defined
in `config/project.md`.

Do not use exploration alone to justify scope expansion.

## Needs Automation

Allowed values only:

- Yes
- No

Mark `Yes` when the case is:

- repeatable
- deterministic
- regression valuable
- important to business behavior
- suitable for stable UI automation

Mark `No` when the case is primarily:

- exploratory
- visual/manual
- unstable
- one-time
- dependent on unavailable external systems
- unsuitable for reliable automation

---

# Required Test Design Techniques

Use appropriate techniques including:

- Positive Testing
- Negative Testing
- Equivalence Partitioning
- Boundary Value Analysis where justified
- Required-Field Validation
- State Transition Testing where applicable
- Error Handling
- Navigation Testing
- Search / Filter Testing

Do not force a technique where it does not logically apply.

---

# Scope Rules

Generate coverage only for:

## Authentication

- Login with valid credentials
- Login with invalid credentials
- Required-field validation
- Forgot Password request screen
- Logout

## PIM

- Employee List
- Employee Search
- Employee Search Reset
- Add Employee
- Employee Personal Details

Do not automatically include:

- Admin
- Leave
- Recruitment
- Performance
- Buzz
- Time
- Dashboard
- API behavior
- functionality outside the configured scope

The Employee Delete action was observed during exploration but is not
explicitly listed as an in-scope function.

If a Delete test case is generated for traceability or completeness,
set:

`Valid in Scope = No`

unless `config/project.md` is explicitly updated by the tester to include
Employee Delete.

---

# Test Data Rules

For cases requiring record creation:

- use unique `AIQA`-prefixed data
- do not depend on fixed employee names in the shared demo environment
- do not modify records belonging to other users
- clean up only records created by the test run when appropriate

---

# Test Quality Requirements

Every test must have:

1. A unique Test Case ID.
2. A clear scenario.
3. Clear preconditions.
4. Explicit test data where needed.
5. Reproducible steps.
6. An objectively measurable expected result.
7. Traceability to requirements where applicable.
8. Traceability to exploration evidence where applicable.
9. Correct scope classification.
10. Sensible automation classification.

---

# Test Suite Review

After creating the CSV, perform a second-pass quality review.

Validate:

1. All Test Case IDs are unique.
2. Requirement IDs exist in the PRD.
3. Exploration Finding IDs exist where referenced.
4. No duplicate scenarios exist.
5. No API tests exist.
6. Positive and negative coverage is balanced.
7. Boundary tests exist where justified.
8. No out-of-scope case has `Valid in Scope = Yes`.
9. Expected results are measurable.
10. Test steps are executable.
11. Test data is safe for the shared demo environment.
12. Automation classifications are reasonable.
13. Cases do not rely on arbitrary existing employee data.

Correct issues before completing the milestone.

---

# Test Suite Review Output

Generate:

`artifacts/03-test-design/test-suite-review.md`

Include:

- total test cases
- valid in-scope cases
- out-of-scope cases
- automation candidates
- manual-only cases
- requirement coverage
- exploration-finding coverage
- positive/negative distribution
- design-technique distribution
- duplicate cases found and corrected
- scope issues found and corrected
- test-data risks
- coverage gaps
- final test-suite quality assessment

---

# Important AI Understanding Check

The columns:

`Valid in Scope`

and:

`Needs Automation`

are not decorative.

They will be used as execution gates in later milestones.

Milestone 4 will execute ONLY:

`Valid in Scope = Yes`

Milestone 5 will automate ONLY:

`Valid in Scope = Yes`

AND

`Needs Automation = Yes`

Therefore, classify both columns carefully.

---

# Completion Summary

At the end, report:

1. Output files created
2. Total test cases
3. Valid in-scope cases
4. Out-of-scope cases
5. Automation candidates
6. Manual-only cases
7. Requirement coverage
8. Coverage gaps
9. Scope concerns
10. Any assumptions made