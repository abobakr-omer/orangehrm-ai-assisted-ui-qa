# Traceability Report — OrangeHRM UI Testing (Milestone 7)

## 1. Metadata

| Field | Value |
|---|---|
| Document | Requirement-to-Automation Traceability Report |
| Milestone | Milestone 7 — Final Validation and Deliverables |
| Project | OrangeHRM Demo |
| Source Config | `config/project.md` |
| Sources | `artifacts/01-prd/prd.md`, `artifacts/02-exploration/exploration.md`, `artifacts/03-test-design/test-cases.csv`, `artifacts/03-test-design/test-suite-review.md`, `artifacts/04-execution/execution-results.csv`, `evidence/bugs/BUG-PIM-001.md`, `artifacts/05-automation/results.json`, `artifacts/05-automation/healing-report.md` |
| Date | 2026-09-10 |

Chain validated: **Requirement → Exploration Finding → Test Case → Manual Execution Result → Bug (where applicable) → Automated Test (where applicable)**.

---

## 2. Full Traceability Matrix

| Requirement ID | Exploration Finding | Test Case ID | Manual Result | Bug ID | Automated Test | Automation Result |
|---|---|---|---|---|---|---|
| AUTH-FR-004 | EXP-AUTH-004 | TC-AUTH-001 | PASS | — | `auth.spec.ts` | PASS |
| AUTH-FR-002, BR-002 | EXP-AUTH-002 | TC-AUTH-002 | PASS | — | `auth.spec.ts` | PASS |
| AUTH-FR-002, BR-002 | EXP-AUTH-002 | TC-AUTH-003 | PASS | — | `auth.spec.ts` | PASS |
| AUTH-FR-002, BR-002 | EXP-AUTH-002 | TC-AUTH-004 | PASS | — | `auth.spec.ts` | PASS |
| AUTH-FR-003, NEG-AUTH-001 | EXP-AUTH-001 | TC-AUTH-005 | PASS | — | `auth.spec.ts` | PASS |
| AUTH-FR-003 | EXP-AUTH-001 | TC-AUTH-006 | PASS | — | `auth.spec.ts` | PASS |
| AUTH-FR-003 | EXP-AUTH-001 | TC-AUTH-007 | PASS | — | `auth.spec.ts` | PASS |
| AUTH-FR-005, AUTH-FR-006 | EXP-AUTH-003 | TC-AUTH-008 | PASS | — | `auth.spec.ts` | PASS |
| AUTH-FR-006 | EXP-AUTH-003 | TC-AUTH-009 | PASS | — | `auth.spec.ts` | PASS |
| AUTH-FR-006 | EXP-AUTH-003 | TC-AUTH-010 | PASS | — | `auth.spec.ts` | PASS |
| AUTH-FR-007 | EXP-AUTH-005 | TC-AUTH-011 | PASS | — | `auth.spec.ts` | PASS |
| AUTH-FR-007 | EXP-AUTH-005 | TC-AUTH-012 | PASS | — | `auth.spec.ts` | PASS |
| PIM-FR-001, PIM-FR-002 | (re-confirmed) | TC-PIM-001 | PASS | — | `pim-employee-list.spec.ts` | PASS |
| PIM-FR-003 | EXP-PIM-002 | TC-PIM-002 | PASS | — | `pim-employee-list.spec.ts` | PASS |
| PIM-FR-003 | — | TC-PIM-003 | **FAIL** | **BUG-PIM-001** | `pim-employee-list.spec.ts` | **FAIL (expected)** |
| PIM-FR-003 | EXP-PIM-003 | TC-PIM-004 | PASS | — | `pim-employee-list.spec.ts` | PASS |
| PIM-FR-003 | — | TC-PIM-005 | PASS | — | *(manual-only, Needs Automation=No)* | — |
| PIM-FR-010, PIM-FR-011, PIM-FR-012 | EXP-PIM-004 | TC-PIM-006 | PASS | — | `pim-add-employee.spec.ts` | PASS |
| PIM-FR-012, PIM-FR-013, NEG-PIM-001 | EXP-PIM-001 | TC-PIM-007 | PASS | — | `pim-add-employee.spec.ts` | PASS |
| PIM-FR-012, PIM-FR-013 | — | TC-PIM-008 | PASS | — | `pim-add-employee.spec.ts` | PASS |
| PIM-FR-012, PIM-FR-013 | — | TC-PIM-009 | PASS | — | `pim-add-employee.spec.ts` | PASS |
| PIM-FR-010 | — | TC-PIM-010 | PASS | — | `pim-add-employee.spec.ts` | PASS |
| PIM-FR-011 | EXP-PIM-004 | TC-PIM-011 | PASS | — | *(manual-only, Needs Automation=No)* | — |
| PIM-FR-018 | EXP-PIM-005 | TC-PIM-012 | PASS | — | `pim-personal-details.spec.ts` | PASS |
| PIM-FR-018 | — | TC-PIM-013 | PASS | — | `pim-personal-details.spec.ts` | PASS |
| PIM-FR-018 | EXP-PIM-009 | TC-PIM-014 | PASS | — | `pim-personal-details.spec.ts` | PASS |
| PIM-FR-018 | — | TC-PIM-015 | PASS | — | `pim-personal-details.spec.ts` | PASS |
| PIM-FR-011 | — | TC-PIM-016 | PASS | — | `pim-add-employee.spec.ts` | PASS |
| PIM-FR-006 | EXP-PIM-006 | TC-PIM-017 | *(not executed — Valid in Scope = No)* | — | *(not automated — out of scope)* | — |

**29 of 29 designed test cases are represented above; 28 executed (Valid in Scope = Yes), 1 correctly withheld (`TC-PIM-017`, Valid in Scope = No).**

---

## 3. Requirement Coverage Gaps (Carried Forward, Not Silently Filled)

These PRD-documented elements have no dedicated test case, by deliberate design-time decision recorded in `test-suite-review.md` §10 (insufficient exploration evidence to write a deterministic expected result, or explicitly out of scope):

- PIM-FR-004 (column sort), PIM-FR-005 (row/select-all checkboxes), PIM-FR-007 (row-click navigation — informally re-confirmed during cleanup, no dedicated case), PIM-FR-008 (pagination), PIM-FR-009 (Add button navigation — implicitly exercised, no dedicated case), PIM-FR-014 (Create Login Details toggle), PIM-FR-015 (Add Employee Cancel action), PIM-FR-016 (photo upload constraints), PIM-FR-017/019/020/021 (Personal Details tab set, Custom Fields, Attachments — presence-only, no interaction case).
- AUTH-FR-001 (static field/button presence) — implicitly exercised by every login case, no dedicated presence-only case.

None of these gaps represent a broken traceability link — they are documented, intentional coverage boundaries, not missing evidence for something that was tested.

---

## 4. Bug Traceability

| Bug ID | Test Case | Requirement | Status | Automation Status |
|---|---|---|---|---|
| BUG-PIM-001 | TC-PIM-003 | PIM-FR-003 | New / Open | Automated test preserved as an intentionally-failing regression check (`pim-employee-list.spec.ts`); expected result was never weakened to match the defect. |

---

## 5. Automation Traceability Cross-Check

- `results.json` (latest run, 2026-09-09T22:45–22:48 UTC) reports **26 tests, 25 passed, 1 failed, 0 skipped, 0 flaky** across 4 spec files (`auth.spec.ts` ×12, `pim-add-employee.spec.ts` ×6, `pim-employee-list.spec.ts` ×4, `pim-personal-details.spec.ts` ×4).
- Every automated test title is prefixed with its Test Case ID, preserving the chain end-to-end.
- The 2 manual-only cases (`TC-PIM-005`, `TC-PIM-011`) and the 1 out-of-scope case (`TC-PIM-017`) are confirmed absent from the automated suite (26 + 2 + 1 = 29, matching total designed).

---

## 6. Missing Links

**None found.** Every in-scope (`Valid in Scope = Yes`) test case has a manual execution result; every case with `Needs Automation = Yes` has a corresponding automated test in `results.json`; the one product defect (`BUG-PIM-001`) is correctly linked to its originating test case and preserved (not healed) in automation.

---

*End of Milestone 7 Traceability Report.*
