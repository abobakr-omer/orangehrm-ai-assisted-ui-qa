import { type Page, type Locator, expect } from '@playwright/test';

export class PersonalDetailsPage {
  readonly page: Page;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly licenseExpiryDateInput: Locator;
  readonly genderMaleLabel: Locator;
  readonly genderFemaleLabel: Locator;
  readonly genderMaleInput: Locator;
  readonly genderFemaleInput: Locator;
  readonly saveButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstNameInput = page.getByPlaceholder('First Name');
    this.lastNameInput = page.getByPlaceholder('Last Name');
    this.licenseExpiryDateInput = page.locator('.oxd-input-group', { hasText: "License Expiry Date" }).locator('input');
    this.genderMaleLabel = page.getByText('Male', { exact: true });
    this.genderFemaleLabel = page.getByText('Female', { exact: true });
    this.genderMaleInput = page.locator('input[type="radio"]').first();
    this.genderFemaleInput = page.locator('input[type="radio"]').last();
    this.saveButton = page.getByRole('button', { name: 'Save' }).first();
  }

  async expectOnPersonalDetails() {
    await expect(this.page).toHaveURL(/\/pim\/viewPersonalDetails\/empNumber\/\d+/);
    // The form is interactive before Vue populates it from the employee-details API
    // response; wait for an actual value so callers don't race ahead of that load.
    await expect(this.firstNameInput).not.toHaveValue('');
  }

  /**
   * The demo's date format is an admin setting (Localization) that other users of the shared demo can change.
   * Read it from the field's placeholder (e.g. 'yyyy-dd-mm' or 'dd-yyyy-mm') instead of hard-coding it.
   */
  async dateFormat(): Promise<string> {
    const placeholder = await this.licenseExpiryDateInput.getAttribute('placeholder');
    if (!placeholder || !/yyyy/.test(placeholder) || !/mm/.test(placeholder) || !/dd/.test(placeholder)) {
      throw new Error('Unexpected date placeholder: ' + placeholder);
    }
    return placeholder;
  }

  /** Formats a calendar date in the demo's current date format. */
  async formatDate(year: number, month: number, day: number): Promise<string> {
    const pad = (n: number) => String(n).padStart(2, '0');
    return (await this.dateFormat()).replace('yyyy', String(year)).replace('mm', pad(month)).replace('dd', pad(day));
  }

  async setLicenseExpiryDate(date: string) {
    await this.licenseExpiryDateInput.fill(date);
  }

  async selectGenderByLabel(gender: 'Male' | 'Female') {
    // Clicking the raw radio <input> is intercepted by its styled <span> wrapper
    // (EXP-PIM-009) — click the adjacent text label instead.
    if (gender === 'Male') {
      await this.genderMaleLabel.click();
    } else {
      await this.genderFemaleLabel.click();
    }
  }

  async expectGenderSelected(gender: 'Male' | 'Female') {
    const input = gender === 'Male' ? this.genderMaleInput : this.genderFemaleInput;
    await expect(input).toBeChecked();
  }

  async clearFirstName() {
    // An explicit blur after fill('') ensures the Vue form's validation state
    // registers the cleared value before Save is clicked; without it, Save can
    // race ahead of the framework's change handling.
    await this.firstNameInput.fill('');
    await this.firstNameInput.blur();
  }

  async save() {
    await this.saveButton.click();
  }

  async expectRequiredUnder(fieldLabel: 'First Name' | 'Last Name') {
    const input = this.page.getByPlaceholder(fieldLabel);
    const group = input.locator('xpath=ancestor::div[contains(@class, "oxd-input-group")][1]');
    await expect(group.getByText('Required')).toBeVisible();
  }

  async expectDateValidationMessage(message: string) {
    await expect(this.page.getByText(message)).toBeVisible();
  }

  async expectDuplicateIdMessage() {
    await expect(this.page.getByText('Employee Id already exists')).toBeVisible();
  }
}
