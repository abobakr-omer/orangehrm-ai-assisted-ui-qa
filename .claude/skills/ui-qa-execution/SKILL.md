---
name: ui-qa-execution
description: Milestone 4 - execute the in-scope test cases through Playwright MCP, capture evidence, file bug reports and build the manual execution HTML report. Use when the tester asks to run the designed test cases.
disable-model-invocation: true
---

# Manual Execution Report References

For the Milestone 4 HTML execution report, automatically read BOTH:

`templates/qa-manual-execution-report-template.html`

and:

`artifacts/04-execution/manual-execution-report.html`

The two files have different purposes.

---

## Clean Template

`qa-manual-execution-report-template.html`

is the reusable report template.

Use it for:

- reusable placeholders
- generic report terminology
- supported execution statuses
- current QA report requirements
- UI-testing terminology

---

## Golden Report Reference

`manual-execution-report.html`

is a previously completed report from an earlier execution run.

It is a GOLDEN STYLE / STRUCTURE / INTERACTION reference.

Its purpose is to make the newly generated report visually and structurally match the reference report as closely as practical.

Use it to reproduce, where relevant:

- overall page layout
- widths and spacing
- typography
- card design
- border radius
- metadata layout
- executive-summary arrangement
- donut chart size and placement
- legends
- status cards
- section numbering
- collapsible sections
- category grouping
- per-category counts
- expandable test-case cards
- test-case header layout
- status badges
- Expected / Actual rows
- Evidence expandable sections
- View Test Case expandable sections
- Preconditions presentation
- Test Steps presentation
- Expected Result presentation
- findings sections
- bug/defect presentation
- cleanup section
- search bar
- status filters
- module/category filters
- reset-filter behavior
- expand-all / collapse-all controls
- category-level expand/collapse
- individual test expand/collapse
- no-results message
- light/dark styling
- responsive behavior
- JavaScript interactions

The goal is not merely to create a report with similar colors.

The goal is to preserve the same report EXPERIENCE and STRUCTURE.

---

# Critical — Golden Reference Data Isolation

`manual-execution-report.html` contains data from an earlier run.

It is NEVER a source of current project data.

NONE of its historical project/business/execution data may appear in the new report.

Never copy:

- project name
- scope
- environment
- URLs
- suppliers
- credentials
- selectors
- test case IDs
- test titles
- request data
- response data
- old counts
- old dates
- old durations
- old bugs
- old findings
- old screenshots
- old endpoint names
- old evidence
- old expected results
- old actual results
- old cleanup information
- old execution metadata

Treat ALL textual, business, execution, and test data in this file as SAMPLE DATA ONLY.

The golden reference may influence:

- HTML structure
- CSS
- layout
- component arrangement
- interaction patterns
- visual hierarchy
- JavaScript behavior

It must NOT determine current project content.

---

# Current Project Data Sources

The current project artifacts are the only sources allowed for actual report data.

Each source has a specific responsibility.

### `config/project.md`

Use for:

- project metadata
- configured environment
- browser/environment information
- project-level execution configuration

### `artifacts/03-test-design/test-cases.csv`

Use for:

- Test Case ID
- Requirement ID
- Module
- Feature
- Test Scenario
- Preconditions
- Test Data
- Test Steps
- Expected Result
- Design information
- approved scope

### `artifacts/04-execution/execution-results.csv`

Use for:

- actual execution result
- PASS / FAIL / BLOCKED / REVIEW REQUIRED
- actual result
- failure classification
- bug ID
- execution timing
- execution notes

### `evidence/bugs/`

Use for:

- confirmed bug information
- severity
- reproduction information
- defect classification
- defect evidence

### `evidence/screenshots/execution/`

Use for:

- actual execution screenshots
- FAIL evidence
- annotated FAIL screenshots

Do not invent missing execution data.

If required information is unavailable, represent it as unknown or unavailable rather than copying it from the golden reference.

---

# Report Generation Rule

Generate:

`artifacts/04-execution/execution-report.html`

Do NOT redesign the report from scratch.

Start from the structural and interaction concepts in:

`artifacts/04-execution/manual-execution-report.html`

and adapt them to the current UI QA execution data.

Use:

`templates/qa-manual-execution-report-template.html`

to ensure compliance with the reusable QA reporting requirements.

Preserve the reference report's HTML/CSS/JavaScript behavior as closely as practical where it makes sense for UI testing.

Do not simplify or omit a reference-report component merely because a simpler representation would also work.

If a reference component is not relevant to UI testing, adapt it rather than blindly copying it.

Example:

Reference:

`Endpoint Name`

UI equivalent:

`Module / Feature`

Reference:

`Request / Response`

UI equivalent:

`UI Action / Observed UI Result`

Do not include API-specific sections in a UI-only report.

---

# Report Generation Must Not Execute Tests

Generating or regenerating the HTML report is a REPORTING operation only.

It must NOT:

- execute tests
- rerun Playwright MCP
- modify test cases
- modify execution results
- change test status
- create new bugs
- change scope
- change automation decisions

The report must represent the existing execution artifacts.

---

# Test Case Presentation

Each executed current-project test must be represented using a detailed expandable result card consistent with the golden reference.

At minimum display:

- Test Case ID
- Test Scenario
- Module
- Feature
- Requirement ID
- Expected Result
- Actual Result
- Status
- Evidence
- Screenshot
- Bug ID where applicable

Inside `View Test Case`, display:

- Preconditions
- Test Data where useful
- Test Steps
- Expected Result

Do not expose unnecessary implementation details that are irrelevant to the tester.

---

# Category Grouping

Group tests using a useful current-project classification.

Prefer:

1. Module
2. Feature
3. Test Type

Choose the grouping that provides the clearest report for the current data.

Each group must show CURRENT calculated counts:

- passed
- failed
- blocked
- review required

Never reuse category counts from the golden reference.

---

# Executive Summary

Match the visual arrangement of the golden report as closely as practical.

Calculate all values from the current execution results:

- Total Executed
- Passed
- Failed
- Blocked
- Review Required
- Pass Rate
- Execution Duration
- Bugs Found

The donut chart and legend MUST be generated from CURRENT execution counts.

Never copy chart values from the golden reference.

---

# FAIL Evidence Requirement

Whenever a test has:

`Status = FAIL`

capture and display failure evidence whenever the failure is visually representable.

For every visually representable FAIL, the evidence should contain:

1. Original/raw screenshot
2. Annotated screenshot

The original screenshot MUST remain unchanged.

Create an annotated copy with:

- RED border/outline around the observed problem
- optional arrow/callout when useful

Recommended naming:

`TC-<ID>-failure.png`

`TC-<ID>-failure-annotated.png`

The annotated screenshot must highlight the OBSERVED UI PROBLEM.

Do not use the annotation to claim an unverified technical cause.

For example:

Correct:

Highlight the stale Records Found value.

Incorrect:

Annotate the screenshot with an unverified statement such as "backend API defect."

For product defects, highlight the visible broken behavior rather than the presumed root cause.

If a failure is not visually representable:

- retain the raw evidence
- explain that visual annotation is not applicable
- do not fabricate an annotated image

---

# Interactive Behavior

Preserve working equivalents of the golden reference's interactive behavior.

Required where supported:

- Search
- Status filter
- Module/category filter
- Reset filters
- Expand all
- Collapse all
- Category expand/collapse
- Individual test expand/collapse
- View Test Case
- Evidence expansion
- Dynamic visible test count
- No-results state

After generation, verify that these controls actually function.

Do not merely copy JavaScript without verifying the resulting report behavior.

---

# Styling Fidelity Check

Before completion, compare the generated report against:

`artifacts/04-execution/manual-execution-report.html`

Verify preservation of the same general:

- visual hierarchy
- spacing
- component structure
- information density
- dashboard presentation
- card presentation
- status presentation
- expandable behavior
- filter/search experience
- light/dark behavior
- responsive behavior

Do not judge fidelity only by matching colors.

The goal is equivalent REPORT EXPERIENCE, not merely equivalent styling.

---

# Current Data Validation

After generating the report, independently verify:

1. No old-task data exists in the generated report.
2. All displayed Test Case IDs exist in the current `test-cases.csv`.
3. All displayed execution statuses exist in the current `execution-results.csv`.
4. Expected results correspond to the current test-design CSV.
5. Actual results correspond to the current execution-results CSV.
6. Counts match the current execution results.
7. Bugs reference current bug reports.
8. Evidence references current evidence.
9. FAIL cases display annotated screenshots when visually representable.
10. No API-specific old-task content remains.
11. No credentials or secrets appear.
12. No stale dates, counts, IDs, URLs, bugs, screenshots, or metadata from the golden reference remain.
13. No out-of-scope test case is presented as executed.
14. No test case is presented that does not exist in the current execution results.

---

# Stale Data Scan

Before completion, scan the generated HTML for obvious historical/reference data.

Check for:

- old project names
- old URLs
- old test IDs
- old bug IDs
- old dates
- old execution counts
- old API terminology
- old endpoint names
- old business entities
- old screenshots
- old evidence paths

Any detected historical data must be removed unless it is explicitly part of the reusable report UI itself.

---

# Final Consistency Check

Verify:

`Total displayed tests = current executed test count`

and:

`PASS displayed = current PASS count`

`FAIL displayed = current FAIL count`

`BLOCKED displayed = current BLOCKED count`

`REVIEW REQUIRED displayed = current REVIEW REQUIRED count`

Also verify:

`Donut chart = current execution counts`

`Category counts = current execution counts`

`Bug count = current confirmed bugs`

`Evidence = current execution evidence`

The generated report must be internally consistent.

---

# Completion

The final output must be:

`artifacts/04-execution/execution-report.html`

The report must be:

- current-project specific
- UI-only
- visually faithful to the golden reference
- data-isolated
- interactive
- evidence-backed
- internally consistent
- free of credentials/secrets
- validated against the current execution artifacts