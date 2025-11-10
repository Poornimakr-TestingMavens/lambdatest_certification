import { defineConfig, devices, chromium } from '@playwright/test';

(async () => {
  // --- LambdaTest Credentials ---
  const LT_USERNAME = 'poornimaramachandran';
  const LT_ACCESS_KEY = 'LT_MuBPPyupqkX0m8aqU2dXcNvPSTZEE41EMVNwNi0MMo1bdAy';

  // --- LambdaTest Grid URL ---
  const LT_GRID_URL = `wss://${LT_USERNAME}:${LT_ACCESS_KEY}@cdp.lambdatest.com/playwright?capabilities=`;

  // --- Capabilities Setup ---
  const capabilities = {
    browserName: 'Chrome',
    browserVersion: 'latest',
    'LT:Options': {
      platform: 'Windows 10',
      build: 'Playwright 102 Assignment',
      name: 'Playwright Parallel Execution',
      project: 'LambdaTest Certification',
      user: LT_USERNAME,
      accessKey: LT_ACCESS_KEY,
      console: true,
      network: true,
      video: true,
      tunnel: false,
    },
  };

  // --- Encode capabilities and build final URL ---
  const wsEndpoint = `${LT_GRID_URL}${encodeURIComponent(JSON.stringify(capabilities))}`;
  console.log('\n Full LambdaTest WebSocket URL:\n', wsEndpoint, '\n');

  // --- Connect to remote browser (Chromium) ---
  const browser = await chromium.connect(wsEndpoint);
  const page = await browser.newPage();
  await page.goto('https://www.lambdatest.com/selenium-playground');
  console.log('Page Title:', await page.title());
  await browser.close();
})();

// --- Playwright Config (for other tests or local use) ---
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  reporter: 'html',
  use: {
    trace: 'on',
    screenshot: 'on',
    video: 'on',
  },
});
