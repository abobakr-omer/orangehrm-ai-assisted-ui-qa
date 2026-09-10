# Milestone 2 — UI Exploration Prompt

## Purpose

Explore the configured UI scope using Playwright MCP and produce evidence-backed findings for later test design.

## Inputs

- `config/project.md`
- `artifacts/01-prd/prd.md`

## Required Tool

- Playwright MCP

## Expected Outputs

- `artifacts/02-exploration/exploration.md`
- Screenshots under `evidence/screenshots/exploration/`

---

# Prompt

Use the `reusable-ui-qa` skill.

Read:

- `config/project.md`
- `artifacts/01-prd/prd.md`

Act as a Senior Exploratory UI Tester.

Use Playwright MCP.

Explore ONLY the UI scope defined in `config/project.md`.

Do not perform API testing.

Do not explore out-of-scope modules.

Do not modify or delete data belonging to other users.

Use unique test data with the configured prefix when data creation is necessary.

Clean up only records created by this exploration run, and only when safe.

---

# Exploration Objectives

For every in-scope screen or workflow, identify and document:

- page/screen name
- navigation path
- fields
- labels
- controls
- buttons
- links
- required fields
- optional fields
- default values
- enabled/disabled states
- validation messages
- success messages
- error messages
- search behavior
- reset behavior
- save behavior
- edit behavior
- logout behavior
- navigation behavior
- boundaries
- dependencies
- positive scenarios
- negative scenarios
- unusual or risky behaviors

---

# Authentication Scope

Explore:

- Login with valid credentials
- Login with invalid credentials
- Required-field validation
- Forgot Password request screen
- Logout

---

# PIM Scope

Explore:

- Employee List
- Employee Search
- Employee Search Reset
- Add Employee
- Employee Personal Details

---

# Evidence Requirements

Take screenshots for important UI states.

At minimum capture:

- Login page
- Invalid login result
- Required-field validation
- Successful login state
- Forgot Password screen
- PIM Employee List
- Employee Search result
- Employee Search Reset state
- Add Employee form
- Add Employee validation state
- Employee Personal Details
- Logout / returned login state

Save screenshots under:

`evidence/screenshots/exploration/`

Use meaningful names such as:

- `auth-login-page.png`
- `auth-invalid-login.png`
- `auth-required-validation.png`
- `auth-forgot-password.png`
- `pim-employee-list.png`
- `pim-search-result.png`
- `pim-search-reset.png`
- `pim-add-employee.png`
- `pim-add-employee-validation.png`
- `pim-personal-details.png`
- `auth-logout.png`

---

# Exploration Findings Output

Generate:

`artifacts/02-exploration/exploration.md`

The report must contain:

1. Exploration Metadata
2. Environment
3. Scope
4. Screens Explored
5. Navigation Map
6. Field Inventory
7. Button / Action Inventory
8. Validation Findings
9. Positive Behavior
10. Negative Behavior
11. Search / Reset Findings
12. Add Employee Findings
13. Personal Details Findings
14. Authentication Findings
15. Test Data Used
16. PRD vs Actual UI Differences
17. Potential Test Scenarios
18. Risks
19. Unknowns / Blockers
20. Screenshot Evidence Index

---

# Traceability

Where possible, link findings to PRD requirement IDs.

Example:

`AUTH-FR-003 -> EXP-AUTH-004`

`PIM-FR-006 -> EXP-PIM-008`

Use exploration finding IDs in this format:

`EXP-<MODULE>-<NUMBER>`

Examples:

- `EXP-AUTH-001`
- `EXP-PIM-001`

---

# Important Rules

Clearly distinguish:

- OBSERVED
- INFERRED
- UNKNOWN

Do not convert assumptions into facts.

Do not invent UI behavior.

Do not perform API/network testing.

Do not explore unrelated OrangeHRM modules.

Do not treat every unexpected behavior as a defect during exploration.

If a PRD requirement differs from the actual UI:

1. Preserve the PRD requirement.
2. Record the difference.
3. Do not silently rewrite the PRD.
4. Mark it for tester review.

---

# Completion Review

Before finishing, validate:

1. Every configured UI area was explored.
2. No out-of-scope module was tested.
3. No API testing was performed.
4. Screenshots exist for important states.
5. Findings are traceable to PRD requirements where possible.
6. OBSERVED / INFERRED / UNKNOWN are clearly separated.
7. Test data is documented.
8. Potential test scenarios are identified.
9. PRD inconsistencies are clearly listed.
10. No user-owned/shared records were destructively modified.

At the end, report:

1. Output file created
2. Playwright MCP tools used
3. UI areas explored
4. Number of screenshots captured
5. Test data created or modified
6. PRD inconsistencies found
7. Unknowns
8. Scope concerns