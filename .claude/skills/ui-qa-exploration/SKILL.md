---
name: ui-qa-exploration
description: Milestone 2 - explore the configured UI scope live through Playwright MCP and record observed, inferred and unknown behavior with evidence. Use when the tester asks to explore the app before test design.
disable-model-invocation: true
---

# UI QA — Milestone 2: UI Exploration

## Purpose

Execute ONLY live UI exploration.

Do not generate test cases.

Do not generate permanent automation.

---

# Shared Policy

Read:

`.claude/skills/reusable-ui-qa/SKILL.md`

---

# Required Inputs

Read:

- `config/project.md`
- `artifacts/01-prd/prd.md`

If either is missing:

STOP and report the missing prerequisite.

---

# Browser Method

Use Playwright MCP for live browser interaction.

Do not perform API testing.

---

# Explore

Explore only configured UI scope.

Observe:

- pages/screens
- navigation
- fields
- inputs
- buttons
- controls
- dropdowns
- checkboxes
- radio buttons
- validation messages
- error messages
- success messages
- search behavior
- reset behavior
- persistence behavior
- positive paths
- negative paths
- boundaries
- dependencies
- state transitions
- likely test scenarios

---

# Finding Classification

Every significant finding must be classified as:

## OBSERVED

Directly witnessed in the UI.

## INFERRED

Reasonably concluded from observed behavior but not fully proven.

## UNKNOWN

Behavior that has not been established.

Never convert UNKNOWN into fact.

---

# Finding IDs

Use stable IDs such as:

`EXP-AUTH-001`

`EXP-PIM-001`

---

# Test Data

When creating records:

- follow configured prefix/data rules
- use unique data
- create only records owned by current exploration
- do not modify arbitrary shared records
- clean up owned records where safe

---

# Evidence

Save important screenshots under:

`evidence/screenshots/exploration/`

Capture important:

- validation states
- error states
- success states
- forms
- persistence states
- unusual UI behavior

Avoid duplicate screenshots.

---

# Output

Create/update:

`artifacts/02-exploration/exploration.md`

---

# Exploration Document Should Include

- scope explored
- screens visited
- navigation paths
- fields/controls
- validations
- positive behavior
- negative behavior
- observed dependencies
- discovered constraints
- OBSERVED findings
- INFERRED findings
- UNKNOWN findings
- evidence references
- test data created
- cleanup result

---

# Validation

Verify:

- only configured scope was explored
- every OBSERVED claim was actually observed
- UNKNOWNs remain clearly marked
- no API testing occurred
- screenshots exist for key states
- owned data cleanup is documented

---

# Completion Report

Report:

- modules/features explored
- number of findings
- assumptions
- unknowns
- test data created/cleaned
- screenshot count
- Playwright MCP tools used
- output path

STOP.

Do not start Milestone 3.