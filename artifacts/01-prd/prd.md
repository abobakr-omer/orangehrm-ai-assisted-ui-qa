# Product Requirements Document — OrangeHRM UI Testing (Milestone 1)

## 1. Document Metadata

| Field | Value |
|---|---|
| Document | Product Requirements Document (PRD) |
| Milestone | Milestone 1 — PRD Generation |
| Project | OrangeHRM Demo |
| Target URL | https://opensource-demo.orangehrmlive.com/ |
| Testing Type | UI Testing Only (no API testing) |
| Author Role | Senior Business Analyst / Senior QA Engineer (AI-assisted) |
| Generation Method | Live UI inspection via Playwright MCP (headless Chromium) + configuration review |
| Browser Used | Chromium (headless) |
| Date Generated | 2026-09-10 |
| Source Config | `config/project.md` |
| Application Version (OBSERVED) | OrangeHRM OS 5.9 |

---

## 2. Project Overview

OrangeHRM is a Human Resource Management System (HRMS). This PRD covers only the
publicly hosted OrangeHRM open-source demo instance, restricted to the UI scope
defined in `config/project.md`: **Authentication** (login with valid/invalid
credentials, required-field validation, Forgot Password request screen,
Logout) and **PIM** (Employee List, Employee Search/Reset, Add Employee,
Employee Personal Details). All other modules (Admin, Leave, Recruitment,
Performance, Buzz, Time, Dashboard, etc.) are explicitly OUT OF SCOPE and are
not analyzed beyond noting their existence as navigation entries (OBSERVED).

## 3. Product Purpose

OBSERVED: The application allows an authenticated HR administrator/user to:
- Log into the system with a username and password.
- View a searchable, filterable, paginated list of employees (PIM Employee List).
- Add a new employee record (Add Employee).
- View and edit an employee's personal information (Employee Personal Details).
- Log out of the session via a profile-menu action.

INFERRED: The product's purpose is to centralize employee data management for
HR administrative tasks. The demo instance is intended for evaluation/training
of OrangeHRM's core HR functionality, not production HR use.

## 4. User Roles / Personas

| Role | Basis | Notes |
|---|---|---|
| Admin / HR Administrator | OBSERVED | Demo login credentials shown on the login page identify the account as "Admin". Successful login lands on Dashboard with full sidebar navigation including Admin, PIM, Leave, Recruitment, etc. The logged-in profile name displayed in the topbar was observed as "manda singh" for this Admin account. |
| Standard Employee / ESS User | INFERRED | OrangeHRM is documented generally to support role-based access (e.g., ESS - Employee Self Service) but no second role was observed or logged into during this milestone. |

UNKNOWN: Exact permission boundaries between roles (e.g., what a non-Admin
role can/cannot do in PIM) were not verified — only the Admin-level account
was inspected.

## 5. In-Scope Modules

Per `config/project.md`:
- Authentication
  - Login with valid credentials
  - Login with invalid credentials
  - Required-field validation
  - Forgot Password request screen
  - Logout
- PIM
  - Employee List
  - Employee Search / Reset
  - Add Employee
  - Employee Personal Details

## 6. Out-of-Scope Modules

Per `config/project.md`:
- API Testing
- Admin
- Leave
- Recruitment
- Performance
- Buzz
- Time
- Dashboard Testing
- Destructive testing of records not created by the current test run

OBSERVED (navigation only, not explored): Admin, Leave, Time, Recruitment,
My Info, Performance, Dashboard, Directory, Maintenance, Claim, Buzz links
all exist in the left sidebar. These were not opened or analyzed, consistent
with scope constraints.

---

## 7. Functional Requirements

### 7.1 Authentication

- **AUTH-FR-001**: The system shall display a login page with Username and
  Password fields and a "Login" button. (OBSERVED)
- **AUTH-FR-002**: The system shall reject login attempts with invalid
  credentials and display an alert message "Invalid credentials", remaining
  on the login page. (OBSERVED — verified live with a fabricated
  username/password pair)
- **AUTH-FR-003**: The system shall require both Username and Password fields
  to be non-empty, displaying inline "Required" messages under each field
  when submitted empty, without navigating away. (OBSERVED — verified live)
- **AUTH-FR-004**: The system shall authenticate a valid Admin user and
  redirect to the Dashboard (`/web/index.php/dashboard/index`) upon success.
  (OBSERVED — verified live with demo-published Admin credentials)
- **AUTH-FR-005**: The system shall provide a "Forgot your password?" link
  on the login page that navigates to a password-reset request page
  (`/web/index.php/auth/requestPasswordResetCode`) requiring a Username, and
  offering "Cancel" and "Reset Password" actions. (OBSERVED — verified live)
- **AUTH-FR-006**: The Reset Password page's "Cancel" action shall return the
  user to the login page without submitting a reset request. (OBSERVED —
  verified live). The end-to-end reset flow (e.g., email delivery/
  confirmation after clicking "Reset Password") was NOT executed to avoid
  side effects on the shared demo instance. (UNKNOWN)
- **AUTH-FR-007**: The system shall provide a "Logout" menu item in the
  user-profile dropdown menu (alongside "About", "Support", and "Change
  Password"); selecting Logout shall end the session and redirect to the
  login page (`/auth/login`). Subsequent attempts to navigate directly to a
  protected URL (e.g., Employee List) after logout shall redirect back to the
  login page. (OBSERVED — verified live end-to-end)

### 7.2 PIM Employee List

- **PIM-FR-001**: The system shall display a paginated Employee List table
  with columns: (row-select checkbox), Id, First (& Middle) Name, Last Name,
  Job Title, Employment Status, Sub Unit, Supervisor, Actions. (OBSERVED)
- **PIM-FR-002**: The system shall display the total record count as
  "(N) Records Found" above the table. (OBSERVED; showed "(348)"–"(350)
  Records Found" across two separate inspections in this milestone — the
  shared public demo instance's data volume is volatile and increases as
  other users/automation create records)
- **PIM-FR-003**: The system shall provide a search/filter panel labeled
  "Employee Information" with fields: Employee Name (autocomplete/type-ahead,
  "Type for hints..."), Employee Id, Employment Status (dropdown, default
  "-- Select --"), Include (dropdown, default "Current Employees Only"),
  Supervisor Name (autocomplete/type-ahead), Job Title (dropdown, default
  "-- Select --"), Sub Unit (dropdown, default "-- Select --"), and "Reset"/
  "Search" buttons. (OBSERVED presence of all fields and both buttons; the
  specific clear-back-to-default and filter-apply behaviors were not
  exercised in this milestone and remain to be confirmed in Milestone 2
  exploration)
- **PIM-FR-004**: The system shall allow column sorting via clickable sort
  icons on Id, First (& Middle) Name, Last Name, Job Title, Employment Status,
  Sub Unit, and Supervisor columns. (OBSERVED — icons present; sort behavior
  not exercised in this milestone)
- **PIM-FR-005**: The system shall allow row selection via checkboxes,
  including a header checkbox (implying select-all). (OBSERVED)
- **PIM-FR-006**: The system shall provide per-row action buttons (icon-only,
  conventionally Edit and Delete) in an "Actions" column. (OBSERVED icons
  present; exact icon semantics INFERRED from OrangeHRM's conventional UI —
  not clicked to avoid destructive action)
- **PIM-FR-007**: The system shall navigate to the Employee Personal Details
  page (`/web/index.php/pim/viewPersonalDetails/empNumber/{id}`) when a table
  row is clicked. (OBSERVED — verified live by clicking an existing employee
  row)
- **PIM-FR-008**: The system shall provide pagination controls (numbered
  pages) when results exceed a single page. (OBSERVED — 5 pages shown for
  348–350 records at 100/page)
- **PIM-FR-009**: The system shall provide an "Add" button on the Employee
  List page that navigates to the Add Employee screen
  (`/web/index.php/pim/addEmployee`). (OBSERVED — verified live)

### 7.3 Add Employee

- **PIM-FR-010**: The system shall display an "Add Employee" form with fields:
  photo upload ("Choose File"), Employee Full Name (First Name*, Middle Name,
  Last Name*), and Employee Id (auto-populated, editable). (OBSERVED)
- **PIM-FR-011**: The system shall auto-generate a default Employee Id value
  when the Add Employee form loads. (OBSERVED — e.g., prefilled "0649" at
  time of inspection; value is instance-state-dependent, not fixed)
- **PIM-FR-012**: First Name and Last Name shall be mandatory fields, marked
  with an asterisk (*) on the "Employee Full Name*" label and a "* Required"
  legend near the form actions. (OBSERVED)
- **PIM-FR-013**: The system shall display inline "Required" validation
  messages under First Name and Last Name when Save is clicked with those
  fields empty, and shall not create a record or navigate away in that case.
  (OBSERVED — verified live)
- **PIM-FR-014**: The system shall provide a "Create Login Details" toggle
  switch on the Add Employee form, below the Employee Full Name/Id section.
  (OBSERVED presence and label). The resulting expanded fields when enabled
  were NOT verified in this milestone — attempts to toggle it were blocked by
  an overlapping element intercepting the click in the current UI
  implementation. (UNKNOWN: exact fields revealed; also UNKNOWN whether this
  reflects a genuine UI defect or an environment/automation-timing artifact —
  to be re-investigated with explicit interaction handling in Milestone 2
  exploration)
- **PIM-FR-015**: The system shall provide "Cancel" and "Save" actions on the
  Add Employee form. (OBSERVED; Save was exercised only with empty required
  fields, confirming validation. A full successful save with valid unique
  `AIQA`-prefixed data was NOT performed in this milestone — reserved for
  Milestone 3/4 execution.)
- **PIM-FR-016**: The photo upload control shall document accepted formats
  and constraints via static help text: "Accepts jpg, .png, .gif up to 1MB.
  Recommended dimensions: 200px X 200px". (OBSERVED)

### 7.4 Employee Personal Details

- **PIM-FR-017**: The system shall display a "Personal Details" tab as the
  default view when opening an employee record, alongside other tabs:
  Contact Details, Emergency Contacts, Dependents, Immigration, Job, Salary,
  Report-to, Qualifications, Memberships. (OBSERVED; only Personal Details is
  in scope for this project — other tabs noted but not explored)
- **PIM-FR-018**: The Personal Details form shall display: Employee Full Name
  (First*, Middle, Last*), Employee Id, Other Id, Driver's License Number,
  License Expiry Date (date picker, placeholder format yyyy-mm-dd),
  Nationality (dropdown, default "-- Select --"), Marital Status (dropdown,
  default "-- Select --"), Date of Birth (date picker, placeholder format
  yyyy-mm-dd), and Gender (radio: Male/Female). (OBSERVED — verified live on
  employee "Amelia Brown", Id 01715)
  - **Note**: The presence of only two gender radio options (Male/Female) is
    an OBSERVED constraint of this application version; no assumption is
    made about intent.
- **PIM-FR-019**: The Personal Details section shall include a "Custom
  Fields" subsection with configurable fields (observed: "Blood Type"
  dropdown and "Test_Field" text input), with its own "Save" action.
  (OBSERVED — field set may vary per environment/instance configuration;
  treated as instance-specific, not a fixed requirement)
- **PIM-FR-020**: The Personal Details page shall include an "Attachments"
  section allowing file attachment management, with a table (File Name,
  Description, Size, Type, Date Added, Added By, Actions) and an "Add"
  button. (OBSERVED; showed "No Records Found" for the inspected employee)
- **PIM-FR-021**: The Personal Details form shall provide a "Save" button
  to persist changes, with "* Required" indicating mandatory fields (First
  Name, Last Name). (OBSERVED; Save was not exercised to avoid modifying an
  existing employee record not created by this test run, per project rules)

---

## 8. Unique Requirement IDs

All functional requirements above follow the format `<MODULE>-FR-<NUMBER>`:
- `AUTH-FR-001` … `AUTH-FR-007`
- `PIM-FR-001` … `PIM-FR-021`

## 9. Business Rules

- **BR-001**: A username and password are both required to authenticate.
  (OBSERVED)
- **BR-002**: Invalid credentials must not grant access and must produce a
  generic "Invalid credentials" message (no distinction between "unknown
  username" and "wrong password" was observed, consistent with common
  security practice). (OBSERVED)
- **BR-003**: An employee record requires, at minimum, a First Name and a
  Last Name. (OBSERVED, both in Add Employee and Personal Details)
- **BR-004**: Employee Id is system-suggested but editable/overridable by
  the user at creation time. (OBSERVED)
- **BR-005**: Test data created during QA execution must use the `AIQA`
  prefix and must be cleaned up only by the run that created it, per
  `config/project.md`. (PROJECT RULE, not application behavior)
- INFERRED-BR-006: Employee Id may need to be unique across the system
  (typical HRMS constraint), but uniqueness enforcement was not verified in
  this milestone. (INFERRED — needs confirmation in Milestone 2 exploration)

## 10. UI Validation Requirements

| Field / Area | Validation (OBSERVED) |
|---|---|
| Login Username | Required (empty submit shows "Required") |
| Login Password | Required (empty submit shows "Required") |
| Login (invalid creds) | Shows alert "Invalid credentials" |
| Add Employee — First Name | Required |
| Add Employee — Last Name | Required |
| Add Employee — Middle Name | Not required (no asterisk, no error observed) |
| Personal Details — First Name | Required (asterisk shown; empty-submit behavior not re-tested on this specific page but consistent with Add Employee) — INFERRED consistency, not directly re-verified here |
| Personal Details — Last Name | Required (asterisk shown) — INFERRED consistency |
| Date fields (License Expiry, DOB) | Expect format yyyy-mm-dd (OBSERVED placeholder); actual format enforcement/error behavior UNKNOWN (not tested) |

## 11. Main User Workflows

1. **Login Workflow** (OBSERVED, verified live): Navigate to base URL →
   redirected to `/auth/login` → enter credentials → submit → redirected to
   Dashboard on success, or shown inline/alert error on failure.
2. **View Employee List Workflow** (OBSERVED, verified live): Authenticate →
   navigate to PIM Employee List → table loads with default filter "Current
   Employees Only" → user may search/filter/sort/paginate → click a row to
   view details.
3. **Add Employee Workflow** (OBSERVED navigation + form fields; OBSERVED
   validation on empty submit; full successful creation NOT executed in this
   milestone): Authenticate → PIM → Add Employee → fill Employee Full Name
   (First/Last mandatory) → optionally edit Employee Id → optionally enable
   Create Login Details (behavior unverified) → Save.
4. **View/Edit Employee Personal Details Workflow** (OBSERVED navigation and
   field layout, verified live; Save NOT executed in this milestone to avoid
   modifying existing demo data): Authenticate → PIM → Employee List → click
   employee row → Personal Details tab loads by default → user may edit
   fields → Save.
5. **Logout Workflow** (OBSERVED, verified live end-to-end): Authenticate →
   open user-profile dropdown in the topbar → select "Logout" → session ends
   and user is redirected to the login page → any subsequent direct
   navigation to a protected URL redirects back to login.

## 12. Acceptance Criteria

- **AC-AUTH-001** (maps to AUTH-FR-002, AUTH-FR-003): Given the login page,
  when the user submits with invalid or missing credentials, then the system
  displays an appropriate validation/error message and does not navigate away
  from the login page.
- **AC-AUTH-002** (maps to AUTH-FR-004): Given valid Admin credentials, when
  the user submits the login form, then the system redirects to the
  Dashboard URL.
- **AC-AUTH-003** (maps to AUTH-FR-007): Given an authenticated session, when
  the user selects "Logout" from the profile dropdown, then the system ends
  the session and redirects to the login page, and any subsequent direct
  navigation to a previously accessible protected URL redirects back to the
  login page.
- **AC-PIM-001** (maps to PIM-FR-001, PIM-FR-002): Given the Employee List
  page, when it loads, then the table displays the documented columns and an
  accurate "(N) Records Found" count.
- **AC-PIM-002** (maps to PIM-FR-003): Given the search panel, when a user
  enters filter criteria and clicks Search, then the table results should
  reflect the filter (behavior not yet verified — reserved for Milestone 2/3).
- **AC-PIM-003** (maps to PIM-FR-012, PIM-FR-013): Given the Add Employee
  form, when the user clicks Save with First Name and/or Last Name empty,
  then inline "Required" messages appear and no employee record is created.
- **AC-PIM-004** (maps to PIM-FR-015): Given the Add Employee form, when the
  user provides a unique `AIQA`-prefixed First/Last Name and clicks Save,
  then a new employee record should be created and the user redirected to
  that employee's Personal Details page (NOT YET VERIFIED — planned for
  Milestone 4 execution, since it is a data-creating action).
- **AC-PIM-005** (maps to PIM-FR-018, PIM-FR-021): Given the Personal Details
  page for an existing employee, when the user updates permitted fields and
  clicks Save, then the changes should persist (NOT YET VERIFIED — deferred
  to avoid modifying pre-existing demo records outside test-run scope).

## 13. Negative / Error Behavior

- **NEG-AUTH-001** (OBSERVED, verified live): Empty Username + Password on
  submit → both fields show "Required", no navigation occurs.
- **NEG-AUTH-002** (OBSERVED, verified live): Fabricated Username/Password
  combination → alert "Invalid credentials" is shown; user remains on login
  page.
- **NEG-PIM-001** (OBSERVED, verified live): Add Employee submitted with
  empty First/Last Name → "Required" messages shown under each field; Save
  is blocked (no navigation, Employee Id field retains its pre-filled value).
- **NEG-PIM-002** (UNKNOWN): Behavior when submitting a duplicate Employee Id
  was not tested (would require creating data — deferred to a controlled
  test-execution milestone using `AIQA`-prefixed data).
- **NEG-PIM-003** (UNKNOWN): Behavior of malformed date entries in Personal
  Details (License Expiry Date, Date of Birth) was not tested.

## 14. Test Data Requirements

Per `config/project.md`:
- All test-created records must use a unique prefix: `AIQA` (e.g., an
  employee First Name of "AIQA_John" or similar convention to be finalized
  in Milestone 3 Test Design).
- Only records created by the current test run may be cleaned up/deleted.
- Existing demo data (e.g., "Amelia Brown", employee 01715, inspected
  read-only in this milestone) must not be modified or deleted.
- No API-based data seeding is permitted; all data creation must occur
  through the UI (Add Employee form).

## 15. Assumptions

- ASSUMPTION-001: The Admin account (Username: Admin) used for inspection has
  full access to PIM Employee List, Add Employee, and Employee Personal
  Details, and this access level is representative of the account that will
  be used for all subsequent milestones.
- ASSUMPTION-002: The demo environment's data (348–350 employee records
  observed across two checks during this milestone) is volatile/shared and
  may change between test runs (public demo instance), so tests should not
  depend on specific pre-existing record counts or values beyond what is
  created by the test run itself.
- ASSUMPTION-003: "Employee Personal Details" in scope refers specifically to
  the "Personal Details" tab of an employee record (as opposed to Contact
  Details, Job, Salary, etc., which are separate tabs and out of scope unless
  later added to configuration).
- ASSUMPTION-004: Row-level Actions column icons correspond to "Edit" and
  "Delete" per OrangeHRM's conventional UI pattern; this was not clicked to
  confirm, to avoid any risk of destructive action on non-test-run data.

## 16. Dependencies

- Availability and stability of the public demo environment
  (opensource-demo.orangehrmlive.com), which is shared and may be reset or
  modified by other users/parties outside this test project's control.
- Login credentials for the Admin account (Username: Admin / Password:
  admin123) as displayed on the login page at the time of inspection —
  these are demo-published credentials, not secrets, and may change without
  notice by the OrangeHRM demo maintainers.
- Playwright MCP tool availability (headless Chromium) for all live UI
  inspection and future execution/automation milestones.

## 17. Risks

- **RISK-001**: The public demo instance is shared infrastructure; data
  volume, layout, or field configuration (e.g., Custom Fields) may change
  between sessions, affecting reproducibility of exploration/test results.
  Observed record count already differed between two inspections within this
  same milestone (348 vs. 350).
- **RISK-002**: Demo credentials or URL may change or become unavailable
  without notice, since this is a third-party-hosted public demo, not an
  owned test environment.
- **RISK-003**: Without API-level control, all test data setup must go
  through the UI, which increases test execution time and the surface area
  for incidental failures unrelated to the feature under test.
- **RISK-004**: The "Create Login Details" toggle on Add Employee could not
  be reliably clicked via automation in this milestone (an overlapping
  element intercepted pointer events). This may indicate a selector/overlay
  issue relevant to future automation (Milestone 5) rather than a functional
  product defect; it should be re-investigated with alternative interaction
  strategies (e.g., forced click, keyboard activation) before being reported
  as a defect.
- **RISK-005**: Some observed UI elements (e.g., row-action icons) could not
  be safely exercised in this milestone without risking unintended state
  changes; their exact behavior remains UNKNOWN and should be validated
  carefully (ideally on `AIQA`-prefixed test data only) in later milestones.

## 18. Unknown Requirements

- UNKNOWN-001: Exact behavior of the "Create Login Details" toggle on Add
  Employee (which fields it reveals, whether username/password become
  required) — interaction was blocked by a pointer-event-intercepting overlay
  during this milestone's live check.
- UNKNOWN-002: Exact semantics and destination of the two per-row icon
  buttons in the Employee List "Actions" column (assumed Edit/Delete, not
  confirmed by click).
- UNKNOWN-003: Sort behavior (ascending/descending toggle, multi-column sort)
  on Employee List columns — icons observed but not exercised.
- UNKNOWN-004: Full validation rules for Employee Id format/uniqueness.
- UNKNOWN-005: Full validation rules for date fields (License Expiry Date,
  Date of Birth) — format enforcement, past/future date constraints.
- UNKNOWN-006: Behavior of "Forgot your password?" flow beyond the initial
  request-reset form (e.g., email confirmation flow), since "Reset Password"
  was not submitted to avoid side effects on the shared demo instance (only
  "Cancel" was exercised).
- UNKNOWN-007: Whether non-Admin roles exist on this instance and how their
  access to PIM/Add Employee/Personal Details differs from Admin.
- UNKNOWN-008: Full successful "happy path" outcome of Add Employee (record
  creation, redirect behavior, and confirmation messaging) — deferred to
  Milestone 4 execution with proper `AIQA`-prefixed test data.
- UNKNOWN-009: Full successful "happy path" outcome of editing and saving
  Employee Personal Details on a test-run-created (not pre-existing) record.

## 19. Requirement Traceability Seed

This table seeds the traceability chain (Requirement → Exploration Finding →
Test Case → Execution Result → Bug → Automated Test) to be completed in
subsequent milestones.

| Requirement ID | Module | Exploration Finding Ref | Test Case ID (TBD M3) | Execution Result (TBD M4) | Bug ID (TBD) | Automated Test (TBD M5) |
|---|---|---|---|---|---|---|
| AUTH-FR-001 | Authentication | Login page fields/button observed | — | — | — | — |
| AUTH-FR-002 | Authentication | "Invalid credentials" alert verified live | — | — | — | — |
| AUTH-FR-003 | Authentication | Required-field inline validation verified live | — | — | — | — |
| AUTH-FR-004 | Authentication | Successful login → Dashboard redirect verified live | — | — | — | — |
| AUTH-FR-005 | Authentication | Forgot-password link → reset request page verified live | — | — | — | — |
| AUTH-FR-006 | Authentication | Reset Password page Cancel action verified live | — | — | — | — |
| AUTH-FR-007 | Authentication | Logout menu item; session-end + redirect-to-login and post-logout protected-URL redirect verified live | — | — | — | — |
| PIM-FR-001 | PIM Employee List | Table columns observed | — | — | — | — |
| PIM-FR-002 | PIM Employee List | Records-found count observed (348→350 across checks) | — | — | — | — |
| PIM-FR-003 | PIM Employee List | Search/filter panel fields observed | — | — | — | — |
| PIM-FR-004 | PIM Employee List | Sort icons observed (not exercised) | — | — | — | — |
| PIM-FR-005 | PIM Employee List | Row/select-all checkboxes observed | — | — | — | — |
| PIM-FR-006 | PIM Employee List | Action icon buttons observed (not exercised) | — | — | — | — |
| PIM-FR-007 | PIM Employee List | Row click → Personal Details navigation verified live | — | — | — | — |
| PIM-FR-008 | PIM Employee List | Pagination controls observed | — | — | — | — |
| PIM-FR-009 | PIM Employee List | Add button → Add Employee navigation verified live | — | — | — | — |
| PIM-FR-010 | Add Employee | Form fields observed | — | — | — | — |
| PIM-FR-011 | Add Employee | Auto-populated Employee Id observed | — | — | — | — |
| PIM-FR-012 | Add Employee | Required asterisks + legend observed | — | — | — | — |
| PIM-FR-013 | Add Employee | Empty-submit validation verified live | — | — | — | — |
| PIM-FR-014 | Add Employee | Create Login Details toggle observed; click blocked by overlay (unresolved) | — | — | — | — |
| PIM-FR-015 | Add Employee | Cancel/Save actions observed (Save not completed with valid data) | — | — | — | — |
| PIM-FR-016 | Add Employee | Photo upload help text observed | — | — | — | — |
| PIM-FR-017 | Employee Personal Details | Tab set observed | — | — | — | — |
| PIM-FR-018 | Employee Personal Details | Personal Details fields verified live | — | — | — | — |
| PIM-FR-019 | Employee Personal Details | Custom Fields subsection observed | — | — | — | — |
| PIM-FR-020 | Employee Personal Details | Attachments section observed | — | — | — | — |
| PIM-FR-021 | Employee Personal Details | Save button observed (not exercised on existing record) | — | — | — | — |

---

*End of Milestone 1 PRD.*
