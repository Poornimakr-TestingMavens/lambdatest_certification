import { Page, Locator, expect } from '@playwright/test';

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

  async navigate() {
    await this.page.goto('https://www.lambdatest.com/selenium-playground');
    await this.page.getByText('Input Form Submit').click();
    // Wait for the first input to appear before continuing
    await this.nameInput.waitFor({ state: 'visible' });
  }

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
  }) {
    // Wait before filling each field to avoid timing issues
    await this.nameInput.waitFor({ state: 'visible' });
    await this.nameInput.fill(data.name);

    await this.emailInput.waitFor({ state: 'visible' });
    await this.emailInput.fill(data.email);

    await this.passwordInput.waitFor({ state: 'visible' });
    await this.passwordInput.fill(data.password);

    await this.companyInput.waitFor({ state: 'visible' });
    await this.companyInput.fill(data.company);

    await this.websiteInput.waitFor({ state: 'visible' });
    await this.websiteInput.fill(data.website);

    await this.countryDropdown.waitFor({ state: 'visible' });
    await this.countryDropdown.selectOption({ label: data.country });

    await this.cityInput.waitFor({ state: 'visible' });
    await this.cityInput.fill(data.city);

    await this.address1Input.waitFor({ state: 'visible' });
    await this.address1Input.fill(data.address1);

    await this.address2Input.waitFor({ state: 'visible' });
    await this.address2Input.fill(data.address2);

    await this.stateInput.waitFor({ state: 'visible' });
    await this.stateInput.fill(data.state);

    await this.zipInput.waitFor({ state: 'visible' });
    await this.zipInput.fill(data.zip);
  }

  async submitForm() {
    await this.submitBtn.waitFor({ state: 'visible' });
    await this.submitBtn.click();
  }

  async verifySuccessMessage() {
    await this.successMsg.waitFor({ state: 'visible' });
    await expect(this.successMsg).toHaveText(
      'Thanks for contacting us, we will get back to you shortly.'
    );
  }
}
