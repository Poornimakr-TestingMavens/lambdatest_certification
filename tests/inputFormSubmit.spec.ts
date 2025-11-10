import { test } from '@playwright/test';
import { InputFormPage } from '../pages/InputFormPage';
import { inputFormData } from '../testAssets/testdata';

test.only('Input Form Submit - Validate Form Submission', async ({ page }) => {
  const formPage = new InputFormPage(page);
  await formPage.navigate();
  await formPage.fillForm(inputFormData);
  await formPage.submitForm();
  await formPage.verifySuccessMessage();
});
