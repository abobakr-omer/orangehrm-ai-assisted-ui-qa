# Automation Healing Report — OrangeHRM UI Automation (Milestone 5)

## 1. Report Metadata

| Field | Value |
|---|---|
| Document | Playwright Automation Healing Report |
| Milestone | Milestone 5 — Playwright Automation |
| Project | OrangeHRM Demo |
| Source Test Design | `artifacts/03-test-design/test-cases.csv`, `artifacts/03-test-design/test-suite-review.md` |
| Source Execution | `artifacts/04-execution/execution-results.csv` |
| Related Bug | `evidence/bugs/BUG-PIM-001.md` |
| Framework | Playwright Test + TypeScript, Chromium |
| Date | 2026-09-06 |
| Tools Used | Claude Code, Playwright Test, Playwright MCP (used during interactive debugging), Node (ad-hoc CSV/results parsing scripts) |

---

## 2. Automation Selection Gate — Recalculated from CSV

Recalculated directly from `artifacts/03-test-design/test-cases.csv` (not trusted from memory):

| Metric | Count |
|---|---|
| Total test cases | 29 |
| Valid in Scope = Yes | 28 |
| Valid in Scope = No | 1 (`TC-PIM-017`) |
| Automation candidates (Valid=Yes AND Needs Automation=Yes) | **26** |
| Manual-only in-scope cases (Valid=Yes AND Needs Automation=No) | 2 (`TC-PIM-005`, `TC-PIM-011`) |

`npx playwright test --list` was run against the final code and discovered **exactly 26 tests in 4 files** — an exact match to the CSV-derived candidate set, with no manual-only case (`TC-PIM-005`, `TC-PIM-011`) and no out-of-scope case (`TC-PIM-017`) present.

Automated Test Case IDs (26): `TC-AUTH-001` … `TC-AUTH-012`, `TC-PIM-001`, `TC-PIM-002`, `TC-PIM-003`, `TC-PIM-004`, `TC-PIM-006`, `TC-PIM-007`, `TC-PIM-008`, `TC-PIM-009`, `TC-PIM-010`, `TC-PIM-012`, `TC-PIM-013`, `TC-PIM-014`, `TC-PIM-015`, `TC-PIM-016`.

---

## 3. Implementation Structure

- `playwright.config.ts` — Chromium project, 1440×900 viewport (per exploration RISK-EXP-003), trace/screenshot/video retained on failure.
- `pages/` — `LoginPage`, `ResetPasswordPage`, `DashboardPage`, `EmployeeListPage`, `AddEmployeePage`, `PersonalDetailsPage`.
- `fixtures/pages.ts` — page-object fixtures plus an `employeeCleanup` auto-fixture (see §5.7).
- `utils/testData.ts` — `uniqueEmployeeName()` (AIQA-prefixed, length-safe) and `VALID_ADMIN_CREDENTIALS`.
- `tests/` — `auth.spec.ts` (12), `pim-add-employee.spec.ts` (6), `pim-employee-list.spec.ts` (4), `pim-personal-details.spec.ts` (4).

Every automated test's title begins with its Test Case ID (e.g. `test('TC-AUTH-001 - Login with valid credentials', ...)`), preserving traceability end to end: Requirement → Exploration Finding → Test Case → Execution Result → Automated Test.

---

## 4. Healing Policy Applied

Per the Milestone 5 prompt and this engagement's rules:

- Only **SELECTOR_DEFECT**, **SYNCHRONIZATION_DEFECT**, **TEST_DATA_DEFECT**, and **AUTOMATION_LOGIC_DEFECT** failures were healed.
- **PRODUCT_DEFECT** failures were never healed and their expected result was never altered.
- **ENVIRONMENT_DEFECT** was healed only at the automation layer (retry/resilience in the test harness), never by changing what the product is expected to do.
- Every healing attempt below was followed by: rerun the failed test → rerun the related module → rerun the complete 26-test suite.

---

## 5. Healing History (Full Session)

This section documents every failure encountered during this engagement, in the order encountered, including failures from earlier in this session that are already fixed in the current code. Nothing below has been omitted because the code now contains its fix.

### 5.1 TC-PIM-004 — Test data caused collateral failure from an unrelated defect

- **Symptom**: Using the same alphanumeric nonexistent Employee Id (`AIQA-NONEXISTENT-999999`) as TC-PIM-003 caused TC-PIM-004 (a Reset/state-transition test) to fail — the "Records Found" count never changed after the search, so the filtered-vs-baseline assertion failed.
- **Classification**: `TEST_DATA_DEFECT`.
- **Root cause**: The alphanumeric Id value triggers the real product defect BUG-PIM-001 (HTTP 422, stale count). TC-PIM-004's own objective (Reset restores the unfiltered list) has nothing to do with that defect, so reusing the same data value made TC-PIM-004 collateral damage of a bug it wasn't designed to test.
- **Change made**: TC-PIM-004 now searches with a purely numeric nonexistent Employee Id (`9999999`), which — per BUG-PIM-001's own root-cause isolation — is confirmed NOT affected by the defect and correctly produces a clean "No Records Found" state.
- **Rerun result**: TC-PIM-004 passed after the change; TC-PIM-003 (still using the alphanumeric value) continued to correctly fail, preserving the defect.

### 5.2 TC-PIM-004 — Selector defects (two rounds)

- **Symptom (round 1)**: `expectNoRecordsFound()` using `page.getByText('No Records Found')` threw a strict-mode violation — it matched both the table's empty-state text and an unrelated toast message containing the same text.
- **Symptom (round 2)**: After scoping to a `.orangehrm-container` guess, the locator matched nothing (wrong class name) — `getRecordsFoundCount()` also returned `-1` after Reset because it read the stale toast's "No Records Found" text (no `(N)` prefix) as an unparseable count instead of a valid zero.
- **Classification**: `SELECTOR_DEFECT` (both rounds).
- **Root cause**: The real wrapping class is `.orangehrm-paper-container` (confirmed via a live DOM probe with Playwright), not `.orangehrm-container`; and `getRecordsFoundCount()` had no explicit handling for the "No Records Found" (zero-result) text form.
- **Change made**: `expectNoRecordsFound()` and `recordsFoundText` now scope to `.orangehrm-paper-container`; `getRecordsFoundCount()` explicitly returns `0` when the text contains "No Records Found".
- **Rerun result**: TC-PIM-003 and TC-PIM-004 both passed the *selector* checks after this fix (TC-PIM-003 then correctly failed again on the substantive BUG-PIM-001 assertion, as intended).

### 5.3 TC-PIM-007/008/009/010 — Add Employee "Required" locator defect

- **Symptom**: `expectRequiredUnder('First Name' | 'Last Name')` found 0 elements — all four Add Employee required-field tests failed immediately.
- **Classification**: `SELECTOR_DEFECT`.
- **Root cause**: A live DOM probe showed Add Employee's First/Middle/Last Name inputs share one outer `.oxd-input-group` labelled only "Employee Full Name" — there is no `.oxd-input-group` whose text contains "First Name" or "Last Name" to filter on with `hasText`.
- **Change made**: `expectRequiredUnder()` now locates the field by its placeholder text and walks up to its own nearest `.oxd-input-group` ancestor via an xpath `ancestor::` selector, then checks for a "Required" message inside that specific ancestor.
- **Rerun result**: All four tests passed; the same fix was reused (identically) in `PersonalDetailsPage.expectRequiredUnder()`.

### 5.4 TC-PIM-013 — Personal Details Save synchronization race

- **Symptom**: Clearing First Name and clicking Save never showed "Required" — the field showed its *original*, un-cleared value at the moment of the failed assertion, even though the same fill/click sequence worked correctly in isolated manual probes.
- **Classification**: `SYNCHRONIZATION_DEFECT`.
- **Root cause**: Investigated with repeated live-browser probes (screenshots, DOM dumps, direct `inputValue()` reads). The Personal Details form is interactive (fields accept `.fill()`) *before* the page has finished populating from the employee-details API response. `expectOnPersonalDetails()` only checked the URL, so `clearFirstName()` could run and appear to succeed while the async data load was still in flight and about to overwrite the field. A later fix additionally added an explicit `blur()` after `fill('')` for extra robustness against the framework's own change-detection timing.
- **Change made**: `expectOnPersonalDetails()` now also waits for `firstNameInput` to hold a non-empty value before returning, guaranteeing the async data load has completed; `clearFirstName()` performs `fill('') ` followed by `blur()`.
- **Rerun result**: TC-PIM-013 passed 3/3 on repeated isolated runs after the fix, and continued to pass in every subsequent full-suite run.

### 5.5 Shared demo Employee Id collision (environment issue)

- **Symptom**: Multiple different tests (TC-PIM-002, TC-PIM-012, TC-PIM-013, TC-PIM-014, TC-PIM-015, TC-PIM-016) intermittently got stuck on `/pim/addEmployee` with an on-screen **"Employee Id already exists"** error, using the *auto-suggested* Id that the form itself pre-filled.
- **Classification**: `ENVIRONMENT_DEFECT`.
- **Root cause**: This is a public, shared OrangeHRM demo instance. The auto-suggested next Employee Id is not reserved atomically server-side, so concurrent test runs (this suite's own back-to-back Add Employee flows, and potentially other testers on the same public instance) can occasionally receive the same suggested Id.
- **Change made**: Added `AddEmployeePage.saveExpectingSuccess()` — used only where a test's own objective is a *successful* creation (never for tests whose objective is the duplicate-Id rejection itself, e.g. TC-PIM-016's second Add Employee attempt, which still calls plain `save()`). It clicks Save and races the success-redirect against the duplicate-Id error; on a collision it bumps the Employee Id by a randomized offset and retries, up to 3 attempts.
- **Rerun result**: Confirmed to resolve the collision when reproduced; see §5.6 for a follow-on automation-logic defect found in this same helper.

### 5.6 Stale duplicate-Id element in the retry helper (automation logic defect)

- **Symptom**: Even after §5.5's fix, `saveExpectingSuccess()` still failed after exhausting all 3 attempts, each attempt reporting `result: 'duplicate'` — including after jumping the Employee Id by thousands.
- **Classification**: `AUTOMATION_LOGIC_DEFECT`.
- **Root cause**: The retry loop re-used a single `duplicateIdError` locator handle across attempts and waited for it to become `visible` again after each retry — but the *previous* attempt's error message element was often still present and visible in the DOM when the next Save was clicked, so the wait resolved instantly against the stale element instead of a genuinely new one.
- **Change made**: Before each Save attempt (after the first), the helper now explicitly waits for the duplicate-Id error to become `hidden` first, so a subsequent "visible" wait cannot be satisfied by a stale copy.
- **Rerun result**: TC-PIM-002 passed after the fix; the complete 26-test suite subsequently passed with 25 passed / 1 failed (only the intentional TC-PIM-003/BUG-PIM-001 case) across two consecutive full runs.

### 5.7 Quality audit (this continuation) — findings and fixes

A targeted quality audit was performed per the formal Milestone 5 continuation prompt, covering 12 specific checks. Two automation defects were found and healed; the remainder passed with no changes required.

| # | Check | Result |
|---|---|---|
| 1 | Exactly 26 automation candidates implemented | **PASS** — verified by CSV recalculation and `playwright test --list` (26/26 match) |
| 2 | No manual-only case automated | **PASS** — `TC-PIM-005`, `TC-PIM-011` absent from `tests/` |
| 3 | No out-of-scope case automated | **PASS** — `TC-PIM-017` absent from `tests/` |
| 4 | TC-PIM-003 preserves approved expected result; BUG-PIM-001 not healed | **PASS** — `Expected Result` column in the CSV is untouched; the automated assertion targets the documented correct behavior, not the buggy one |
| 5 | No hardcoded credentials | **FINDING (REQUIREMENT_AMBIGUITY)** — `pim-add-employee.spec.ts`, `pim-employee-list.spec.ts`, `pim-personal-details.spec.ts` called `loginPage.login('Admin', 'admin123')` with literal strings instead of the shared `VALID_ADMIN_CREDENTIALS` constant already used by `auth.spec.ts`. Not a real secret-exposure risk (these are demo-published, non-secret values per the PRD), but an inconsistency. **Healed**: all three files now import and use `VALID_ADMIN_CREDENTIALS`. |
| 6 | Tests independently executable | **PASS** — each test creates and owns its own AIQA data; no test depends on another test's execution order |
| 7 | No dependency on arbitrary pre-existing employee data | **PASS** — confirmed against `test-suite-review.md` §9 and re-verified in code; no shared-demo record name/Id is referenced anywhere in `tests/` |
| 8 | Cleanup resilient to a test failing after creating data | **FINDING (AUTOMATION_LOGIC_DEFECT)** — every `deleteEmployeeByName()` call sat as a plain statement at the very end of its test body; a thrown assertion anywhere earlier in the test would skip cleanup entirely and orphan the AIQA record. No `try/finally` or `afterEach` existed anywhere in `tests/`. **Healed**: added an `employeeCleanup` auto-fixture (`fixtures/pages.ts`) whose teardown runs unconditionally, even when the test body throws. Tests now call `employeeCleanup.track(fullName)` immediately after a record is confirmed created, instead of calling `deleteEmployeeByName()` manually at the end; the fixture's teardown iterates tracked names and deletes them, refusing (by throwing) to track any name that doesn't contain the `AIQA` prefix. |
| 9 | TC-PIM-016 duplicate-Id validation not bypassed by the retry helper | **PASS** — `saveExpectingSuccess()` is used only for TC-PIM-016's first ("base") record creation, which is expected to succeed; the actual duplicate-Id attempt still calls plain `save()` and asserts on the "Employee Id already exists" message |
| 10 | `saveExpectingSuccess` used only where success is the expected product behavior | **PASS** — verified all 7 call sites; none of them are on a path where rejection is the test's objective |
| 11 | No unnecessary fixed waits | **FINDING (SYNCHRONIZATION_DEFECT, minor)** — `EmployeeListPage.searchByEmployeeName()` used a fixed `page.waitForTimeout(600)` to let the debounced autocomplete dropdown populate. **Healed**: replaced with `suggestion.waitFor({ state: 'visible', timeout: 3000 })`, which waits only as long as needed and still correctly tolerates the case where no suggestion appears (free-text search remains valid). |
| 12 | Stale-element guard (§5.6) reviewed before rerun | Reviewed — logic is sound: it waits for the *previous* duplicate-Id error to disappear before each new Save click, which is exactly what resolved the false failures in §5.6 |

**A third, previously-unnoticed defect was discovered while verifying cleanup after the audit fixes** (not part of the original 12-point checklist, but directly relevant to §7/§8):

- **Symptom**: After a full suite run, one AIQA record (`AIQA_..._Date_...`, from TC-PIM-015) was still found in the Employee List even though the test had passed and the new `employeeCleanup` fixture had run.
- **Classification**: `AUTOMATION_LOGIC_DEFECT`.
- **Root cause**: `deleteEmployeeByName()` searched for the target row directly in the **unfiltered** Employee List (after only `employeeListPage.goto()`), but the shared demo instance's employee list is paginated — a newly created record is not guaranteed to be on the first page of the unfiltered, ~100-plus-record list, so the `.first()` row-locator silently matched nothing (and the fixture's `.catch(() => {})` swallowed the resulting failure without surfacing it).
- **Change made**: `deleteEmployeeByName()` now calls `searchByEmployeeName()` with the record's first name before locating the row, exactly mirroring the pattern already used for verification elsewhere in the suite (e.g. TC-PIM-002), guaranteeing the target record is filtered onto the visible page before the delete action is attempted.
- **Rerun result**: Verified by manually deleting the two pre-fix orphaned records left over from before this fix existed (`AIQA_..._032638...`-style probe leftovers are unrelated and were already cleaned earlier in the session), then confirming a subsequent full 26-test run left **zero** AIQA records behind (`FINAL_AIQA_COUNT: 0`).

### 5.8 BUG-PIM-001 / TC-PIM-003 — Explicitly Not Healed

**No healing performed because the failure is a product defect.**

- TC-PIM-003 asserts the documented, correct product behavior for a non-numeric, non-matching Employee Id search: the Employee List should show "(0) Records Found" / "No Records Found" with an empty table.
- The application currently does not do this: BUG-PIM-001 (confirmed in Milestone 4 and reproduced again in every Milestone 5 run) causes a stale "Records Found" count and stale pagination to remain on screen with no error shown to the user, because the underlying API call returns HTTP 422 for this input shape.
- The automated test's assertion, its expected-result text, and the CSV's `Expected Result` column for `TC-PIM-003` were never changed. `Needs Automation` remains `Yes` — the test stays selected for every future regression run specifically so it continues to correctly FAIL until BUG-PIM-001 is fixed in the product.

---

## 6. Final Verification Summary

- `npx playwright test --list` → **26 tests in 4 files**, exact match to the CSV-derived candidate set.
- Final full-suite run (authoritative, `artifacts/05-automation/results.json`): **25 passed, 1 failed, 0 skipped, 0 flaky** — the single failure is `TC-PIM-003` (BUG-PIM-001), reproduced and correctly preserved.
- Orphaned-data check after the final run: `FINAL_AIQA_COUNT: 0` — no AIQA-prefixed employee records remain in the shared demo instance.
- No product defect was converted into a passing expectation anywhere in the suite.

---

*End of Milestone 5 Healing Report.*
