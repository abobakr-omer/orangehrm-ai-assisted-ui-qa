import { type Page, type Locator, expect } from '@playwright/test';

export class AddEmployeePage {
  readonly page: Page;
  readonly firstNameInput: Locator;
  readonly middleNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly employeeIdInput: Locator;
  readonly saveButton: Locator;
  readonly requiredMessages: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstNameInput = page.getByPlaceholder('First Name');
    this.middleNameInput = page.getByPlaceholder('Middle Name');
    this.lastNameInput = page.getByPlaceholder('Last Name');
    this.employeeIdInput = page.locator('.oxd-input-group', { hasText: 'Employee Id' }).locator('input');
    this.saveButton = page.getByRole('button', { name: 'Save' });
    this.requiredMessages = page.getByText('Required');
  }

  async goto() {
    await this.page.goto('/web/index.php/pim/addEmployee');
    await expect(this.page).toHaveURL(/\/pim\/addEmployee/);
  }

  async fillNames(firstName: string, lastName: string, middleName?: string) {
    await this.firstNameInput.fill(firstName);
    if (middleName) {
      await this.middleNameInput.fill(middleName);
    }
    await this.lastNameInput.fill(lastName);
  }

  async getEmployeeId(): Promise<string> {
    return (await this.employeeIdInput.inputValue()).trim();
  }

  async setEmployeeId(id: string) {
    await this.employeeIdInput.fill(id);
  }

  async save() {
    await this.saveButton.click();
  }

  /**
   * Save and wait for the record to be created (redirect to Personal Details).
   * On this shared public demo instance, the auto-suggested Employee Id is not
   * reserved atomically, so concurrent test runs can occasionally collide on the
   * same suggested Id (ENVIRONMENT_DEFECT, not part of any test's own assertions).
   * Retries with a bumped Id when that specific collision is hit.
   */
  async saveExpectingSuccess(maxAttempts = 3) {
    const duplicateIdError = this.page.getByText('Employee Id already exists');
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      // Ensure any duplicate-Id error from a previous attempt is gone before
      // clicking Save again, so the post-click wait can't be satisfied by a
      // stale, already-visible copy of that message.
      await duplicateIdError.waitFor({ state: 'hidden', timeout: 2000 }).catch(() => {});

      await this.save();
      const result = await Promise.race([
        this.page.waitForURL(/\/pim\/viewPersonalDetails\/empNumber\/\d+/, { timeout: 8000 }).then(() => 'success' as const),
        duplicateIdError.waitFor({ state: 'visible', timeout: 8000 }).then(() => 'duplicate' as const),
      ]).catch(() => 'timeout' as const);

      if (result === 'success') return;
      if (result === 'duplicate' && attempt < maxAttempts) {
        const current = await this.getEmployeeId();
        const jump = Math.floor(Math.random() * 5000) + 1000 * attempt;
        const bumped = (parseInt(current, 10) + jump).toString().padStart(current.length, '0');
        await this.setEmployeeId(bumped);
        continue;
      }
      throw new Error(`Add Employee save did not redirect to Personal Details (attempt ${attempt}, result: ${result})`);
    }
  }

  async expectRequiredUnder(fieldLabel: 'First Name' | 'Last Name') {
    const input = this.page.getByPlaceholder(fieldLabel);
    const group = input.locator('xpath=ancestor::div[contains(@class, "oxd-input-group")][1]');
    await expect(group.getByText('Required')).toBeVisible();
  }
}
