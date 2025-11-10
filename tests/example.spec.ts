import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
dotenv.config(); 

test('LambdaTest connection check', async ({ page }) => {
  await page.goto('process.env.BASE_URL!');
  await expect(page).toHaveTitle(/Selenium Grid Online/);
});
