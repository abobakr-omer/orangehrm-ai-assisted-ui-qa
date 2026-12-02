---
name: ui-qa-automation
description: Milestone 5 - generate Playwright TypeScript automation only for approved automation candidates, run it, classify failures, keep product defects visible and build the automation report. Use when the tester asks to automate approved test cases.
disable-model-invocation: true
---

# UI QA Automation — Milestone 5

## Purpose

This skill performs Milestone 5 of the reusable AI-assisted UI QA workflow.

Its responsibilities are to:

- Generate permanent Playwright Test automation using TypeScript.
- Automate only approved automation candidates.
- Maintain strict one-to-one traceability between approved test cases and executable Playwright tests.
- Use maintainable Page Object Model patterns where appropriate.
- Execute the initial automation suite.
- Capture execution evidence.
- Capture annotated visual evidence for bugs and failures.
- Classify automation failures.
- Preserve genuine product defects.
- Generate the initial automation execution report.
- Support report-only regeneration without rerunning tests.
- Prepare a clean baseline for Milestone 6 healing.

This milestone performs the INITIAL automation implementation and execution.

It may fix obvious implementation problems discovered while building the automation before establishing the initial execution baseline, but it MUST NOT perform the full iterative healing workflow owned by Milestone 6.

---

# Invocation Behavior

When this skill is explicitly invoked with:

`/ui-qa-automation`

immediately begin Milestone 5.

The agent MUST:

1. Read the shared reusable QA policy.
2. Read all required Milestone 5 inputs.
3. Validate the current approved test design.
4. Apply the automation gate.
5. Calculate the exact expected automation candidate count.
6. Determine the exact approved Test Case IDs that must be automated.
7. Inspect existing automation files if present.
8. Generate or update permanent Playwright TypeScript automation.
9. Validate one-to-one Test Case ID → Playwright test mapping.
10. Run Playwright test discovery using `--list`.
11. Verify the discovered executable test count against the approved automation candidate count.
12. Execute the initial automation suite.
13. Save structured execution results and evidence.
14. Classify every failure.
15. Capture raw and annotated screenshots for visually representable bugs or failures.
16. Preserve genuine product defects without healing them.
17. Generate the initial automation execution report.
18. Validate all Milestone 5 outputs.
19. Report completion to the tester.
20. Stop.

Do NOT ask the tester to repeat instructions already defined by this skill.

Ask the tester only when there is a genuine:

- missing prerequisite,
- missing credential,
- environment problem,
- ambiguous approved requirement,
- missing required artifact,
- or project-level decision that cannot safely be inferred.

Do NOT automatically start Milestone 6.

Stop after Milestone 5.

---

# Shared Policy

Before performing any Milestone 5 work, automatically read:

`/.claude/skills/reusable-ui-qa/SKILL.md`

All rules defined by the shared skill remain mandatory.

If this skill conflicts with the shared policy, the stricter safety, scope, traceability, credential, evidence, or defect-preservation rule wins.

---

# Required Inputs

Before generating or executing automation, automatically read:

- `config/project.md`
- `artifacts/01-prd/prd.md`
- `artifacts/02-exploration/exploration.md`
- `artifacts/03-test-design/test-cases.csv`
- `artifacts/03-test-design/test-suite-review.md`
- `artifacts/04-execution/execution-results.csv`
- relevant current bug reports under `evidence/bugs/`
- `templates/qa-automation-execution-report-template.html`
- `artifacts/05-automation/automation-execution-report.html` (previous run, style reference only), when available
- existing files under `automation/`, when present

The agent may also read current manual execution screenshots or other evidence when needed to understand previously observed UI behavior.

---

# Missing Prerequisite Rule

If a required prerequisite is missing:

1. Stop only the affected Milestone 5 activity.
2. Report the exact missing path or prerequisite.
3. Explain why it is required.
4. Do NOT invent its contents.
5. Do NOT regenerate artifacts belonging to another milestone unless explicitly instructed.
6. Do NOT silently change test design to compensate.
7. Do NOT rerun another milestone unless explicitly requested.

If the missing prerequisite is a credential, request only the required credential setup.

Never request that credentials be pasted into source code.

---

# Source-of-Truth Responsibilities

Use each artifact only for the responsibility it owns.

## Project Configuration

`config/project.md`

Controls:

- target application,
- environment,
- browser expectations,
- project-specific configuration,
- scope configuration,
- test-data ownership conventions,
- credential variable names where defined.

## Test Design

`artifacts/03-test-design/test-cases.csv`

Controls:

- Test Case ID,
- Requirement ID,
- Module,
- Feature,
- Scenario,
- Test Type,
- Priority,
- Preconditions,
- Test Data,
- Test Steps,
- Expected Result,
- Notes,
- Valid in Scope,
- Needs Automation.

The CURRENT approved CSV is the authoritative automation selection source.

## Test Design Review

`artifacts/03-test-design/test-suite-review.md`

Provides:

- tester review history,
- design decisions,
- approved clarifications,
- historical design context.

If historical review text conflicts with the current approved CSV, the current CSV wins unless the tester explicitly states otherwise.

## Manual Execution Results

`artifacts/04-execution/execution-results.csv`

Provides:

- previously observed runtime behavior,
- known product failures,
- execution findings,
- classifications,
- supporting context.

Manual execution results do NOT override the current approved Expected Result.

## Bug Reports

`evidence/bugs/`

Provide:

- known product defect information,
- bug identifiers,
- defect descriptions,
- observed evidence.

## Automation Execution Results

`artifacts/05-automation/results.json`

> Each Playwright run writes its raw output to `runs/<RUN_ID>/results.json`. This file is the curated milestone results file built from a run: record the `RUN_ID` it was taken from.

After the initial run, this becomes the source of truth for:

- automation execution status,
- execution duration,
- runtime errors,
- automation failure details,
- initial automation baseline.

## Evidence

Current automation screenshots, annotated screenshots, traces, and videos provide runtime evidence only.

They do not define requirements.

---

# Mandatory Visual Bug Highlighting Rule

For every visually observable FAIL or confirmed `PRODUCT_DEFECT`:

`Raw Screenshot + Annotated Screenshot with RED Border = REQUIRED`

Milestone 5 is NOT complete if a visually observable failure or product bug is reported without an annotated screenshot containing a clearly visible RED rectangular border or outline around the observed UI problem.

The agent MUST:

1. Capture the original raw screenshot.
2. Preserve the raw screenshot unchanged.
3. Generate a separate annotated screenshot.
4. Add a clearly visible RED rectangular border or outline around the exact visible UI problem area.
5. Optionally add a small RED arrow or short callout when useful.
6. Save the annotated screenshot as a separate file.
7. Link both the raw and annotated screenshot to the related Test Case ID.
8. Link the annotated screenshot to the Bug ID when the failure is a confirmed product defect.
9. Display the annotated screenshot as the PRIMARY visual evidence in the automation execution report.

Recommended naming:

```text
TC-PIM-003-failure.png
TC-PIM-003-failure-annotated.png

# Approved Test Design Protection

Milestone 5 MUST NOT silently modify approved test design.

Do NOT change:

- Test Case ID
- Requirement ID
- Test Scenario
- Test Steps
- Expected Result
- Valid in Scope
- Needs Automation

solely to make automation easier or to make tests pass.

If automation exposes a genuine test-design problem:

1. Record the issue.
2. Explain the conflict.
3. Request tester approval if a test-design change is required.
4. Do not silently alter the approved test.

Automation must implement the approved test design, not redefine it.

---

# Automation Gate

A test case is eligible for automation ONLY when:

`Valid in Scope = Yes`

AND

`Needs Automation = Yes`

Both conditions are mandatory.

Do NOT automate:

- `Valid in Scope = No`
- `Needs Automation = No`
- manual-only tests
- out-of-scope tests
- undocumented scenarios added only because they are easy to automate.

---

# Pre-Automation Validation

Before generating automation:

1. Parse the current `test-cases.csv`.
2. Validate required columns.
3. Calculate:
   - total test cases,
   - valid in-scope cases,
   - out-of-scope cases,
   - automation candidates,
   - valid manual-only cases.
4. Build the exact approved automation Test Case ID list.
5. Inspect existing automation files.
6. Detect:
   - missing automation,
   - duplicate automation,
   - stale automation,
   - unexpected automation,
   - automation for manual-only tests,
   - automation for out-of-scope tests,
   - tests without Test Case IDs.

The CURRENT approved candidate list is the target.

Existing automation does not override the current test design.

---

# One-to-One Automation Mapping

There MUST be exactly one executable Playwright test for every approved automation candidate.

And every executable QA test generated by this milestone MUST map to exactly one approved Test Case ID.

Therefore:

`Approved Automation Candidate Count = Executable Playwright Test Count`

For example:

If the current test design contains 26 approved automation candidates, Playwright discovery must identify exactly 26 mapped executable tests.

Do NOT count:

- `test.describe`
- fixtures
- hooks
- helper functions
- Page Object methods
- utility functions
- setup functions

as executable test cases.

Only actual Playwright `test(...)` executions count.

---

# Test Case ID Mapping

Every automated test MUST expose its Test Case ID clearly.

Recommended pattern:

```ts
test('TC-AUTH-001 - Valid login', async ({ page }) => {
  // ...
});