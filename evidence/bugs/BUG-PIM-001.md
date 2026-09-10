# BUG-PIM-001

| Field | Value |
|---|---|
| Bug ID | BUG-PIM-001 |
| Title | Employee List search with a non-numeric Employee Id causes an unhandled API error (HTTP 422); UI shows a stale "Records Found" count and stale pagination instead of a "No Records Found" state |
| Related Test Case ID | TC-PIM-003 |
| Related Requirement ID | PIM-FR-003 |
| Module | PIM — Employee List / Employee Search |
| Severity | Medium |
| Priority | Medium |
| Environment | OrangeHRM OS 5.9, public demo instance (https://opensource-demo.orangehrmlive.com/), Chromium, Admin account |
| Preconditions | User is authenticated and on the PIM Employee List page (`/pim/viewEmployeeList`) |
| Test Data | Employee Id: `AIQA-NONEXISTENT-999999` |
| Steps to Reproduce | 1. Log in as Admin. 2. Navigate to PIM > Employee List. 3. Enter `AIQA-NONEXISTENT-999999` into the Employee Id filter field. 4. Click Search. |
| Expected Result | The results area shows "(0) Records Found" or "No Records Found", and the table displays no employee rows (matching the app's own correctly-handled behavior for a numeric non-existent Id, e.g. `9999999`, which does show "No Records Found" with no pagination). |
| Actual Result | The browser console logs `Failed to load resource: the server responded with a status of 422 ()` for the underlying API call `GET /api/v2/pim/employees?...&employeeId=AIQA-NONEXISTENT-999999&...`. The employee table renders with zero rows, but the "(98) Records Found" label from the previous (unfiltered) view remains on screen unchanged, and the previous pagination controls (page "1"/"2") also remain visible and stale. No error message, toast, or "No Records Found" indicator is shown to the user — the page looks like a rendering glitch rather than a completed, understood search. |
| Reproducibility | Reproduced twice with the exact TC-PIM-003 test data (`AIQA-NONEXISTENT-999999`). Confirmed NOT to occur with a purely numeric nonexistent Employee Id (`9999999`), which correctly returns "No Records Found" — isolating the defect to alphanumeric/non-numeric input reaching the Employee Id filter, which the backend rejects with a 422 validation error that the frontend does not handle gracefully. |
| Evidence / Screenshot | `evidence/screenshots/execution/TC-PIM-003-fail.png` (alphanumeric Id, defect state); `evidence/screenshots/execution/TC-PIM-003-fail-numeric-only.png` (numeric Id, correct "No Records Found" state, for comparison) |
| Status | New |
| Notes | Root cause (client-side vs. server-side) was not investigated further, consistent with this engagement's UI-testing-only scope — the observation is limited to the resulting UI behavior. The Employee Id field does not appear to restrict input to numeric characters, so a user typing any non-numeric value (not just the AIQA-prefixed test value) into this filter would hit the same failure. Recommend the frontend either: (a) client-side validate/restrict Employee Id input to the format the API expects before submitting, or (b) catch the 422 response and render a proper "No Records Found" / validation-error state instead of leaving stale results and pagination on screen. |

---
*Filed during Milestone 4 UI Test Execution, 2026-09-06.*
