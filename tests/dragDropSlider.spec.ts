import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
dotenv.config(); // MUST come first

test('Drag slider to 95 reliably', async ({ page }) => {
  await page.goto(process.env.BASE_URL!);
  await page.getByText('Drag & Drop Sliders').click();

  const slider = page.locator("input[type='range'][value='15']");
  const output = page.locator('#rangeSuccess');

  // Get slider size and position
  const box = await slider.boundingBox();
  if (box) {
    // Slider min/max
    const min = await slider.evaluate((el: HTMLInputElement) => el.min || '0');
    const max = await slider.evaluate((el: HTMLInputElement) => el.max || '100');

    // Calculate exact x offset for value 95
    const targetValue = 95;
    const offsetX = ((targetValue - Number(min)) / (Number(max) - Number(min))) * box.width;

    // Drag from current center to target
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await page.mouse.down();
    await page.mouse.move(box.x + offsetX, box.y + box.height / 2);
    await page.mouse.up();
  }

  await expect(output).toHaveText('95');
});
