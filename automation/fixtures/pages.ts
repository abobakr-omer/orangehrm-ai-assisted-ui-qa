import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ResetPasswordPage } from '../pages/ResetPasswordPage';
import { DashboardPage } from '../pages/DashboardPage';
import { EmployeeListPage } from '../pages/EmployeeListPage';
import { AddEmployeePage } from '../pages/AddEmployeePage';
import { PersonalDetailsPage } from '../pages/PersonalDetailsPage';
import { VALID_ADMIN_CREDENTIALS, TEST_PREFIX } from '../utils/testData';

export type EmployeeCleanup = {
  /** Register an AIQA-prefixed full name (e.g. "AIQA_x AIQA_y") for teardown deletion. */
  track: (fullName: string) => void;
};

type Pages = {
  loginPage: LoginPage;
  resetPasswordPage: ResetPasswordPage;
  dashboardPage: DashboardPage;
  employeeListPage: EmployeeListPage;
  addEmployeePage: AddEmployeePage;
  personalDetailsPage: PersonalDetailsPage;
  authenticatedPage: void;
  employeeCleanup: EmployeeCleanup;
};

export const test = base.extend<Pages>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  resetPasswordPage: async ({ page }, use) => {
    await use(new ResetPasswordPage(page));
  },
  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },
  employeeListPage: async ({ page }, use) => {
    await use(new EmployeeListPage(page));
  },
  addEmployeePage: async ({ page }, use) => {
    await use(new AddEmployeePage(page));
  },
  personalDetailsPage: async ({ page }, use) => {
    await use(new PersonalDetailsPage(page));
  },
  authenticatedPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(VALID_ADMIN_CREDENTIALS.username, VALID_ADMIN_CREDENTIALS.password);
    await loginPage.expectRedirectedToDashboard();
    await use();
  },
  // Auto-fixture: runs its teardown even when the test body throws, so an
  // AIQA record created mid-test isn't orphaned by a later failed assertion.
  // Tests register ownership via track() right after a record is confirmed
  // created; only tracked, AIQA-prefixed names are ever deleted here.
  employeeCleanup: [async ({ page }, use) => {
    const namesToDelete: string[] = [];
    const cleanup: EmployeeCleanup = {
      track: (fullName: string) => {
        if (!fullName.includes(TEST_PREFIX)) {
          throw new Error(`Refusing to track non-AIQA employee name for cleanup: "${fullName}"`);
        }
        namesToDelete.push(fullName);
      },
    };

    await use(cleanup);

    if (namesToDelete.length === 0) return;
    const employeeListPage = new EmployeeListPage(page);
    for (const fullName of namesToDelete) {
      await employeeListPage.goto();
      await employeeListPage.deleteEmployeeByName(fullName).catch(() => {
        // Best-effort teardown: a name that fails to delete here (e.g. the
        // page already closed) does not fail the test itself.
      });
    }
  }, { auto: true }],
});

export { expect } from '@playwright/test';
