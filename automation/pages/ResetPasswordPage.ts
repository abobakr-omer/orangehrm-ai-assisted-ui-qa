import { type Page, type Locator, expect } from '@playwright/test';

export class ResetPasswordPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly resetPasswordButton: Locator;
  readonly cancelButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.getByPlaceholder('Username');
    this.resetPasswordButton = page.getByRole('button', { name: 'Reset Password' });
    this.cancelButton = page.getByRole('button', { name: 'Cancel' });
  }

  async expectOnResetPasswordPage() {
    await expect(this.page).toHaveURL(/\/auth\/requestPasswordResetCode/);
  }

  async submit() {
    await this.resetPasswordButton.click();
  }

  async cancel() {
    await this.cancelButton.click();
  }
}
