import { Page, Locator, expect } from '@playwright/test';
import dotenv from 'dotenv';
dotenv.config();

/**
 * Page Object Model for the Input Form Submit page.
 */
export class InputFormPage {
  readonly page: Page;
  readonly nameInput: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly companyInput: Locator;
  readonly websiteInput: Locator;
  readonly countryDropdown: Locator;
  readonly cityInput: Locator;
  readonly address1Input: Locator;
  readonly address2Input: Locator;
  readonly stateInput: Locator;
  readonly zipInput: Locator;
  readonly submitBtn: Locator;
  readonly successMsg: Locator;

  /**
   * Initializes all locators for the Input Form page.
   * @param page Playwright Page object
   */
  constructor(page: Page) {
    this.page = page;
    this.nameInput = page.locator('input[name="name"]');
    this.emailInput = page.locator('//input[@id="inputEmail4"]');
    this.passwordInput = page.locator('input[name="password"]');
    this.companyInput = page.locator('input[name="company"]');
    this.websiteInput = page.locator('input[name="website"]');
    this.countryDropdown = page.locator('select[name="country"]');
    this.cityInput = page.locator('input[name="city"]');
    this.address1Input = page.locator('input[name="address_line1"]');
    this.address2Input = page.locator('input[name="address_line2"]');
    this.stateInput = page.locator('//input[@id="inputState"]');
    this.zipInput = page.locator('input[name="zip"]');
    this.submitBtn = page.locator('//div[@class="text-right mt-20"]//button[@type="submit"]');
    this.successMsg = page.locator('.success-msg');
  }

  /**
   * Navigates to the Input Form Submit page.
   * Uses the BASE_URL from environment variables.
   */
  async navigate(): Promise<void> {
    const baseUrl = process.env.BASE_URL;
    if (!baseUrl) throw new Error('BASE_URL not set in .env');

    await this.page.goto(baseUrl);
    await this.page.getByText('Input Form Submit').click();
  }

  /**
   * Fills the input form with provided data.
   * @param data Object containing form fields
   */
  async fillForm(data: {
    name: string;
    email: string;
    password: string;
    company: string;
    website: string;
    country: string;
    city: string;
    address1: string;
    address2: string;
    state: string;
    zip: string;
  }): Promise<void> {
    await this.nameInput.fill(data.name);
    await this.emailInput.fill(data.email);
    await this.passwordInput.fill(data.password);
    await this.companyInput.fill(data.company);
    await this.websiteInput.fill(data.website);
    await this.countryDropdown.selectOption({ label: data.country });
    await this.cityInput.fill(data.city);
    await this.address1Input.fill(data.address1);
    await this.address2Input.fill(data.address2);
    await this.stateInput.fill(data.state);
    await this.zipInput.fill(data.zip);
  }

  /**
   * Clicks the submit button to submit the form.
   */
  async submitForm(): Promise<void> {
    await this.submitBtn.click();
  }

  /**
   * Verifies that the success message is displayed after submission.
   */
  async verifySuccessMessage(): Promise<void> {
    await expect(this.successMsg).toHaveText(
      'Thanks for contacting us, we will get back to you shortly.'
    );
  }
}
