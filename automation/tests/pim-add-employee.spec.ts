import { test, expect } from '../fixtures/pages';
import { uniqueEmployeeName, VALID_ADMIN_CREDENTIALS } from '../utils/testData';

test.describe('PIM - Add Employee', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(VALID_ADMIN_CREDENTIALS.username, VALID_ADMIN_CREDENTIALS.password);
    await loginPage.expectRedirectedToDashboard();
  });

  test('TC-PIM-006 - Add Employee with valid unique AIQA First/Last Name creates the record and redirects to Personal Details', async ({ employeeListPage, addEmployeePage, personalDetailsPage, employeeCleanup }) => {
    const { firstName, lastName } = uniqueEmployeeName('Employee');
    await employeeListPage.goto();
    await employeeListPage.clickAdd();
    await addEmployeePage.fillNames(firstName, lastName);
    await addEmployeePage.saveExpectingSuccess();
    employeeCleanup.track(`${firstName} ${lastName}`);

    await personalDetailsPage.expectOnPersonalDetails();
    await expect(personalDetailsPage.firstNameInput).toHaveValue(firstName);
    await expect(personalDetailsPage.lastNameInput).toHaveValue(lastName);
  });

  test('TC-PIM-007 - Add Employee with both First/Last Name empty is blocked with Required validation', async ({ employeeListPage, addEmployeePage }) => {
    await employeeListPage.goto();
    await employeeListPage.clickAdd();
    await addEmployeePage.save();
    await addEmployeePage.expectRequiredUnder('First Name');
    await addEmployeePage.expectRequiredUnder('Last Name');
    await expect(addEmployeePage.page).toHaveURL(/\/pim\/addEmployee/);
  });

  test('TC-PIM-008 - Add Employee with only First Name provided is blocked with Required on Last Name', async ({ employeeListPage, addEmployeePage }) => {
    const { firstName } = uniqueEmployeeName('OnlyFirst');
    await employeeListPage.goto();
    await employeeListPage.clickAdd();
    await addEmployeePage.firstNameInput.fill(firstName);
    await addEmployeePage.save();
    await addEmployeePage.expectRequiredUnder('Last Name');
  });

  test('TC-PIM-009 - Add Employee with only Last Name provided is blocked with Required on First Name', async ({ employeeListPage, addEmployeePage }) => {
    const { lastName } = uniqueEmployeeName('OnlyLast');
    await employeeListPage.goto();
    await employeeListPage.clickAdd();
    await addEmployeePage.lastNameInput.fill(lastName);
    await addEmployeePage.save();
    await addEmployeePage.expectRequiredUnder('First Name');
  });

  test('TC-PIM-010 - Add Employee with only Middle Name filled does not satisfy required validation', async ({ employeeListPage, addEmployeePage }) => {
    await employeeListPage.goto();
    await employeeListPage.clickAdd();
    await addEmployeePage.middleNameInput.fill('AIQA_Mid');
    await addEmployeePage.save();
    await addEmployeePage.expectRequiredUnder('First Name');
    await addEmployeePage.expectRequiredUnder('Last Name');
  });

  test('TC-PIM-016 - Add Employee with a duplicate Employee Id is rejected without data corruption', async ({ employeeListPage, addEmployeePage, personalDetailsPage, employeeCleanup }) => {
    const original = uniqueEmployeeName('DupBase');
    await employeeListPage.goto();
    await employeeListPage.clickAdd();
    await addEmployeePage.fillNames(original.firstName, original.lastName);
    await addEmployeePage.saveExpectingSuccess();
    employeeCleanup.track(`${original.firstName} ${original.lastName}`);
    await personalDetailsPage.expectOnPersonalDetails();
    const existingId = await personalDetailsPage.page.locator('.oxd-input-group', { hasText: 'Employee Id' }).locator('input').inputValue();

    const duplicate = uniqueEmployeeName('Dup');
    await employeeListPage.goto();
    await employeeListPage.clickAdd();
    await addEmployeePage.fillNames(duplicate.firstName, duplicate.lastName);
    await addEmployeePage.setEmployeeId(existingId);
    await addEmployeePage.save();

    await expect(addEmployeePage.page.getByText('Employee Id already exists')).toBeVisible();
    await expect(addEmployeePage.page).toHaveURL(/\/pim\/addEmployee/);
  });
});
