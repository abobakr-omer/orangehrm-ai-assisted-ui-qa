# Lessons Learned

Practical lessons from this project's healing work (details: `artifacts/05-automation/healing-report.md`).
Read this before writing or fixing automation - each one cost real debugging time.

| # | Lesson | Where it came from |
|---|---|---|
| 1 | **Keep a test's data away from known defects.** A test about Reset failed only because its search value happened to trigger BUG-PIM-001. Use data that exercises *your* objective, and leave the defect to the test that targets it. | TC-PIM-004 (test data) |
| 2 | **Probe the live DOM before trusting a selector.** Two "obvious" container classes were wrong; a quick live probe found the real ones. | TC-PIM-004 (selectors) |
| 3 | **A field label is not always its own group.** First, Middle and Last Name share one group labelled "Employee Full Name", so "find the group containing 'First Name'" matched nothing. Anchor on the input, then walk to its message. | TC-PIM-007 to 010 |
| 4 | **"Interactive" is not "loaded".** The Personal Details form accepts typing before it has finished filling itself, and the late fill overwrote the test's input. Wait for the loaded state, not just for the field. | TC-PIM-013 (synchronization) |
| 5 | **Shared environments collide.** The public demo hands out the next Employee Id to everyone at once; concurrent runs can clash. Retry around the collision in the harness - never change the expected result. | Employee Id collision (environment) |
| 6 | **Don't reuse a locator handle across retries.** A message from the previous attempt was still on screen, so the "new" error appeared instantly and the retry logic misread it. Re-query after each attempt. | Duplicate-Id retry helper |
| 7 | **Search before you clean up.** The employee list is paginated; a new record is usually not on page 1. Clean-up must filter first, then delete. | `deleteEmployeeByName()` |
| 8 | **Never heal a product defect.** TC-PIM-003 keeps targeting the correct behavior and is marked as an expected failure, linked to its bug report, until the bug is fixed. | BUG-PIM-001 |
| 9 | **Read results from files, not from memory.** The automation gate (26 candidates) was recounted from the CSV and matched against `--list` output before reporting. | Automation gate |
| 10 | **Read environment settings, don't hard-code them.** Another user switched the shared demo's date format from `yyyy-dd-mm` to `dd-yyyy-mm`; two date tests broke. They now read the format from the field placeholder. | TC-PIM-012, TC-PIM-015 (environment, 2 Dec 2026) |
