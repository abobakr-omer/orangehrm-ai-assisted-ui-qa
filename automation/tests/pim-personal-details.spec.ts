import { test, expect } from '../fixtures/pages';
import { uniqueEmployeeName, VALID_ADMIN_CREDENTIALS } from '../utils/testData';

test.describe('PIM - Employee Personal Details', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(VALID_ADMIN_CREDENTIALS.username, VALID_ADMIN_CREDENTIALS.password);
    await loginPage.expectRedirectedToDashboard();
  });

  test('TC-PIM-012 - Edit and save License Expiry Date and Gender persist after reload', async ({ page, employeeListPage, addEmployeePage, personalDetailsPage, employeeCleanup }) => {
    const { firstName, lastName } = uniqueEmployeeName('PD');
    await employeeListPage.goto();
    await employeeListPage.clickAdd();
    await addEmployeePage.fillNames(firstName, lastName);
    await addEmployeePage.saveExpectingSuccess();
    employeeCleanup.track(`${firstName} ${lastName}`);
    await personalDetailsPage.expectOnPersonalDetails();

    await personalDetailsPage.setLicenseExpiryDate('2030-01-01');
    await personalDetailsPage.selectGenderByLabel('Male');
    await personalDetailsPage.save();

    await page.reload();
    await expect(personalDetailsPage.licenseExpiryDateInput).toHaveValue('2030-01-01');
    await personalDetailsPage.expectGenderSelected('Male');
  });

  test('TC-PIM-013 - Personal Details Save with First Name cleared is blocked with Required validation', async ({ employeeListPage, addEmployeePage, personalDetailsPage, employeeCleanup }) => {
    const { firstName, lastName } = uniqueEmployeeName('PD2');
    await employeeListPage.goto();
    await employeeListPage.clickAdd();
    await addEmployeePage.fillNames(firstName, lastName);
    await addEmployeePage.saveExpectingSuccess();
    employeeCleanup.track(`${firstName} ${lastName}`);
    await personalDetailsPage.expectOnPersonalDetails();

    await personalDetailsPage.clearFirstName();
    await personalDetailsPage.save();
    await personalDetailsPage.expectRequiredUnder('First Name');
  });

  test('TC-PIM-014 - Changing Gender on Personal Details is saved and persists after reload', async ({ page, employeeListPage, addEmployeePage, personalDetailsPage, employeeCleanup }) => {
    const { firstName, lastName } = uniqueEmployeeName('Gender');
    await employeeListPage.goto();
    await employeeListPage.clickAdd();
    await addEmployeePage.fillNames(firstName, lastName);
    await addEmployeePage.saveExpectingSuccess();
    employeeCleanup.track(`${firstName} ${lastName}`);
    await personalDetailsPage.expectOnPersonalDetails();

    await personalDetailsPage.selectGenderByLabel('Female');
    await personalDetailsPage.save();

    await page.reload();
    await personalDetailsPage.expectGenderSelected('Female');
  });

  test('TC-PIM-015 - Malformed License Expiry Date is rejected with an inline validation message', async ({ employeeListPage, addEmployeePage, personalDetailsPage, employeeCleanup }) => {
    const { firstName, lastName } = uniqueEmployeeName('Date');
    await employeeListPage.goto();
    await employeeListPage.clickAdd();
    await addEmployeePage.fillNames(firstName, lastName);
    await addEmployeePage.saveExpectingSuccess();
    employeeCleanup.track(`${firstName} ${lastName}`);
    await personalDetailsPage.expectOnPersonalDetails();

    await personalDetailsPage.setLicenseExpiryDate('99/99/9999');
    await personalDetailsPage.save();
    await personalDetailsPage.expectDateValidationMessage('Should be a valid date in yyyy-dd-mm format');
    await personalDetailsPage.expectOnPersonalDetails();
  });
});
