---
name: ui-qa-healing
description: Milestone 6 - diagnose failing automation, heal only automation defects (selectors, waits, data), keep genuine product defects failing, rerun and regenerate the final automation report. Use when automated tests fail and need diagnosis.
disable-model-invocation: true
---

# UI QA Healing — Milestone 6

## Purpose

This skill performs Milestone 6 of the reusable AI-assisted UI QA workflow.

Its responsibilities are to:

- Read the Milestone 5 initial automation baseline.
- Identify failed or unstable automated tests.
- Diagnose each failure before changing automation.
- Classify failures using the approved failure taxonomy.
- Heal ONLY automation-related defects.
- Never heal genuine product defects.
- Never weaken approved expected behavior to make tests pass.
- Preserve the complete initial failure history.
- Preserve raw and RED-annotated bug screenshots.
- Rerun affected tests after controlled healing.
- Validate each healing change.
- Perform a final full automation regression.
- Generate the healing report.
- Update structured automation results with initial and final states.
- Regenerate the final automation execution report.
- Stop without starting Milestone 7.

The purpose of healing is:

`Make the automation correctly test the product.`

It is NOT:

`Make every test green.`

A genuine product defect is a valid final FAIL.

---

# Invocation Behavior

When this skill is explicitly invoked with:

`/ui-qa-healing`

immediately begin Milestone 6.

The agent MUST:

1. Read the shared reusable QA policy.
2. Read all required Milestone 6 inputs.
3. Validate the Milestone 5 baseline.
4. Read the current approved automation candidate list.
5. Validate current automation-to-Test-Case mapping.
6. Identify all failed, unstable, blocked, or suspicious automation results.
7. Preserve the initial Milestone 5 state before making changes.
8. Diagnose each failure individually.
9. Assign or verify the correct failure classification.
10. Separate product defects from automation-healing candidates.
11. Preserve genuine product defects unchanged.
12. Heal eligible automation defects one controlled change at a time.
13. Rerun the directly affected test after each meaningful healing change.
14. Verify that the approved scenario and Expected Result remain unchanged.
15. Record every healing attempt and result.
16. Preserve original failure evidence.
17. For every visually observable PRODUCT_DEFECT, preserve the RED-annotated screenshot from Milestone 5 or generate one if valid current evidence exists and it was previously missing.
18. After targeted healing is complete, run the full approved automation suite.
19. Validate final automation coverage and results.
20. Generate/update the healing report.
21. Update structured automation results with initial and post-healing states.
22. Regenerate the final automation execution report.
23. Validate report data, visual bug evidence, counts, traceability, and interactions.
24. Report Milestone 6 completion.
25. Stop.

Do NOT ask the tester to repeat instructions already defined by this skill.

Ask only when there is a genuine:

- missing prerequisite,
- missing credential,
- requirement ambiguity,
- unresolved product-vs-automation decision,
- environment problem,
- missing baseline,
- or tester decision that cannot safely be inferred.

Do NOT automatically start Milestone 7.

---

# Shared Policy

Before performing any Milestone 6 work, automatically read:

`.claude/skills/reusable-ui-qa/SKILL.md`

All shared scope, evidence, test-data, traceability, credential, classification, and defect-preservation rules remain mandatory.

If this skill conflicts with the shared policy, the stricter rule wins.

---

# Required Inputs

Automatically read:

- `config/project.md`
- `artifacts/01-prd/prd.md`
- `artifacts/02-exploration/exploration.md`
- `artifacts/03-test-design/test-cases.csv`
- `artifacts/03-test-design/test-suite-review.md`
- `artifacts/04-execution/execution-results.csv`
- `artifacts/05-automation/results.json`
- `artifacts/05-automation/automation-execution-report.html`, when available
- relevant current bug reports under `evidence/bugs/`
- current automation source under `automation/`
- current automation screenshots under `evidence/screenshots/automation/`
- current traces under `evidence/traces/`
- current videos when available
- `templates/qa-automation-execution-report-template.html`
- `artifacts/05-automation/automation-execution-report.html` (previous run, style reference only), when available

If an existing:

`artifacts/05-automation/healing-report.md`

is present from an earlier healing attempt, read it as historical context before updating it.

---

# Missing Prerequisite Rule

If a required prerequisite is missing:

1. Stop the affected healing activity.
2. Report the exact missing artifact or prerequisite.
3. Explain why it is required.
4. Do NOT invent baseline results.
5. Do NOT recreate another milestone's artifacts unless explicitly instructed.
6. Do NOT modify test design to compensate.
7. Do NOT assume historical execution counts.
8. Do NOT start a new automation baseline.

If the Milestone 5 baseline is missing, Milestone 6 cannot safely determine:

`Initial Result → Healing → Final Result`

and therefore must stop.

---

# Source-of-Truth Responsibilities

Use each artifact according to its responsibility.

## Project Configuration

`config/project.md`

Controls:

- target application,
- environment,
- browser,
- test-data conventions,
- credentials configuration,
- project-specific rules.

## Approved Test Design

`artifacts/03-test-design/test-cases.csv`

Controls:

- Test Case ID,
- Requirement ID,
- Scenario,
- Preconditions,
- Test Data,
- Test Steps,
- Expected Result,
- Valid in Scope,
- Needs Automation.

The current approved CSV remains authoritative.

Healing MUST NOT redefine the approved test.

## Manual Execution

`artifacts/04-execution/execution-results.csv`

Provides independent historical UI execution evidence.

Use it to help distinguish:

- known product behavior,
- known product defects,
- automation-only failures.

It does NOT override the approved Expected Result.

## Initial Automation Baseline

`artifacts/05-automation/results.json`

> Each Playwright run writes its raw output to `runs/<RUN_ID>/results.json`. This file is the curated milestone results file built from a run: record the `RUN_ID` it was taken from.

provides the Milestone 5 initial automation execution baseline.

The initial result must remain preserved.

## Automation Source

`automation/`

is the implementation that Milestone 6 may modify when an eligible automation defect is confirmed.

## Bug Reports

`evidence/bugs/`

provide current product defect records and related evidence.

## Healing Report

`artifacts/05-automation/healing-report.md`

records:

- initial failure,
- classification,
- diagnosis,
- healing decision,
- implementation change,
- targeted rerun,
- final result.

## Final Automation Report

`artifacts/05-automation/automation-execution-report.html`

is regenerated after healing using current approved artifacts.

---

# Approved Test Design Protection

Healing MUST NOT silently modify:

- Test Case ID
- Requirement ID
- Valid in Scope
- Needs Automation
- Scenario
- Preconditions
- Test Steps
- Expected Result

Do NOT change an assertion simply because the application currently behaves differently.

Do NOT change test data when the original data is an intentional part of the approved scenario.

Do NOT remove a step because it is difficult to automate.

Do NOT mark a failing test as skipped simply to make the suite green.

If the test design itself appears incorrect or ambiguous:

classify:

`REQUIREMENT_AMBIGUITY`

and request tester review when necessary.

---

# Automation Gate Protection

Milestone 6 may heal only tests satisfying:

`Valid in Scope = Yes`

AND

`Needs Automation = Yes`

Milestone 6 MUST NOT add permanent automation for:

- manual-only tests,
- out-of-scope tests,
- unrelated scenarios,
- new speculative test cases.

The approved automation candidate list remains the coverage boundary.

---

# One-to-One Mapping Protection

Before healing, verify:

`Approved Automation Candidates = Executable Mapped Playwright Tests`

Each approved automation candidate must map to exactly one executable Playwright test.

Detect:

- missing Test Case IDs,
- duplicate Test Case IDs,
- unexpected automation,
- stale automation,
- manual-only automation,
- out-of-scope automation.

If mapping itself is broken, classify and correct the automation mapping before using the suite for authoritative post-healing results.

Do NOT modify the approved candidate list to make mapping pass.

---

# Core Healing Principle

Before changing code, determine:

`Is the product wrong, or is the automation wrong?`

Never begin by modifying the assertion.

Use this reasoning order:

```text
Failure
   ↓
Understand approved Expected Result
   ↓
Inspect actual UI behavior
   ↓
Inspect execution evidence
   ↓
Inspect automation implementation
   ↓
Compare with manual/exploration evidence when useful
   ↓
Classify failure
   ↓
PRODUCT_DEFECT?
   ├── YES → Preserve FAIL → Do NOT heal
   └── NO  → Eligible automation defect?
               ├── YES → Heal safely
               └── NO  → Preserve and escalate/classify
```

Diagnosis MUST happen before healing.

---

# Failure Classification

Use only these approved classifications:

- `PRODUCT_DEFECT`
- `SELECTOR_DEFECT`
- `SYNCHRONIZATION_DEFECT`
- `TEST_DATA_DEFECT`
- `AUTOMATION_LOGIC_DEFECT`
- `ENVIRONMENT_DEFECT`
- `REQUIREMENT_AMBIGUITY`

Do not invent new classifications without tester approval.

---

# Healing Eligibility Matrix

## PRODUCT_DEFECT

Healing allowed:

`NO`

Action:

- preserve FAIL,
- preserve assertion,
- preserve Expected Result,
- preserve Bug ID,
- preserve evidence,
- preserve raw screenshot,
- preserve RED-annotated screenshot,
- mark:

`Preserved — Not Healed`

---

## SELECTOR_DEFECT

Healing allowed:

`YES`

Examples:

- ambiguous locator,
- unstable selector,
- locator matching multiple elements,
- wrong element scope,
- DOM-position dependency.

Allowed healing:

- improve role/name selector,
- use label,
- scope locator correctly,
- use stable application attribute,
- use controlled XPath/CSS only when necessary.

Do NOT change the business assertion.

---

## SYNCHRONIZATION_DEFECT

Healing allowed:

`YES`

Examples:

- assertion executes before UI is ready,
- action occurs before reactive UI initialization,
- stale transient element,
- delayed UI state.

Allowed healing:

- use Playwright auto-waiting,
- wait for observable UI state,
- wait for visibility/hidden state,
- wait for expected URL,
- wait for meaningful application state.

Do NOT use arbitrary fixed sleeps as the permanent fix.

---

## TEST_DATA_DEFECT

Healing allowed:

`YES`, but only when the generated data unintentionally violates the approved scenario.

Examples:

- accidental ID collision,
- generated value invalid for field format,
- supposedly nonexistent data unexpectedly exists,
- generated data triggers an unrelated scenario.

Healing may change automation-generated data while preserving the business purpose.

Do NOT change intentional test data that is part of the approved scenario merely to bypass a product defect.

---

## AUTOMATION_LOGIC_DEFECT

Healing allowed:

`YES`

Examples:

- wrong action order,
- incorrect Page Object behavior,
- stale state reused between attempts,
- incorrect cleanup logic,
- incorrect assertion implementation,
- automation not following approved test steps.

Fix the automation to match the approved test case.

Do NOT change the approved test case to match broken automation.

---

## ENVIRONMENT_DEFECT

Healing allowed:

`LIMITED`

Automation may be hardened against reasonable shared-environment variability when doing so does not alter the scenario.

Examples:

- safe unique test data,
- controlled retry for environment-generated identifier collision,
- environment readiness validation.

Do NOT hide:

- service outage,
- application unavailability,
- persistent environment failure,
- genuine environment instability.

If environment remains invalid, preserve the appropriate result/classification.

---

## REQUIREMENT_AMBIGUITY

Healing allowed:

`NO`, until clarified.

Do not guess the intended Expected Result.

Preserve the failure and request tester clarification when required.

---

# Never-Heal Rules

The following are forbidden:

- weakening an assertion to match broken application behavior,
- changing Expected Result without tester approval,
- skipping a failing test to improve pass rate,
- deleting a failing test,
- removing approved validation,
- bypassing a product defect,
- replacing meaningful assertion with `isVisible()` merely to make green,
- replacing exact approved behavior with vague acceptance,
- using excessive retries to hide deterministic failure,
- adding fixed waits until a flaky test happens to pass,
- catching assertion errors and ignoring them,
- converting FAIL into PASS manually,
- marking product defects as expected failures merely to make suite statistics green.

Healing must improve automation correctness.

It must not conceal product quality problems.

---

# Mandatory Product Defect Preservation

A confirmed `PRODUCT_DEFECT` is a final valid automation result.

The test MUST remain aligned with the approved Expected Result.

The agent MUST preserve:

- initial FAIL,
- final FAIL when defect remains reproducible,
- `PRODUCT_DEFECT`,
- Bug ID,
- raw screenshot,
- RED-annotated screenshot,
- trace/video where useful,
- Expected Result,
- Actual Result,
- defect history.

Display:

`Preserved — Not Healed`

A final suite containing genuine product-defect FAILs is acceptable.

---

# Mandatory Visual Bug Highlighting Rule

For every visually observable confirmed `PRODUCT_DEFECT`:

`Raw Screenshot + Annotated Screenshot with RED Border = REQUIRED`

Milestone 6 is NOT complete if a visually observable product defect appears in the final automation results without valid annotated visual evidence.

The annotated screenshot MUST contain a clearly visible:

`RED rectangular border / outline`

around the actual observed UI problem.

The agent MUST:

1. Preserve the original raw screenshot.
2. Preserve any valid Milestone 5 annotated screenshot.
3. Generate a separate annotated screenshot if valid current evidence exists but annotation is missing.
4. Draw a clear RED border around the visible defective UI area.
5. Optionally add a RED arrow or small callout.
6. Keep the annotation minimal.
7. Keep UI text readable.
8. Associate the evidence with the Test Case ID.
9. Associate the evidence with the Bug ID.
10. Display the annotated screenshot as PRIMARY visual bug evidence in the final automation report.

Never overwrite the raw screenshot.

---

# Red Border Annotation Rules

Highlight the observable symptom only.

Valid examples:

- incorrect validation message,
- missing validation message,
- stale records count,
- broken table state,
- stale pagination,
- incorrect displayed value,
- incorrect control state,
- missing UI element,
- unexpected visible message,
- visible persistence problem.

Do NOT annotate speculative causes such as:

- backend defect,
- database problem,
- API bug,
- race condition,
- selector problem,
- synchronization defect

unless independently proven and directly relevant.

The screenshot must answer:

`Where is the visible problem?`

not:

`What internal component caused it?`

---

# Non-Visual Failures

If a failure cannot reasonably be represented visually:

- preserve available raw evidence,
- do NOT draw an arbitrary RED box,
- preserve error/trace/log evidence,
- document:

`Visual annotation not applicable to this failure.`

Never fabricate visual evidence.

---

# Healing Workflow Per Failure

For each failure:

## Step 1 — Identify

Record:

- Test Case ID,
- Requirement ID,
- Scenario,
- approved Expected Result,
- initial status,
- initial error,
- initial evidence.

## Step 2 — Reproduce

When appropriate, rerun the affected test individually.

Example:

```powershell
npx.cmd playwright test -c automation/playwright.config.ts -g "TC-PIM-003"
```

Use targeted execution to understand the failure.

Do not immediately run the entire suite after every code change.

## Step 3 — Diagnose

Inspect:

- test implementation,
- Page Object,
- locator,
- synchronization,
- generated test data,
- cleanup,
- environment state,
- screenshots,
- trace,
- previous manual evidence,
- bug evidence.

## Step 4 — Classify

Assign one approved failure classification.

## Step 5 — Decide

If:

`PRODUCT_DEFECT`

→ preserve, do not heal.

If:

`REQUIREMENT_AMBIGUITY`

→ preserve and request clarification when necessary.

If eligible automation defect:

→ proceed with controlled healing.

## Step 6 — Change

Make the smallest maintainable change that corrects the automation problem.

Do not redesign unrelated code.

## Step 7 — Targeted Rerun

Rerun the affected Test Case.

## Step 8 — Validate

Confirm:

- approved scenario unchanged,
- Expected Result unchanged,
- test still tests the same business behavior,
- fix is maintainable,
- no hardcoded secret introduced,
- no arbitrary sleep introduced,
- no product defect bypassed.

## Step 9 — Record

Record:

`Before → Diagnosis → Classification → Change → Targeted Rerun → Result`

in the healing report.

---

# Healing Iteration Limit

Do not enter an uncontrolled loop.

For each failing test:

1. diagnose,
2. make one meaningful change,
3. rerun,
4. evaluate.

If repeated attempts do not resolve the failure:

- stop changing code blindly,
- preserve the latest evidence,
- reconsider classification,
- inspect trace/UI behavior,
- escalate ambiguity/environment/product concerns.

Do not keep modifying selectors or adding waits until the test happens to pass.

---

# Targeted Rerun Rules

After each healing change, rerun the smallest relevant scope first.

Preferred order:

```text
Affected Test Case
      ↓
Related spec/module if needed
      ↓
Full approved automation suite
```

This keeps diagnosis precise.

The full suite is mandatory after targeted healing is complete.

---

# Regression Protection

A healing change must not fix one test by breaking another.

After all targeted healing is complete:

1. Validate automation mapping again.
2. Run Playwright discovery.
3. Verify candidate count.
4. Run the COMPLETE approved automation suite.
5. Record actual final results.

Example:

```powershell
npx.cmd playwright test -c automation/playwright.config.ts --list
npx.cmd playwright test -c automation/playwright.config.ts
```

Never assume targeted PASS means full regression PASS.

---

# Final Coverage Validation

After healing:

`Approved Automation Candidate Count = Executable Mapped Playwright Test Count`

Validate:

- no missing candidates,
- no duplicate IDs,
- no stale tests,
- no unexpected tests,
- no manual-only automation,
- no out-of-scope automation.

Healing must not change coverage accidentally.

---

# Initial vs Final Result Preservation

For every test preserve both states when applicable.

Example:

```text
Test Case: TC-PIM-013

Initial Result:
FAIL

Initial Classification:
SYNCHRONIZATION_DEFECT

Healing:
Wait for stable initialized field state before clear/blur.

Targeted Rerun:
PASS

Final Full-Suite Result:
PASS
```

For product defects:

```text
Test Case: TC-PIM-003

Initial Result:
FAIL

Classification:
PRODUCT_DEFECT

Healing:
Preserved — Not Healed

Final Result:
FAIL

Bug:
BUG-PIM-001
```

Never overwrite the initial result with the final result.

---

# Healing Report

Generate/update:

`artifacts/05-automation/healing-report.md`

The healing report MUST include:

## Summary

- initial automation candidate count,
- initial PASS,
- initial FAIL,
- failures investigated,
- automation defects healed,
- product defects preserved,
- unresolved environment issues,
- requirement ambiguities,
- final PASS,
- final FAIL,
- final skipped/blocked where applicable.

## Per-Failure Healing Record

For every investigated failure include:

- Test Case ID,
- Requirement ID,
- Scenario,
- Initial Status,
- Initial Error,
- Initial Evidence,
- Approved Expected Result,
- Diagnosis,
- Classification,
- Healing Eligible: Yes/No/Limited,
- Healing Decision,
- Files Changed,
- Change Summary,
- Targeted Rerun Result,
- Final Full-Suite Result,
- Bug ID when applicable,
- Raw Screenshot,
- Annotated Screenshot,
- Final Healing Status.

Use:

`Preserved — Not Healed`

for product defects.

---

# Structured Results Update

Update:

`artifacts/05-automation/results.json`

without destroying the Milestone 5 initial baseline.

Each relevant test should support both initial and final state.

Conceptual example:

```json
{
  "testCaseId": "TC-PIM-013",
  "initialResult": {
    "status": "FAIL",
    "classification": "SYNCHRONIZATION_DEFECT"
  },
  "healing": {
    "eligible": true,
    "change": "Wait for initialized field value before clear and blur.",
    "targetedRerunStatus": "PASS"
  },
  "finalResult": {
    "status": "PASS"
  }
}
```

Product defect example:

```json
{
  "testCaseId": "TC-PIM-003",
  "initialResult": {
    "status": "FAIL",
    "classification": "PRODUCT_DEFECT"
  },
  "healing": {
    "eligible": false,
    "status": "Preserved — Not Healed"
  },
  "finalResult": {
    "status": "FAIL",
    "classification": "PRODUCT_DEFECT",
    "bugId": "BUG-PIM-001",
    "screenshot": "evidence/screenshots/automation/TC-PIM-003-failure.png",
    "annotatedScreenshot": "evidence/screenshots/automation/TC-PIM-003-failure-annotated.png"
  }
}
```

These are conceptual structures.

Use the project's existing valid results schema where one already exists rather than unnecessarily breaking compatibility.

---

# Final Automation Execution Report

After the final full-suite regression, regenerate:

`artifacts/05-automation/automation-execution-report.html`

This becomes the authoritative post-healing automation report.

It MUST preserve both:

- initial Milestone 5 execution history,
- final Milestone 6 execution status.

Do not make the initial failures disappear.

---

# Automation Report References

Automatically read BOTH:

`templates/qa-automation-execution-report-template.html`

and, when available:

`artifacts/05-automation/automation-execution-report.html`

Use the clean template for reusable report requirements.

Use the data-filled golden template for:

`STYLE + STRUCTURE + INTERACTION REFERENCE ONLY`

Never use golden-template business or execution data as current data.

---

# Final Report Data Hierarchy

Use:

`config/project.md`
→ project/environment metadata

`artifacts/03-test-design/test-cases.csv`
→ approved test definition and Expected Result

`artifacts/05-automation/results.json`
→ initial and final execution results

`artifacts/05-automation/healing-report.md`
→ diagnosis and healing history

`evidence/bugs/`
→ product defect information

current raw screenshots
→ original visual evidence

current annotated screenshots
→ primary visual bug evidence

current traces/videos
→ supporting execution evidence

Golden template:
→ visual/structural reference only

---

# Final Automation Report Required Content

The post-healing report should show:

## Executive Summary

- approved automation candidates,
- executed tests,
- initial PASS,
- initial FAIL,
- healed automation defects,
- preserved product defects,
- final PASS,
- final FAIL,
- skipped/blocked where applicable,
- final pass rate,
- total duration when available.

## Healing Summary

Show counts by classification where available:

- Selector Defects
- Synchronization Defects
- Test Data Defects
- Automation Logic Defects
- Environment Defects
- Requirement Ambiguities
- Product Defects

Clearly distinguish:

`Automation issue healed`

from:

`Product defect preserved`

## Test-Level History

For healed tests show:

`Initial FAIL → Classification → Healing Change → Targeted PASS → Final PASS`

For product defects show:

`Initial FAIL → PRODUCT_DEFECT → Preserved — Not Healed → Final FAIL`

## Evidence

Show:

- raw screenshot,
- annotated screenshot,
- trace/video where applicable,
- Bug ID.

For visually observable product defects, the RED-annotated screenshot is the PRIMARY evidence.

---

# Bug Section in Final Report

For every confirmed product bug show where available:

- Bug ID,
- Severity,
- Related Test Case ID,
- Requirement ID,
- Module/Feature,
- Expected Result,
- Actual Result,
- Classification,
- Initial Result,
- Final Result,
- Healing Status,
- Raw Screenshot,
- RED-Annotated Screenshot,
- Trace/Video.

The report MUST display:

`PRODUCT_DEFECT`

and:

`Preserved — Not Healed`

The annotated screenshot must clearly show the visible defect with a RED border or outline.

---

# Report Interaction Requirements

Preserve functional interactions from the approved report references where applicable:

- search,
- status filters,
- module/category filters,
- classification filters,
- healing-status filters,
- reset,
- expand all,
- collapse all,
- individual test expansion,
- View Test Case,
- evidence viewing,
- annotated screenshot viewing,
- dynamic visible count,
- no-results state,
- light/dark mode,
- responsive behavior.

Do not leave nonfunctional decorative controls.

---

# Report Regeneration Mode

If the tester explicitly asks only to:

- regenerate,
- rebuild,
- update,
- restyle,
- or improve

the post-healing automation report without rerunning tests, enter Report Regeneration Mode.

In this mode:

DO NOT:

- run Playwright,
- run `--list`,
- heal automation,
- modify test code,
- modify test cases,
- change classifications,
- change Expected Results,
- create new execution results,
- start Milestone 7.

Read the latest existing:

- test design,
- `results.json`,
- `healing-report.md`,
- bugs,
- screenshots,
- annotated screenshots,
- traces/videos,
- report templates.

Regenerate ONLY:

`artifacts/05-automation/automation-execution-report.html`

using existing current data exactly.

Report generation must never silently trigger execution.

---

# Stale-Data Scan

Before finalizing the report scan for:

- old project names,
- old URLs,
- unrelated environments,
- old Test Case IDs,
- old Requirement IDs,
- old Bug IDs,
- old execution counts,
- old dates,
- unrelated screenshots,
- unrelated evidence paths,
- API-specific content from another task,
- old supplier/vendor data,
- old request/response payloads,
- credentials,
- secrets.

Remove stale reference data.

The golden template is never a source of current data.

---

# Final Validation

Before completing Milestone 6 validate:

1. The current automation gate remains unchanged unless tester-approved design changes occurred.
2. Every approved automation candidate maps to exactly one executable Playwright test.
3. No manual-only test is automated.
4. No out-of-scope test is automated.
5. Initial M5 results remain preserved.
6. Every initial failure has a classification.
7. Every healing change has a recorded reason.
8. Every healing change preserves the approved scenario.
9. Every healing change preserves the approved Expected Result.
10. No assertion was weakened to make a test pass.
11. No genuine product defect was healed.
12. Product defects remain classified `PRODUCT_DEFECT`.
13. Product defects show `Preserved — Not Healed`.
14. Product defect Bug IDs remain traceable.
15. Raw bug screenshots remain preserved unchanged.
16. Every visually observable product defect has a separate annotated screenshot.
17. The annotated screenshot contains a clearly visible RED border/outline around the actual UI problem.
18. The RED border highlights the observed symptom, not a speculative cause.
19. Targeted rerun results are recorded.
20. Final full-suite regression was executed.
21. Final results come from the actual latest full-suite run.
22. Final counts reconcile with actual results.
23. Candidate count matches executable mapped test count.
24. Cleanup completed or failures are documented.
25. `healing-report.md` exists.
26. `results.json` contains preserved initial and current/final states.
27. Final automation report exists.
28. Final report shows healing history.
29. Final report shows preserved product defects.
30. Final report displays annotated product-defect evidence prominently.
31. No stale golden-template data remains.
32. No credentials or secrets appear.
33. Report interactions work.
34. Milestone 7 has not been started.

Milestone 6 is not complete until these validations pass.

---

# Completion Summary

At completion provide a concise summary containing:

- approved automation candidate count,
- initial PASS count,
- initial FAIL count,
- failures investigated,
- selector defects healed,
- synchronization defects healed,
- test-data defects healed,
- automation-logic defects healed,
- environment issues,
- requirement ambiguities,
- product defects preserved,
- targeted reruns performed,
- final executable test count,
- final PASS count,
- final FAIL count,
- final skipped/blocked count when applicable,
- raw bug screenshots preserved,
- RED-annotated bug screenshots preserved/generated,
- cleanup status,
- `results.json` path,
- `healing-report.md` path,
- final automation report path.

Clearly state:

`Milestone 6 complete. Milestone 7 has NOT been started.`

A remaining FAIL caused by a genuine product defect does NOT mean healing failed.

---

# Stop Condition

After healing, final regression, result generation, evidence validation, and report generation are complete:

STOP.

Do NOT automatically:

- modify the PRD,
- modify approved test design,
- rerun manual execution,
- create new test cases,
- broaden automation scope,
- hide remaining product defects,
- start final project reporting,
- start Milestone 7,
- commit unrelated project changes.

Milestone 7 begins only when explicitly invoked by the tester.

---

# Handoff to Milestone 7

Milestone 7 may use:

- `artifacts/01-prd/prd.md`
- `artifacts/02-exploration/exploration.md`
- `artifacts/03-test-design/test-cases.csv`
- `artifacts/03-test-design/test-suite-review.md`
- `artifacts/04-execution/execution-results.csv`
- `artifacts/04-execution/execution-report.html`
- `artifacts/05-automation/results.json`
- `artifacts/05-automation/healing-report.md`
- `artifacts/05-automation/automation-execution-report.html`
- current bug reports,
- current screenshots,
- RED-annotated bug screenshots,
- current automation source,
- current traces/videos.

Milestone 7 must be able to trace:

`Requirement → Test Case → Manual Result → Automation Candidate → Initial Automation Result → Failure Classification → Healing Decision → Final Automation Result → Bug/Evidence`

without losing the original execution history.