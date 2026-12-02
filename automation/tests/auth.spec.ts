import { test, expect } from '../fixtures/pages';
import { VALID_ADMIN_CREDENTIALS } from '../utils/testData';

test.describe('Authentication', () => {
  test('TC-AUTH-001 - Login with valid Admin credentials redirects to Dashboard', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(VALID_ADMIN_CREDENTIALS.username, VALID_ADMIN_CREDENTIALS.password);
    await loginPage.expectRedirectedToDashboard();
  });

  test('TC-AUTH-002 - Login with wrong username and wrong password shows Invalid credentials', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login('invalid_user_AIQA', 'WrongPass123!');
    await expect(loginPage.invalidCredentialsAlert).toBeVisible();
    await loginPage.expectOnLoginPage();
    await expect(loginPage.usernameInput).toHaveValue('');
    await expect(loginPage.passwordInput).toHaveValue('');
  });

  test('TC-AUTH-003 - Login with valid username but wrong password is rejected', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(VALID_ADMIN_CREDENTIALS.username, 'WrongPass123!');
    await expect(loginPage.invalidCredentialsAlert).toBeVisible();
    await loginPage.expectOnLoginPage();
  });

  test('TC-AUTH-004 - Login with unknown username and plausible password is rejected', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login('AIQA_NoSuchUser', VALID_ADMIN_CREDENTIALS.password);
    await expect(loginPage.invalidCredentialsAlert).toBeVisible();
    await loginPage.expectOnLoginPage();
  });

  test('TC-AUTH-005 - Login with both fields empty shows Required on both', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.loginButton.click();
    await expect(loginPage.requiredMessages).toHaveCount(2);
    await loginPage.expectOnLoginPage();
  });

  test('TC-AUTH-006 - Login with empty Username only shows Required under Username', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.passwordInput.fill(VALID_ADMIN_CREDENTIALS.password);
    await loginPage.loginButton.click();
    await expect(loginPage.requiredMessages).toHaveCount(1);
    await loginPage.expectOnLoginPage();
  });

  test('TC-AUTH-007 - Login with empty Password only shows Required under Password', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.usernameInput.fill(VALID_ADMIN_CREDENTIALS.username);
    await loginPage.loginButton.click();
    await expect(loginPage.requiredMessages).toHaveCount(1);
    await loginPage.expectOnLoginPage();
  });

  test('TC-AUTH-008 - Forgot Password link navigates to Reset Password request screen', async ({ loginPage, resetPasswordPage }) => {
    await loginPage.goto();
    await loginPage.clickForgotPassword();
    await resetPasswordPage.expectOnResetPasswordPage();
    await expect(resetPasswordPage.usernameInput).toBeVisible();
    await expect(resetPasswordPage.cancelButton).toBeVisible();
    await expect(resetPasswordPage.resetPasswordButton).toBeVisible();
  });

  test('TC-AUTH-009 - Reset Password submit with empty Username shows Required', async ({ loginPage, resetPasswordPage }) => {
    await loginPage.goto();
    await loginPage.clickForgotPassword();
    await resetPasswordPage.expectOnResetPasswordPage();
    await resetPasswordPage.submit();
    await expect(resetPasswordPage.page.getByText('Required')).toBeVisible();
    await resetPasswordPage.expectOnResetPasswordPage();
  });

  test('TC-AUTH-010 - Cancel on Reset Password returns to Login with default state', async ({ loginPage, resetPasswordPage }) => {
    await loginPage.goto();
    await loginPage.clickForgotPassword();
    await resetPasswordPage.expectOnResetPasswordPage();
    await resetPasswordPage.cancel();
    await loginPage.expectOnLoginPage();
    await expect(loginPage.usernameInput).toHaveValue('');
    await expect(loginPage.passwordInput).toHaveValue('');
  });

  test('TC-AUTH-011 - Logout from an authenticated session redirects to Login', async ({ loginPage, dashboardPage }) => {
    await loginPage.goto();
    await loginPage.login(VALID_ADMIN_CREDENTIALS.username, VALID_ADMIN_CREDENTIALS.password);
    await loginPage.expectRedirectedToDashboard();
    await dashboardPage.logout();
    await loginPage.expectOnLoginPage();
  });

  test('TC-AUTH-012 - After Logout, direct navigation to a protected URL redirects back to Login', async ({ page, loginPage, dashboardPage }) => {
    await loginPage.goto();
    await loginPage.login(VALID_ADMIN_CREDENTIALS.username, VALID_ADMIN_CREDENTIALS.password);
    await loginPage.expectRedirectedToDashboard();
    await dashboardPage.logout();
    await loginPage.expectOnLoginPage();

    await page.goto('/web/index.php/pim/viewEmployeeList');
    await loginPage.expectOnLoginPage();
    await expect(page.locator('.oxd-table')).not.toBeVisible();
  });
});
