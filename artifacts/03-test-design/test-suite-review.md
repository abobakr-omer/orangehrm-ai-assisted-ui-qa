# Test Suite Review — OrangeHRM UI Testing (Milestone 3)

## 1. Review Metadata

| Field | Value |
|---|---|
| Document | Test Suite Quality Review |
| Milestone | Milestone 3 — Test Design |
| Reviewed Artifact | `artifacts/03-test-design/test-cases.csv` |
| Reviewer Role | Senior Test Analyst (AI-assisted, second-pass review) |
| Source Config | `config/project.md` |
| Source PRD | `artifacts/01-prd/prd.md` |
| Source Exploration | `artifacts/02-exploration/exploration.md` |
| Date | 2026-09-06 |

---

## 2. Summary Counts

**Note: superseded twice — first by the Tester Review Corrections (§15), then by the Post-Execution Automation Reclassification (§16). The table below is kept as historical record only; the CURRENT, authoritative counts (verified against the live `test-cases.csv` as of the §17 synchronization pass) are:**

| Metric | Count (original) | Count (after §15 corrections) | Count (current, after §16 / §17) |
|---|---|---|---|
| Total test cases | 29 | 29 | 29 |
| Valid in Scope = Yes | 28 | 28 | 28 |
| Valid in Scope = No | 1 | 1 | 1 |
| Needs Automation = Yes | 26 | 24 | 26 |
| Needs Automation = No | 3 | 5 | 3 |
| Automation candidates (Valid=Yes AND Automate=Yes) | 26 | 24 | 26 |
| Manual-only in-scope cases (Valid=Yes AND Automate=No) | 2 | 4 | 2 |
| Out-of-scope, traceability-only (Valid=No) | 1 | 1 | 1 |

**Module split**: Authentication = 12 cases; PIM = 17 cases. (Unchanged throughout.)

See §17 for the full re-synchronization review confirming these current counts directly against the live CSV.

---

## 3. Requirement Coverage

All Requirement IDs referenced in the CSV were verified to exist in `artifacts/01-prd/prd.md`:

- **Authentication**: AUTH-FR-002, AUTH-FR-003, AUTH-FR-004, AUTH-FR-005, AUTH-FR-006, AUTH-FR-007, BR-002, NEG-AUTH-001 — all covered by at least one test case.
- **PIM**: PIM-FR-001, PIM-FR-002, PIM-FR-003, PIM-FR-006, PIM-FR-010, PIM-FR-011, PIM-FR-012, PIM-FR-013, PIM-FR-018, NEG-PIM-001 — all covered by at least one test case.

**Not covered by a dedicated test case** (deliberately, per scope/safety constraints):
- AUTH-FR-001 (static field/button presence) — implicitly exercised by every login test but has no dedicated "field presence" case; considered low-value to duplicate as its own case.
- PIM-FR-004 (column sort icons), PIM-FR-005 (row/select-all checkboxes), PIM-FR-007 (row click navigation), PIM-FR-008 (pagination), PIM-FR-009 (Add button navigation), PIM-FR-014 (Create Login Details toggle), PIM-FR-015 (Add Employee Cancel action), PIM-FR-016 (photo upload constraints), PIM-FR-017/019/020/021 (Personal Details tabs, Custom Fields, Attachments) — these remain **coverage gaps** (see §10), carried forward from PRD UNKNOWN items or exploration scenarios not yet designed into test cases, to avoid inventing behavior not explicitly requested for this milestone's core scenarios.

## 4. Exploration Finding Coverage

All Exploration Finding IDs referenced (EXP-AUTH-001 through 005, EXP-PIM-001 through 006, EXP-PIM-009) were verified to exist in `artifacts/02-exploration/exploration.md`. Several exploration findings (e.g., EXP-AUTH-006/007, EXP-PIM-007/008) were intentionally not cited directly because their content is either a duplicate confirmation of an already-cited finding or an unresolved UNKNOWN not yet safe to convert into a deterministic test case (see §10).

---

## 5. Positive / Negative Distribution

| Test Type | Count |
|---|---|
| Positive | 11 |
| Negative | 16 |
| Navigation | 2 |

Negative cases outnumber positive cases, which is appropriate for this suite: required-field validation, invalid-credential handling, empty-result search, and malformed/duplicate-data handling are the highest-risk areas per the PRD's own Negative/Error Behavior and Unknowns sections. Coverage is judged **balanced and risk-appropriate**, not skewed.

## 6. Design Technique Distribution

| Technique | Count |
|---|---|
| Positive Testing | 7 |
| Negative Testing | 3 |
| Required-Field Validation | 6 |
| Equivalence Partitioning | 4 |
| State Transition Testing | 4 |
| Boundary Value Analysis | 2 |
| Navigation Testing | 2 |
| Search / Filter Testing | 1 |

Boundary Value Analysis is applied only where a genuine boundary exists (malformed date value, duplicate Employee Id) rather than forced onto simple required-field checks, per the prompt's instruction not to force a technique where it doesn't logically apply.

---

## 7. Scope Validation

- **No API test cases exist.** Every test step is UI-driven (page navigation, form fill, button click, visual/DOM assertion).
- **Only one case has `Valid in Scope = No`**: `TC-PIM-017` (Employee List Delete confirmation dialog). Per the Milestone 3 prompt's explicit instruction, Employee Delete is not listed as an in-scope function in `config/project.md`, so this case — although observed and confirmed during exploration (EXP-PIM-006) — is retained only for traceability and is correctly gated out of execution/automation.
- **No out-of-scope module (Admin, Leave, Recruitment, Performance, Buzz, Time, Dashboard) has any test case.** Confirmed by module inspection — only "Authentication" and "PIM" appear in the Module column.
- Exploration alone was **not** used to justify scope expansion: e.g., the Gender-radio pointer-interception quirk (EXP-PIM-009) was converted into an in-scope test case only because Gender selection is itself an explicitly in-scope Personal Details field (PIM-FR-018); the underlying CSS/interception root cause was not made into a separate "bug investigation" test case, consistent with UI-testing-only scope.

## 8. Duplicate Scenario Check

Reviewed all 29 scenarios for overlap. No duplicate scenarios were found. Cases that are topically adjacent were deliberately differentiated by equivalence class:
- TC-AUTH-002/003/004 each test a distinct invalid-credential equivalence class (both invalid, valid-user/invalid-pass, invalid-user/valid-pass) rather than repeating the same case.
- TC-AUTH-005/006/007 partition the empty-field required-validation space (both empty, username-only empty, password-only empty) instead of duplicating one "empty fields" case.
- TC-PIM-007/008/009/010 partition Add Employee required-field combinations (both empty, first-only, last-only, middle-only-doesn't-count) without overlapping assertions.

**Correction made during review**: No duplicate rows were found requiring removal. One structural CSV defect was found and corrected (see §12).

---

## 9. Test Data Safety Review

- All record-creating/mutating cases (TC-PIM-002, TC-PIM-006, TC-PIM-007–010, TC-PIM-012–016) use `AIQA`-prefixed, uniquely-suffixed data, per `config/project.md` Test Data Rules.
- No case depends on a fixed/arbitrary pre-existing employee name or Id from the shared demo pool. Where an "existing record" is needed as a search or duplicate-Id target (TC-PIM-002, TC-PIM-016), the test explicitly sources it from a record **created earlier in the same test run**, never from shared demo data (e.g., "Amelia Brown" is intentionally not referenced anywhere in the suite).
- TC-AUTH-001/003 use the demo-published Admin/admin123 credentials, which is unavoidable and consistent with the PRD's documented Dependencies (these are publicly displayed on the login page, not secrets).
- No case deletes or modifies another user's data; only test-run-created AIQA records are targeted for mutation, consistent with the Out-of-Scope rule "Destructive testing of records not created by the current test run."
- **Risk noted**: TC-PIM-016 (duplicate Employee Id) and TC-PIM-015 (malformed date) have expected results phrased as "either/or" outcomes because the exact system behavior is an documented UNKNOWN (UNKNOWN-004/UNKNOWN-005 in the PRD). This is intentional — the review confirms these are still objectively verifiable (no silent corruption/crash) even though the precise validation message is not yet known. Execution (Milestone 4) must record the actual observed behavior to finalize these as deterministic assertions for any later automation.

---

## 10. Coverage Gaps (Reported, Not Silently Filled)

The following are explicitly acknowledged as gaps rather than invented into test cases, since inventing behavior not grounded in PRD/exploration evidence would violate the "do not invent application behavior" rule:

1. **Column sort behavior** (PIM-FR-004 / PRD UNKNOWN-003) — not exercised in exploration, so no deterministic expected result could be written yet.
2. **Pagination navigation** (PIM-FR-008) — flagged in exploration scenario #15 as not exercised; no test case designed this milestone.
3. **"Create Login Details" toggle** (PIM-FR-014 / PRD UNKNOWN-001) — fields revealed are unknown; cannot write a measurable expected result without further exploration.
4. **Photo upload constraints** (PIM-FR-016, exploration scenario #21) — oversized/wrong-format file behavior not exercised.
5. **Employee List sort/pagination/checkbox interactions** (PIM-FR-004/005/008) — presence-only, no interaction test designed.
6. **Contact Details, Emergency Contacts, Dependents, Immigration, Job, Salary, Report-to, Qualifications, Memberships tabs** — explicitly out of scope per PRD ASSUMPTION-003 (only Personal Details tab is in scope).
7. **Attachments section on Personal Details** (PIM-FR-020) — "Add" action not exercised in exploration; no test case designed.
8. **Forgot Password full end-to-end flow** (email confirmation, PRD UNKNOWN-006) — intentionally not designed as a test case since it cannot be safely executed against the shared demo instance without side effects.

These gaps should be considered for a future exploration/test-design increment if the tester chooses to expand scope; they are not blockers for executing the current 28 valid in-scope cases.

---

## 11. Automation Classification Rationale

**Marked `Needs Automation = Yes`** (26 cases): All cases that are deterministic, repeatable, and assert on stable DOM/URL state — i.e., essentially the entire login, required-validation, search/reset, add-employee, and personal-details-persistence suite. These are high regression value and suitable for stable Playwright automation (getByRole/getByLabel-based).

**Marked `Needs Automation = No`** (3 cases):
- `TC-PIM-005` (default Include filter value) — a simple one-time UI-state check with low regression risk; judged lower priority for automation investment relative to functional flows, though it remains repeatable. Reviewer note: could reasonably be flipped to `Yes` at low cost; kept manual to avoid over-automating trivial default-value checks per the prompt's "unstable/one-time/low value" guidance — this is a judgment call and is flagged for tester discretion.
- `TC-PIM-011` (Employee Id auto-population presence) — same rationale as above: a static-state observation, not a behavior worth a dedicated automated regression check beyond what TC-PIM-006 already implicitly covers (TC-PIM-006 asserts the Id is retained/displayed after save).
- `TC-PIM-017` (Delete confirmation dialog) — excluded from automation because it is also `Valid in Scope = No`; per the Automation Gate rule, a case cannot be automated unless both columns are `Yes`.

---

## 12. Issues Found and Corrected During This Review

| # | Issue | Correction |
|---|---|---|
| 1 | `TC-AUTH-012` Notes field contained an unescaped comma ("Confirms session invalidation, not just UI navigation."), which shifted CSV column alignment and caused `Valid in Scope` to parse as the literal string "not just UI navigation." instead of "Yes". | Wrapped the Notes value in double quotes to correctly escape the embedded comma. Re-validated via CSV parse: all 29 rows now parse with exactly 16 columns, and `Valid in Scope`/`Needs Automation` contain only `Yes`/`No` values. |

No duplicate Test Case IDs, no duplicate scenarios, and no other structural CSV defects were found.

---

## 13. Final Test Suite Quality Assessment

**Verdict: Suite is fit for purpose and ready for Milestone 4 execution gating.**

Strengths:
- Full traceability chain intact: every in-scope case maps to a config-approved module, a PRD requirement (where applicable), and supporting exploration evidence (where applicable).
- Scope discipline is strictly enforced — the one Delete-related case is correctly excluded from execution/automation per the explicit prompt instruction, despite being observed during exploration.
- Test data strategy fully complies with the `AIQA`-prefix and no-shared-data-dependency rules.
- Negative/edge coverage (required-field partitions, invalid-credential partitions, empty-result search, malformed date, duplicate Id) is proportionally strong relative to positive-path coverage, appropriate for a validation-heavy HR data-entry application.

Limitations (see §10 for full list):
- Several PRD-documented UI elements (sort, pagination, Create Login Details toggle, photo upload limits, Attachments) remain undesigned due to insufficient exploration evidence to write a deterministic expected result — flagged as gaps, not silently skipped.
- Two "either/or" expected results (TC-PIM-015, TC-PIM-016) depend on Milestone 4 execution to resolve the exact system behavior before they can be considered fully deterministic for long-term automated regression use.

---

## 14. Tools / MCP Used

- No browser tools were used in this milestone (test design is a document-authoring milestone; no live UI interaction was required).
- File tools only: reading `config/project.md`, `artifacts/01-prd/prd.md`, `artifacts/02-exploration/exploration.md`, and `prompts/03-test-design.md`; writing `test-cases.csv` and this review; PowerShell used to validate CSV structural integrity.

---

## 15. Tester Review Corrections

A subsequent, targeted tester review identified 10 specific defects in the originally designed suite — mostly unwanted inter-test dependencies, an autocomplete-related reliability risk, an inconsistency between scenario wording and expected result, and two cases whose expected results were insufficiently deterministic for automation. This section documents the corrections applied. **The original review content in §1–§14 above is preserved unmodified as historical record; this section is the authoritative current state.**

Only the 10 listed test cases were edited. All other rows in `test-cases.csv` (TC-AUTH-001–011, TC-PIM-005–011, TC-PIM-017 — 19 cases) were verified byte-for-byte unchanged. Test Case IDs, CSV column order (16 columns), and traceability references were preserved wherever still valid.

### 15.1 Corrections Applied

| Test Case ID | Problem | Correction |
|---|---|---|
| `TC-AUTH-012` | Depended on `TC-AUTH-011` for its login/logout precondition. | Made fully self-contained: Preconditions, Test Data, and Test Steps now include its own login (Admin/admin123), its own logout via the topbar dropdown, and only then the direct-navigation-to-protected-URL check. No longer references TC-AUTH-011 as a required prior test. |
| `TC-PIM-001` | Scenario said the Records Found count is "accurate" but Expected Result only checked N > 0 (not accuracy). | Scenario reworded to "Employee List loads successfully... with a valid Records Found count"; Expected Result reworded to require N to be a non-negative integer. Wording is now internally consistent — "accurate" removed rather than adding an unverifiable exact-count check. |
| `TC-PIM-002` | Employee Name search may rely on autocomplete; a plain typed value might not reliably filter without selecting a suggestion. | Test Steps now explicitly: type the AIQA name → wait for the matching autocomplete suggestion → select it → click Search. Expected Result clarified to "Only the matching owned employee is returned." |
| `TC-PIM-003` | A nonexistent free-text Employee Name could be rejected/ignored by autocomplete instead of reliably producing a zero-results state. | Switched the search field from Employee Name to Employee Id, using `AIQA-NONEXISTENT-999999` (a plain text field with no autocomplete dependency). Expected Result unchanged in intent: no matching records / no-results UI state. |
| `TC-PIM-004` | Depended on `TC-PIM-002`; implicitly risked asserting an exact "return to previous count," unsafe on a shared environment. | Made self-contained: now applies its own filter (Employee Id `AIQA-NONEXISTENT-999999` or equivalent), verifies the filtered state itself, then clicks Reset and verifies filters clear and the list returns to its own unfiltered baseline. Does not assert any specific total record count, only the filtered-vs-unfiltered state transition. |
| `TC-PIM-012` | Depended on an employee created by `TC-PIM-006`. | Made self-contained: Preconditions/Test Data/Test Steps now include creating a unique AIQA employee within this test (via Add Employee), performing the License Expiry Date / Gender edit and Save on that owned record, verifying persistence after reload, and a cleanup step to delete the employee created by this test if safe. No longer references TC-PIM-006. |
| `TC-PIM-013` | Depended on an existing AIQA employee from another test. | Made self-contained: now creates its own unique AIQA employee, clears First Name on that record, verifies the Required validation, and cleans up the owned employee if safe. |
| `TC-PIM-014` | Scenario and title centered on the Gender-label-click workaround (a locator/implementation detail) rather than the business behavior. | Scenario retitled to "Changing Gender on Employee Personal Details is saved and persists." Steps now express the business flow: create/open an owned AIQA employee → change Gender → Save → reload/reopen → verify Gender persists. The label-click-vs-raw-input pointer-interception detail (EXP-PIM-009) was moved entirely into the Notes column as an execution/automation technique note; it is no longer the stated test objective. |
| `TC-PIM-015` | Expected Result allowed multiple possible behaviors ("reject OR sanitize"), insufficiently deterministic for automation. | `Valid in Scope` kept `Yes`; `Needs Automation` changed from `Yes` to `No`. Design Technique changed to "Negative Testing / Validation Testing" (previously Boundary Value Analysis). Expected Result reworded to require the actual system behavior to be observed and documented against the defined validation rule, explicitly stating that if the rule is still unknown at execution time it must be recorded in Notes rather than an outcome being invented. Retained as a manual/agent-execution discovery case until Milestone 4 establishes the exact rule. |
| `TC-PIM-016` | The duplicate-Employee-Id business rule is still unknown; the case previously allowed multiple acceptable outcomes and used Boundary Value Analysis. | `Valid in Scope` kept `Yes`; `Needs Automation` changed from `Yes` to `No`. Design Technique changed to "Negative Testing / Business Rule Validation" (Boundary Value Analysis removed, per instruction not to use it for this case). Expected Result reworded to state that Milestone 4 execution is intended to establish the exact duplicate-Id behavior before automation is considered, while still requiring no silent data corruption/crash and that the observed outcome be documented. |

### 15.2 Post-Correction Validation

Performed against the corrected `test-cases.csv`:

1. **CSV parses correctly**: Confirmed via `Import-Csv` — no parse errors, no column-shift artifacts.
2. **Column count**: All 29 data rows have exactly 16 columns (matching the 16-column header), including all 10 edited rows.
3. **Test Case ID uniqueness**: All 29 Test Case IDs remain unique; no IDs were added, removed, or renamed.
4. **`Valid in Scope` domain check**: Contains only `Yes` (28 rows) / `No` (1 row) — no stray values.
5. **`Needs Automation` domain check**: Contains only `Yes` (24 rows) / `No` (5 rows) — no stray values.
6. **Unrelated-row integrity check**: Diffed the 19 non-target rows (TC-AUTH-001 through TC-AUTH-011, TC-PIM-005, TC-PIM-006, TC-PIM-007, TC-PIM-008, TC-PIM-009, TC-PIM-010, TC-PIM-011, TC-PIM-017) against their pre-correction content — all byte-identical, confirming no unrelated case was altered.
7. **Recalculated totals**:
   - Total test cases: **29** (unchanged)
   - Valid in-scope cases: **28** (unchanged)
   - Out-of-scope cases: **1** (`TC-PIM-017`, unchanged)
   - Automation candidates (Valid=Yes AND Automate=Yes): **24** (was 26; `TC-PIM-015` and `TC-PIM-016` moved from automation candidates to manual/discovery)
   - Manual-only in-scope cases (Valid=Yes AND Automate=No): **4** (was 2; now `TC-PIM-005`, `TC-PIM-011`, `TC-PIM-015`, `TC-PIM-016`)

### 15.3 Impact on Earlier Review Sections

- §6 Design Technique Distribution is superseded for `TC-PIM-015` and `TC-PIM-016`: both moved out of "Boundary Value Analysis" into "Negative Testing / Validation Testing" and "Negative Testing / Business Rule Validation" respectively. Boundary Value Analysis count in the original suite (2) is now 0; two new composite technique labels are introduced.
- §9 Test Data Safety Review's note on TC-PIM-016/TC-PIM-015 "either/or" expected results is superseded: both are no longer phrased as accepting multiple outcomes as a final expected result — they now explicitly require the actual behavior to be observed/documented, with automation deferred until Milestone 4 resolves the rule.
- §11 Automation Classification Rationale's list of `Needs Automation = No` cases is superseded: it previously listed `TC-PIM-005`, `TC-PIM-011`, `TC-PIM-017` (3 cases); the current list is `TC-PIM-005`, `TC-PIM-011`, `TC-PIM-015`, `TC-PIM-016`, `TC-PIM-017` (5 cases, of which 4 are in-scope manual/discovery cases and 1 remains out-of-scope).
- §13 Final Test Suite Quality Assessment's closing note about TC-PIM-015/016 depending on Milestone 4 execution remains directionally correct and is reinforced, not contradicted, by this correction pass.

No other section's conclusions are invalidated by this correction pass.

---

## 16. Post-Execution Automation Reclassification

A targeted post-execution update was applied to `artifacts/03-test-design/test-cases.csv` after Milestone 4 (UI Test Execution) produced deterministic, evidence-backed observations for two cases that were previously held at `Needs Automation = No` pending exactly this kind of confirmation (see §15.1, rows for `TC-PIM-015` and `TC-PIM-016`). **Only these two rows were edited.** No other row in the CSV — including `TC-PIM-003`, `TC-PIM-005`, `TC-PIM-011`, and `TC-PIM-017` — was modified.

### 16.1 Reclassification Applied

| Test Case ID | Field Changed | Before | After | Milestone 4 Evidence |
|---|---|---|---|---|
| `TC-PIM-015` | Needs Automation | No | **Yes** | `artifacts/04-execution/execution-results.csv` (TC-PIM-015 row, status `REVIEW REQUIRED`): entering the malformed date `99/99/9999` into License Expiry Date and clicking Save produced the inline validation message **"Should be a valid date in yyyy-dd-mm format"**; Save was blocked; no data corruption occurred. Screenshot: `evidence/screenshots/execution/TC-PIM-015-review-required.png`. Also documented in `artifacts/04-execution/manual-execution-report.html` §6 (Review Required Section). |
| `TC-PIM-015` | Expected Result | Open-ended: "actual behavior must be observed and documented... if the rule is still unknown it must be recorded in Notes rather than an expected behavior being invented" | Deterministic: the malformed date is rejected, the inline message **"Should be a valid date in yyyy-dd-mm format"** is displayed, Save is blocked, and the field is not silently stored or corrupted | Same as above |
| `TC-PIM-016` | Needs Automation | No | **Yes** | `artifacts/04-execution/execution-results.csv` (TC-PIM-016 row, status `REVIEW REQUIRED`): overriding the auto-suggested Employee Id with one already in use produced the inline validation message **"Employee Id already exists"**; Save was blocked; no duplicate record, crash, or corruption occurred. Screenshot: `evidence/screenshots/execution/TC-PIM-016-review-required.png`. Also documented in `artifacts/04-execution/manual-execution-report.html` §6 (Review Required Section). |
| `TC-PIM-016` | Expected Result | Open-ended: "Milestone 4 execution is intended to establish the exact duplicate-Employee-Id business rule/behavior... before this case is considered for automation" | Deterministic: the duplicate Employee Id is rejected, the inline message **"Employee Id already exists"** is displayed, Save is blocked, and no duplicate record or data corruption occurs | Same as above |

For both rows, the **Test Case ID, Requirement ID, Exploration Finding ID, Module, Feature, Test Scenario, Test Type, Priority, Preconditions, Test Data, Test Steps, Design Technique, and Valid in Scope** columns were preserved unchanged. Only **Expected Result**, **Needs Automation**, and **Notes** (to record the promotion rationale and evidence pointer) were updated.

### 16.2 TC-PIM-003 Explicitly Not Reclassified

`TC-PIM-003` (Employee List search with a zero-match Employee Id) executed with status `FAIL` in Milestone 4 due to a confirmed product defect, **BUG-PIM-001**: a non-numeric Employee Id search value causes an unhandled HTTP 422 API error, leaving a stale "Records Found" count and stale pagination instead of a clean "No Records Found" state. This is a genuine product regression, not a test-design ambiguity like TC-PIM-015/016 were.

Per explicit instruction, `TC-PIM-003` was **not modified**:
- `Valid in Scope` remains `Yes`.
- `Needs Automation` remains `Yes` — it **remains an automation candidate**.
- `Expected Result` remains the original, correct product behavior ("The results show '(0) Records Found' / 'No Records Found', and the table displays no employee rows.") — the confirmed defect (BUG-PIM-001) was **not** substituted in as the new "expected" result. Encoding a known bug as the expected outcome would corrupt the traceability chain and hide the regression from future automated regression runs; instead, the automated test built from this case in Milestone 5 is expected to fail against the current defective build until BUG-PIM-001 is fixed, which is the correct and intended signal.

### 16.3 Post-Reclassification Validation

Performed against the updated `test-cases.csv`:

1. **CSV parses correctly** via `Import-Csv` — no parse errors.
2. **Column count**: All 29 data rows have exactly 16 columns, matching the 16-column header.
3. **Test Case ID uniqueness**: All 29 Test Case IDs remain unique; none added, removed, or renamed.
4. **`Valid in Scope` domain check**: Contains only `Yes` (28 rows) / `No` (1 row, `TC-PIM-017`) — unchanged from §15.2.
5. **`Needs Automation` domain check**: Contains only `Yes` / `No` values — no stray values.
6. **Unrelated-row integrity**: Only `TC-PIM-015` and `TC-PIM-016` were edited (confirmed via targeted, uniquely-matched string replacement — no other row's old content could match). `TC-PIM-003`, `TC-PIM-005`, `TC-PIM-011`, `TC-PIM-017`, and all 19 rows previously verified unchanged in §15.2 remain unchanged.
7. **Recalculated totals**:
   - Total test cases: **29** (unchanged)
   - Valid in-scope cases: **28** (unchanged)
   - Out-of-scope cases: **1** (`TC-PIM-017`, unchanged)
   - **Automation candidates (Valid=Yes AND Automate=Yes): 26** (was 24 per §15.2; `TC-PIM-015` and `TC-PIM-016` promoted back into automation candidates following tester-approved confirmation of deterministic behavior)
   - Manual-only in-scope cases (Valid=Yes AND Automate=No): **2** (was 4; now only `TC-PIM-005`, `TC-PIM-011` — both unrelated low-value/default-state checks, unaffected by this reclassification)

### 16.4 Impact on Earlier Sections

- §11 Automation Classification Rationale's `Needs Automation = No` list (5 cases per §15.3) is superseded again: the current list is `TC-PIM-005`, `TC-PIM-011`, `TC-PIM-017` (3 cases, of which 2 are in-scope manual/low-value cases and 1 remains out-of-scope) — TC-PIM-015 and TC-PIM-016 have been removed from this list.
- §15.2 point 7's totals (24 automation candidates / 4 manual-only) are superseded by §16.3 above (26 automation candidates / 2 manual-only).
- §6 Design Technique Distribution's "Negative Testing / Validation Testing" and "Negative Testing / Business Rule Validation" labels for TC-PIM-015/TC-PIM-016 (introduced in §15.3) are unchanged — this reclassification only affects the Expected Result and Needs Automation fields, not the design technique.

No other section's conclusions are invalidated by this reclassification.

---

## 17. Review Synchronization Pass (No Suite Changes)

**Purpose**: A tester requested a targeted synchronization check to confirm this review document accurately reflects the current, live `artifacts/03-test-design/test-cases.csv` — including all corrections from §15 and the automation reclassification from §16 — without regenerating or editing the test suite itself. **No test case was modified during this pass.**

### 17.1 CSV Re-Validation (Current State)

Re-ran full structural and domain validation directly against the current `test-cases.csv`:

| Check | Result |
|---|---|
| CSV parses correctly | Pass — no parse errors |
| Column count | Pass — all 29 data rows have exactly 16 columns, matching the header |
| Test Case ID uniqueness | Pass — 29 of 29 unique |
| `Valid in Scope` domain | Pass — only `Yes` (28) / `No` (1); no stray values |
| `Needs Automation` domain | Pass — only `Yes` (26) / `No` (3); no stray values |
| Requirement ID references | Pass — all cited Requirement IDs (AUTH-FR-*, PIM-FR-*, BR-002, NEG-AUTH-001, NEG-PIM-001) exist in `artifacts/01-prd/prd.md` |
| Exploration Finding ID references | Pass — all cited Exploration Finding IDs (EXP-AUTH-*, EXP-PIM-*) exist in `artifacts/02-exploration/exploration.md` |
| No duplicate scenarios | Pass — re-confirmed, no new duplicates introduced by §15/§16 edits |

### 17.2 Confirmed Current Counts (Directly From Live CSV)

These numbers were recalculated fresh from the current CSV (not carried forward from §15/§16 narrative) and match what §16.3 already claimed — no drift found:

- **Total test cases: 29**
- **Valid in Scope = Yes: 28** | **Valid in Scope = No: 1** (`TC-PIM-017`)
- **Needs Automation = Yes: 26** | **Needs Automation = No: 3**
- **Automation candidates (Valid=Yes AND Automate=Yes): 26** — `TC-AUTH-001` through `TC-AUTH-012` (12), `TC-PIM-001`, `TC-PIM-002`, `TC-PIM-003`, `TC-PIM-004`, `TC-PIM-006` through `TC-PIM-010` (5), `TC-PIM-012` through `TC-PIM-016` (5)
- **Manual-only in-scope cases (Valid=Yes AND Automate=No): 2** — `TC-PIM-005`, `TC-PIM-011`
- **Out-of-scope (Valid=No): 1** — `TC-PIM-017`

### 17.3 Design Technique Distribution (Current, Supersedes §6)

Recalculated directly from the live CSV — §6's original table (which still shows "Boundary Value Analysis: 2") is now stale for two rows:

| Technique | Count |
|---|---|
| Positive Testing | 7 |
| Negative Testing | 3 |
| Required-Field Validation | 6 |
| Equivalence Partitioning | 4 |
| State Transition Testing | 4 |
| Navigation Testing | 2 |
| Search / Filter Testing | 1 |
| Negative Testing / Validation Testing | 1 (`TC-PIM-015`, introduced in §15) |
| Negative Testing / Business Rule Validation | 1 (`TC-PIM-016`, introduced in §15) |

"Boundary Value Analysis" no longer appears in the suite (both prior occurrences, `TC-PIM-015` and `TC-PIM-016`, were reassigned in §15.1 per explicit tester instruction and remain reassigned).

Test Type distribution is unchanged from §5: Positive 11, Negative 16, Navigation 2.

### 17.4 Automation Selection — Current Rationale (Supersedes §11)

`Needs Automation = No` currently applies to exactly **3** cases (not 5, as the intermediate §15.3 state had it — §16's reclassification promoted two of those five back to `Yes`):

- **`TC-PIM-005`** (default Include filter value) — unaffected by §15/§16; retained as a low-value, one-time UI-state check.
- **`TC-PIM-011`** (Employee Id auto-population presence) — unaffected by §15/§16; retained as a static-state observation already implicitly covered by `TC-PIM-006`.
- **`TC-PIM-017`** (Delete confirmation dialog) — excluded because `Valid in Scope = No`; per the Automation Gate, a case cannot be an automation candidate unless both columns are `Yes`.

`TC-PIM-015` and `TC-PIM-016` are **not** in this list — both were promoted to `Needs Automation = Yes` in §16 following deterministic, evidence-backed Milestone 4 execution results (inline validation messages "Should be a valid date in yyyy-dd-mm format" and "Employee Id already exists" respectively), and this is confirmed still true in the live CSV.

### 17.5 Traceability Confirmation for §16 Reclassified and §16.2 Retained Rows

- `TC-PIM-015`: Expected Result in the live CSV is the deterministic version ("...an inline validation message 'Should be a valid date in yyyy-dd-mm format' is displayed, Save is blocked, and the field is not silently stored or corrupted"), `Needs Automation = Yes`, Design Technique = "Negative Testing / Validation Testing". Matches §16.1 exactly.
- `TC-PIM-016`: Expected Result in the live CSV is the deterministic version ("...an inline validation message 'Employee Id already exists' is displayed, Save is blocked, and no duplicate record or data corruption occurs"), `Needs Automation = Yes`, Design Technique = "Negative Testing / Business Rule Validation". Matches §16.1 exactly.
- `TC-PIM-003`: Confirmed still `Valid in Scope = Yes`, `Needs Automation = Yes`, and its Expected Result is still the original correct-product-behavior statement ("The results show '(0) Records Found' / 'No Records Found'..."), NOT the observed defective behavior. Matches §16.2's instruction that the known defect (`BUG-PIM-001`) must not be encoded as the expected result.

### 17.6 Downstream Artifacts Cross-Checked (Read-Only, No Changes Made)

For confidence, the current CSV state was cross-checked against downstream Milestone 4/5 artifacts already present in the repo (read-only — this is a design-review synchronization, not a re-execution):

- `artifacts/04-execution/execution-results.csv` — confirms the exact inline messages now encoded in `TC-PIM-015`/`TC-PIM-016`'s Expected Result, and confirms `TC-PIM-003`'s `FAIL` status against `BUG-PIM-001` (a product defect, consistent with §16.2's reasoning for leaving `TC-PIM-003`'s expected result unchanged).
- `artifacts/05-automation/results.json` — confirms Playwright automation specs exist mapped to Test Case IDs consistent with the current `Needs Automation = Yes` set (including `TC-PIM-015` and `TC-PIM-016` under `pim-personal-details.spec.ts` / `pim-add-employee.spec.ts`), consistent with their promotion in §16.

No inconsistency was found between `test-cases.csv`, this review document, and the Milestone 4/5 artifacts.

### 17.7 Outcome

**This document (`test-suite-review.md`) required an update only to its top-level Summary Counts table (§2) and the addition of this §17 section** — the counts and rationale narrative in §15 and §16 were already accurate and consistent with the live CSV; they were not re-derived incorrectly, only not yet cross-referenced from §2/§6/§11 at the top of the document. §2 now points to §17 as the authoritative current count; §6 and §11 are superseded by §17.3/§17.4 respectively for the two reclassified rows, with all superseding pointers now explicit. **No test case in `test-cases.csv` was modified during this synchronization pass.**

---

*End of Milestone 3 Test Suite Review (including Tester Review Corrections §15, Post-Execution Automation Reclassification §16, and Review Synchronization Pass §17).*
