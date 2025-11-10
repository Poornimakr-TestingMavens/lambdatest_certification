import { test } from '@playwright/test';
import { InputFormPage } from '../pages/InputFormPage';

test('Input Form Submit - Validate Form Submission', async ({ page }) => {
  const formPage = new InputFormPage(page);

  await formPage.navigate();

  await formPage.fillForm({
    name: 'Poornima',
    email: 'poornima@example.com',
    password: 'StrongPass123',
    company: 'Rajagiri Analytics',
    website: 'https://rajagiri.edu',
    country: 'United States',
    city: 'Kochi',
    address1: '123 Main Street',
    address2: 'Near Tech Park',
    state: 'Kerala',
    zip: '682021',
  });

  await formPage.submitForm();
  await formPage.verifySuccessMessage();
});
