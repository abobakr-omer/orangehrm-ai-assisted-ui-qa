import { type Page, type Locator, expect } from '@playwright/test';

export class DashboardPage {
  readonly page: Page;
  readonly userDropdown: Locator;
  readonly logoutLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.userDropdown = page.locator('.oxd-userdropdown-tab');
    this.logoutLink = page.getByRole('menuitem', { name: 'Logout' });
  }

  async expectOnDashboard() {
    await expect(this.page).toHaveURL(/\/dashboard\/index/);
  }

  async logout() {
    await this.userDropdown.click();
    await this.logoutLink.click();
  }
}
