import { type Page, type Locator, expect } from '@playwright/test';

export class EmployeeListPage {
  readonly page: Page;
  readonly employeeNameInput: Locator;
  readonly employeeIdInput: Locator;
  readonly searchButton: Locator;
  readonly resetButton: Locator;
  readonly addButton: Locator;
  readonly recordsFoundText: Locator;
  readonly includeDropdown: Locator;
  readonly table: Locator;
  readonly tableRows: Locator;

  constructor(page: Page) {
    this.page = page;
    this.employeeNameInput = page.locator('.oxd-input-group', { hasText: 'Employee Name' })
      .locator('input');
    this.employeeIdInput = page.locator('.oxd-input-group', { hasText: 'Employee Id' })
      .locator('input');
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.resetButton = page.getByRole('button', { name: 'Reset' });
    this.addButton = page.getByRole('button', { name: 'Add' });
    this.recordsFoundText = page.locator('.orangehrm-paper-container').getByText(/Record(s)? Found/);
    this.includeDropdown = page.locator('.oxd-select-text', { hasText: /Current Employees|Only/ }).first();
    this.table = page.locator('.oxd-table');
    this.tableRows = page.locator('.oxd-table-card');
  }

  async goto() {
    await this.page.goto('/web/index.php/pim/viewEmployeeList');
    await expect(this.page).toHaveURL(/\/pim\/viewEmployeeList/);
  }

  async searchByEmployeeName(name: string) {
    await this.employeeNameInput.fill(name);
    const suggestion = this.page.locator('.oxd-autocomplete-option').filter({ hasText: name }).first();
    // The autocomplete dropdown is debounced; wait for a matching suggestion to
    // actually appear, but tolerate it never appearing (free-text search is
    // still valid without selecting a suggestion).
    const appeared = await suggestion.waitFor({ state: 'visible', timeout: 3000 }).then(() => true).catch(() => false);
    if (appeared) {
      await suggestion.click();
    }
    await this.searchButton.click();
  }

  async searchByEmployeeId(id: string) {
    await this.employeeIdInput.fill(id);
    await this.searchButton.click();
  }

  async reset() {
    await this.resetButton.click();
  }

  async clickAdd() {
    await this.addButton.click();
  }

  async getRecordsFoundCount(): Promise<number> {
    const text = await this.recordsFoundText.first().textContent();
    if (text?.includes('No Records Found')) return 0;
    const match = text?.match(/\((\d+)\)/);
    return match ? parseInt(match[1], 10) : -1;
  }

  async expectNoRecordsFound() {
    await expect(this.page.locator('.orangehrm-paper-container').getByText('No Records Found')).toBeVisible();
  }

  async deleteEmployeeByName(fullName: string) {
    // Search first: on the shared demo instance the unfiltered list is paginated,
    // so a newly created record may not be on the first page without filtering.
    const [firstName] = fullName.split(' ');
    await this.searchByEmployeeName(firstName);
    const row = this.page.locator('.oxd-table-card', { hasText: fullName }).first();
    await row.locator('.bi-trash, [class*="trash"]').click();
    const confirmButton = this.page.getByRole('button', { name: 'Yes, Delete' });
    await confirmButton.click();
  }
}
