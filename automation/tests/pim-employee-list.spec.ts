import { test, expect } from '../fixtures/pages';
import { uniqueEmployeeName, VALID_ADMIN_CREDENTIALS } from '../utils/testData';

test.describe('PIM - Employee List', () => {
  test.beforeEach(async ({ page, loginPage }) => {
    await loginPage.goto();
    await loginPage.login(VALID_ADMIN_CREDENTIALS.username, VALID_ADMIN_CREDENTIALS.password);
    await loginPage.expectRedirectedToDashboard();
  });

  test('TC-PIM-001 - Employee List loads with documented columns and a valid Records Found count', async ({ employeeListPage }) => {
    await employeeListPage.goto();
    const headers = ['Id', 'First (& Middle) Name', 'Last Name', 'Job Title', 'Employment Status', 'Sub Unit', 'Supervisor', 'Actions'];
    for (const header of headers) {
      await expect(employeeListPage.table.getByText(header, { exact: false }).first()).toBeVisible();
    }
    const count = await employeeListPage.getRecordsFoundCount();
    expect(count).toBeGreaterThanOrEqual(0);
  });

  test('TC-PIM-002 - Search by a known unique name returns only the matching record', async ({ page, employeeListPage, addEmployeePage, employeeCleanup }) => {
    const { firstName, lastName } = uniqueEmployeeName('Search');
    await employeeListPage.goto();
    await employeeListPage.clickAdd();
    await addEmployeePage.fillNames(firstName, lastName);
    await addEmployeePage.saveExpectingSuccess();
    employeeCleanup.track(`${firstName} ${lastName}`);
    await expect(page).toHaveURL(/\/pim\/viewPersonalDetails\/empNumber\/\d+/);

    await employeeListPage.goto();
    await employeeListPage.searchByEmployeeName(firstName);
    const count = await employeeListPage.getRecordsFoundCount();
    expect(count).toBe(1);
    await expect(employeeListPage.tableRows.filter({ hasText: firstName })).toHaveCount(1);
  });

  test('TC-PIM-003 - Search with a non-matching Employee Id shows an empty result state (PRODUCT_DEFECT: BUG-PIM-001)', async ({ employeeListPage }) => {
    // Known product defect: marked as an expected failure so CI stays green while the test
    // still guards the correct behavior. If BUG-PIM-001 is fixed, Playwright reports an
    // unexpected pass, which is the signal to remove this line.
    test.fail(true, 'BUG-PIM-001: alphanumeric Employee Id leaves stale results (evidence/bugs/BUG-PIM-001.md)');
    await employeeListPage.goto();
    await employeeListPage.searchByEmployeeId('AIQA-NONEXISTENT-999999');
    // Documented expected behavior per PIM-FR-003 / TC-PIM-003. BUG-PIM-001 confirms the
    // app currently fails this: a stale "(N) Records Found" / stale pagination remains and
    // no "No Records Found" state is shown. This test intentionally targets the correct,
    // documented behavior and is expected to FAIL until BUG-PIM-001 is fixed.
    await employeeListPage.expectNoRecordsFound();
  });

  test('TC-PIM-004 - Reset after a search clears filters and restores the unfiltered list', async ({ employeeListPage }) => {
    await employeeListPage.goto();
    const baselineCount = await employeeListPage.getRecordsFoundCount();

    // Uses a purely numeric nonexistent Employee Id rather than an alphanumeric one:
    // an alphanumeric Id triggers the unrelated BUG-PIM-001 (stale "Records Found" count),
    // which would make this reset/state-transition test collateral damage of that defect.
    await employeeListPage.searchByEmployeeId('9999999');
    await employeeListPage.expectNoRecordsFound();
    const filteredCount = await employeeListPage.getRecordsFoundCount();
    expect(filteredCount).not.toBe(baselineCount);

    await employeeListPage.reset();
    await expect(employeeListPage.employeeIdInput).toHaveValue('');
    const restoredCount = await employeeListPage.getRecordsFoundCount();
    expect(restoredCount).toBe(baselineCount);
  });
});
