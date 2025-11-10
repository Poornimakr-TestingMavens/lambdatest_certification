import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config(); 

const baseUrl = process.env.BASE_URL;
if (!baseUrl) throw new Error('BASE_URL is not defined in .env');

test('Simple Form Demo - Validate Message Output', async ({ page }) => {
  await page.goto(baseUrl);

  await page.getByText('Simple Form Demo').click();
  await expect(page).toHaveURL(/.*simple-form-demo/);

  const message = 'Welcome to LambdaTest';
  await page.locator('#user-message').first().fill(message);
  await page.locator('#showInput').click();

  const output = await page.locator('#message').textContent();
  expect(output?.trim()).toBe(message);
});
