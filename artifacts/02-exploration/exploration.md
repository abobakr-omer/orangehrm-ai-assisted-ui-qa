# UI Exploration Report — OrangeHRM (Milestone 2)

## 1. Exploration Metadata

| Field | Value |
|---|---|
| Document | UI Exploration Findings |
| Milestone | Milestone 2 — UI Exploration |
| Project | OrangeHRM Demo |
| Tester Role | Senior Exploratory UI Tester (AI-assisted) |
| Tool Used | Playwright MCP (live browser interaction) |
| Date Performed | 2026-09-06 |
| Source Config | `config/project.md` |
| Source PRD | `artifacts/01-prd/prd.md` (Milestone 1) |
| Application Version (OBSERVED) | OrangeHRM OS 5.9 |

---

## 2. Environment

- **URL**: https://opensource-demo.orangehrmlive.com/
- **Browser**: Chromium (via Playwright MCP), viewport resized to 1440x900 mid-session for reliable desktop-table rendering (see Risks §18).
- **Account used**: Admin / admin123 (demo-published credentials, per PRD Dependencies).
- **Environment type**: Shared public demo instance — data volume changed during this session (100 → 102 → 103 → 102 records), consistent with PRD RISK-001/ASSUMPTION-002.

---

## 3. Scope

Explored strictly per `config/project.md`:
- **Authentication**: Login (valid/invalid), required-field validation, Forgot Password request screen, Logout.
- **PIM**: Employee List, Employee Search, Employee Search Reset, Add Employee, Employee Personal Details.

**Not explored** (out of scope, confirmed untouched): Admin, Leave, Recruitment, Performance, Buzz, Time, Dashboard content, Directory, Maintenance, Claim. These were only visible as sidebar navigation links (OBSERVED presence, not opened).

No API/network calls were inspected or exercised — all findings come from UI-level interaction and accessibility snapshots only.

---

## 4. Screens Explored

| # | Screen | URL Path (OBSERVED) |
|---|---|---|
| 1 | Login | `/auth/login` |
| 2 | Reset Password (Forgot Password request) | `/auth/requestPasswordResetCode` |
| 3 | Dashboard (landing only, not explored further) | `/dashboard/index` |
| 4 | PIM Employee List | `/pim/viewEmployeeList` |
| 5 | PIM Add Employee | `/pim/addEmployee` |
| 6 | PIM Employee Personal Details | `/pim/viewPersonalDetails/empNumber/{id}` |

---

## 5. Navigation Map

- `/` → redirects to `/auth/login` (OBSERVED)
- `/auth/login` → (Login success) → `/dashboard/index` (OBSERVED)
- `/auth/login` → (Forgot your password? link) → `/auth/requestPasswordResetCode` (OBSERVED)
- `/auth/requestPasswordResetCode` → (Cancel) → `/auth/login` (OBSERVED)
- Sidebar → PIM → Employee List → (Add button) → `/pim/addEmployee` (OBSERVED)
- `/pim/addEmployee` → (Save, valid data) → `/pim/viewPersonalDetails/empNumber/{new-id}` (OBSERVED)
- Employee List → (row click) → `/pim/viewPersonalDetails/empNumber/{id}` (OBSERVED)
- Any protected URL → (after Logout) → redirects to `/auth/login` (OBSERVED)
- Topbar user dropdown → Logout → `/auth/login` (OBSERVED)

---

## 6. Field Inventory

### Login Page
- Username (textbox, required)
- Password (textbox, required, masked — not verified for masking in this pass but standard OrangeHRM behavior)
- Demo credential hint text: "Username : Admin" / "Password : admin123" (OBSERVED, static helper text)

### Reset Password Page
- Username (textbox, required)

### PIM Employee List — Search Panel
- Employee Name (autocomplete/free-text textbox, "Type for hints...")
- Employee Id (textbox)
- Employment Status (dropdown, default "-- Select --")
- Include (dropdown, default "Current Employees Only")
- Supervisor Name (autocomplete textbox, "Type for hints...")
- Job Title (dropdown, default "-- Select --")
- Sub Unit (dropdown, default "-- Select --")

### Add Employee Form
- Photo upload ("Choose File" / camera icon overlay)
- First Name* (required)
- Middle Name (optional)
- Last Name* (required)
- Employee Id (auto-populated, editable textbox)
- Create Login Details (toggle/checkbox — NOT exercised in this pass, remains UNKNOWN-001 per PRD)

### Employee Personal Details Form
- First/Middle/Last Name* (required — First/Last)
- Employee Id (editable textbox, retains value from Add Employee)
- Other Id (optional textbox)
- Driver's License Number (optional textbox)
- License Expiry Date (date textbox, format yyyy-mm-dd, free-text entry accepted — OBSERVED, see §9)
- Nationality (dropdown, default "-- Select --")
- Marital Status (dropdown, default "-- Select --")
- Date of Birth (date textbox, format yyyy-mm-dd)
- Gender (radio: Male / Female — see §9 for interaction defect)
- Custom Fields: Blood Type (dropdown), Test_Field (textbox) — separate "Save" button, independent of main Personal Details Save
- Attachments: File Name / Description / Size / Type / Date Added / Added By / Actions table + "Add" button

---

## 7. Button / Action Inventory

| Button/Control | Location | Behavior (OBSERVED) |
|---|---|---|
| Login | Login page | Submits credentials |
| Forgot your password? | Login page | Navigates to Reset Password page |
| Cancel | Reset Password page | Returns to Login page, no side effects |
| Reset Password | Reset Password page | Validates Username required; full submit not exercised (would risk shared-account side effects) |
| Add | Employee List | Navigates to Add Employee form |
| Reset | Employee List search panel | Clears all filter fields to default AND restores full unfiltered list |
| Search | Employee List search panel | Filters list by entered criteria |
| Edit (pencil icon) | Employee List row Actions | Present per row (not exercised on other users' data) |
| Delete (trash icon) | Employee List row Actions | Opens "Are you Sure?" confirmation dialog before permanent deletion (see §16 PRD difference) |
| Cancel / Save | Add Employee form | Save creates record and redirects to Personal Details on valid data |
| Save (Personal Details) | Personal Details form | Persists field changes silently (no visible toast captured), stays on same page |
| Save (Custom Fields) | Personal Details page | Separate save action, independent of main form |
| Add | Attachments section | Not exercised (would add a file; out of necessity for this exploration) |
| Change Password / Logout | Topbar user dropdown | Logout ends session, redirects to login; also found "About" and "Support" items not in PRD (§16) |

---

## 8. Validation Findings

| Finding ID | Area | Requirement Ref | Observation |
|---|---|---|---|
| EXP-AUTH-001 | Login | AUTH-FR-003 | Empty Username + Password on submit → both show inline "Required" text; no navigation occurs. OBSERVED. |
| EXP-AUTH-002 | Login | AUTH-FR-002 | Invalid Username/Password combination → alert banner "Invalid credentials"; both fields cleared; remains on login page. OBSERVED. |
| EXP-AUTH-003 | Reset Password | AUTH-FR-006 | Empty Username on Reset Password submit → inline "Required" shown; no request sent (safe, no side effects). OBSERVED. |
| EXP-PIM-001 | Add Employee | PIM-FR-013 | Empty Save on Add Employee → "Required" under First Name and Last Name; Employee Id retains prefilled value; no record created. OBSERVED. |

---

## 9. Positive Behavior

| Finding ID | Requirement Ref | Observation |
|---|---|---|
| EXP-AUTH-004 | AUTH-FR-004 | Valid Admin login (Admin/admin123) redirects to `/dashboard/index`. OBSERVED. |
| EXP-AUTH-005 | AUTH-FR-007 | Logout ends session and redirects to `/auth/login`; subsequent direct navigation to a protected URL (`/pim/viewEmployeeList`) also redirects to login. OBSERVED — fully confirms previously-partial AC-AUTH-003. |
| EXP-PIM-002 | PIM-FR-003 | Free-text search (e.g., "Amelia" typed without selecting an autocomplete suggestion) correctly filters the Employee List to matching record(s). OBSERVED — resolves previously-UNKNOWN search-apply behavior. |
| EXP-PIM-003 | PIM-FR-003 | Reset button clears all search fields to default state AND restores the full unfiltered employee list. OBSERVED — resolves previously-UNKNOWN reset behavior. |
| EXP-PIM-004 | PIM-FR-015, AC-PIM-004 | Add Employee with valid unique AIQA-prefixed First/Last Name and Save → record created successfully, redirected to that new employee's Personal Details page (`empNumber` assigned, Employee Id retained as auto-suggested value). OBSERVED — resolves previously-UNVERIFIED happy path. |
| EXP-PIM-005 | PIM-FR-021, AC-PIM-005 | Personal Details Save on an AIQA-owned (test-run-created) record persisted License Expiry Date and Gender selection; page remained on Personal Details with updated values visible. OBSERVED — resolves previously-deferred happy path. |
| EXP-PIM-006 | PIM-FR-006 | Actions column icons confirmed as Edit (pencil) and Delete (trash) via visual inspection during cleanup — matches PRD's inferred convention (was UNKNOWN-002). OBSERVED. |

---

## 10. Negative Behavior

| Finding ID | Requirement Ref | Observation |
|---|---|---|
| EXP-AUTH-006 | NEG-AUTH-001/002 | Confirmed as in PRD: both empty-field and wrong-credential cases block login and keep the user on the login page. OBSERVED. |
| EXP-PIM-007 | NEG-PIM-001 | Confirmed as in PRD: Add Employee blocks save on empty First/Last Name. OBSERVED. |
| EXP-PIM-008 | NEG-PIM-002, NEG-PIM-003 | Duplicate Employee Id behavior and malformed date entry were NOT tested in this pass (would require deliberately invalid/duplicate AIQA data beyond this exploration's objectives). Remains UNKNOWN — deferred to Milestone 3/4 targeted test design. |

---

## 11. Search / Reset Findings

- Search accepts free-text entry in the Employee Name field without requiring the user to pick an autocomplete suggestion from the "Type for hints..." dropdown. Searching "Amelia" returned exactly "(1) Record Found" — Amelia Brown, Id 01715 (pre-existing demo record, read-only, not modified).
- Reset restored the full result set ("(102) Records Found" at that point in the session) and cleared the Employee Name field back to placeholder state.
- The Employee List view rendered as a responsive card layout at a narrower viewport and as a standard data table at 1440x900 — both showed consistent data, only the layout differed (OBSERVED, likely responsive CSS breakpoint, not a defect).

---

## 12. Add Employee Findings

- Employee Id auto-populates on form load (observed value "0640" at time of test) and is user-editable.
- First Name and Last Name are mandatory (asterisk + "* Required" legend); Middle Name is optional.
- Empty-submit validation blocks save and shows inline "Required" messages under both mandatory fields.
- A valid save with unique AIQA-prefixed data (`AIQA_John` / `AIQA_Explorer`) succeeded, creating employee record `empNumber=437`, `Employee Id=0640`, and redirecting to that employee's Personal Details page — this record was later deleted as part of session cleanup (§15).
- "Create Login Details" toggle was visually confirmed present but NOT toggled/exercised in this pass (remains UNKNOWN-001 per PRD — deferred to avoid unplanned scope expansion into user-account creation, which was not requested).

---

## 13. Personal Details Findings

- Tab set matches PRD: Personal Details (default), Contact Details, Emergency Contacts, Dependents, Immigration, Job, Salary, Report-to, Qualifications, Memberships. Only Personal Details is in scope; other tabs were not opened.
- Fields match PRD (Employee Full Name, Employee Id, Other Id, Driver's License Number, License Expiry Date, Nationality, Marital Status, Date of Birth, Gender).
- **Defect-like observation (EXP-PIM-009)**: Attempting to click the Gender radio input directly (`Male` input element) via its exact element reference timed out repeatedly — Playwright reported the styled `<span class="oxd-radio-input">` intercepts pointer events on the underlying `<input>`. Clicking the adjacent "Male" text label successfully selected the radio button as a workaround. This is a UI interaction quirk worth flagging for tester review (see §16) — it did not block the task, but a naive coordinate-based click on the input itself may fail intermittently for real users or automation relying on the raw input.
- Custom Fields (Blood Type, Test_Field) and Attachments ("No Records Found", table with expected columns) both matched PRD as instance-specific/optional sections.
- Save on Personal Details persisted License Expiry Date ("2030-01-01") and Gender ("Male") for the AIQA test record without a visibly-captured toast/success message in the screenshot taken — data persistence itself was confirmed by the values remaining populated after the click completed and the page reloaded state.

---

## 14. Authentication Findings

- Login page displays demo credentials as static helper text (Username: Admin / Password: admin123) — OBSERVED, consistent with PRD.
- Required-field validation, invalid-credential handling, and successful login/redirect all behave exactly as documented in the PRD.
- Forgot Password page requires Username, shows "Required" validation on empty submit, and Cancel returns cleanly to Login with no side effects (no reset request was submitted, avoiding any email/side effects on the shared demo instance).
- Logout fully ends the session: redirects to login, and a subsequent direct navigation attempt to a protected URL (`/pim/viewEmployeeList`) also redirects to `/auth/login`, fully confirming AC-AUTH-003 (previously PRD-observed but not end-to-end re-verified).
- **New finding not in PRD (EXP-AUTH-007)**: The topbar user dropdown menu contains four items — "About", "Support", "Change Password", "Logout" — not just the two ("Change Password", "Logout") documented in AUTH-FR-007. See §16.

---

## 15. Test Data Used

| Field | Value |
|---|---|
| First Name | `AIQA_John` |
| Last Name | `AIQA_Explorer` |
| Employee Id (system-assigned) | `0640` |
| Employee Number (system-assigned) | `437` |
| Additional fields set | License Expiry Date = `2030-01-01`; Gender = `Male` |

**Lifecycle**: Created via Add Employee form → verified on Personal Details page → edited (License Expiry Date, Gender) and re-saved → located via Employee List search filter (`AIQA_John`) → deleted via row Delete action and "Yes, Delete" confirmation → deletion verified (record no longer found by search; total count returned to prior baseline, 102 records).

No other records were created, modified, or deleted. No pre-existing demo data (e.g., "Amelia Brown" / Id 01715) was modified.

---

## 16. PRD vs Actual UI Differences

These differences are recorded for tester review only. The PRD (`artifacts/01-prd/prd.md`) has NOT been modified.

| # | PRD Statement | Actual UI (OBSERVED) | Notes |
|---|---|---|---|
| 1 | AUTH-FR-007: "shall provide a 'Logout' option in the user-profile dropdown menu (alongside 'Change Password')" | The dropdown actually contains four items: "About", "Support", "Change Password", "Logout". | Not a functional defect — PRD under-documented the full menu. Recommend PRD update on tester review. |
| 2 | PIM-FR-003 (Reset/Search "clear-back-to-default and filter-apply behaviors were not exercised... remain to be confirmed") | Both behaviors confirmed working exactly as expected: Search filters correctly on free-text input; Reset clears fields and restores full list. | Resolves prior UNKNOWN — no discrepancy, PRD's placeholder language should be finalized. |
| 3 | PIM-FR-015 / AC-PIM-004 ("NOT YET VERIFIED — planned for Milestone 4 execution") | Verified in this milestone: valid AIQA-prefixed Add Employee save succeeds and redirects to Personal Details. | Performed earlier than PRD anticipated milestone, since it was necessary to reach Personal Details Save testing safely on owned data. Recommend tester confirm this satisfies AC-PIM-004 or whether a separate Milestone 4 re-execution is still required for traceability. |
| 4 | AC-PIM-005 ("NOT YET VERIFIED — deferred to avoid modifying pre-existing demo records") | Verified using the AIQA-owned record (not a pre-existing record), so no scope violation occurred. Save persisted field changes. | Recommend tester confirm this satisfies AC-PIM-005. |
| 5 | Not documented in PRD | Gender radio input has a pointer-events interception issue on the raw `<input>` element; clicking the adjacent text label is required as a workaround. | Flagged as a UI interaction quirk for tester review — potential impact on automation relying on direct input-element clicks (see Milestone 5 automation planning) and a possible minor accessibility/UX concern for assistive/pointer-precision tools. |
| 6 | PIM-FR-006 ("exact icon semantics INFERRED... not clicked to confirm") | Confirmed by direct observation: pencil = Edit, trash = Delete. Delete additionally opens a confirmation dialog ("Are you Sure? The selected record will be permanently deleted.") before proceeding — not previously documented. | Resolves UNKNOWN-002. Confirmation dialog is a positive safety behavior worth adding to the PRD. |

---

## 17. Potential Test Scenarios

For Milestone 3 Test Design consideration:

**Authentication**
1. Login with valid Admin credentials → Dashboard redirect.
2. Login with empty Username and Password → both show Required.
3. Login with empty Username only → Required shown only under Username.
4. Login with empty Password only → Required shown only under Password.
5. Login with valid Username + wrong Password → "Invalid credentials".
6. Login with wrong Username + valid Password → "Invalid credentials" (no user enumeration).
7. Navigate to Forgot Password, submit empty Username → Required shown.
8. Navigate to Forgot Password, click Cancel → returns to Login, no residual state.
9. Logout from an authenticated session → redirected to Login.
10. After Logout, attempt direct navigation to a protected URL → redirected to Login.

**PIM — Employee List / Search**
11. Search Employee List by partial/full name (free text) → filtered results match.
12. Search with a name that matches zero records → "(0) Record Found" / "No Records Found" state (NOT YET TESTED — recommend adding).
13. Reset after a search → filters cleared, full list restored.
14. Verify default "Include" filter is "Current Employees Only" on page load.
15. Pagination: navigate to page 2/3 of results (NOT exercised this pass — recommend adding).
16. Column sort icons (NOT exercised — remains UNKNOWN-003 per PRD).

**PIM — Add Employee**
17. Add Employee with valid unique AIQA First+Last Name → record created, redirected to Personal Details.
18. Add Employee with empty First Name and Last Name → Required shown, no record created.
19. Add Employee with only Middle Name filled → still blocked (Middle Name is optional, not a substitute).
20. Add Employee overriding the auto-suggested Employee Id with a custom value → verify accepted/rejected behavior (NOT tested — potential duplicate-Id scenario, PRD NEG-PIM-002).
21. Add Employee photo upload with a file exceeding 1MB or wrong format (NOT tested — recommend controlled negative test).

**PIM — Personal Details**
22. Edit and Save License Expiry Date / Date of Birth with a valid yyyy-mm-dd value on an AIQA-owned record → persists.
23. Edit and Save with a malformed date string → verify validation behavior (NOT tested — PRD NEG-PIM-003, recommend targeted test).
24. Select Gender via label click (workaround) and verify persisted value (validated this pass).
25. Attempt Gender selection via direct radio input click — document/reproduce the pointer-interception quirk as a dedicated regression check.
26. Delete a test-created record and confirm the "Are you Sure?" dialog blocks accidental deletion (Cancel path) and permits intended deletion (Confirm path) — both paths worth automating.

---

## 18. Risks

- **RISK-EXP-001**: Shared public demo instance — employee record count changed three times during this single session (100→102→103→102), confirming PRD RISK-001. Any test relying on exact record counts will be flaky.
- **RISK-EXP-002**: The Gender radio input pointer-interception quirk (§13, §16) may cause automated tests using direct input-element locators to fail intermittently or consistently, depending on how Playwright/Selenium resolves the click target. Automation in Milestone 5 should prefer label-text clicks or force-click strategies, and this should be explicitly documented in the automation notes.
- **RISK-EXP-003**: The default viewport width affects whether the Employee List renders as a table or as stacked cards; automated locators built against `table`/`row`/`cell` roles may not resolve correctly at narrow viewports. Recommend fixing a consistent 1440x900+ viewport for all future automated UI tests in this project.
- **RISK-EXP-004**: A leftover/locked Playwright MCP browser profile blocked the first navigation attempt this session and required manual intervention to close a stale browser instance before exploration could begin. This is an environment/tooling risk, not an application risk, but should be noted for anyone re-running this workflow.

---

## 19. Unknowns / Blockers

Carried forward from PRD (not resolved in this milestone, by design — out of the safe/necessary scope of exploration):

- UNKNOWN-001: Exact fields revealed by "Create Login Details" toggle on Add Employee — not exercised, to avoid creating login/user-account side effects beyond this exploration's stated objectives.
- UNKNOWN-003: Column sort behavior on Employee List — not exercised.
- UNKNOWN-004: Full Employee Id uniqueness/format validation rules — not exercised (would require deliberately duplicating an Id, a negative-path test better suited to Milestone 3/4 with explicit test design).
- UNKNOWN-005: Malformed date entry validation on License Expiry Date / Date of Birth — not exercised.
- UNKNOWN-006: Full "Forgot your password?" flow beyond the request form (email confirmation) — intentionally not submitted, to avoid side effects on the shared demo account.
- UNKNOWN-007: Non-Admin role access differences — only Admin-level access was used, consistent with PRD ASSUMPTION-001.

New from this milestone:
- UNKNOWN-EXP-001: Whether the Personal Details Save action shows a transient success toast/message that was simply not captured in the screenshot timing, or whether it saves silently. Data persistence was confirmed either way, but the exact UI feedback mechanism was not conclusively observed.
- UNKNOWN-EXP-002: Root cause of the Gender radio pointer-interception (a CSS layering issue vs. an intentional custom-styled-radio pattern that always requires clicking the label) was not investigated at the code level — this is a UI testing engagement, not a code review.

No hard blockers were encountered. All planned exploration objectives were completed.

---

## 20. Screenshot Evidence Index

All screenshots saved under `evidence/screenshots/exploration/`:

| Filename | Description |
|---|---|
| `auth-login-page.png` | Initial login page state |
| `auth-required-validation.png` | Empty-submit Required validation on Username/Password |
| `auth-invalid-login.png` | Invalid credentials alert |
| `auth-forgot-password.png` | Forgot Password / Reset Password request screen |
| `auth-successful-login.png` | Successful login → Dashboard landing state |
| `pim-employee-list.png` | PIM Employee List, default view |
| `pim-search-result.png` | Employee List filtered to "Amelia" — (1) Record Found |
| `pim-search-reset.png` | Employee List after Reset — full list restored |
| `pim-add-employee.png` | Add Employee form, empty state |
| `pim-add-employee-validation.png` | Add Employee Required validation on empty First/Last Name |
| `pim-personal-details.png` | Personal Details page for newly-created AIQA record |
| `pim-personal-details-saved.png` | Personal Details after successful Save (License Expiry Date, Gender persisted) |
| `auth-logout.png` | Post-logout state, returned to Login page |

---

## Traceability Summary (Requirement → Exploration Finding)

```
AUTH-FR-001 -> EXP-AUTH-001 (fields/button re-confirmed)
AUTH-FR-002 -> EXP-AUTH-002
AUTH-FR-003 -> EXP-AUTH-001
AUTH-FR-004 -> EXP-AUTH-004
AUTH-FR-005 -> EXP-AUTH-003 (navigation confirmed)
AUTH-FR-006 -> EXP-AUTH-003
AUTH-FR-007 -> EXP-AUTH-005, EXP-AUTH-007 (PRD difference #1)
PIM-FR-001  -> EXP-PIM-002/003 (list content re-confirmed)
PIM-FR-002  -> EXP-PIM-003 (records-found count observed dynamically)
PIM-FR-003  -> EXP-PIM-002, EXP-PIM-003 (PRD difference #2)
PIM-FR-006  -> EXP-PIM-006 (PRD difference #6)
PIM-FR-007  -> re-confirmed during cleanup (row click navigation)
PIM-FR-010  -> EXP-PIM-004
PIM-FR-011  -> EXP-PIM-004
PIM-FR-012  -> EXP-PIM-007
PIM-FR-013  -> EXP-PIM-001, EXP-PIM-007
PIM-FR-014  -> UNKNOWN-001 (carried forward, not exercised)
PIM-FR-015  -> EXP-PIM-004 (PRD difference #3)
PIM-FR-018  -> EXP-PIM-009 (Gender radio quirk)
PIM-FR-019  -> re-confirmed (Custom Fields present)
PIM-FR-020  -> re-confirmed (Attachments present, No Records Found)
PIM-FR-021  -> EXP-PIM-005 (PRD difference #4)
```

---

*End of Milestone 2 Exploration Report.*
