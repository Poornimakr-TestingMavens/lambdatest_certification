import { test, expect } from '@playwright/test';

test('LambdaTest connection check', async ({ page }) => {
  await page.goto('https://www.lambdatest.com/selenium-playground/');
  await expect(page).toHaveTitle(/Selenium Grid Online/);
});
